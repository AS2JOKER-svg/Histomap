---
id: 009
titre: Déclarer d3-transition dans les dépendances
statut: done
executant: agy
ux: non
contenu: non
taille: S
phase: 0
fichiers: [front/package.json, front/package-lock.json]
---
## Contexte
Modèle : `gemini-4-neon-high` (repli : `dev-moteur`).

Issu du ticket 004 (sprint 000, 01/12/2026), ligne C du §10 de `docs/audit/code-mort.md` (§8). Revérifié le 04/12/2026 (commit b64d7c6) : `front/src/components/map/WorldMap.jsx:5` fait `import 'd3-transition'` (active `selection.transition()` pour les zooms animés) ; le paquet n'est présent que comme dépendance transitive de `d3-zoom` (`front/package-lock.json:3014`, `"d3-transition": "2 - 3"`). Version installée : **3.0.1** (`front/node_modules/d3-transition/package.json` ; `front/package-lock.json:2985-2989`, licence ISC).

Note pour l'exécutant : `agy` ne peut pas lancer `npm install` (absent de `.agents/agy-settings.json`). `agy` modifie seulement `front/package.json` ; **le chef de projet** lance ensuite `npm --prefix front install` pour mettre à jour `front/package-lock.json`, puis les vérifications.

## Spec
1. `front/package.json`, objet `dependencies` : ajouter la ligne `    "d3-transition": "^3.0.1",` juste après `    "d3-selection": "^3.0.0",` (ordre alphabétique ; même indentation de 4 espaces ; rien d'autre ne change).
2. Puis (chef de projet) : `npm --prefix front install` (pas de `npm update`, pas d'autre paquet). Effet attendu sur `front/package-lock.json` : seulement l'ajout de `"d3-transition": "^3.0.1"` dans `packages[""].dependencies` ; l'entrée `node_modules/d3-transition` reste en 3.0.1.

Hors périmètre : mettre à jour une autre dépendance, toucher au code (`WorldMap.jsx` inchangé).

## Critères d'acceptation
- [x] `node -p "require('./front/package.json').dependencies['d3-transition']"` (depuis la racine) → `^3.0.1`.
- [x] `npm --prefix front ls d3-transition` → `d3-transition@3.0.1` au premier niveau (et `deduped` sous `d3-zoom`), sans erreur.
- [x] `git diff main --numstat` → `front/package.json` : `1	0` ; `front/package-lock.json` : `1	0` (ou l'écart exact expliqué dans les notes) ; aucun autre fichier hors du ticket.
- [x] `node -p "require('./front/package-lock.json').packages['node_modules/d3-transition'].version"` → `3.0.1`.
- [x] `npm test` vert depuis la racine.

## Notes du développeur
- **Qui a fait quoi** : `agy` (`gemini-4-neon-high`, 04/12/2026) a ajouté la ligne `"d3-transition": "^3.0.1",` dans `front/package.json` (exactement comme la spec), puis s'est arrêté sans écrire de notes : une commande hors de `.agents/agy-settings.json` a été refusée en mode sans surveillance (« a tool required the "command" permission… auto-denied »). Le chef de projet a ensuite lancé `npm --prefix front install`, les vérifications et `npm test`, et rempli ces notes.
- `node -p "…dependencies['d3-transition']"` → `^3.0.1` ; `npm --prefix front ls d3-transition` → `d3-transition@3.0.1` au premier niveau, `deduped` sous `d3-zoom@3.0.0` ; version dans le lock → `3.0.1`.
- `git diff main --numstat` → `front/package.json 1 0`, `front/package-lock.json 1 0`, et le ticket.
- `npm test` (racine) → code 0 : lint 0 erreur (21 avertissements préexistants), 73 tests, build, e2e 5/5.

## Notes du testeur
### Verdict du 2026-12-04 : VALIDÉ
- Tests : `npm test` (racine) → code 0 : lint 0 erreur (21 avertissements préexistants), 73 tests unitaires réussis, validation 214 chapitres OK, build OK, e2e 5/5 passés.
- Critères : `dependencies['d3-transition']` = `^3.0.1` ✅ ; `npm --prefix front ls d3-transition` → `d3-transition@3.0.1` au premier niveau + `deduped` sous `d3-zoom@3.0.0` ✅ ; `git diff main --numstat` → package.json `1 0`, package-lock.json `1 0` (+ le ticket) ✅ ; version du lock `node_modules/d3-transition` = `3.0.1` ✅ ; `npm test` vert ✅.
- Diff : conforme (ligne ajoutée juste après `d3-selection`, ordre alphabétique, indentation correcte ; lock = seule ligne dans `packages[""].dependencies` ; `WorldMap.jsx` inchangé ; aucun `.env`, aucun test touché). `git status` propre après les tests.
- Relecture factuelle (contenu) : sans objet (ticket non contenu).
- Corrections demandées : aucune.
