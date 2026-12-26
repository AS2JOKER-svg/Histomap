---
id: 108c1
titre: Questions du Moyen Âge, lot 1 — Byzance, Francs et Europe du haut Moyen Âge (10 salles)
statut: done
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/byzance.js, front/src/data/revision/francs.js, front/src/data/revision/vikings.js, front/src/data/revision/wisigoths.js, front/src/data/revision/lombards.js, front/src/data/revision/avars.js, front/src/data/revision/empire-bulgare.js, front/src/data/revision/serbie-medievale.js, front/src/data/revision/khazars.js, front/src/data/revision/rus-kiev.js]
---
## Contexte
Lot 1 sur 8 du Moyen Âge (tickets 108 et 109, 74 salles). État au 26/12/2026 sur ces 10 salles (mêmes signaux que `npm run biais`) : 170 questions rédigées, dont 135 QCM ; bonne réponse la plus longue, ex æquo compris : 60 QCM (44 %), strictement 37 % ; strictement la plus courte : 12 % ; **24 questions signalées** (dont 1 leurres suspects et 1 réponses dans l'énoncé) ; vrai / faux : 18 « vrai » sur 25. Il manque environ 12 questions « pourquoi ».
Salles du tronc : `byzance`, `francs`, `vikings`. Les autres sont des annexes.
À faire après : 027. Modèles : tickets 108b4 et 108b5 (specs et notes), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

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
- **Relecture complète** : relire toutes les questions des 10 salles, y compris celles qui ne sont pas modifiées, et corriger toute erreur trouvée dans une question. Une erreur dans une **carte** est signalée dans les notes, pas corrigée.
- Cas normaux (nom propre long) : ils peuvent rester, listés avec leur raison dans les notes.
- **Aucun `id` renommé ni supprimé** ; chaque question garde une `carte` où sa réponse se lit ; `cards` et `recap` ne changent pas.
- Hors périmètre : cartes, fiches, autres salles, code.

## Critères d'acceptation
- [x] `npm run biais` : au plus 5 questions encore signalées sur les 10 salles, chacune justifiée dans les notes ; 0 leurre suspect ; 0 réponse dans l'énoncé.
- [x] Bonne réponse la plus longue (ex æquo compris) : moins de 30 % des QCM du lot (avant : 44 %).
- [x] Bonne réponse strictement la plus courte : au plus 30 % des QCM du lot, et pas plus de la moitié dans une salle.
- [x] Pas d'indice de longueur : écarter l'option la plus longue et la plus courte, puis tirer au sort, donne au plus 35 % de bonnes réponses sur les QCM du lot (chiffre et méthode dans les notes).
- [x] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [x] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [x] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [x] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [x] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : agent `redacteur` (Opus) | Terminé
- [x] Étape 1 : `byzance.js`
- [x] Étape 2 : `francs.js`
- [x] Étape 3 : `vikings.js`
- [x] Étape 4 : `wisigoths.js`
- [x] Étape 5 : `lombards.js`
- [x] Étape 6 : `avars.js`
- [x] Étape 7 : `empire-bulgare.js`
- [x] Étape 8 : `serbie-medievale.js`
- [x] Étape 9 : `khazars.js`
- [x] Étape 10 : `rus-kiev.js`
- [x] Étape 11 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens et réponses soufflées
- [x] Étape 12 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Agent** : `redacteur` (Opus). **Fichiers** : les 10 chapitres et ce ticket. `cards` et `recap` identiques à `main`.

### Chiffres avant → après (lot)
- Questions : 170 → **183** (135 → 148 QCM, 25 vrai / faux, 10 questions d'ordre). 139 questions existantes modifiées. Total du site : 3723 → 3736.
- Signalées par `biais` : 24 → **0** ; leurres suspects : 1 → **0** ; réponse dans l'énoncé : 1 → **0** (total du site 24 → 23, plafond du test inchangé). Aucune question à justifier.
- Bonne réponse la plus longue, ex æquo compris : 44,4 % → **19,6 %** ; strictement : 37,0 % → **14,9 %**.
- Bonne réponse strictement la plus courte : 11,9 % → **14,9 %** ; au plus 4 QCM sur 14 dans une salle (`khazars`, 29 %).
- Stratégie « écarter la plus longue et la plus courte, puis tirer au sort » : **29,4 %** (avant : 18,9 %, parce que la bonne réponse était souvent la plus longue). Toutes les options de longueur maximale ou minimale sont écartées ; 25 % compté quand il ne reste rien (`lot.mjs`, scratchpad).
- Écart visible (au moins 4 caractères et 15 %) : 25 questions → **0**.
- Vrai / faux : 18 → **11 « vrai » sur 25 (44 %)**. Passées à « faux » : `byzance/canons`, `vikings/vareges`, `wisigoths/arien`, `lombards/pape`, `avars/perses`, `empire-bulgare/slaves`, `serbie-medievale/code`.
- « Pourquoi » comptés par `biais` : `byzance`, `francs`, `vikings` et `lombards` 2, les autres 1. Les ajouts se lisent tous sur une carte `tier: 1`.

### `id` ajoutés (13 QCM), aucun retiré
`byzance/pourquoi-reconquetes` (carte `justinien`), `byzance/consequence-1204` (`sac-1204`), `francs/consequence-poitiers` (`poitiers`), `francs/pourquoi-sacre` (`sacre`), `vikings/role-knorrs` (`navires`), `vikings/pourquoi-1066` (`stamford`), `wisigoths/pourquoi-376` (`origines`), `lombards/consequence-arrivee` (`partage`), `avars/consequence-626` (`constantinople`), `empire-bulgare/consequence-pliska` (`kroum`), `serbie-medievale/consequence-kosovo` (`kosovo`), `khazars/consequence-caucase` (`arabes`), `rus-kiev/role-portages` (`route`).

### Champ `carte` changé (6 questions)
- `ordre` de `vikings` (la Normandie se lit sur `expeditions`, pas sur les cartes citées avant), `wisigoths`, `lombards`, `empire-bulgare`, `rus-kiev` : éléments remplacés, chaque date se lit sur les cartes citées.
- `empire-bulgare/tarnovo` : `chronologie` → `second` (« autour de Tarnovo » y est écrit).

### Même `id`, énoncé tourné autrement (à regarder de près)
- `lombards/pays` : d'où partent les Lombards (la Pannonie). « L'Italie » était donnée par cinq autres questions.
- `lombards/rothari` : la langue de l'édit (`prix` donnait « les lois »). `lombards/lombardie` : la ville au cœur de la région (« Lombards » donnait « Lombardie »).
- `empire-bulgare/pays` : les Balkans (« bulgare » donnait « Bulgarie »).
- `serbie-medievale/fondateur` : qui unifie les terres serbes (« Nemanjić » donnait « Nemanja »).
- `khazars/religion` : qui adopte le judaïsme (`mythe` donnait la religion).
- `rus-kiev/capitale` : qui prend Kiev et en fait sa capitale (la ville est nommée dans quatre questions et dans le titre de la salle).
- `avars/bayan` : la prise de Sirmium ; la carte ne dit pas qu'il « fonde » la puissance avare.
- `wisigoths/roderic` : le roi tué au Guadalete. « Dernier roi » est contestable : des rois sont encore reconnus au nord-est après 711.

### Réponses soufflées corrigées (principales)
- `byzance` : Constantin dans « Constantinople », les croisés et les Ottomans dans `ordre`, 330, 1054 et 1453 parmi les leurres de `sophie`.
- `francs` : le baptême de Clovis dans `remi`, `catholique` et `ordre`, les Mérovingiens dans `pepin` et `maires`, Verdun dans `ordre`, l'évêque Remi parmi les leurres de `sacre-pape`, 732 et 843 parmi ceux de `sacre-date`, « minuscules » dans `caroline`.
- `vikings` : Odin dans `valhalla`, les runes dans `danegeld`, la Scandinavie dans `un-peuple` et `stamford`.
- `wisigoths` : Toulouse dans `ordre`, l'islam dans `asturies`. `lombards` : les Byzantins et Ravenne dans `ravenne` et `ordre`, Pavie dans `charlemagne` et `ordre`.
- `avars` : « khagan » dans `bayan` et `ring`, le Ring, les Francs et Constantinople dans `ordre`.
- `empire-bulgare` : Boris et Tarnovo dans `ordre`. `serbie-medievale` : Dušan dans `code` et `ordre`, le sultan dans `chefs`, Smederevo dans `ordre`.
- `khazars` : le judaïsme dans `tous`, Sviatoslav dans `ordre`. `rus-kiev` : Riourik dans `chronique` et `ordre`, Vladimir dans `religion`, `alcool` et `ordre`, les Mongols dans `kiev-1240` et `ordre`, la France dans `ordre` (Henri Ier).
- Laissés : des noms repris comme leurres d'une question voisine, sans dire lequel est juste.

### Leurres défendables retirés ou évités (principaux)
- `wisigoths/tolede` : Barcelone, résidence royale au VIe siècle ; ni Séville ni Mérida. `wisigoths/vouille` : pas de Burgondes, alliés des Francs en 507.
- `lombards/capitale` : ni Milan ni Vérone (résidences royales). `lombards/byzantins` : ni Francs ni Ostrogoths.
- `avars/slaves` : pas de Germains (les Gépides). `avars/tributs` : pas de soie. `avars/charlemagne` : pas de Pépin (Pépin d'Italie prend le Ring en 796).
- `byzance/troisieme-rome` : pas de Novgorod (légende du klobouk blanc). `byzance/manzikert` : Normands gardés, l'énoncé nomme la bataille.
- `empire-bulgare/alphabet` : pas de glagolitique, utilisé aussi en Bulgarie. `vikings/valhalla` : ni Asgard ni Folkvang.
- `serbie-medievale/raguse` : pas de Venise (la fiche dit que la Serbie commerce avec elle) ; `argent` : pas d'or ni de cuivre.
- `rus-kiev/olga` : pas d'Hélène, son nom de baptême. `khazars/cyrille` : pas de Méthode.

### Points moins sûrs
- `lombards/charlemagne` : Pépin le Bref a aussi battu les Lombards (754-756) ; l'énoncé est daté de 774.
- `serbie-medievale/vidovdan` : les leurres sont de vraies fêtes serbes (Saint-Georges, Saint-Dimitri, Saint-Sava).
- `serbie-medievale/chefs` : d'après la carte, « les chefs » sont le prince Lazar et le sultan Murad Ier.
- `rus-kiev/role-portages` : la carte dit « on tire les bateaux à terre » ; la réponse est « À faire passer les bateaux par la terre ».

### Commandes
- `npm run biais` → code 0. `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3736 questions).
- `npm run questions-cartes` → code 0, 0 salle sous le seuil. `npm run eclairs` → code 0, Découvrir 3 / 3 partout. Comparés à une copie de `main` : aucun total en baisse pour les 10 salles.
- Étapes de `npm test` lancées par `verif.sh` (scratchpad), pas par `npm test` lui-même → code 0 (lint 0 erreur et 19 avertissements, validateurs, 99 tests unitaires, build, e2e 6 réussis en 22,8 s).
- Comparaison des `id`, `cards` et `recap` avec `main` : `lot.mjs` (scratchpad), « structure : OK », aucun doublon.
- **Sources** : les cartes et les fiches des 10 salles, les cartes des autres salles sur les mêmes sujets ; leurres vérifiés de mémoire, sans source ouverte.

### Cartes et fiches à corriger (signalé, non corrigé)
- `byzance`, carte `slaves` : « créent un alphabet pour leur langue, ancêtre de l'alphabet cyrillique ». Cet alphabet est le glagolitique ; le cyrillique vient surtout de l'alphabet grec, avec quelques lettres du glagolitique. Même idée dans la fiche `byzance` (« l'alphabet glagolitique, ancêtre du cyrillique »).
- `byzance`, carte `slaves` : « la Russie devient orthodoxe » (988) est un anachronisme ; il s'agit de la Rus' de Kiev, dont se réclament aussi l'Ukraine et la Biélorussie.
- `serbie-medievale`, carte `monasteres` : « Les rois serbes bâtissent de grands monastères, comme Studenica ». Studenica est fondé par Stefan Nemanja, grand joupan, avant le royaume (1217) ; « Les souverains serbes » serait exact.
- Points relevés par le testeur (aucune question n'en devient fausse) :
  - `byzance`, carte `schisme` : « le pape de Rome et le patriarche de Constantinople s'excommunient mutuellement ». C'est le légat du pape qui agit, comme le dit la fiche ; le pape Léon IX était déjà mort.
  - `byzance`, carte `heritage` : « Moscou se proclame « troisième Rome » ». Ce sont des moines russes qui la présentent ainsi (carte `troisieme-rome` de `moscovie`).
  - `lombards`, carte `chronologie` et fiche : « 572 : Pavie capitale ». 572 est la date traditionnelle de la prise de la ville ; elle ne devient la capitale fixe qu'au VIIe siècle.
  - `wisigoths`, carte `asturies` et fiche : le petit royaume chrétien « survit ». Il naît après la conquête, vers 718-722.
  - `rus-kiev`, cartes `mongols` (« Les principautés russes ») et `kalka` (« Premier contact des Russes ») : « de la Rus' » serait plus juste.
  - `francs`, carte `bapteme` : « les autres rois germaniques sont ariens ». La fiche dit mieux « d'autres rois germaniques » ; certains sont encore païens.

### Vérifications du chef de projet (26/12/2026)
- `lot.mjs` et `verif.sh` rejoués : chiffres du rédacteur confirmés (183 questions, 148 QCM, 0 signalée, stratégie 29,4 %, « vrai » 11 sur 25), structure identique à `main`, code 0 (99 tests unitaires, 6 e2e).
- Lecture des 183 questions sans les cartes : aucune erreur nette. La relecture factuelle revient au testeur.

### Corrections après le premier verdict (2026-12-26)
- **Point bloquant** : `khazars/religion`, leurre « Les habitants des steppes » → « Les éleveurs des steppes ».
- **Retouches conseillées, toutes faites** :
  - `rus-kiev/kalka` : « les princes de la Rus' ». `byzance/troisieme-rome` : « est présentée comme la « troisième Rome » ».
  - `francs/pourquoi-sacre` : « Il fait du roi le chef de l'Église ».
  - `lombards/consequence-arrivee` : « Elle passe tout entière aux Lombards » et « Elle est abandonnée par le pape » remplacent les leurres « unifiée » et « province grecque ».
  - `serbie-medievale/monasteres` : « Qu'est-ce qui rend célèbres les monastères serbes ? »
- **Écart avec les textes attendus** : aucun. Ni `id`, ni `carte`, ni bonne réponse changés.
- **Relecture** : les 6 chapitres relus en entier, dans les deux sens ; aucune réponse soufflée, aucune contradiction nouvelle. `lombards/ravenne` (une ville encore à prendre en 751) affaiblit un peu le leurre « tout entière aux Lombards », sans donner la réponse.
- **Chiffres du lot** : 183 questions, 148 QCM ; 0 signalée ; la plus longue 20,3 %, strictement 14,9 % ; strictement la plus courte 14,9 % ; stratégie 29,2 % ; écart visible 0 ; 11 « vrai » sur 25. `serbie-medievale` passe à 2 « pourquoi » : `biais` compte la tournure « Qu'est-ce qui » de `monasteres`, qui reste une question de fait.
- **Commandes** : `lot.mjs` → « structure : OK » ; `verif.sh` → code 0 (lint 0 erreur et 19 avertissements, validateurs, 99 tests unitaires, build, e2e 6 réussis en 22,6 s) ; `npm run biais` → code 0.

## Notes du testeur
### Verdict du 2026-12-26 : RENVOYÉ (une seule correction bloquante, une ligne)
- Tests : `verif.sh` (mêmes étapes que `npm test` et `npm run data`, lancé à la place des deux) → code 0 : lint 0 erreur et 19 avertissements, validateurs OK, 99 tests unitaires, build, 6 e2e.
- Critères :
  - `biais` ✅ (0 signalée sur les 10 salles, 0 leurre suspect, 0 réponse dans l’énoncé)
  - plus longue, ex æquo compris ✅ 19,6 % ; strictement la plus courte ✅ 14,9 %, au plus 4 sur 14 (`khazars`) ; stratégie ✅ 29,4 % (`lot.mjs` rejoué)
  - vrai / faux ✅ 11 « vrai » sur 25 (44 %) ; « pourquoi » ✅ 2 par salle du tronc, 1 ou 2 par annexe, tous en `tier: 1`
  - `id` ✅ aucun retiré, 13 ajoutés, conformes à la liste ; `cards` et `recap` identiques à `main`
  - `questions-cartes` et `eclairs` ✅ comparés à une copie de `main` : 0 salle sous le seuil, aucun total en baisse
  - relecture factuelle ❌ 1 question sur 183 a un leurre défendable (ci-dessous)
- Diff : conforme (10 chapitres et le ticket ; aucun code, aucun test, aucun `.env`).
- Relecture factuelle : 183 questions relues face à leur carte ; 0 réponse fausse, 0 explication fausse, 1 leurre défendable, aucune réponse nettement soufflée.
- Correction demandée (bloquante) :
  1. `khazars.js`, `religion` — le leurre « Les habitants des steppes » englobe le roi et la noblesse, et peut se lire « tous les Khazars » : c’est ce qu’affirment des sources du Moyen Âge (Ibn al-Faqih, Christian de Stavelot), et l’étendue de la conversion reste discutée. — Attendu : « Les éleveurs des steppes » (24 caractères ; la bonne réponse, 21, reste la plus courte de peu).
- Retouches conseillées (non bloquantes, à faire dans le même passage) :
  1. `rus-kiev.js`, `kalka` — « les princes russes » : même anachronisme que celui signalé pour la carte `slaves` de `byzance`, et la carte dit « Princes de la Rus’ ». → « Contre qui les princes de la Rus’ perdent-ils la bataille de la Kalka en 1223 ? »
  2. `byzance.js`, `troisieme-rome` — la ville ne se proclame pas elle-même : `moscovie` dit que des moines russes la présentent ainsi. → « Quelle ville est présentée comme la « troisième Rome » après 1453 ? »
  3. `francs.js`, `pourquoi-sacre` — « Il devient aussi chef de l’Église » : « il » renvoie au couronnement. → « Il fait du roi le chef de l’Église »
  4. `lombards.js`, `consequence-arrivee` — deux options en miroir (« divisée » / « unifiée » plus de mille ans) désignent la paire à regarder, et « redevient une province grecque » est peu clair. → « Elle passe tout entière aux Lombards » et « Elle est abandonnée par le pape »
  5. `serbie-medievale.js`, `monasteres` — « Pour quoi les monastères… » se lit comme une faute. → « Qu’est-ce qui rend célèbres les monastères serbes ? »
- Les 9 questions au même `id` : toutes justes et lisibles sur leur carte. Les faits retirés sont donnés dans un énoncé voisin (Italie, judaïsme, Kiev capitale) ou secondaires (nom des Nemanjić, nom de la Lombardie). À part : `kiev-1240` et `ordre` de `rus-kiev` ne demandent plus **qui** prend Kiev en 1240 (les Mongols, fait du récapitulatif) ; acceptable, `kalka` interroge les Mongols.
- Cartes à corriger : les 3 signalements du rédacteur sont exacts. À ajouter (aucune question n’en devient fausse) :
  - `byzance`, carte `schisme` : « le pape de Rome et le patriarche […] s’excommunient » ; c’est le légat du pape, comme le dit la fiche (Léon IX était déjà mort).
  - `byzance`, carte `heritage` : « Moscou se proclame » ; ce sont des moines russes qui la présentent ainsi (carte de `moscovie`).
  - `lombards`, carte `chronologie` et fiche : « 572 : Pavie capitale » ; 572 est la date traditionnelle de la prise de la ville, qui ne devient la capitale fixe qu’au VIIe siècle.
  - `wisigoths`, carte `asturies` et fiche : le royaume « survit » ; il naît après la conquête, vers 718-722.
  - `rus-kiev`, cartes `mongols` et `kalka` : « principautés russes », « Premier contact des Russes » ; « de la Rus’ » serait plus juste.
  - `francs`, carte `bapteme` : « les autres rois germaniques sont ariens » ; la fiche dit mieux « d’autres rois germaniques » (certains sont encore païens).

### Verdict du 2026-12-26 (seconde revue, commit 9e6c6ea) : VALIDÉ, sans réserve
- Tests : `verif.sh` (mêmes étapes que `npm test` et `npm run data`, lancé à la place des deux) → code 0 : lint 0 erreur et 19 avertissements, validateurs OK, 99 tests unitaires, build, 6 e2e.
- Critères : tous ✅. `lot.mjs` rejoué : 183 questions, 148 QCM, 0 signalée ; la plus longue 20,3 % ; strictement la plus courte 14,9 % (au plus 4 sur 14) ; stratégie 29,2 % ; 11 « vrai » sur 25 ; « structure : OK ». `questions-cartes` et `eclairs` non relancés : comparés à `main` à la première revue, et ni `id`, ni `carte`, ni type n'ont changé depuis.
- Diff depuis le premier verdict : conforme (6 lignes dans 6 chapitres, et le ticket).
- Point bloquant : corrigé (`khazars/religion`, « Les éleveurs des steppes »). Les 5 retouches sont faites, au texte attendu.
- Relecture factuelle : les 6 questions relues comme neuves, face à leur carte et aux questions voisines : 0 erreur, une seule bonne réponse, rien de soufflé. Les 177 autres sont inchangées depuis la première relecture.
- `lombards/ravenne` : la remarque du rédacteur est juste, mais sans gravité. Une ville encore à prendre en 751 aide à écarter un leurre sur trois, sans désigner la bonne réponse ; aucune question ne parle de plus de mille ans de division.
- Cartes à corriger : les 6 points sont bien dans les notes, à traiter dans un autre ticket.
