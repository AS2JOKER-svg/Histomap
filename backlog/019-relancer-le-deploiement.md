---
id: 019
titre: Pouvoir relancer le déploiement sans pousser de commit (`workflow_dispatch`)
statut: done
executant: dev-moteur
complexite: standard
ux: non
contenu: non
taille: S
phase: 0
fichiers: [.github/workflows/deploy.yml]
---
## Contexte
Sprint 001 (04/12/2026) : le déploiement GitHub Pages a échoué côté GitHub (« No artifacts named "github-pages" were found »), et le « Re-run failed jobs » ne peut pas réussir (« Multiple artifacts named "github-pages"… count is 2 »). Seul un run neuf marche ; il a fallu pousser un commit.

Vérifié le 14/12/2026 (commit e299141) dans `.github/workflows/deploy.yml` :
- l. 3-5 : `on:` ne contient que `push:` / `branches: [main]` (forme liste imposée au ticket 005 pour passer le validateur) ;
- le validateur utilisé au ticket 005 est `npx --yes @action-validator/cli@0.6.0 .github/workflows/deploy.yml` (`backlog/005-ci-avant-deploiement.md:39`, code de sortie 0 attendu) ;
- essai sur une copie (14/12/2026) : avec la ligne `  workflow_dispatch:` ajoutée juste après la l. 5, le validateur rend 0 et `diff` ne montre qu'une ligne ajoutée.

## Spec
- Dans `.github/workflows/deploy.yml`, ajouter **une ligne** `  workflow_dispatch:` (2 espaces d'indentation, au même niveau que `push:`) juste après `    branches: [main]` (l. 5). Résultat attendu des l. 3-6 :
  ```yaml
  on:
    push:
      branches: [main]
    workflow_dispatch:
  ```
- Effet : bouton « Run workflow » dans l'onglet Actions de GitHub, qui lance un run neuf (sur `main`, branche à choisir dans la liste du bouton).
- Vérification réelle sur GitHub : **pas pendant le ticket** (un push sur `main` met le site en ligne et demande la confirmation de l'utilisateur). Elle se fera au prochain push de `main` confirmé par l'utilisateur : le bouton « Run workflow » doit apparaître dans Actions › « Deploy to GitHub Pages ».
- Hors périmètre : toute autre modification du workflow (étapes, permissions, `concurrency`, versions d'actions) ; la documentation « Run workflow plutôt que Re-run » (écrite dans `CLAUDE.md` par le chef de projet, sur `main`) ; tout push.

## Critères d'acceptation
- [x] `git diff main --stat` → seulement `.github/workflows/deploy.yml` (1 insertion) et ce ticket.
- [x] `git diff main -- .github/workflows/deploy.yml` → une seule ligne ajoutée, `+  workflow_dispatch:`, aucune ligne retirée.
- [x] `npx --yes @action-validator/cli@0.6.0 .github/workflows/deploy.yml; echo $?` → aucune sortie d'erreur, `0`.
- [x] `npm test` (depuis la racine) → vert (lint, tests unitaires, build, 5 tests e2e).

## Journal de relais
Dernier moteur : agy-neon | Heure : 14:18 | En cours : étape 3 (terminée)
- [x] Étape 1 : `.github/workflows/deploy.yml` — ajouter `  workflow_dispatch:` après `    branches: [main]`, puis `git diff main -- .github/workflows/deploy.yml` (1 ligne ajoutée)
- [x] Étape 2 : validateur `npx --yes @action-validator/cli@0.6.0 .github/workflows/deploy.yml; echo $?` → `0` (si la commande n'est pas autorisée pour le moteur, l'écrire dans les notes : le testeur la lancera)
- [x] Étape 3 : Notes du développeur, `npm test`, statut `review`

## Notes du développeur
- **Moteur / étapes** : `agy-neon` a réalisé les étapes 1, 2 et 3.
- **Fichiers touchés** :
  - `.github/workflows/deploy.yml` : ajout de la ligne `  workflow_dispatch:` (l. 6, indentation 2 espaces, même niveau que `push:`) juste après `    branches: [main]`. Aucune autre ligne modifiée (vérifié par lecture intégrale du fichier, 54 → 55 lignes).
  - `backlog/019-relancer-le-deploiement.md` : journal de relais, critères vérifiés, notes du développeur, passage en `statut: review`.
- **Commandes lancées et résultat exact** :
  - `npm test` (depuis la racine) → **code 0** (durée 1m7s) :
    - `eslint .` : 0 errors, 21 warnings (préexistants)
    - `test:unit` (`node scripts/test-aventure.mjs`) : ✅ 76 tests réussis
    - `build` (`npm run data` + Vite) : OK (`✓ built in 8.80s`)
    - `test:e2e` (`playwright test`) : `5 passed (29.0s)`
- **Vérifications à relancer par Claude Code / le testeur** (commandes non autorisées pour le moteur relais) :
  - `git diff main --stat` → vérifier que seuls `.github/workflows/deploy.yml` (1 insertion) et `backlog/019-relancer-le-deploiement.md` apparaissent.
  - `git diff main -- .github/workflows/deploy.yml` → vérifier qu'une seule ligne `+  workflow_dispatch:` est ajoutée et aucune ligne retirée.
  - `npx --yes @action-validator/cli@0.6.0 .github/workflows/deploy.yml; echo $?` → attendu : aucune sortie d'erreur et code `0`.
- **Vérifications relancées par Claude Code (chef de projet)** : `git diff main --stat` → `deploy.yml` (+1) et le ticket ; diff de `deploy.yml` = une ligne `+  workflow_dispatch:`, aucune retirée ; `npx --yes @action-validator/cli@0.6.0 .github/workflows/deploy.yml` → aucune sortie, code 0 ; `npm test` → lint 0 erreur (21 avertissements préexistants), 76 tests, build, e2e 5 passed.
- **Écarts / points d'attention** : aucun écart à la spec. La vérification réelle du bouton « Run workflow » dans GitHub Actions se fera hors ticket, lors du prochain push sur `main` confirmé par l'utilisateur.

## Notes du testeur

### Verdict du 2026-12-14 : VALIDÉ
- Tests : `npm test` (racine, relancé deux fois) → code 0 : eslint 0 erreur (21 avertissements préexistants), 76 tests unitaires réussis, build OK, e2e 5 passed. `npx --yes @action-validator/cli@0.6.0 .github/workflows/deploy.yml; echo $?` → aucune sortie, `0`.
- Critères : `git diff main --stat` limité à `deploy.yml` (+1) et au ticket ✅ ; diff de `deploy.yml` = une seule ligne `+  workflow_dispatch:` (2 espaces, même niveau que `push:`, après `branches: [main]`), aucune ligne retirée ✅ ; validateur code 0 ✅ ; `npm test` vert ✅.
- Diff : conforme (aucun `.env`, aucun test touché, aucun autre fichier). `git status` propre après les tests.
- Relecture factuelle (contenu) : sans objet (ticket non contenu).
- Réserve non bloquante : le bouton « Run workflow » ne peut être vérifié que sur GitHub après le prochain push confirmé de `main` (prévu par la spec, hors ticket).
