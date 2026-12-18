---
id: 612
titre: Cibles à 44 px, suite (curseur d'année, frise, batailles superposées, phases de guerre)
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
Remarques non bloquantes du ticket 608 (sprint 004, 18/12/2026) : testeur (Notes du testeur du 608) et testeur UX (`docs/audit/ux-2026-12-18-ticket-608.md`, m1, m7 et liste « hors ticket »).
- Carte des dossiers de guerre : rien n'indique qu'un point cache une 2e bataille (Orléans/Patay, Eylau/Friedland, Essling/Wagram) ; Eylau et Essling restent difficiles à toucher au doigt (les puces « batailles » de 44 px les ouvrent). Piste : une phrase ou un badge « 2 » sur le point, ou un toucher qui propose les deux batailles.
- Ulm et Austerlitz : zones de 41,6 px à 360 px (plafonnées par la distance entre elles).
- Boutons de phase du dossier de guerre : 29 px de large à 360 px (44 de haut).
- Hors du tableau du 608 : curseur d'année de la carte (32 px, voir aussi 607), « Voir sur la carte » d'`EpochPage.jsx` (32 px), barres de civilisation de la frise (40 px), flèches « La suite » (24 × 24), étiquettes d'époque de la carte à 1440 px, lien de crédit « historical-basemaps ».
- Fiche : le toast masque les onglets ; onglets coupés à droite sans indice de défilement.
- Contraste : pastille numérotée de `RevisionCard.jsx` (~l. 161) sur `solidBg` avec une opacité de 0,8 à 1 (contraste possiblement sous 4,5 : 1) ; passer sur `fondCarteSalle` ou retirer l'opacité.
## Spec (à compléter au cadrage)
## Critères d'acceptation
## Notes du développeur
## Notes du testeur
