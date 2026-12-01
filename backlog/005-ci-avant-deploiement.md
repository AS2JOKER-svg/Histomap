---
id: 005
titre: Vérifier le code avant chaque mise en ligne (lint dans le déploiement GitHub)
statut: idee
executant: dev-moteur
ux: non
contenu: non
taille: S
phase: 0
fichiers: [.github/workflows/deploy.yml]
---
## Contexte
Demandé par l'utilisateur au cadrage du sprint 000 (01/12/2026) : aujourd'hui chaque push sur `main` met le site en ligne. Le workflow `.github/workflows/deploy.yml` lance déjà `npm run data` (qui inclut les tests unitaires via `validate`) puis `npm run build`, mais pas le lint ni les tests de bout en bout. À faire après : 001, 002, 003.

## Spec (à compléter au cadrage)
- Ajouter `npm run lint` avant la compilation ; une erreur bloque le déploiement.
- À trancher : lancer aussi les tests e2e en CI (`PW_CHROMIUM=1`, installation du Chromium de Playwright, +1 à 2 min par déploiement) ou non.
- Corriger au passage l'en-tête de `front/playwright.config.js` (« Construire l'app avant : `npm run build` » : c'est désormais fait par `test:e2e`, remarque du testeur sur 003) ; ajouter ce fichier au champ `fichiers`.
- Hors périmètre : protection de branche GitHub, tests sur les branches `ticket/*`.

## Critères d'acceptation
- [ ] (à écrire au cadrage)

## Notes du développeur

## Notes du testeur
