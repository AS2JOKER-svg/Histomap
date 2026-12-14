#!/bin/bash
# scripts/statusline-quota.sh — ligne de statut de Claude Code (« statusLine » de .claude/settings.json).
# Lit le JSON envoyé par Claude Code sur stdin, écrit .relais/quota-claude.json (lu par scripts/relais.sh)
# et affiche une ligne courte. Champs utilisés (schéma de Claude Code 2.1.x) :
#   rate_limits.five_hour.used_percentage / resets_at (secondes epoch), rate_limits.seven_day.*
# rate_limits n'existe qu'après la première réponse de l'API : sans lui, le relevé précédent est gardé
# (scripts/relais.sh le juge trop ancien au bout de 30 min).

RACINE="$(cd "$(dirname "$0")/.." && pwd)"
ENTREE="$(cat)" RACINE="$RACINE" python3 - <<'PY' 2>/dev/null || echo "Claude 5h : ? | Relais : statut illisible"
import datetime, json, os

racine = os.environ["RACINE"]
dossier = os.path.join(racine, ".relais")
try:
    donnees = json.loads(os.environ.get("ENTREE") or "{}")
except ValueError:
    donnees = {}
rl = donnees.get("rate_limits") or {}
fh, sd = rl.get("five_hour") or {}, rl.get("seven_day") or {}

def date_locale(epoch):
    if not isinstance(epoch, (int, float)):
        return None
    return datetime.datetime.fromtimestamp(epoch).astimezone().replace(microsecond=0).isoformat()

def pct(v):
    return f"{v:.0f} %" if isinstance(v, (int, float)) else "?"

if isinstance(fh.get("used_percentage"), (int, float)):
    os.makedirs(dossier, exist_ok=True)
    releve = {
        "updated_at": datetime.datetime.now().astimezone().replace(microsecond=0).isoformat(),
        "five_hour_used": fh.get("used_percentage"),
        "five_hour_resets_at": date_locale(fh.get("resets_at")),
        "seven_day_used": sd.get("used_percentage"),
        "seven_day_resets_at": date_locale(sd.get("resets_at")),
        "source": "statusLine",
    }
    chemin = os.path.join(dossier, "quota-claude.json")
    with open(chemin + ".tmp", "w", encoding="utf-8") as f:
        json.dump(releve, f, ensure_ascii=False, indent=2)
        f.write("\n")
    os.replace(chemin + ".tmp", chemin)

pauses = []
try:
    with open(os.path.join(dossier, "etat.json"), encoding="utf-8") as f:
        etat = json.load(f)
    pauses = [m for m, e in (etat.get("moteurs") or {}).items() if isinstance(e, dict) and e.get("en_pause")]
except (OSError, ValueError, AttributeError):
    pass
relais = "en pause : " + ", ".join(pauses) if pauses else "actif"
print(f"Claude 5h : {pct(fh.get('used_percentage'))} · 7j : {pct(sd.get('used_percentage'))} | Relais {relais}")
PY
