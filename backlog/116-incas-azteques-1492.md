---
id: 116
titre: Aztèques absents de la carte de 1492
statut: done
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
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [ ] Relecture factuelle du testeur (Opus) : ce territoire est bien celui de la Triple Alliance.

## Journal de relais
Dernier moteur : agy-neon | Heure : 19:35 | En cours : terminé
- [x] Étape 1 : `azteque.json`
- [x] Étape 2 : Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Moteur / étapes** : `agy-neon` a réalisé les étapes 1 et 2.
- **Fichiers touchés** : `front/content/civs/azteque.json` (+ fichiers générés dans `front/src/data/` par `npm run data`), `backlog/116-incas-azteques-1492.md`. Aucun fichier de carte, autre fiche ou code modifié ; rien n'a été relié pour les Incas conformément à la spec.
- **Avant / après** : champ `territories` de la fiche `azteque` passé de 1 à 2 entrées (`["Aztec Empire"]` → `["Aztec Empire", "Mexihcah (Triple Alliance)"]`). Aucun `id` renommé ni supprimé ; 214 civilisations, 2978 cartes et 3672 questions inchangés.
- **Commandes lancées et résultats exacts** :
  - `npm run data` → succès (code 0), 0 erreur, 0 alerte : 5 époques, 214 civilisations, 811 fiches liées (348 personnes, 269 événements, 194 découvertes), 5 dossiers de guerre ; 214 chapitres, 2978 cartes, 3672 questions (3672 reliées à une carte, 0 hors cartes) + 2106 générées ; 98 tests Aventure réussis.
  - `npm test` → succès (code 0) : `eslint .` 0 erreur (21 warnings préexistants hors périmètre), `npm run data` 0 erreur / 0 alerte, `vite build` OK (7,73 s), Playwright e2e 6/6 réussis (25,3 s).
- **Sources principales** : spec du ticket (`world_1492.json`, tracés historical-basemaps GPL-3.0) et sources de la fiche `front/content/civs/azteque.json` (Wikipédia *Aztèques*, *Tenochtitlan*, Encyclopædia Britannica *Aztec*) — les Mexicas (*Mexihcah* en nahuatl) fondent la Triple Alliance en 1428 (Tenochtitlan, Texcoco, Tlacopan), qui domine le centre du Mexique jusqu'en 1521.
- **Points d'attention / vérifications restantes** :
  - **Testeur (navigateur)** : vérifier visuellement la carte de 1492 (centre du Mexique coloré et nommé « Empire aztèque », ouverture de la fiche au clic/toucher) et vérifier que la carte de 1500 reste inchangée (`"Aztec Empire"` a été conservé tel quel).
  - **Testeur (Opus, relecture factuelle)** : vérifier que le polygone « Mexihcah (Triple Alliance) » de `world_1492.json` correspond bien à l'étendue de la Triple Alliance en 1492 (les commandes `npm run territoires` / `npm run zone` ne sont pas autorisées en relais, ce point n'a donc pas été vérifié géographiquement ici).
  - **Claude Code** : vérifier le diff git (aucun `id` disparu) et lancer les rapports éventuels (`questions-cartes`, `eclairs`, `links`) si souhaité.- **Vérifié par le chef de projet** : toutes les étapes de `npm test` rejouées (code 0, 98 tests unitaires, 6 e2e) ; sur l'app compilée, « Empire aztèque » est nommé sur les cartes de 1492 et de 1500.

## Notes du testeur

### Verdict du 2026-12-25 : VALIDÉ
- Tests : `npm test` → code 0 : lint 0 erreur, contenu et chapitres valides (214 chapitres, 2978 cartes, 3672 questions + 2106 générées), 98 tests unitaires réussis, build OK, 6 e2e réussis (24,7 s). `npm run data` est inclus dans cette commande.
- Critères :
  - Carte de 1492 ✅ : app compilée dans Chrome, un seul territoire change par rapport à `main` (neutre → couleur de la fiche), 41 civilisations au lieu de 40 ; nom « Empire aztèque » affiché une fois la carte centrée sur la salle ; un clic (1100 px) ou un toucher (390 px) ouvre l'aperçu, puis la fiche `/frise/moderne/azteque`. Aucune erreur de console.
  - Carte de 1500 inchangée ✅ : 142 tracés identiques à ceux de `main` (forme, couleur, opacité), même liste de 34 civilisations.
  - `npm run data` et `npm test` ✅ : voir Tests.
  - Relecture factuelle ✅ : voir plus bas.
- Diff : conforme (une ligne dans `front/content/civs/azteque.json`, plus le ticket). Données générées comparées à celles de `main` : seuls `territories.json` et `map-presence.json` changent, pour `azteque` uniquement (`[1500]` → `[1492, 1500]`).
- Effets de bord : « Voir sur la carte du monde » de la salle et mini-carte du résumé restent sur 1500 ; carte du chapitre fixée à 1500, donc questions de la salle inchangées ; l'onglet Carte de la fiche propose maintenant 1492 et 1500, et s'ouvre sur 1492.
- Relecture factuelle (contenu) : 1 élément relu, 0 erreur.
  - Aztèques : le polygone (101,6° à 94,8° O, 16,4° à 21,9° N, environ 198 000 km²) contient Tenochtitlan, Texcoco, Tlacopan, Cuauhnahuac, Toluca, Tuxpan, Tochtepec et Oaxaca ; il laisse dehors Tzintzuntzan (Purépechas), Tututepec (Mixtèques) et Acapulco. C'est cohérent avec l'empire sous Ahuitzotl (1486-1502).
  - Incas : ne rien relier est justifié. « Quechua » contient Cuzco et Cajamarca, mais ni Quito, ni la côte (Lima et Chan Chan sont dans un autre territoire), ni le Chili central, alors que l'empire de Tupac Yupanqui les englobait en grande partie vers 1492.
- Remarque non bloquante : le tracé englobe Tlaxcala et Metztitlan, restées indépendantes. C'est une simplification de la source, déjà présente sur la carte de 1500.
