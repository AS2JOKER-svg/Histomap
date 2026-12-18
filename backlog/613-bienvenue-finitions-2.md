---
id: 613
titre: Bienvenue — finitions après le 024 (liste coupée, fils coupés, focus et « Continuer » grisé en sombre)
statut: idee
executant: dev-front
complexite: standard
ux: oui
contenu: non
taille: S
phase: 1
fichiers: [front/src/pages/BienvenuePage.jsx]
---
## Contexte
Points mineurs du test UX du ticket 024 (sprint 004, `docs/audit/ux-2026-12-18-ticket-024.md`) et remarque du testeur :
- 360 × 640, étape 0 : la zone d'action collante coupe la liste « 1 / 2 / 3 » et ne laisse voir que « 1 » (on croit à un bug). Piste : fondu en haut de la zone collante, ou liste plus compacte.
- 360 × 640, étape 1 : la 4e rangée de fils rouges est coupée net, sans fondu ni indice de défilement.
- Le focus clavier sur un fil rouge ressemble à l'état « choisi » (anneau proche de l'anneau de sélection).
- « Continuer » grisé peu lisible en thème sombre (contraste estimé à 1,8 : 1).
- Un fil choisi ne peut pas être désélectionné (comportement d'avant le 024) : « Choisir plus tard » ne revient pas.
- Cosmétique : grand vide à 1440 × 900 entre la grille et le bouton (préexistant) ; texte de la carte coupé en pleine ligne par la zone collante.
## Spec (à compléter au cadrage)
## Critères d'acceptation
## Notes du développeur
## Notes du testeur
