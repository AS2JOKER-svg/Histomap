---
id: 108c8
titre: Questions du Moyen Âge, lot 8 — Amériques (9 salles)
statut: done
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/maya.js, front/src/data/revision/tolteques.js, front/src/data/revision/pueblos-ancestraux.js, front/src/data/revision/mississippiens.js, front/src/data/revision/tainos.js, front/src/data/revision/tiwanaku.js, front/src/data/revision/huari.js, front/src/data/revision/chimu.js, front/src/data/revision/muiscas.js]
---
## Contexte
Lot 8 sur 8 du Moyen Âge (tickets 108 et 109, 74 salles). État au 26/12/2026 sur ces 9 salles (mêmes signaux que `npm run biais`) : 155 questions rédigées, dont 124 QCM ; bonne réponse la plus longue, ex æquo compris : 64 QCM (52 %), strictement 42 % ; strictement la plus courte : 10 % ; **34 questions signalées** (dont 3 leurres suspects et 0 réponses dans l'énoncé) ; vrai / faux : 15 « vrai » sur 22. Il manque environ 4 questions « pourquoi ».
Salles du tronc : `maya`. Les autres sont des annexes.
À faire après : 027, 108c7. Modèles : tickets 108b4 et 108b5 (specs et notes), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

**Moteur** (décision du cadrage, sprint 007) : agent `redacteur` sur Opus directement, sans passer par `scripts/relais.sh`.

## Spec
- **Longueur, équilibre** : la bonne réponse ne doit être reconnaissable à sa longueur dans aucun sens. Strictement la plus longue dans 10 à 20 % des QCM, strictement la plus courte dans 10 à 20 %, toujours de peu (moins de 4 caractères ou de 15 % d'écart) ; pour le reste, égalités ou longueur intermédiaire, sans qu'elle soit toujours « au milieu ». Raccourcir la bonne réponse ou étoffer les leurres, à sens égal. Ne jamais forcer une tournure bancale pour un chiffre.
- **Leurres** : plausibles, du même type et de la même époque, jamais vrais d'après une autre carte du chapitre ni dans la réalité. Pour un outil ou une invention, vérifier que le leurre n'est pas un second usage réel et que la date vaut pour le lieu indiqué.
- **Pièges qui ont fait renvoyer les lots de l'Antiquité** :
  - leurre défendable par un historien (homonymes, prédécesseurs, faits attestés ailleurs, hypothèse récente) ;
  - « premier », « seul », « jusqu'à » contestables ou contredits par une autre salle du jeu ;
  - fait présent dans la fiche mais pas sur la carte indiquée ; date d'un voyage confondue avec celle de sa publication ; cause anachronique ;
  - statut ou fonction discutés donnés comme sûrs : garder « sans doute », « selon la tradition » quand la carte le dit ;
  - élément d'ordre qui peut désigner deux événements (une tombe : l'enterrement ou la découverte ?).
- **Énoncé et réponses soufflées** : un énoncé ne contient pas sa réponse. Dans chaque chapitre, aucun énoncé, leurre, explication, vrai / faux ou élément de la question d'ordre ne donne la réponse d'une autre question (vérifier dans les deux sens). Les listes d'ordre citent des faits sans le nom demandé ailleurs.
- **Vrai / faux** : réécrire quelques « vrai » en « faux » plausibles, avec une `explanation` qui rétablit le fait.
- **« Pourquoi »** (ticket 109) : au moins 1 question de cause, de conséquence ou de rôle par annexe et 2 par salle du tronc, comptées par `npm run biais`. Les ajouter en QCM à 4 choix, avec un nouvel `id` unique ; la réponse se lit sur une carte de **Découvrir** (`tier: 1`) ; les leurres sont des causes crédibles mais fausses.
- **Relecture complète** : relire toutes les questions des 9 salles, y compris celles qui ne sont pas modifiées, et corriger toute erreur trouvée dans une question. Une erreur dans une **carte** est signalée dans les notes, pas corrigée.
- Cas normaux (nom propre long) : ils peuvent rester, listés avec leur raison dans les notes.
- **Aucun `id` renommé ni supprimé** ; chaque question garde une `carte` où sa réponse se lit ; `cards` et `recap` ne changent pas.
- Hors périmètre : cartes, fiches, autres salles, code.

## Critères d'acceptation
- [x] `npm run biais` : au plus 5 questions encore signalées sur les 9 salles, chacune justifiée dans les notes ; 0 leurre suspect ; 0 réponse dans l'énoncé.
- [x] Bonne réponse la plus longue (ex æquo compris) : moins de 30 % des QCM du lot (avant : 52 %).
- [x] Bonne réponse strictement la plus courte : au plus 30 % des QCM du lot, et pas plus de la moitié dans une salle.
- [x] Pas d'indice de longueur : écarter l'option la plus longue et la plus courte, puis tirer au sort, donne au plus 35 % de bonnes réponses sur les QCM du lot (chiffre et méthode dans les notes).
- [x] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [x] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [x] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [x] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [x] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : agent `redacteur` (Opus) | En cours : terminé
- [x] Étape 1 : `maya.js`
- [x] Étape 2 : `tolteques.js`
- [x] Étape 3 : `pueblos-ancestraux.js`
- [x] Étape 4 : `mississippiens.js`
- [x] Étape 5 : `tainos.js`
- [x] Étape 6 : `tiwanaku.js`
- [x] Étape 7 : `huari.js`
- [x] Étape 8 : `chimu.js`
- [x] Étape 9 : `muiscas.js`
- [x] Étape 10 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens et réponses soufflées
- [x] Étape 11 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Agent** : `redacteur` (Opus). **Fichiers** : les 9 chapitres et ce ticket. `cards` et `recap` identiques à `main`. Les 9 salles ont été rédigées ensemble, puis commitées une par une (`wip`).

### Chiffres avant → après (lot)
- Questions : 155 → **159** (124 → 128 QCM, 22 vrai / faux, 9 questions d'ordre). Total du site : 3787 → 3791.
- Signalées par `biais` : 34 → **0** ; leurres suspects : 3 → **0** ; réponse dans l'énoncé : 0 → **0**. Aucune question à justifier.
- Bonne réponse la plus longue, ex æquo compris : 51,6 % → **17,2 %** ; strictement : 41,9 % → **15,6 %**.
- Bonne réponse strictement la plus courte : 9,7 % → **10,9 %** ; au plus 3 QCM dans une salle (3 sur 16 à Tiwanaku).
- Stratégie « écarter la plus longue et la plus courte, puis tirer au sort » : **33,4 %** (avant : 21,4 %). Toutes les options de longueur maximale ou minimale sont écartées ; 25 % compté quand il ne reste rien (`lot.mjs`, scratchpad).
- Écart visible (au moins 4 caractères et 15 %) : 36 questions → **0**.
- Vrai / faux : 15 → **10 « vrai » sur 22 (45 %)**. Passées à « faux » : `maya/ecriture`, `tolteques/turquoise`, `pueblos-ancestraux/routes`, `mississippiens/epidemies`, `tainos/femmes`, `chimu/artisans`. Passée à « vrai » : `tolteques/cortes`.
- « Pourquoi » comptés par `biais` : 2 dans `maya`, 3 dans `mississippiens`, 2 dans `huari`, 1 dans chacune des 6 autres salles. Chaque salle atteint son minimum avec des cartes `tier: 1` (`mississippiens/woodhenge`, en `tier: 2`, est en plus).

### `id` ajoutés (4 QCM), aucun retiré
`maya/consequence-tikal` (carte `tikal-calakmul`), `tolteques/role-atlantes` (`atlantes`), `huari/pourquoi-centres` (`pikillacta`), `muiscas/pourquoi-echanges` (`sel`). Dans `mississippiens`, deux questions existantes deviennent des questions de cause ou de rôle (`mais`, `sommet`), sans nouvel `id`.

### Champ `carte` changé
- `maya` : `rivale` et `caracol` → `tikal-calakmul`, `ordre` → `pakal`, `tikal-calakmul`, `chronologie`. `tolteques` : `atlantes` → `atlantes`, `ordre` → `chronologie`, `chute`, `modele`. `pueblos-ancestraux` : `mesaverde` → `mesaverde`, `ordre` → `chronologie`, `chaco`, `mesaverde`. Toutes en `tier: 1`.
- `tiwanaku/ordre` et `huari/ordre` → `chronologie` (`tier: 2` ; les anciennes listes citaient déjà une carte `tier: 2`).
- Questions `eclairs` par salle, Découvrir / Approfondir, `main` → branche : `maya` 15/3 → 16/3, `tolteques` 12/4 → 13/4, `tiwanaku` 14/5 → 14/6, `huari` 14/5 → 15/5, `muiscas` 12/4 → 13/4, les 4 autres identiques. Aucune baisse.

### Même `id`, fait demandé différent (à regarder de près)
- `maya/pays` : un pays où il y a des cités mayas (aucune carte n'écrit que Tikal est au Guatemala). `ecriture` : son déchiffrement (`glyphes` et `landa` donnaient l'existence d'une écriture).
- `tolteques/topiltzin` : la promesse de revenir.
- `mississippiens/fleuve` : le début de la culture, vers 800 (le fleuve est dans le nom de la salle). `tertres` : leur forme (« ouvrage de terre » dans `record` donnait la matière). `sommet` : le rôle des tertres.
- `tainos/travail` : le métal extrait de force (d'autres travaux forcés ont existé). `epidemies` : « la chute de la population », et non « la disparition » ; l'explication cite la violence, le travail forcé et les descendants d'aujourd'hui.
- `tiwanaku/champs` : même réponse, en « pourquoi ».
- `huari/quipus` : à quoi ressemble un quipu (l'ancien énoncé et `quipus-incas` se donnaient la réponse). `fin` : la conséquence de la chute (la date était dans `periode`).
- `chimu/terre` : les reliefs des murs (« terre crue » est dans `record`).
- `muiscas/bacata` : la résidence du chef du nord, Hunza (« Bacatá » et « Bogotá » se devinaient l'un l'autre). `radeau` : « Un chef sur un radeau ».
- Faits qui ne sont plus demandés : Tikal au Guatemala, le Mississippi, Bacatá comme résidence du zipa, la date de la fin de Huari (elle reste dans `periode`).

### Réponses soufflées corrigées (principales)
- Noms retirés des autres questions : Calakmul et Caracol (`maya`) ; Tula (`tolteques`) ; Chaco et Mesa Verde (`pueblos-ancestraux`) ; Cahokia (`mississippiens`) ; Colomb, « cacique », « manioc » (`tainos`) ; Titicaca et la Porte du Soleil (`tiwanaku`) ; Tiwanaku (`huari`) ; Chan Chan, Cuzco et les Incas (`chimu`) ; le zipa, le zaque, le sel et la cérémonie de Guatavita (`muiscas`).
- Listes d'ordre : plus de Caracol ni Calakmul, de Tula, de Chaco ni Mesa Verde, de Cahokia, de Colomb ni Enriquillo, de Chavín ni des Incas (`tiwanaku`), de la tombe de Huarmey ni de Pachacútec (`huari`), de Chan Chan ni des Incas (`chimu`), de Bogotá ni du zaque (`muiscas`).

### Leurres défendables évités (principaux)
- `maya` : ni épidémie, ni séisme, ni éruption, ni invasion toltèque (`effondrement`) ; pas de retour d'un dieu ni de solstice (`2012`) ; « surtout » dans `jeu` (variantes avec les mains ou un bâton) ; ni Mayapán ni Uxmal (`chichen`) ; ni catéchisme traduit ni couvent bâti (`landa`).
- `tolteques` : pas de Teotihuacan (`capitale`), de Monte Albán ni de cité maya (`avant`), de Mayas ni de Mixtèques (`azteques`), de dieux ni de prêtres (`atlantes`).
- `pueblos-ancestraux` : pas de Mexique (`pays`), de rouge ni d'orange (`poterie`), de motif religieux (`secheresse`), de Navajos (`descendants`), de Grand Canyon (`mesaverde`).
- `mississippiens` : ni cônes ni serpents (`tertres`), pas de serpent ailé (`homme-oiseau`), pas d'Appalaches (`cuivre`).
- `tainos` : ni famine, ni violences, ni travail forcé (`epidemies`) ; pas de Petites Antilles (`region`) ; ni patate douce ni maïs (`manioc`) ; pas de Montesinos (`lascasas`).
- `tiwanaku` : pas de sel, de poissons ni d'irrigation (`champs`), d'Inti (`viracocha`), de 100 000 à 400 000 habitants (`habitants`). `huari` : ni céramique, ni métal, ni mosaïque (`textiles`).
- `chimu` : pas de capture du roi (`ruse`), de sable, de séismes ni de crues (`peril`). `muiscas` : ni charbon (`sel`), ni cacao, ni coca (`pourquoi-echanges`), ni Belalcázar, ni Federmann (`conquistador`).

### Points moins sûrs
- `maya/caracol` : la carte attribue la victoire de 562 à Caracol ; des spécialistes l'attribuent plutôt à Calakmul, qui n'est pas dans les choix.
- `tolteques/turquoise` : des analyses récentes discutent l'origine de turquoises mésoaméricaines ; la question suit la carte.
- `tolteques/ordre` : « Des rois se disent descendants des Toltèques » n'a pas de date sur la carte `modele`, mais le fait vient après l'abandon.
- `mississippiens/record` : suit la carte ; Cholula est plus volumineuse, mais en brique crue. `epidemies` : l'explication dit « contribuent à », plus prudente que la carte.
- `tainos/hatuey` : ses choix sont des îles des Caraïbes, ce qui aide un peu pour `region` (déjà le cas sur `main`).
- `tolteques/ordres` : « ordres de combattants » peut aider pour `atlantes`, indice faible.
- Leurres et faits hors cartes vérifiés de mémoire et par lecture des salles voisines, sans source ouverte.

### Commandes
- `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3791 questions, 100 tests unitaires).
- `verif.sh` (scratchpad ; mêmes étapes que `npm test`, qui n'a pas été lancé lui-même) → code 0 : lint 0 erreur et 19 avertissements, validateurs, 100 tests unitaires, build, e2e 6 réussis en 18,9 s.
- `npm run biais`, `questions-cartes`, `eclairs` → code 0. 0 salle sous le seuil ; Découvrir 214 salles à 3 ; Approfondir : 30 salles à 5, 54 à 4, 67 à 3, 46 à 2, 14 à 1, 3 à 0.
- Comparaison des `id`, `cards` et `recap` avec `main` : `lot.mjs` (scratchpad), « structure : OK ». Réponses soufflées : `souffle.mjs` (scratchpad), tri à la main.
- **Sources** : les cartes et les fiches des 9 salles, les cartes des salles voisines (`azteque`, `inca`, `teotihuacan`, `mochicas`, `nazca`, `chavin`, `caral-supe`, `zapoteques`, `olmeques`, `mapuches`).

### Cartes et fiches à corriger (signalé, non corrigé ; de mémoire, à vérifier)
- `tiwanaku`, carte `altitude` : « l'une des plus hautes villes de l'Antiquité », pour une ville à son apogée vers 500 – 1000 ; écrire « du monde ancien ».
- `tainos`, carte `antilles` : les Bahamas sont citées parmi les Grandes Antilles ; la carte `carte` les distingue bien.
- `huari`, carte `huarmey` : tombe découverte « en 2012 » ; la fiche `tombe-de-huarmey` dit 2013, année de l'annonce. Choisir une formulation commune.
- `tiwanaku` : 10 000 à 40 000 habitants sur la carte `altitude`, 10 000 à 30 000 dans la fiche.
- `maya`, carte `tikal-calakmul` : le vainqueur de 562 est discuté (Caracol ou Calakmul).
- `mississippiens`, carte `monks` : préciser « en terre » face à Cholula, en brique crue ; `fin` : l'effet des épidémies varie selon les régions.
- `pueblos-ancestraux` : villages des falaises en 1190 dans `chronologie`, « au XIIIe siècle » dans `mesaverde`.

### Vérifications du chef de projet (27/12/2026)
- `lot.mjs` et `verif.sh` rejoués : chiffres du rédacteur confirmés (159 questions, 128 QCM, 0 signalée, plus longue 17,2 %, stratégie 33,4 %, « vrai » 10 sur 22), structure identique à `main`, code 0 (100 tests unitaires, 6 e2e).
- Lecture des 159 questions : doutes transmis au testeur sur `tiwanaku/akapana` (leurre Kalasasaya, monument du même site), `tiwanaku/fin`, `chimu/peril`, `maya/jeu`, `maya/caracol`, `mississippiens/record` et `cuivre`, `tainos/epidemies`.

### Corrections après le premier verdict (2026-12-27)
11 questions changées, aucun `id` ni champ `carte` touché. Ces textes et ces chiffres remplacent ceux des sections précédentes.
- **Points bloquants (2)**
  - `mississippiens/record` : « Le Monks Mound est le plus grand tertre bâti par les Mississippiens. » (vrai). Texte du chef de projet : « au nord du Mexique » peut se lire « dans le nord du Mexique ». Ne donne ni la ville (`cahokia`, `stlouis`), ni la hauteur (`monks`).
  - `tainos/epidemies` : énoncé et explication du testeur, choix inchangés.
- **Retouches (4)**
  - `maya/caracol`, `tolteques/turquoise`, `tiwanaku/fin` : textes du testeur.
  - `chimu/peril` : **écart**. « Un volcan tout proche » est gardé, « Les bombes d’une guerre » retiré. « Le gel et la neige » n'est pas repris : absurde sur une côte désertique au niveau de la mer (même défaut que la neige à l'île de Pâques, 108c6). « Les incendies de forêt » est retiré aussi : pas de forêt dans ce désert, et des feux de végétation ont été signalés sur le site (de mémoire). À la place : « Les glaciers des Andes » et « Les chutes de rochers ».
- **Contrôle des 9 chapitres : 5 autres questions corrigées**
  - Superlatif : `chimu/record`, « des Amériques » → « de l’Amérique précolombienne » (portée plus prudente). `tiwanaku/dieu`, « du plus célèbre monument » → « d’un célèbre monument ».
  - Leurre vrai en partie : `tiwanaku/dieu`, « Une coupe dans chaque main » → « Un masque dans chaque main » (des statues de Tiwanaku tiennent un gobelet).
  - Cause ou origine trop sûre : `pueblos-ancestraux/secheresse` (« a sans doute poussé »), `huari/pourquoi-centres` (« ont-ils sans doute bâti »), `mississippiens/cuivre` (« une partie du cuivre » : du cuivre des Appalaches est aussi attesté).
  - Gardés après examen : `huari/premier` (« Beaucoup de chercheurs considèrent »), `mississippiens/cahokia`, `pueblos-ancestraux/cliff`.
- **Réponses soufflées** : `souffle.mjs` relancé sur les 8 chapitres modifiés, puis tri à la main ; il ne reste que des mots communs et les indices faibles déjà listés.
- **Chiffres du lot** : 159 questions, 128 QCM, 0 signalée ; la plus longue 17,2 % (strictement 15,6 %) ; strictement la plus courte 10,9 %, au plus 3 dans une salle ; stratégie 33,4 % ; écart visible 0 ; 10 « vrai » sur 22 ; « pourquoi » inchangés.
- **Commandes** : `lot.mjs` → « structure : OK » ; `npm run data` → code 0, 0 erreur, 0 alerte (3791 questions, 100 tests unitaires) ; `biais`, `questions-cartes`, `eclairs` → code 0, 0 salle sous le seuil ; `eclairs` par salle face à `main` : mêmes chiffres qu'au premier passage, aucune baisse ; `verif.sh` (mêmes étapes que `npm test`, non lancé lui-même) → code 0 : lint 0 erreur et 19 avertissements, validateurs, 100 tests unitaires, build, e2e 6 réussis en 18,7 s.
- Changements hors textes du testeur vérifiés de mémoire, sans source ouverte.
- **Cartes et fiches à corriger, en plus (signalées par le testeur)**
  - « Le plus grand ouvrage de terre des Amériques » est faux (Aguada Fénix, au Mexique, est bien plus vaste) : `mississippiens`, carte `monks` ; `discoveries/cahokia.json` ; `civs/mississippiens.json`. Écrire par exemple « le plus grand tertre bâti par les Mississippiens ».
  - `tainos`, carte `conquete` : « surtout les épidémies » à nuancer, le poids de chaque cause est débattu.
  - `tolteques`, carte `obsidienne` : ajouter « sans doute » pour l'origine de la turquoise.

## Notes du testeur
### Verdict du 2026-12-27 : RENVOYÉ
- Tests : `verif.sh` (mêmes étapes que `npm test`, qui n'a pas été lancé lui-même) → code 0 : lint 0 erreur (19 avertissements), validateurs, 100 tests unitaires, build, e2e 6 réussis. `npm run data` → code 0, 0 erreur, 0 alerte. `biais`, `questions-cartes`, `eclairs` → code 0.
- Critères :
  - Signalées ≤ 5, 0 leurre suspect, 0 réponse dans l'énoncé ✅ (0 / 0 / 0, `lot.mjs`)
  - Plus longue < 30 % ✅ (17,2 %) ; plus courte ≤ 30 % et ≤ la moitié par salle ✅ (10,9 %, au plus 3 sur 16) ; stratégie ≤ 35 % ✅ (33,4 %)
  - Vrai / faux ✅ (10 sur 22, 45 %) ; « pourquoi » ✅ (2 dans `maya`, au moins 1 ailleurs, en `tier: 1`)
  - `id` conservés, `cards` et `recap` identiques à `main` ✅ (comparaison refaite par script)
  - `questions-cartes` : 0 salle sous le seuil ✅ ; `eclairs`, salle par salle face à `main` : aucune baisse ✅ (`maya` 15/3 → 16/3, `tolteques` 12/4 → 13/4, `tiwanaku` 14/5 → 14/6, `huari` 14/5 → 15/5, `muiscas` 12/4 → 13/4, les 4 autres identiques)
  - Relecture factuelle : 0 erreur ❌ (2 questions, ci-dessous)
- Diff : conforme (9 chapitres et le ticket).
- Relecture factuelle (contenu) : 159 questions relues face à leurs cartes, 2 à corriger obligatoirement, 4 retouches.
- Corrections demandées (bloquantes) :
  1. `mississippiens/record` — l'affirmation notée « vraie » est fausse. Le plateau artificiel d'Aguada Fénix (Tabasco, Mexique) mesure 1 400 m de long et 10 à 15 m de haut (Inomata et al., Nature, 2020, résumé lu sur PubMed), bien plus que le Monks Mound ; la pyramide de Cholula, en brique crue, est aussi plus grande (de mémoire). Attendu, `carte` et `answer: true` inchangés : prompt « Le Monks Mound est le plus grand tertre ancien au nord du Mexique. »
  2. `tainos/epidemies` — « la principale cause » donne pour sûr un point débattu : le poids des épidémies face au travail forcé et aux violences est discuté pour Hispaniola (Livi-Bacci, « Return to Hispaniola », 2003, titre seul vu ; « Las múltiples causas de la catástrofe », 2003, résumé lu ; première variole attestée vers 1518, de mémoire). Sujet sensible. Attendu, `carte`, options et `answer` inchangés : prompt « En plus de la violence et du travail forcé, quelle grande cause explique la chute de la population taïno après 1492 ? » ; explanation « Le peuple taïno n’a pas totalement disparu : une partie des habitants de ces îles a aujourd’hui des ancêtres taïnos. »
- Retouches conseillées (non bloquantes) :
  1. `maya/caracol` — le vainqueur de 562 est discuté. Prompt : « Quelle cité contribue à la défaite de Tikal en 562 ? » (options inchangées ; juste dans les deux lectures).
  2. `tolteques/turquoise` — explanation : « Elle venait sans doute du sud-ouest des États-Unis actuels. » (Thibodeau et al., Science Advances, 2018, conteste cette origine pour les turquoises aztèques et mixtèques ; Tula n'est pas étudiée.)
  3. `chimu/peril` — « Les bombes d'une guerre » est absurde. Options : « La pluie et le vent », « Le gel et la neige », « Un volcan tout proche », « Les incendies de forêt » (réponse : la première).
  4. `tiwanaku/fin` — remplacer « Une invasion aztèque » par « La conquête inca » (fausse d'après la carte `viracocha` : ville en ruines depuis des siècles).
  - Les 6 textes ont été relus contre toutes les cartes de leur chapitre et simulés avec `signauxBiais` : 0 signalée, plus longue 17,2 %, plus courte 10,2 %, stratégie 33,8 %, « pourquoi » inchangés (`tainos` 1, `chimu` 1). Aucun champ `carte` ne change, donc `eclairs` non plus.
- Doutes tranchés, rien à changer :
  - `tiwanaku/akapana` : la carte distingue l'Akapana (pyramide à terrasses) du Kalasasaya (plateforme bordée de piliers) ; leurre juste.
  - `chimu/ordre` : 900, 1375, 1450, 1470, un seul ordre ; Huanchaquito vers 1450 confirmé (Prieto et al., PLOS ONE, 2019) ; ton neutre.
  - `maya/jeu` (« surtout » suffit), `effondrement`, `pays` : une seule bonne réponse.
  - `mississippiens/cuivre` : les Appalaches ne sont pas dans les choix ; `epidemies` juste.
  - `tolteques/ordre` : le dernier fait n'est pas daté, mais il suit forcément l'abandon ; `chichen` juste.
  - `tainos` : `anacaona`, `hatuey`, `lascasas` justes et neutres.
  - `muiscas` (`guatavita`, `radeau`, `eldorado`, `chocconta`) et `huari` (`dieu`, `voisin`) : aucune réponse soufflée.
  - Mêmes `id`, fait changé : tous acceptables, aucun fait majeur perdu.
- Cartes et fiches à corriger, hors ticket : liste du rédacteur approuvée. À ajouter : « le plus grand ouvrage de terre des Amériques » est faux aussi dans la carte `monks`, dans `discoveries/cahokia.json` et dans `civs/mississippiens.json` (écrire « au nord du Mexique ») ; `tainos`, carte `conquete` : « surtout les épidémies » à nuancer ; `tolteques`, carte `obsidienne` : « sans doute » pour l'origine de la turquoise.
- Limites : UNESCO, Britannica (403) et Nature (503) n'ont pas répondu, sans nouvel essai. Le reste est vérifié face aux cartes et de mémoire.

### Verdict du 2026-12-27 (seconde revue, commit 31cb5e7) : VALIDÉ, sans réserve
- Tests : `BROWSER=none verif.sh` (mêmes étapes que `npm test`, non lancé lui-même) → code 0 : lint 0 erreur (19 avertissements), validateurs, 100 tests unitaires, build, e2e 6 réussis. `npm run data` → code 0, 0 erreur, 0 alerte. `biais`, `questions-cartes`, `eclairs` → code 0.
- Critères : tous vérifiés ✅ (`lot.mjs` : 0 signalée ; plus longue 17,2 % ; plus courte 10,9 %, au plus 3 dans une salle ; stratégie 33,4 % ; « vrai » 10 sur 22 ; « pourquoi » au minimum demandé partout ; « structure : OK »). 0 salle sous le seuil ; `eclairs` par salle face à `main` : aucune baisse, mêmes chiffres qu'au premier passage.
- Diff : conforme (11 questions dans 8 chapitres, et le ticket) ; `id`, `carte`, `cards` et `recap` intacts.
- Relecture factuelle : les 11 questions changées relues comme neuves face à tout leur chapitre, 0 erreur ; les 148 autres ont été relues au premier passage.
  - `mississippiens/record` : exact, découle de la carte `monks`, ne souffle ni la ville ni la hauteur.
  - `chimu/peril` : écart accepté. Ni volcan, ni glacier, ni falaise au-dessus de Chan Chan ; les autres menaces réelles (séismes, nappe d'eau, sable) ne sont pas dans les choix.
  - `chimu/record` : exact et plus prudent, découle de la carte `chanchan`.
  - `mississippiens/cuivre`, `huari/pourquoi-centres`, `pueblos-ancestraux/secheresse` : nuances justes, réponse toujours sur la carte.
  - `tiwanaku/dieu` : le nouveau leurre n'est pas défendable ; celui de la coupe l'était un peu (statues au gobelet).
  - `tainos/epidemies`, `maya/caracol`, `tolteques/turquoise`, `tiwanaku/fin` (textes du testeur) : une seule bonne réponse, rien de soufflé.
- Faits des textes ajoutés par le rédacteur et le chef de projet : vérifiés face aux cartes et de mémoire, sans nouvelle source ouverte.
- Style, hors réserve : `mississippiens/woodhenge`, « À quoi servait… » suivi de « De calendrier solaire » est un peu familier (déjà le cas sur `main`).
