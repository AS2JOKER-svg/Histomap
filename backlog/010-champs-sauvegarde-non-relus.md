---
id: 010
titre: Champs sauvegardés jamais relus (last, lastFiche, startedAt, days) : garder ou retirer
statut: idee
executant: dev-moteur
ux: non
contenu: non
taille: M
phase: 0
fichiers: [front/src/store/progress.js, front/src/pages/MapPage.jsx, front/src/pages/EpochPage.jsx, front/src/pages/CivilizationPage.jsx, front/scripts/test-aventure.mjs]
---
## Contexte
Issu du ticket 004 (sprint 000, 01/12/2026). Ligne D du §10 de `docs/audit/code-mort.md` (§4). **Décision produit d'abord** (l'utilisateur) : ces champs peuvent servir plus tard (statistiques du profil, « reprendre où j'en étais »). Si on les retire : `VERSION` 6 + migration testée (principe n° 4), les migrations v1 à v4 lisent toujours `days` dans l'ancienne sauvegarde. Risque moyen : sauvegarde des joueurs.

## Spec (à compléter au cadrage)

## Critères d'acceptation
- [ ] `npm test` vert depuis la racine.
- [ ] (à compléter au cadrage)

## Notes du développeur

## Notes du testeur
