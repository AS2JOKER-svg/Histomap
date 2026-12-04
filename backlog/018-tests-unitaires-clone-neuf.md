---
id: 018
titre: npm test sur un clone neuf — compiler le contenu avant les tests unitaires (CI rouge)
statut: review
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
- [x] `node -p "require('./front/package.json').scripts['pretest:unit']"` (racine) → `npm run content`.
- [x] `git diff main --numstat` → `front/package.json` : `1	0` (et le ticket).
- [x] Clone neuf (chef de projet) : `git clone <dépôt> <tmp> && cd <tmp>/front && npm ci && PW_CHROMIUM=1 npm test` → code 0.
- [x] `npm test` vert depuis la racine.
- [ ] Après le push : run GitHub Actions avec « Vérification complète » et « Déploiement sur GitHub Pages » en `success`.

## Notes du développeur
- **Fichier modifié** : `front/package.json` — ajout de la ligne `"pretest:unit": "npm run content",` dans `scripts`, juste avant `"test:unit"` (même indentation, +1/-0 ligne).
- **Commande lancée** : `npm test` (depuis la racine) → **code 0** (1m36s) :
  - `lint` : 0 erreur (21 warnings préexistants).
  - `pretest:unit` → `npm run content` : OK (`5 époques, 214 civilisations (31 lignées), 811 fiches liées, 356 guerres, 5 dossier(s) de guerre, 4908 entrées de recherche`, `214 chapitres rédigés indexés`).
  - `test:unit` : 76 tests réussis.
  - `test:e2e` (`prebuild` / `npm run data` + `vite build` + `playwright test`) : build OK (17.74s), 5/5 tests Playwright réussis (39.8s).
- **Points d'attention** : les vérifications par `node -p`, `git diff main --numstat`, le test sur clone neuf et la vérification du run GitHub Actions après push n'ont pas été lancés ici (seules les commandes `npm test`, `npm run lint`, `npm run data`, `npm run build` étaient autorisées) et restent à vérifier côté chef de projet / CI.

- **Chef de projet (04/12/2026)** : travail d'`agy` (`gemini-4-neon-high`) conforme (1 ligne). Clone neuf de `ticket/018` (`git clone` + `npm ci` + `PW_CHROMIUM=1 npm test`) : contenu compilé par `pretest:unit`, 76 tests réussis, build OK ; e2e 1er passage 3/5 (Atlas et Guerres > 10 s d'attente, charge machine ≈ 26, tests à 23-27 s au lieu de 4 s : idée 017), relancés aussitôt dans le même clone → 5/5 en 12 s. `npm test` local (racine) → code 0. Dernier critère (run GitHub Actions vert) : après le push.

## Notes du testeur
