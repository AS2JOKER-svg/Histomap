---
id: 608
titre: Accessibilité : cibles tactiles à 44 px partout, contraste des cartes de salle
statut: idee
executant: dev-front
complexite: standard
ux: oui
contenu: non
taille: M
phase: 1
fichiers: []
---
## Contexte
Audit UX complet du 18/12/2026 (`docs/audit/ux-2026-12-18.md`, M4, m8, piste 4). Principe 5 de `CLAUDE.md` (boutons ≥ 44 px) non respecté sur des commandes de navigation : onglets des fiches (40 px), onglets des dossiers de guerre (36), filtres d'époque de Guerres (36), filtres continent et zoom de la frise (36 à 40), commandes de la carte (40 × 40), puces de civilisations (40), boutons d'année des cartes de salle (36), fil d'Ariane des fiches (28), « Voir le territoire dans le temps » (20), liens dans le texte (21-24), logo (36, déjà relevé au 602), menu PC (36), marqueur de bataille (11 × 11). Piste : zone tactile élargie (padding ou pseudo-élément) sans changer le dessin ; priorité aux onglets, filtres et commandes de carte. Contraste : texte blanc des cartes de salle à 4,52 : 1 au plus bas (Scandinavie), limite AA pour les textes de 12 px ; à re-mesurer sur les 214 teintes (un test qui parcourt toutes les salles serait dans l'esprit des règles de tests). Fichiers exacts à relever au cadrage.
## Spec (à compléter au cadrage)
## Critères d'acceptation
## Notes du développeur
## Notes du testeur
