#!/bin/bash
# scripts/relais.sh — orchestrateur de relais multi-moteurs (v2) de HistoMap.
#
# Cascade de développement d'un ticket (règles : CLAUDE.md, « Règles de relais ») :
#   complexite: standard  →  agy-claude (Opus) → agy-neon   → Claude Code (sonnet)
#   complexite: haute     →  agy-claude (Opus) → agy-carbon → Claude Code (opus)
# La vérité est dans le dépôt : ticket (Journal de relais), git diff, .relais/etat.json.
# Compatible macOS (bash 3.2, python3 du système, sans `timeout` : agy --print-timeout).
#
# Usage :
#   scripts/relais.sh <id-ticket> [--dry-run] [--force]
#   scripts/relais.sh --status
#   scripts/relais.sh --pause <moteur> [YYYY-MM-DDTHH:MM]
#   scripts/relais.sh --resume <moteur>
#   (moteurs : agy-claude, agy-neon, agy-carbon)
#
# Codes de sortie :
#   0   FIN:<moteur>                  un moteur agy a rendu la main sans erreur (ou --dry-run)
#   2   usage ou ticket invalide
#   3   dépôt incompatible (branche, fusion en cours, fichiers hors ticket modifiés, relais déjà lancé)
#   10  FALLBACK_CLAUDE:<sonnet|opus> le chef de projet lance l'agent Claude Code du ticket
#   11  STOP_QUOTA_CLAUDE_85          Claude Code a consommé plus de 85 % de sa fenêtre de 5 h
#   12  CONFIRM_QUOTA_CLAUDE          quota Claude inconnu ou relevé trop ancien : demander à l'utilisateur

set -u

RACINE="$(cd "$(dirname "$0")/.." && pwd)"
cd "$RACINE" || exit 2

AGY="${AGY_BIN:-$HOME/.local/bin/agy}"
DIR=".relais"
ETAT="$DIR/etat.json"
JOURNAL="$DIR/journal.log"
QUOTA="$DIR/quota-claude.json"
VERROU="$DIR/verrou.pid"
SEUIL_AGY=20        # % restant minimal (fenêtre de 5 h et semaine, d'après `agy usage`) pour lancer un moteur agy
SEUIL_CLAUDE=85     # % utilisés sur 5 h au-delà duquel on ne bascule pas sur Claude Code
AGE_MAX=1800        # âge maximal (s) du relevé .relais/quota-claude.json
DELAI="60m"         # --print-timeout d'une session agy
MOTEURS="agy-claude agy-neon agy-carbon"
# Motifs de quota cherchés dans les 30 dernières lignes de la sortie d'agy.
MOTIF_QUOTA='quota|rate[ -]?limit|limit reached|exhausted|(^|[^0-9])429([^0-9]|$)'

# ---------------------------------------------------------------------------
# Aide Python (JSON, frontmatter, dates) : une seule source, appelée par action.
py() {
  python3 - "$@" <<'PY'
import datetime, fnmatch, json, os, re, subprocess, sys

MOTEURS = {
    "agy-claude": ("claude-opus-5-5-high", "claude"),
    "agy-neon":   ("gemini-4-neon-high",   "gemini"),
    "agy-carbon": ("gemini-4-carbon-high", "gemini"),
}
POOLS_USAGE = {"claude": "Claude and GPT models", "gemini": "Gemini Models"}

def maintenant():
    return datetime.datetime.now().replace(microsecond=0)

def iso(d):
    return d.isoformat()

def lire_date(s):
    d = datetime.datetime.fromisoformat(str(s).replace("Z", "+00:00"))
    if d.tzinfo is not None:
        d = d.astimezone().replace(tzinfo=None)
    return d

def defaut():
    return {
        "version": 1,
        "moteurs": {m: {"modele": mo, "pool": p, "en_pause": False, "pause_depuis": None,
                        "pause_jusqua": None, "raison": None} for m, (mo, p) in MOTEURS.items()},
        "dernier_relais": {"ticket": None, "moteur": None, "debut": None, "fin": None, "resultat": None},
    }

def lire_etat(chemin):
    d = defaut()
    if not os.path.exists(chemin):
        return d
    try:
        with open(chemin, encoding="utf-8") as f:
            lu = json.load(f)
    except (OSError, ValueError) as e:
        sys.exit(f"ERREUR : {chemin} illisible ({e}). Corrige-le ou supprime-le (il sera recréé).")
    if not isinstance(lu, dict):
        sys.exit(f"ERREUR : {chemin} n'est pas un objet JSON.")
    for m, (mo, p) in MOTEURS.items():
        e = (lu.get("moteurs") or {}).get(m)
        if isinstance(e, dict):
            for k in ("en_pause", "pause_depuis", "pause_jusqua", "raison"):
                if k in e:
                    d["moteurs"][m][k] = e[k]
        d["moteurs"][m]["en_pause"] = bool(d["moteurs"][m]["en_pause"])
        d["moteurs"][m]["modele"], d["moteurs"][m]["pool"] = mo, p   # le script fait foi
    dr = lu.get("dernier_relais")
    if isinstance(dr, dict):
        for k in d["dernier_relais"]:
            if k in dr:
                d["dernier_relais"][k] = dr[k]
    return d

def ecrire_etat(chemin, d):
    os.makedirs(os.path.dirname(chemin) or ".", exist_ok=True)
    tmp = chemin + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(d, f, ensure_ascii=False, indent=2)
        f.write("\n")
    os.replace(tmp, chemin)

def verifier_moteur(m):
    if m not in MOTEURS:
        sys.exit(f"ERREUR : moteur inconnu « {m} » (attendus : {', '.join(MOTEURS)}).")

def frontmatter(chemin):
    with open(chemin, encoding="utf-8") as f:
        texte = f.read()
    m = re.match(r"^---\n(.*?)\n---\n", texte, re.S)
    return (m.group(1).split("\n") if m else []), texte

def champ(chemin, nom):
    lignes, _ = frontmatter(chemin)
    for l in lignes:
        if l.startswith(nom + ":"):
            v = l.split(":", 1)[1]
            v = re.sub(r"\s+#.*$", "", v)
            return v.strip().strip("'\"")
    return ""

def fichiers_ticket(chemin):
    lignes, _ = frontmatter(chemin)
    res = []
    for i, l in enumerate(lignes):
        if not l.startswith("fichiers:"):
            continue
        v = l.split(":", 1)[1].strip()
        if v.startswith("["):
            v = v.strip("[]")
            res = [x for x in (s.strip().strip("`'\"") for s in v.split(",")) if x]
        else:
            for l2 in lignes[i + 1:]:
                m = re.match(r"^\s*-\s+(.*)$", l2)
                if not m:
                    break
                res.append(m.group(1).strip().strip("`'\""))
        break
    return res

def dans(chemin_fichier, entrees):
    for e in entrees:
        e2 = e.rstrip("/")
        if chemin_fichier == e2 or chemin_fichier.startswith(e2 + "/") or fnmatch.fnmatch(chemin_fichier, e):
            return True
    return False

def modifies():
    sortie = subprocess.run(["git", "status", "--porcelain", "-z", "--untracked-files=all"],
                            capture_output=True, check=True).stdout.decode("utf-8", "replace")
    parts, res, i = sortie.split("\0"), [], 0
    while i < len(parts):
        p = parts[i]
        i += 1
        if len(p) < 4:
            continue
        if p[0] in "RC":
            i += 1      # le chemin d'origine suit
        f = p[3:]
        if os.path.basename(f) == ".DS_Store" or f.startswith(".relais/"):
            continue
        res.append(f)
    return res

def section_journal(texte):
    m = re.search(r"^## Journal de relais\n(.*?)(?=^## |\Z)", texte, re.S | re.M)
    return m

a = sys.argv[1:]
action = a[0]

if action == "etat-init":
    if not os.path.exists(a[1]):
        ecrire_etat(a[1], defaut())

elif action == "etat-actif":                       # etat-actif ETAT moteur [--lecture-seule]
    d = lire_etat(a[1]); verifier_moteur(a[2]); e = d["moteurs"][a[2]]
    lecture_seule = "--lecture-seule" in a
    if not e["en_pause"]:
        print("actif")
    elif e["pause_jusqua"] and lire_date(e["pause_jusqua"]) <= maintenant():
        if not lecture_seule:
            e.update(en_pause=False, pause_depuis=None, pause_jusqua=None, raison=None)
            ecrire_etat(a[1], d)
        print("actif")
    else:
        print(f"en pause depuis {e['pause_depuis'] or '?'}, jusqu'à {e['pause_jusqua'] or 'date non fixée'} ({e['raison'] or 'sans raison'})")

elif action == "etat-pause":                       # etat-pause ETAT moteur jusqua raison pool(0|1)
    d = lire_etat(a[1]); verifier_moteur(a[2])
    jusqua = a[3] or None
    if jusqua:
        try:
            jusqua = iso(lire_date(jusqua))
        except ValueError:
            sys.exit(f"ERREUR : date « {a[3]} » invalide (format attendu : YYYY-MM-DDTHH:MM).")
    cibles = [a[2]]
    if a[5] == "1":
        cibles += [m for m in MOTEURS if m != a[2] and MOTEURS[m][1] == MOTEURS[a[2]][1]]
    for m in cibles:
        d["moteurs"][m].update(en_pause=True, pause_depuis=iso(maintenant()), pause_jusqua=jusqua, raison=a[4] or None)
    ecrire_etat(a[1], d)
    print(" ".join(cibles))

elif action == "etat-reprise":                     # etat-reprise ETAT moteur
    d = lire_etat(a[1]); verifier_moteur(a[2])
    d["moteurs"][a[2]].update(en_pause=False, pause_depuis=None, pause_jusqua=None, raison=None)
    ecrire_etat(a[1], d)

elif action == "etat-dernier":                     # etat-dernier ETAT ticket moteur resultat
    d = lire_etat(a[1])
    if a[4] == "en_cours":
        d["dernier_relais"] = {"ticket": a[2], "moteur": a[3], "debut": iso(maintenant()), "fin": None, "resultat": "en_cours"}
    else:
        d["dernier_relais"].update(ticket=a[2], moteur=a[3], fin=iso(maintenant()), resultat=a[4])
    ecrire_etat(a[1], d)

elif action == "etat-status":                      # etat-status ETAT
    d = lire_etat(a[1])
    for m, e in d["moteurs"].items():
        if e["en_pause"] and e["pause_jusqua"] and lire_date(e["pause_jusqua"]) <= maintenant():
            etat = f"pause terminée le {e['pause_jusqua']} (réactivé au prochain relais)"
        elif e["en_pause"]:
            jq = e["pause_jusqua"] or "date non fixée (à demander à l'utilisateur)"
            etat = f"EN PAUSE depuis {e['pause_depuis']} jusqu'à {jq} — {e['raison'] or 'sans raison'}"
        else:
            etat = "actif"
        print(f"  {m:<11} {e['modele']:<22} {etat}")
    dr = d["dernier_relais"]
    if dr.get("ticket"):
        print(f"  Dernier relais : ticket {dr['ticket']}, {dr['moteur']}, {dr['resultat']} (début {dr['debut']}, fin {dr['fin'] or '-'})")
    else:
        print("  Dernier relais : aucun")

elif action == "ticket-champ":                     # ticket-champ TICKET nom
    print(champ(a[1], a[2]))

elif action == "ticket-fichiers":                  # ticket-fichiers TICKET
    print("\n".join(fichiers_ticket(a[1])))

elif action == "perimetre":                        # perimetre TICKET dedans|dehors
    entrees = fichiers_ticket(a[1]) + [a[1]]
    for f in modifies():
        if dans(f, entrees) == (a[2] == "dedans"):
            print(f)

elif action == "ticket-journal":                   # ticket-journal TICKET → "cochées/total" ou "absent"
    _, texte = frontmatter(a[1])
    m = section_journal(texte)
    if not m:
        print("absent")
    else:
        cases = re.findall(r"^\s*- \[( |x|X)\]", m.group(1), re.M)
        print(f"{sum(1 for c in cases if c != ' ')}/{len(cases)}")

elif action == "ticket-moteur":                    # ticket-moteur TICKET texte-moteur
    _, texte = frontmatter(a[1])
    m = section_journal(texte)
    if m:
        bloc = m.group(1)
        def remplace(mm):
            reste = mm.group(0).split(" | ")[2:]
            heure = maintenant().strftime("%H:%M")
            return " | ".join([f"Dernier moteur : {a[2]}", f"Heure : {heure}"] + (reste or ["En cours : ?"]))
        nouveau = re.sub(r"^Dernier moteur :.*$", remplace, bloc, count=1, flags=re.M)
        if nouveau != bloc:
            with open(a[1], "w", encoding="utf-8") as f:
                f.write(texte[:m.start(1)] + nouveau + texte[m.end(1):])

elif action == "quota-claude":                     # quota-claude QUOTA age_max seuil → OK|STOP|CONFIRM <détail>
    chemin, age_max, seuil = a[1], int(a[2]), float(a[3])
    if not os.path.exists(chemin):
        print("CONFIRM relevé absent (la ligne de statut de Claude Code ne l'a jamais écrit)")
        sys.exit(0)
    try:
        with open(chemin, encoding="utf-8") as f:
            q = json.load(f)
        maj = lire_date(q["updated_at"])
    except (OSError, ValueError, KeyError, TypeError) as e:
        print(f"CONFIRM relevé illisible ({e})")
        sys.exit(0)
    age = (maintenant() - maj).total_seconds()
    used = q.get("five_hour_used")
    reset = q.get("five_hour_resets_at")
    if age > age_max:
        print(f"CONFIRM relevé vieux de {int(age // 60)} min (maximum {age_max // 60} min)")
    elif not isinstance(used, (int, float)):
        print("CONFIRM relevé sans pourcentage sur 5 h")
    elif reset and lire_date(reset) <= maintenant():
        print(f"OK fenêtre de 5 h remise à zéro à {reset} (dernier relevé : {used:g} %)")
    elif used > seuil:
        print(f"STOP {used:g} % utilisés sur 5 h (seuil {seuil:g} %), remise à {reset or '?'}")
    else:
        print(f"OK {used:g} % utilisés sur 5 h, relevé à {q['updated_at']}")

elif action == "usage-restant":                    # usage-restant moteur "<sortie de agy usage>"
    verifier_moteur(a[1])
    pool = POOLS_USAGE[MOTEURS[a[1]][1]]
    valeurs = {}
    for l in a[2].splitlines():
        c = l.split("\t")
        if len(c) >= 3 and c[0].strip().lower() == pool.lower():
            m = re.search(r"(\d+(?:\.\d+)?)\s*%", c[2])
            if m:
                cle = "5h" if "five" in c[1].lower() else "semaine" if "week" in c[1].lower() else c[1].strip()
                valeurs[cle] = (float(m.group(1)), c[3].strip() if len(c) > 3 else "?")
    if not valeurs:
        print("inconnu")
    else:
        mini = min(v[0] for v in valeurs.values())
        detail = ", ".join(f"{k} : {v[0]:g} % restant (remise {v[1]})" for k, v in valeurs.items())
        print(f"{mini:g} {detail}")

else:
    sys.exit(f"action inconnue : {action}")
PY
}

horo() { date '+%Y-%m-%dT%H:%M:%S'; }
journal() { mkdir -p "$DIR"; printf '%s %s\n' "$(horo)" "$*" >> "$JOURNAL"; }
modele_de() {
  case "$1" in
    agy-claude) echo "claude-opus-5-5-high" ;;
    agy-neon)   echo "gemini-4-neon-high" ;;
    agy-carbon) echo "gemini-4-carbon-high" ;;
    *) return 1 ;;
  esac
}
usage() { sed -n '11,16p' "$0" | sed 's/^# \{0,1\}//'; exit 2; }

# ---------------------------------------------------------------------------
# Commandes d'administration
case "${1:-}" in
  ""|-h|--help) usage ;;
  --status)
    echo "Moteurs agy (.relais/etat.json) :"
    py etat-status "$ETAT" || exit 2
    echo "Quota Claude Code (.relais/quota-claude.json, écrit par la ligne de statut) :"
    echo "  $(py quota-claude "$QUOTA" "$AGE_MAX" "$SEUIL_CLAUDE")"
    echo "Quota Antigravity (agy usage) :"
    if out="$("$AGY" usage 2>&1)"; then printf '%s\n' "$out" | sed 's/^/  /'; else echo "  indisponible : $out"; fi
    exit 0 ;;
  --pause)
    [ $# -ge 2 ] || usage
    modele_de "$2" >/dev/null || { echo "ERREUR : moteur inconnu « $2 » ($MOTEURS)."; exit 2; }
    cibles="$(py etat-pause "$ETAT" "$2" "${3:-}" "pause manuelle" 0)" || exit 2
    journal "PAUSE $cibles jusqu'à ${3:-date non fixée} (manuelle)"
    echo "En pause : $cibles jusqu'à ${3:-date non fixée}."
    exit 0 ;;
  --resume)
    [ $# -ge 2 ] || usage
    modele_de "$2" >/dev/null || { echo "ERREUR : moteur inconnu « $2 » ($MOTEURS)."; exit 2; }
    py etat-reprise "$ETAT" "$2" || exit 2
    journal "REPRISE $2 (manuelle)"
    echo "Réactivé : $2."
    exit 0 ;;
  -*) usage ;;
esac

# ---------------------------------------------------------------------------
# Relais d'un ticket
ID="$1"; shift
DRY=0; FORCE=0
for arg in "$@"; do
  case "$arg" in
    --dry-run) DRY=1 ;;
    --force) FORCE=1 ;;
    *) usage ;;
  esac
done

set -- backlog/"$ID"-*.md
if [ $# -ne 1 ] || [ ! -f "$1" ]; then
  echo "ERREUR : ticket $ID introuvable ou ambigu (backlog/$ID-*.md)."; exit 2
fi
TICKET="$1"

EXEC="$(py ticket-champ "$TICKET" executant)"
COMPLEX="$(py ticket-champ "$TICKET" complexite)"; COMPLEX="${COMPLEX:-standard}"
STATUT="$(py ticket-champ "$TICKET" statut)"
TITRE="$(py ticket-champ "$TICKET" titre)"

case "$EXEC" in
  dev-moteur|dev-front|redacteur) ;;
  inline) echo "ERREUR : ticket inline : pas de relais (l'utilisateur fait la retouche)."; exit 2 ;;
  agy) echo "ERREUR : executant: agy n'existe plus avec le relais ; indique le rôle (dev-moteur, dev-front ou redacteur)."; exit 2 ;;
  *) echo "ERREUR : executant « $EXEC » inconnu dans $TICKET."; exit 2 ;;
esac
[ -f ".claude/agents/$EXEC.md" ] || { echo "ERREUR : rôle .claude/agents/$EXEC.md absent."; exit 2; }
case "$COMPLEX" in
  standard) CASCADE="agy-claude agy-neon"; CLAUDE_MODELE="sonnet" ;;
  haute)    CASCADE="agy-claude agy-carbon"; CLAUDE_MODELE="opus" ;;
  *) echo "ERREUR : complexite « $COMPLEX » invalide (standard ou haute)."; exit 2 ;;
esac

BRANCHE="$(git branch --show-current)"
echo "Ticket $ID — $TITRE"
echo "  fichier : $TICKET | statut : $STATUT | rôle : $EXEC | complexite : $COMPLEX | branche : $BRANCHE"
echo "  cascade : $(echo $CASCADE | sed 's/ / → /g') → claude-$CLAUDE_MODELE"
JOURNAL_CASES="$(py ticket-journal "$TICKET")"
echo "  Journal de relais : $([ "$JOURNAL_CASES" = absent ] && echo "section absente" || echo "$JOURNAL_CASES cases cochées")"
[ $DRY = 1 ] && echo "  (simulation : aucun lancement, aucun commit, aucune écriture d'état)"

# Vérifications du dépôt (bloquantes hors simulation)
probleme=""
[ "$BRANCHE" = "ticket/$ID" ] || probleme="branche « $BRANCHE » au lieu de « ticket/$ID »"
[ -e .git/MERGE_HEAD ] && probleme="${probleme:+$probleme ; }fusion en cours"
[ "$JOURNAL_CASES" = absent ] && probleme="${probleme:+$probleme ; }section « Journal de relais » absente du ticket"
case "$STATUT" in ready|en-cours) ;; *) probleme="${probleme:+$probleme ; }statut « $STATUT » (ready ou en-cours attendu)" ;; esac
HORS="$(py perimetre "$TICKET" dehors)"
[ -n "$HORS" ] && probleme="${probleme:+$probleme ; }fichiers modifiés hors du ticket : $(echo $HORS)"
if [ -n "$probleme" ]; then
  if [ $DRY = 1 ]; then echo "  ATTENTION (bloquant en vrai) : $probleme"
  else echo "ERREUR : $probleme."; exit 3; fi
fi

if [ $DRY = 0 ]; then
  mkdir -p "$DIR"
  if [ -f "$VERROU" ] && kill -0 "$(cat "$VERROU" 2>/dev/null)" 2>/dev/null; then
    echo "ERREUR : un relais tourne déjà (pid $(cat "$VERROU"))."; exit 3
  fi
  echo $$ > "$VERROU"
  trap 'rm -f "$VERROU"' EXIT
  py etat-init "$ETAT" || exit 2
fi

USAGE_AGY="$("$AGY" usage 2>/dev/null)" || USAGE_AGY=""

commit_wip() {   # commit_wip <message> : fichiers du ticket seulement, jamais git add -A
  [ "$(git branch --show-current)" = "ticket/$ID" ] || { echo "ERREUR : branche changée, pas de commit wip."; journal "$ID ERREUR branche changée"; exit 3; }
  local liste f n=0
  liste="$(py perimetre "$TICKET" dedans)"
  if [ -z "$liste" ]; then echo "  (rien à commiter)"; return 0; fi
  while IFS= read -r f; do
    [ -n "$f" ] && git add -- "$f" && n=$((n + 1))
  done <<EOF
$liste
EOF
  git commit -q -m "$1" && echo "  commit : $(git log -1 --format='%h %s') ($n fichier(s))"
  journal "$ID commit « $1 » ($n fichier(s))"
}

preparer_diff() {   # diff depuis le dernier commit wip(<id>) (ou depuis main) → .relais/<id>-diff.patch
  local base
  base="$(git log -1 --format=%H --grep="^wip($ID)" main..HEAD 2>/dev/null)"
  [ -n "$base" ] || base="$(git merge-base main HEAD)"
  git diff "$base" > "$DIR/$ID-diff.patch"
  BASE_DIFF="$(git log -1 --format='%h %s' "$base")"
}

prompt_reprise() {   # prompt_reprise <moteur> <modele>
  cat <<EOF
Tu es lancé par scripts/relais.sh (moteur $1, modèle $2) pour développer le ticket $ID : « $TITRE ». D'autres moteurs ont peut-être déjà travaillé dessus : la vérité est dans le dépôt, pas dans une conversation précédente.

1. Lis GEMINI.md (en particulier la section « Relais »). Joue exactement le rôle décrit dans .claude/agents/$EXEC.md, avec le cadrage .agents/prompts/$EXEC.md, SAUF toute opération git (ni add, ni commit, ni checkout, ni branch, ni stash) : relais.sh et Claude Code s'en chargent. La branche ticket/$ID est déjà sélectionnée.
2. Lis le ticket $TICKET en entier, en particulier son « Journal de relais » ($(py ticket-journal "$TICKET") cases cochées). Lis ensuite .relais/etat.json et .relais/$ID-diff.patch : diff des fichiers suivis depuis « $BASE_DIFF ». Fichiers du ticket modifiés ou nouveaux dans le dossier de travail : $(liste="$(py perimetre "$TICKET" dedans | tr '\n' ' ')"; echo "${liste:-aucun}").
3. Reprends à la PREMIÈRE case non cochée du Journal de relais. Si un fichier a été laissé incomplet par le moteur précédent, termine-le ou réécris-le proprement. Coche chaque case dès qu'elle est finie et mets à jour la ligne « Dernier moteur : $1 | Heure : HH:MM | En cours : étape N ».
4. Ne modifie que les fichiers du champ « fichiers » du ticket, plus le ticket lui-même (cases, Notes du développeur, statut). Si un autre fichier est indispensable, écris-le dans les Notes du développeur et arrête-toi.
5. Tu ne peux lancer QUE ces commandes : npm run test:cible (pendant le travail, tests choisis d'après les fichiers modifiés), npm test (obligatoire à la fin), npm run lint, npm run data, npm run build. Toute autre commande (grep, node, git, npm install…) est refusée et arrête ta session : vérifie avec tes outils de lecture.
6. Ne coche JAMAIS un critère d'acceptation que tu n'as pas pu vérifier toi-même (navigateur, serveur, capture, commande non autorisée) : laisse la case vide et écris dans les notes ce qu'il reste à vérifier.
7. À la fin du ticket : remplis « Notes du développeur » (quel moteur a fait quelles étapes, fichiers touchés, commandes lancées et résultat exact, points d'attention), lance npm test (et npm run data si le ticket touche du contenu), passe « statut: » à review, puis arrête-toi.
EOF
}

# ---------------------------------------------------------------------------
# Paliers agy
for M in $CASCADE; do
  MODELE="$(modele_de "$M")"
  echo
  echo "== $M ($MODELE)"
  if [ $DRY = 1 ]; then etat_m="$(py etat-actif "$ETAT" "$M" --lecture-seule)"; else etat_m="$(py etat-actif "$ETAT" "$M")"; fi
  if [ "$etat_m" != "actif" ]; then
    if [ $FORCE = 1 ]; then echo "  $etat_m — ignoré (--force)"
    else echo "  $etat_m → moteur suivant"; journal "$ID $M sauté : $etat_m"; continue; fi
  fi
  if [ -n "$USAGE_AGY" ]; then
    rest="$(py usage-restant "$M" "$USAGE_AGY")"
  else
    rest="inconnu"
  fi
  if [ "$rest" = "inconnu" ]; then
    echo "  quota Antigravity : inconnu (agy usage indisponible)"
  else
    echo "  quota Antigravity : ${rest#* }"
    pct="${rest%% *}"
    if [ "${pct%%.*}" -lt "$SEUIL_AGY" ] && [ $FORCE = 0 ]; then
      echo "  moins de $SEUIL_AGY % restant → moteur suivant (sans mise en pause)"
      journal "$ID $M sauté : quota agy ${pct} % restant"
      continue
    fi
  fi

  if [ $DRY = 1 ]; then
    BASE_DIFF="(calculé au lancement)"
    echo "  commande : $AGY --model \"$MODELE\" --mode accept-edits --settings .agents/agy-settings.json --print-timeout $DELAI -p \"<prompt de reprise>\""
    echo "  prompt de reprise :"
    prompt_reprise "$M" "$MODELE" | sed 's/^/    | /'
    continue
  fi

  preparer_diff
  SORTIE="$DIR/$ID-$M-$(date +%Y%m%d-%H%M%S).log"
  py etat-dernier "$ETAT" "$ID" "$M" en_cours
  journal "$ID $M début ($MODELE), sortie : $SORTIE"
  "$AGY" --model "$MODELE" --mode accept-edits --settings .agents/agy-settings.json \
    --print-timeout "$DELAI" -p "$(prompt_reprise "$M" "$MODELE")" 2>&1 | tee "$SORTIE"
  code=${PIPESTATUS[0]}
  STATUT="$(py ticket-champ "$TICKET" statut)"
  quota=0
  tail -n 30 "$SORTIE" | grep -Eiq "$MOTIF_QUOTA" && quota=1
  echo
  echo "== $M terminé : code $code, statut du ticket « $STATUT », motif de quota : $([ $quota = 1 ] && echo oui || echo non)"

  if [ "$code" -eq 0 ] && { [ $quota = 0 ] || [ "$STATUT" = "review" ]; }; then
    commit_wip "wip($ID): fin $M"
    py etat-dernier "$ETAT" "$ID" "$M" fin
    CASES="$(py ticket-journal "$TICKET")"
    HORS="$(py perimetre "$TICKET" dehors)"
    journal "$ID $M FIN (Journal $CASES, statut $STATUT)"
    [ -n "$HORS" ] && echo "HORS_PERIMETRE (non commités, à examiner) : $(echo $HORS)"
    case "$CASES" in
      */*) [ "${CASES%/*}" = "${CASES#*/}" ] || echo "ATTENTION : Journal de relais incomplet ($CASES) : $M a rendu la main avant la fin." ;;
    esac
    echo "FIN:$M"
    exit 0
  fi

  if [ $quota = 1 ]; then raison="quota ou limite atteinte (code $code)"; pool=1
  else raison="échec (code $code)"; pool=0; fi
  py ticket-moteur "$TICKET" "$M (arrêt : $raison)"
  commit_wip "wip($ID): relais apres $M"
  cibles="$(py etat-pause "$ETAT" "$M" "" "$raison" "$pool")"
  py etat-dernier "$ETAT" "$ID" "$M" "$([ $quota = 1 ] && echo quota || echo echec)"
  journal "$ID $M ARRÊT : $raison → pause de $cibles (reprise à fixer par l'utilisateur)"
  echo "PAUSE:$cibles ($raison) — demander à l'utilisateur quand les réactiver (scripts/relais.sh --pause <moteur> <date> ou --resume <moteur>)."
done

# ---------------------------------------------------------------------------
# Palier 3 : Claude Code (lancé par le chef de projet, jamais par ce script)
echo
echo "== Claude Code (agent $EXEC, modèle $CLAUDE_MODELE)"
decision="$(py quota-claude "$QUOTA" "$AGE_MAX" "$SEUIL_CLAUDE")"
echo "  quota : ${decision#* }"
[ $DRY = 1 ] && echo "  (simulation : décision qui serait rendue ci-dessous)"
case "$decision" in
  STOP*)    [ $DRY = 0 ] && journal "$ID STOP_QUOTA_CLAUDE_85 (${decision#* })"; echo "STOP_QUOTA_CLAUDE_85"; [ $DRY = 1 ] && exit 0; exit 11 ;;
  CONFIRM*) [ $DRY = 0 ] && journal "$ID CONFIRM_QUOTA_CLAUDE (${decision#* })"; echo "CONFIRM_QUOTA_CLAUDE"; [ $DRY = 1 ] && exit 0; exit 12 ;;
  *)        [ $DRY = 0 ] && journal "$ID FALLBACK_CLAUDE:$CLAUDE_MODELE"; echo "FALLBACK_CLAUDE:$CLAUDE_MODELE"; [ $DRY = 1 ] && exit 0; exit 10 ;;
esac
