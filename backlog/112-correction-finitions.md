---
id: 112
titre: Correction d'une question — finitions après le 101 (quiz express, énoncé, titres longs)
statut: idee
executant: dev-front
complexite: standard
ux: oui
contenu: non
taille: S
phase: 1
fichiers: []
---
## Contexte
Remarques non bloquantes du ticket 101 (sprint 005, 24/12/2026 ; Notes du testeur et `docs/audit/ux-2026-12-24-ticket-101.md`) :
- **Quiz express** (défaut présent avant le 101) : à 360 px de large, la page se déroule jusqu'à « Question suivante » et la bonne réponse peut sortir par le haut. La zone des réponses n'y défile pas : il faudrait déplacer la page.
- n1 : à 360 × 640, bonne réponse en D sur deux lignes avec une longue explication : l'énoncé sort par le haut (on peut remonter).
- Titres de carte longs sur le bouton : 12 sur 2 978 seraient coupés par « … » à 360 px (le nom accessible reste entier).
- Feuille « Revoir la carte » : la poignée suggère un glissé qui ne ferme pas ; contenu coupé net au-dessus de « Fermer » (un fondu l'indiquerait mieux).
- Énoncés : guillemet « « » seul en fin de ligne, coupure « a- / t-elle » (voir 016).
- Tests e2e : `repondre()` cherche « Valider l’ordre » avec une apostrophe typographique, le bouton a une apostrophe droite ; un parcours qui tomberait sur une question d'ordre échouerait.
## Spec (à compléter au cadrage)
## Critères d'acceptation
## Notes du développeur
## Notes du testeur
