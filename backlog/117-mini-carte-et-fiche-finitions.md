---
id: 117
titre: Mini-carte et onglets de la fiche — finitions après le 113
statut: idee
executant: dev-front
complexite: standard
ux: oui
contenu: non
taille: S
phase: 3
fichiers: []
---
## Contexte
Points présents avant le ticket 113 (`docs/audit/ux-2026-12-24-ticket-113.md`) et remarque du testeur :
- Mini-carte (fiche, carte de révision) cadrée trop serré : pour le Songhaï, ni côte ni fleuve, un débutant ne peut pas situer l'empire. Piste : le plafond de zoom du 111 (`K_SALLE`, `WorldMap.jsx`).
- Fiche à 390 et 360 px : l'onglet actif « Carte » reste hors de l'écran dans la barre d'onglets (voir 612).
- Carte du monde sur téléphone : les marqueurs de conflit cachent les petits pays d'Europe.
- `front/sw/sw.js` : une panne du nettoyage des cartes corrigées sauterait `clients.claim` (risque très faible) ; un `.catch()` suffit.
## Spec (à compléter au cadrage)
## Critères d'acceptation
## Notes du développeur
## Notes du testeur
