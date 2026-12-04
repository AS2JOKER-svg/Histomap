---
id: 018
titre: npm test sur un clone neuf — compiler le contenu avant les tests unitaires (CI rouge)
statut: ready
executant: agy
ux: non
contenu: non
taille: S
phase: 0
fichiers: [front/package.json]
---
## Contexte
Modèle : `gemini-4-neon-high` (repli : `dev-moteur`).

Premier push après le sprint 001 (04/12/2026, commit 2b42b6a, run GitHub Actions 47365004882) : l'étape « Vérification complète » échoue, le déploiement est sauté (le site reste sur la version précédente). Reproduit par le chef de projet dans un clone neuf (`git clone` + `npm ci` + `PW_CHROMIUM=1 npm test`) : `Error [ERR_MODULE_NOT_FOUND]: Cannot find module '…/front/src/data/revision/index.js' imported from …/front/scripts/test-aventure.mjs`. Cause : `npm test` = `lint` → `test:unit` → `test:e2e` ; `test:unit` lit le contenu généré (`src/data/`, ignoré par git), qui n'est compilé que par `npm run content` (via `predev`, `data`, `prebuild`). En local il existait déjà ; avant le ticket 005, la CI lançait `npm run data` en premier.
Correctif vérifié dans le clone neuf : ajouter `"pretest:unit": "npm run content"` → `npm test` code 0 (76 tests, e2e 5/5).

## Spec
1. `front/package.json`, objet `scripts` : ajouter `"pretest:unit": "npm run content",` juste avant la ligne `"test:unit": …` (même indentation). Rien d'autre.
- Effet : `npm test` et `npm run test:unit` compilent toujours le contenu avant les tests unitaires (quelques secondes de plus) ; `npm run validate` / `data` / `build` inchangés.
- Hors périmètre : réordonner `npm test`, toucher au workflow.

## Critères d'acceptation
- [ ] `node -p "require('./front/package.json').scripts['pretest:unit']"` (racine) → `npm run content`.
- [ ] `git diff main --numstat` → `front/package.json` : `1	0` (et le ticket).
- [ ] Clone neuf (chef de projet) : `git clone <dépôt> <tmp> && cd <tmp>/front && npm ci && PW_CHROMIUM=1 npm test` → code 0.
- [ ] `npm test` vert depuis la racine.
- [ ] Après le push : run GitHub Actions avec « Vérification complète » et « Déploiement sur GitHub Pages » en `success`.

## Notes du développeur

## Notes du testeur
