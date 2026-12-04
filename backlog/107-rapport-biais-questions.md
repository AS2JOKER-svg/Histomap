---
id: 107
titre: Rapport des biais des questions rédigées (npm run biais)
statut: idee
executant: dev-moteur
ux: non
contenu: non
taille: M
phase: 1
fichiers: [front/scripts/rapport-biais.mjs, front/scripts/lib/biais.mjs, front/package.json, package.json, front/scripts/test-aventure.mjs]
---
## Contexte
Mesures du 20/11/2026 sur les 3 672 questions rédigées (`docs/ETAT_DES_LIEUX.md` §5.3) : bonne réponse la plus longue dans 49 % des QCM (25 % attendu), nettement (× 1,3) dans 17 % ; vrai / faux « vrai » à 70 % ; 27 questions dont un mot de la réponse est dans l'énoncé ; une cinquantaine de leurres absurdes ; ≈ 1 % de questions « pourquoi ». Il faut un outil qui mesure et liste, pour guider la passe de correction (ticket 108) et la tenir dans le temps.

Vérifié le 04/12/2026 (commit b64d7c6) :
- Chapitres : `HANDWRITTEN` de `front/src/data/revision/index.js` (généré, 214 chapitres ; `quiz` = questions rédigées `{ id, carte, type: 'mcq' | 'tf' | 'order', prompt, options?, answer?, items? }`). Aucune question ne contient la syntaxe de lien `[[…]]` (vérifié) : pas besoin de la retirer.
- Ordre des salles : `createParcours(JSON.parse(readFileSync(<front/src/data/parcours.json>)))` (`front/src/lib/aventure.js`), `P.ordre` = les 214 salles (tronc puis annexes, monde par monde), `estTronc(P, id)` → 51 salles du tronc. Modèle de lecture : `front/scripts/test-aventure.mjs:58-59`.
- Modèle de rapport : `front/scripts/rapport-questions-cartes.mjs` (99 lignes : `process.argv.slice(2)` pour la salle, `mkdirSync`/`writeFileSync` vers `../reports/`). `front/reports/` est ignoré par git (`.gitignore:36`) : le rapport n'est jamais commité.
- Tests unitaires : `npm test` → `npm run test:unit` → `node scripts/test-aventure.mjs` (`front/package.json`), aussi lancé par `npm run validate` (donc `npm run data` et `npm run build`). Ce fichier n'a pas de bibliothèque de test : fonction locale `test(nom, fn)` (l. 47-56, `assert` de `node:assert/strict`, arrêt au premier échec) ; dernière ligne = `console.log(\`✅ Aventure : ${n} tests réussis …\`)` (l. 1116). Les nouveaux tests s'y ajoutent, juste avant cette ligne ; l'import se met avec les autres en tête (`import { signauxBiais } from './lib/biais.mjs'`).
- Mesures refaites le 04/12/2026 avec les définitions exactes ci-dessous (script jetable) : 3 672 questions, 2 923 QCM (tous à 4 choix), 535 vrai / faux, 214 questions d'ordre ; `plusLongue` 1 436 QCM = **49,1 %** (la bonne réponse **strictement** la plus longue ne fait que 35,2 % : la mesure du 20/11 comptait les égalités) ; `nettementPlusLongue` 513 QCM = **17,6 %** ; « vrai » **372 / 535 = 69,5 %** ; `reponseDansEnonce` **27** (dont `tui-tonga:pays`, `zimbabwe-civilisation:pays`, `nouvelle-france:pays`) ; `leurreSuspect` **26** QCM avec la liste de départ ci-dessous (la « cinquantaine » du 20/11 était une estimation à la main, qui comptait aussi des leurres comme « Des pyramides en verre », non repérables par une liste) ; `pourquoi` **37 = 1,0 %**.

**Propositions de l'historien (sprint 001, 04/12/2026) — à valider par l'utilisateur au cadrage du sprint 002, puis à reporter dans la spec :**
- *Leurres suspects* (testés sur les leurres seulement ; ≈ 45 attrapés au lieu de 26, ≈ 4 faux positifs) :
  - `vide` `/^(personne|rien|aucun|aucune|presque personne|presque rien|jamais)$/` (12, 2 FP : `europe-paleo:adn`, `tui-tonga:fefine` → remplacer ce cas de test par `avars:tributs`, vrai positif) ;
  - `restrictif` `/\buniquement\b|^seulement\b|^(?!une? seule?$).*\bseule?s?$/` (13, ≈ 2 FP : `sahara-pasteurs:pluies`, `chola:langue` ; « Un seul / Une seule » exclus) ;
  - `fantaisie` `/\b(extraterrestres?|chateaux? de sable|licornes?|par magie|pyramides? en verre)\b/` (3, 0 FP) ;
  - `anachronique` : signal seulement si la salle se termine (`end`) **avant** l'année du mot : pétrole 1850, plastique 1900, aluminium 1890, électricité 1880, avion 1905, chemin de fer / train 1830, vapeur 1700, imprimante 1950, football 1860 ; garde-fous (0 aujourd'hui) : téléphone 1880, télévision 1930, ordinateur 1950, internet 1990, voiture / automobile 1890, nucléaire 1940. À vérifier à la main : `nabateens:richesse`, `pount:resines` (bitume antique).
  - Conséquence : signature `signauxBiais(q, { fin })` (`fin` = `end` de la civilisation, via `loadContent()`), signal rendu `{ texte, motif }`.
  - Hors liste : produits américains hors d'Amérique avant 1500 (café, cacao, maïs, chocolat) → règle du guide plutôt que motif.
- *Pourquoi* (37 → 54, 1,5 %) : garder `pourquoi`, `pour quelle raison`, `consequences?`, `causes?`, `role` ; `a quoi sert` → `a quoi serv` ; ajouter `provoquent?|entrainent?|entrainant`, `qu.est-ce qui`, `pouss(e|ent)`, `affaiblit|affaiblissent|favorise|favorisent`, `grace a (quoi|quel)` ; exclure `pour quelle cause` et les « pourquoi … s'appelle / nommé / surnommé / célèbre ». Ne pas ajouter : `permet`, `origine`, `explique`, `grace a` seul.
- Seuils proposés pour le 108 (à trancher) : bonne réponse la plus longue ≤ 35 % par chapitre, aucun `nettementPlusLongue` ; 40-60 % de « vrai » ; au moins 1 « pourquoi » par salle du tronc.
- Exécutant visé : `agy` `gemini-4-carbon-high` (repli : `dev-moteur`).

## Spec
**Préalable au passage en `ready`** : les deux listes marquées « à valider avec l'historien » (leurres suspects, motifs « pourquoi ») sont des listes de départ, mesurées mais non validées ; l'historien les confirme ou les corrige au cadrage (elles ne touchent pas `front/GUIDE_EDITION.md`).

1. `front/scripts/lib/biais.mjs` (module pur, sans lecture de fichier, commentaires en français comme les autres `scripts/lib/`) :
   - `norm(t)` : `String(t ?? '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').trim()` ; `mots(t)` : `norm(t).match(/\p{L}+/gu) ?? []`.
   - `export function signauxBiais(q)` → `{ plusLongue, nettementPlusLongue, reponseDansEnonce, leurreSuspect, pourquoi }` :
     - `plusLongue` (QCM seulement, sinon `false`) : la bonne réponse `q.options[q.answer]` a une longueur (`.length`) **supérieure ou égale** à celle de chaque leurre (égalité comprise, comme la mesure du 20/11) ;
     - `nettementPlusLongue` (QCM) : longueur de la bonne réponse ≥ 1,3 × la longueur du plus long leurre ;
     - `reponseDansEnonce` (QCM) : un mot de `mots(bonne réponse)` de 5 lettres ou plus est dans `mots(q.prompt)` et dans aucun `mots(leurre)` ;
     - `leurreSuspect` (QCM) : le texte du premier leurre (dans l'ordre de `q.options`) dont `norm(leurre)` répond à l'un des motifs de `LEURRES_SUSPECTS`, sinon `null` ;
     - `pourquoi` (tous types) : `norm(q.prompt)` répond à l'un des motifs de `MOTIFS_POURQUOI`.
   - `export const LEURRES_SUSPECTS` (liste de départ, **à valider avec l'historien**, chaque motif commenté) : `/^(personne|rien|aucun|aucune|presque personne|presque rien|jamais)$/` (leurre « vide ») ; `/\buniquement$|^seulement\b/` (leurre restrictif) ; `/\b(telephone|avion|internet|football|television|ordinateur|voiture|electricite)s?\b/` (objet moderne ; donne des faux positifs dans les salles contemporaines, ex. `cuba:missiles`, `union-europeenne:ceca` : à noter dans le commentaire).
   - `export const MOTIFS_POURQUOI` (liste de départ, **à valider avec l'historien**) : `/\bpourquoi\b/`, `/pour quelle raison/`, `/\bconsequences?\b/`, `/\bcauses?\b/`, `/\brole\b/`, `/a quoi sert/`.
2. `front/scripts/rapport-biais.mjs` (en-tête de commentaire comme `rapport-questions-cartes.mjs`, avec l'usage) :
   - lit `HANDWRITTEN` et le parcours ; ordre des salles : celles du tronc (`P.ordre` filtré par `estTronc`), puis les autres (`P.ordre`), puis, par sécurité, les chapitres absents de `P.ordre` (aucun aujourd'hui) ;
   - **sans argument** : écrit `front/reports/biais-questions.md` (`mkdirSync(…, { recursive: true })`) puis affiche `→ reports/biais-questions.md` :
     - section « Totaux » : nombre de questions, de QCM, de vrai / faux, d'ordre ; `plusLongue` et `nettementPlusLongue` (nombre et % des QCM, une décimale) ; vrai / faux « vrai » (nombre / total et %) ; `reponseDansEnonce` (nombre) ; `leurreSuspect` (nombre) ; `pourquoi` (nombre et % de toutes les questions) ;
     - puis une section par salle **qui a au moins une question signalée** (signalée = `nettementPlusLongue` ou `reponseDansEnonce` ou `leurreSuspect` non nul ; `plusLongue` seul ne suffit pas), titre `## <civId>` suivi de « (tronc) » ou « (annexe) », puis une ligne par question : `` `civId:id` `` — signaux levés — énoncé — choix séparés par « / », bonne réponse en gras ;
   - **avec un argument** `<civId>` (`npm run biais -- carthage`) : n'écrit pas le fichier ; affiche dans la console les mêmes totaux et le détail limités à cette salle ; si l'id est inconnu, message d'erreur et code de sortie 1.
3. `front/package.json`, `scripts` : `"biais": "node scripts/rapport-biais.mjs"` (après `"questions-cartes"`). `package.json` (racine), `scripts` : `"biais": "npm --prefix front run biais --"` (après `"questions-cartes"`).
4. `front/scripts/test-aventure.mjs` : import en tête ; tests juste avant la ligne finale `console.log(…)` (l. 1116), sous un titre `// ── Biais des questions rédigées (scripts/lib/biais.mjs) ──`, sur des questions réelles (`HANDWRITTEN['tui-tonga'].quiz.find((q) => q.id === 'pays')`…) et des questions écrites dans le test :
   - `tui-tonga:pays` → `reponseDansEnonce` vrai, `plusLongue` faux ;
   - `carthage:fondateurs` → `plusLongue` vrai, `nettementPlusLongue` faux, `reponseDansEnonce` faux ;
   - `tui-tonga:fefine` → `leurreSuspect` = le leurre « Personne » (texte d'origine) ; `carthage:pays` → `leurreSuspect` nul ;
   - `azteque:soleil` (« Pourquoi les Aztèques… ») → `pourquoi` vrai ; `carthage:pays` → `pourquoi` faux ;
   - une question vrai / faux → tous les signaux QCM faux ou nuls ;
   - totaux sur tous les chapitres : 27 `reponseDansEnonce` (garde-fou : ce test devra être mis à jour par la passe 108, le dire dans un commentaire).
- **Rapport seulement** : aucune alerte dans `npm run data` (elle bloquerait tout le monde) ; le chef de projet créera un ticket `idee` pour transformer les signaux en alertes après la passe 108.
- Hors périmètre : corriger des questions ; toucher `validate-revision.mjs` ou `validate-content.mjs` ; les questions générées (`carte-…`).

## Critères d'acceptation
- [ ] `npm run biais` (depuis la racine) écrit `front/reports/biais-questions.md` ; ses totaux sont ceux du 04/12 (1 436 = 49,1 % et 513 = 17,6 % des 2 923 QCM ; 372 / 535 « vrai » ; 27 ; 26 ; 37), ou l'écart est expliqué dans les notes (chapitre modifié depuis).
- [ ] `grep -c "tui-tonga:pays" front/reports/biais-questions.md` → 1 ou plus ; la section `## tui-tonga` existe.
- [ ] `npm run biais -- carthage` : la sortie ne contient aucun `civId:` autre que `carthage:` (`npm run biais -- carthage | grep -oE "\`[a-z0-9-]+:" | sort -u` → seulement `` `carthage: ``) et `front/reports/biais-questions.md` n'est pas modifié ; `npm run biais -- inconnu; echo $?` → message d'erreur et `1`.
- [ ] Les nouveaux tests sont dans `front/scripts/test-aventure.mjs` (au moins 1 cas positif et 1 négatif par signal) ; le nombre de tests affiché par `npm --prefix front run test:unit` augmente (avant / après dans les notes).
- [ ] `git diff main --stat` → seulement les 5 fichiers du ticket (et le ticket).
- [ ] `npm test` → vert ; `npm run data` → 0 erreur, 0 alerte.

## Notes du développeur

## Notes du testeur
