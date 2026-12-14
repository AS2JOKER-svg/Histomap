---
id: 019
titre: Pouvoir relancer le déploiement sans pousser de commit (`workflow_dispatch`)
statut: ready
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
- [ ] `git diff main --stat` → seulement `.github/workflows/deploy.yml` (1 insertion) et ce ticket.
- [ ] `git diff main -- .github/workflows/deploy.yml` → une seule ligne ajoutée, `+  workflow_dispatch:`, aucune ligne retirée.
- [ ] `npx --yes @action-validator/cli@0.6.0 .github/workflows/deploy.yml; echo $?` → aucune sortie d'erreur, `0`.
- [ ] `npm test` (depuis la racine) → vert (lint, tests unitaires, build, 5 tests e2e).

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `.github/workflows/deploy.yml` — ajouter `  workflow_dispatch:` après `    branches: [main]`, puis `git diff main -- .github/workflows/deploy.yml` (1 ligne ajoutée)
- [ ] Étape 2 : validateur `npx --yes @action-validator/cli@0.6.0 .github/workflows/deploy.yml; echo $?` → `0` (si la commande n'est pas autorisée pour le moteur, l'écrire dans les notes : le testeur la lancera)
- [ ] Étape 3 : Notes du développeur, `npm test`, statut `review`

## Notes du développeur

## Notes du testeur
