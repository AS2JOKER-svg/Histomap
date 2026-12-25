---
id: 116
titre: Aztèques absents de la carte de 1492
statut: ready
executant: redacteur
complexite: standard
ux: non
contenu: oui
taille: S
phase: 3
fichiers: [front/content/civs/azteque.json]
---
## Contexte
Repéré par le testeur UX du ticket 113 (sprint 005, 24/12/2026), vérifié par le chef de projet ; défaut masqué jusque-là par la carte cassée. En 1492, ni les Aztèques ni les Incas ne sont colorés, alors qu'ils le sont en 1500.
- Aztèques : le territoire existe dans `world_1492.json` sous le nom « Mexihcah (Triple Alliance) », non relié à la fiche `azteque`. Piste : l'ajouter à ses `territories`.
- Incas : aucun « Inca Empire » dans `world_1492.json`, mais un territoire « Quechua » (peuple ou empire ? étendue à vérifier avant de le relier à la fiche `inca`, avec l'historien) ; à approfondir avec `npm run territoires` et `npm run zone`. Ne rien inventer : les tracés viennent de historical-basemaps (GPL-3.0).
- Un marqueur de conflit est posé au Pérou sur une terre sans territoire coloré.
Peut se faire avec 115. Relecture factuelle par le testeur sur Opus.
## Spec
- `front/content/civs/azteque.json` : ajouter « Mexihcah (Triple Alliance) » à `territories`, après « Aztec Empire ».
- **Incas : rien n'est relié.** Vérifié le 25/12/2026 : le territoire « Quechua » de 1492 va de 5,7° à 27,9° sud, alors que l'« Inca Empire » de 1500 va de 0,9° nord à 37,2° sud. C'est l'aire d'un peuple, pas l'empire : le colorer en « Empire inca » serait faux.
- Hors périmètre : fichiers de cartes, autres fiches, marqueur de conflit au Pérou.

## Critères d'acceptation
- [ ] Sur la carte du monde de 1492, le centre du Mexique est coloré et s'appelle « Empire aztèque » (ou le nom de la fiche) ; toucher ouvre sa fiche.
- [ ] La carte de 1500 est inchangée.
- [ ] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [ ] Relecture factuelle du testeur (Opus) : ce territoire est bien celui de la Triple Alliance.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `azteque.json`
- [ ] Étape 2 : Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
## Notes du testeur
