---
id: 116
titre: Aztèques et Incas absents de la carte de 1492
statut: idee
executant: redacteur
complexite: standard
ux: non
contenu: oui
taille: S
phase: 3
fichiers: []
---
## Contexte
Repéré par le testeur UX du ticket 113 (sprint 005, 24/12/2026), vérifié par le chef de projet ; défaut masqué jusque-là par la carte cassée. En 1492, ni les Aztèques ni les Incas ne sont colorés, alors qu'ils le sont en 1500.
- Aztèques : le territoire existe dans `world_1492.json` sous le nom « Mexihcah (Triple Alliance) », non relié à la fiche `azteque`. Piste : l'ajouter à ses `territories`.
- Incas : aucun « Inca Empire » dans `world_1492.json`, mais un territoire « Quechua » (peuple ou empire ? étendue à vérifier avant de le relier à la fiche `inca`, avec l'historien) ; à approfondir avec `npm run territoires` et `npm run zone`. Ne rien inventer : les tracés viennent de historical-basemaps (GPL-3.0).
- Un marqueur de conflit est posé au Pérou sur une terre sans territoire coloré.
Peut se faire avec 115. Relecture factuelle par le testeur sur Opus.
## Spec (à compléter au cadrage)
## Critères d'acceptation
## Notes du développeur
## Notes du testeur
