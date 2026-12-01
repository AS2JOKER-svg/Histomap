---
id: 009
titre: Déclarer d3-transition dans les dépendances
statut: idee
executant: dev-moteur
ux: non
contenu: non
taille: S
phase: 0
fichiers: [front/package.json, front/package-lock.json]
---
## Contexte
Issu du ticket 004 (sprint 000, 01/12/2026). Ligne C du §10 de `docs/audit/code-mort.md` (§8) : `front/src/components/WorldMap.jsx:5` fait `import 'd3-transition'`, présent seulement comme dépendance transitive de `d3-zoom`. Le déclarer explicitement (même version que celle installée).

## Spec (à compléter au cadrage)

## Critères d'acceptation
- [ ] `npm test` vert depuis la racine.
- [ ] (à compléter au cadrage)

## Notes du développeur

## Notes du testeur
