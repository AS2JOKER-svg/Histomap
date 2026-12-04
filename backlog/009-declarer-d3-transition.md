---
id: 009
titre: Déclarer d3-transition dans les dépendances
statut: ready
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
- [ ] `node -p "require('./front/package.json').dependencies['d3-transition']"` (depuis la racine) → `^3.0.1`.
- [ ] `npm --prefix front ls d3-transition` → `d3-transition@3.0.1` au premier niveau (et `deduped` sous `d3-zoom`), sans erreur.
- [ ] `git diff main --numstat` → `front/package.json` : `1	0` ; `front/package-lock.json` : `1	0` (ou l'écart exact expliqué dans les notes) ; aucun autre fichier hors du ticket.
- [ ] `node -p "require('./front/package-lock.json').packages['node_modules/d3-transition'].version"` → `3.0.1`.
- [ ] `npm test` vert depuis la racine.

## Notes du développeur

## Notes du testeur
