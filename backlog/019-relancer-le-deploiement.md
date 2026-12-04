---
id: 019
titre: Pouvoir relancer le déploiement sans pousser de commit (`workflow_dispatch`)
statut: idee
executant: agy
ux: non
contenu: non
taille: S
phase: 0
fichiers: [.github/workflows/deploy.yml]
---
## Contexte
Sprint 001 (04/12/2026) : le déploiement GitHub Pages a échoué côté GitHub (« No artifacts named "github-pages" were found »), et le « Re-run failed jobs » ne peut pas réussir (« Multiple artifacts named "github-pages"… count is 2 »). Seul un run neuf marche ; il a fallu pousser un commit. Modèle visé : `gemini-4-neon-high` (repli : `dev-moteur`).

## Spec (à compléter au cadrage)
- Ajouter `workflow_dispatch:` sous `on:` dans `.github/workflows/deploy.yml` (bouton « Run workflow » dans l'onglet Actions, run neuf sur `main`). Rien d'autre.
- Documenter dans `CLAUDE.md` (pilotage) : en cas d'échec du déploiement avec artéfact présent, « Run workflow » plutôt que « Re-run ».

## Critères d'acceptation
- [ ] `npx --yes @action-validator/cli@0.6.0 .github/workflows/deploy.yml` → 0.
- [ ] (à compléter au cadrage)

## Notes du développeur

## Notes du testeur
