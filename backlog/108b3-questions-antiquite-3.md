---
id: 108b3
titre: Questions de l'Antiquité, lot 3 — Perse, Anatolie et Arabie (10 salles)
statut: done
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/perse.js, front/src/data/revision/seleucides.js, front/src/data/revision/parthes.js, front/src/data/revision/greco-bactriens.js, front/src/data/revision/sassanides.js, front/src/data/revision/hittites.js, front/src/data/revision/ourartou.js, front/src/data/revision/armenie-antique.js, front/src/data/revision/saba-himyar.js, front/src/data/revision/nabateens.js, front/scripts/test-aventure.mjs]
---
## Contexte
Lot 3 sur 5 de l'Antiquité (tickets 108 et 109, 50 salles). État au 25/12/2026 (`npm run biais`, compté sur ces 10 salles) : 166 questions rédigées, dont 135 QCM ; bonne réponse plus longue que tous les leurres : 65 QCM (48 %) ; **32 questions signalées** (dont 5 leurres suspects et 1 réponse(s) dans l'énoncé) ; vrai / faux : 16 « vrai » sur 21. Il manque environ 11 questions « pourquoi ».
Salles du tronc : `perse`. Les autres sont des annexes.
À faire après : 108b2. Modèle : ticket 108a (`backlog/108a-questions-prehistoire.md`), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

## Spec
- **Longueur** : quand la bonne réponse est la plus longue, la raccourcir ou étoffer les leurres, à sens égal. Traiter les questions signalées, puis les autres jusqu'à la cible.
- **Longueur, équilibre** : la bonne réponse ne doit être reconnaissable à sa longueur dans aucun sens. Elle est strictement la plus longue dans 10 à 20 % des QCM et strictement la plus courte dans 10 à 20 %, toujours de peu (moins de 4 caractères ou de 15 % d'écart) ; pour le reste, égalités ou longueur intermédiaire. (Lot 1 : 48 % de réponses les plus courtes après la première passe. Lot 2 : 0 % dans les deux sens, donc toujours « au milieu » : écarter la plus longue et la plus courte donnait 51 % de réussite, à reprendre.) Ne jamais forcer une tournure bancale pour un chiffre.
- **Leurres** : plausibles, du même type et de la même époque, jamais vrais d'après une autre carte du chapitre ni dans la réalité. Pour un outil ou une invention, vérifier que le leurre n'est pas un second usage réel et que la date vaut pour le lieu indiqué.
- **Énoncé** : il ne contient pas la réponse et ne donne pas celle d'une autre question du chapitre.
- **Réponses soufflées** : dans chaque chapitre, vérifier qu'aucun énoncé, leurre, explication ou élément de la question d'ordre ne donne la réponse d'une autre question (lot 1 : « Alexandrie » donnait « Alexandre », « empire d'Akkad » donnait « Sargon d'Akkad »). Les listes d'ordre citent des faits sans le nom demandé ailleurs.
- **Vrai / faux** : réécrire quelques « vrai » en « faux » plausibles, avec une `explanation` qui rétablit le fait.
- **« Pourquoi »** (ticket 109) : au moins 1 question de cause, de conséquence ou de rôle par annexe et 2 par salle du tronc, comptées par `npm run biais`. Les ajouter en QCM à 4 choix, avec un nouvel `id` unique ; la réponse se lit sur une carte de **Découvrir** ; les leurres sont des causes crédibles mais fausses.
- **Relecture complète** : relire toutes les questions des 10 salles, y compris celles qui ne sont pas modifiées, et corriger toute erreur trouvée dans une question. Une erreur dans une **carte** est signalée dans les notes, pas corrigée.
- Cas normaux (nom propre long) : ils peuvent rester, listés avec leur raison dans les notes.
- **Aucun `id` renommé ni supprimé** ; chaque question garde une `carte` où sa réponse se lit ; les cartes ne changent pas.
- Garde-fou `reponseDansEnonce` de `front/scripts/test-aventure.mjs` (test « biais : totaux sur tous les chapitres ») : abaisser le nombre attendu à **26**, le total réel après ce lot. C'est la seule ligne de code modifiable, avec l'exemple `richesse` du test « biais : leurres suspects », vérifications inchangées (décision du chef de projet, 25/12/2026).
- Hors périmètre : cartes, fiches, autres salles, code (sauf mention ci-dessus).

## Critères d'acceptation
- [x] `npm run biais` : au plus 5 questions encore signalées sur les 10 salles, chacune justifiée dans les notes ; 0 leurre suspect ; 0 réponse dans l'énoncé.
- [x] Bonne réponse plus longue que tous les leurres : moins de 30 % des QCM du lot (avant : 48 %).
- [x] Bonne réponse plus courte que tous les leurres : au plus 30 % des QCM du lot, et pas plus de la moitié dans une salle.
- [x] Pas d'indice de longueur : écarter l'option la plus longue et la plus courte, puis tirer au sort, donne au plus 35 % de bonnes réponses sur les QCM du lot (chiffre et méthode dans les notes).
- [x] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [x] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [x] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [x] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [x] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : agent `redacteur` | Heure : - | En cours : terminé (étapes 1 à 13)
- [x] Étape 1 : `perse.js`
- [x] Étape 2 : `seleucides.js`
- [x] Étape 3 : `parthes.js`
- [x] Étape 4 : `greco-bactriens.js`
- [x] Étape 5 : `sassanides.js`
- [x] Étape 6 : `hittites.js`
- [x] Étape 7 : `ourartou.js`
- [x] Étape 8 : `armenie-antique.js`
- [x] Étape 9 : `saba-himyar.js`
- [x] Étape 10 : `nabateens.js`
- [x] Étape 11 : garde-fou de `test-aventure.mjs`
- [x] Étape 12 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens et réponses soufflées
- [x] Étape 13 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Agent** : `redacteur` (Opus). **Fichiers** : les 10 chapitres, `front/scripts/test-aventure.mjs` (garde-fou 27 → 26, le total réel ; exemple `richesse`, voir ci-dessous) et ce ticket. `cards` et `recap` identiques à `main`.

### Décisions du chef de projet avant la revue (25/12/2026)
- `nabateens/richesse` : le leurre anachronique « Du pétrole » devient « La culture du riz ». Le test « biais : leurres suspects » lisait cette question en direct ; il utilise maintenant une question écrite en dur, ses vérifications ne changent pas.
- `sassanides/valerien-seul` : « le seul à avoir été capturé par un ennemi étranger » était contestable (Romain IV, empereur romain d'Orient, est capturé à Manzikert en 1071). Nouvel énoncé, toujours « vrai », même carte : « En 260, un empereur romain est fait prisonnier par les Perses. » Il ne donne aucune autre réponse du chapitre (`valerien` demande le nom, `ordre` cite Édesse sans date).

### Chiffres avant → après (lot)
- Questions : 166 → **176** (135 → 145 QCM, 21 vrai / faux, 10 questions d'ordre). 133 questions existantes modifiées. Total du site : 3697 → 3707.
- Signalées par `biais` : 32 → **0** ; leurres suspects : 5 → **0** ; réponse dans l'énoncé : 1 → **0** (`greco-bactriens/menandre`).
- Bonne réponse la plus longue, ex æquo compris : 65 / 135 (48 %) → **29 / 145 (20,0 %)** ; strictement : 37,8 % → **15,9 %**.
- Bonne réponse strictement la plus courte : 11,1 % → **13,8 %** ; au plus 28,6 % dans une salle (`armenie-antique`).
- Stratégie « écarter la plus longue et la plus courte, puis tirer au sort » (`visible.mjs`, scratchpad ; 25 % compté quand il ne reste aucune option) : **33 %**. Avant le ticket, 20 %, parce que la bonne réponse était très souvent la plus longue.
- Écart visible (au moins 4 caractères et 15 %) : 1 % pour la plus longue, 0 % pour la plus courte.
- Vrai / faux : 16 → **10 « vrai » sur 21 (47,6 %)**. Passées à « faux » : `seleucides/villes`, `parthes/auguste`, `greco-bactriens/issue`, `sassanides/jerusalem`, `ourartou/oubli`, `armenie-antique/toujours`.
- « Pourquoi » : 0 → **12** ; `perse` 2, `nabateens` 2, les autres 1. Toutes se lisent sur une carte `tier: 1`.

### `id` ajoutés (10 QCM), aucun retiré
`perse/pourquoi-messagers` (carte `route`), `perse/pourquoi-delegations` (`persepolis`), `seleucides/pourquoi-revolte` (`maccabees`), `parthes/pourquoi-chute` (`fin`), `sassanides/pourquoi-epuises` (`byzance`), `hittites/pourquoi-chute` (`fin`), `ourartou/pourquoi-canal` (`canal`), `armenie-antique/pourquoi-identite` (`fin`), `saba-himyar/pourquoi-fertile` (`arabie-heureuse`), `nabateens/pourquoi-soif` (`eau`). `greco-bactriens` : pas d'ajout, `origine` demande maintenant la cause (« Pourquoi des Grecs vivent-ils en Bactriane… »).

### Champ `carte` changé (11 questions, dont `seleucides/capitale` après la revue)
- `seleucides/babylone` : `chronologie` → `heritiers` (la prise de la ville y fonde le royaume).
- `ordre`, dans toutes les salles sauf `hittites` : éléments remplacés, chaque date se lit sur les cartes citées.

### Réponses soufflées corrigées (principales)
- `perse` : Cyrus dans `cresus`, `juifs` et `ordre`, Darius dans `darique`, les batailles dans `ordre`.
- `seleucides` : Séleucos et « 312 » dans `babylone`, `elephants` et `ordre`, les Maccabées dans `hanoucca`.
- `parthes` : Arsace et les Arsacides dans `ordre`, Ctésiphon dans `trajan`.
- `greco-bactriens` : Bactres dans `siege`, `issue` et `ordre`, Diodote, l'Inde et Aï Khanoum dans `ordre`, Aï Khanoum dans `delphes`, les Yuezhi dans `kouchans`.
- `sassanides` : Valérien dans `valerien-seul` et `ordre`, sa capture dans `valerien`, les Parthes et Ardachir dans `ordre`, « échec et mat » dans `shah-mat`.
- `hittites` : Babylone dans `babylone-garde` et `ordre`, Ramsès II dans `traite` et `ordre`, Hattusa dans `qadesh-issue` et `ordre`, l'Anatolie dans une explication.
- `ourartou` : l'Assyrie dans `musasir` et `sargon`, Menua et Sargon II dans `ordre`.
- `armenie-antique` : Tigrane dans `titre`, `lucullus`, `pompee`, `independance` et `ordre`, Mesrop Machtots dans `toujours`, « Rome et la Perse » réponse à la fois de `rivaux` et de `partage`.
- `saba-himyar` : Marib dans `barrage` et `gallus-echec`, l'encens dans `transport`, Himyar et Aksoum dans `ordre`, `monotheisme` et `aksoum`, le Yémen dans `shibam`.
- `nabateens` : Pétra dans cinq énoncés, Arétas IV dans `titre` et `ordre`, Antigone dans `ordre`.
- Laissés : Bactriane / Bactres, Séleucos / séleucide, Arsace / Arsacides, Hattusa / Hattusili (noms liés, impossibles à éviter).

### Leurres vrais ou défendables retirés
- `perse/behistun` (Persépolis : ses inscriptions ont aussi servi à déchiffrer le cunéiforme) ; `perse/dieu` (Zeus : Hérodote donne ce nom au grand dieu des Perses).
- `seleucides/capitale` (Damas, résidence de rois rivaux à la fin) ; `seleucides/hanoucca` (Kippour, lié à la purification du sanctuaire).
- `parthes/surena` (Arsace, nom de règne de tous les rois parthes) ; `sassanides/byzance` (Constantin, nom du fils et co-empereur d'Héraclius).
- `ourartou/canal` (Argishti Ier et Rusa Ier ont aussi fait de grands travaux d'eau ; énoncé daté « vers 800 av. J.-C. ») ; `ourartou/ecriture` (hiéroglyphes ourartéens).
- Leurres absurdes ou d'une autre époque remplacés aussi (canons, cipayes, Gengis Khan, pape, marchands vénitiens, Vikings, impressionnisme, football, pétrole, plastique, aluminium, avion, chemin de fer, électricité).

### Commandes
- `npm run data` → code 0, aucune erreur ni alerte (214 chapitres, 2978 cartes, 3707 questions). `npm run biais` → code 0.
- `npm run questions-cartes` → code 0, 0 salle sous le seuil. `npm run eclairs` → code 0, Découvrir 3 / 3 partout. Comparés à une copie de `main` : aucun total en baisse.
- `npm test` → code 0 (lint 0 erreur et 21 avertissements, 98 tests unitaires, build, e2e 6 réussis en 24,7 s).
- Comparaison des `id`, `cards` et `recap` : `cmp.mjs` (scratchpad), aucun doublon.
- **Sources** : les cartes des chapitres ; leurres vérifiés de mémoire, sans source ouverte.

### À regarder de près par le testeur
- `nabateens/pourquoi-soif` : la carte dit que les citernes sont secrètes et que les ennemis meurent de soif ; le lien de cause est clair, mais pas écrit mot pour mot.
- `nabateens/aretas` : les trois leurres sont de vrais rois nabatéens (Rabbel II, Obodas III, Malichos Ier) ; les dates de règne, ajoutées après la revue, les écartent.
- `parthes/pourquoi-chute` : la carte donne deux causes, les guerres contre Rome et les querelles ; seule la seconde est proposée.
- `hittites/pourquoi-chute` : les attaques des Peuples de la mer ne figurent pas dans les options.
- `saba-himyar/nom` : « L'Arabie déserte » est un vrai nom romain, mais pour une autre région.
- `sassanides/talmud` : le Talmud de Jérusalem est rédigé en Palestine romaine, hors de l'Empire sassanide.
- `perse/salamine` : explication corrigée (« la flotte des cités grecques » au lieu de « menée par Athènes », car le commandant en chef était un Spartiate).

### Cartes à revoir (signalé, non corrigé)
- `perse`, carte `religion` : elle laisse entendre que les rois achéménides suivent la religion de Zarathoustra ; les historiens en débattent.
- `greco-bactriens`, carte `monnaies` : « la plus grosse pièce d'or de l'Antiquité » ; plus prudent : « la plus grosse connue ».
- `sassanides`, carte `valerien` : « le seul empereur romain fait prisonnier par un ennemi étranger » ; à préciser, car Romain IV, empereur romain d'Orient, est capturé en 1071 (salles `byzance` et `seldjoukides`).

### Correction après revue (2026-12-25)
- **7 questions touchées, options inchangées** :
  - `nabateens/aretas` et `nabateens/titre` : le roi est désigné par ses dates de règne (9 av. J.-C. – 40 apr. J.-C., lues sur la carte `aretas`), plus par Hégra ;
  - `nabateens/burckhardt` : « se fait-il guider jusqu'à la capitale nabatéenne » (la carte dit qu'un guide le mène à Pétra en 1812) ;
  - `greco-bactriens/piece` : « la plus grosse pièce d'or connue » ;
  - `parthes/carrhes` : « vaincu à Carrhes », sans la mort de Crassus, absente de la carte ;
  - `parthes/ordre` : `origines` ajoutée au champ `carte` ;
  - `seleucides/capitale` : aucune carte de Découvrir ne dit qu'Antioche est la capitale. L'énoncé suit maintenant la légende de la carte `carte` (`tier: 1`) : « Vers 100 av. J.-C., autour de quelle ville de Syrie s'étend ce qui reste du royaume séleucide ? » Champ `carte` : `villes` → `carte`.
- Les trois chapitres où un énoncé change de sens (`nabateens`, `parthes`, `seleucides`) sont relus d'un bloc : aucun nouvel énoncé ne donne une autre réponse.
- **Fiches et cartes à revoir signalées par le testeur (non corrigées)** :
  - `content/people/aretas-iv.json` : « étend son royaume jusqu'à Hégra » (même idée sur la carte `aretas` de `nabateens`) ;
  - `content/discoveries/petra.json` : « révélée aux Européens […] en 1812 » (visite en 1812, récit publié en 1822) ;
  - `content/civs/sassanides.json` et `content/events/bataille-d-edesse.json` : « seul empereur romain fait prisonnier » ;
  - route royale : ≈ 2 700 km sur la carte de `perse`, environ 2 500 km dans la fiche.
- **Commandes** : `biais` → code 0, 0 question signalée sur le lot ; `npm run data` → code 0, aucune erreur ni alerte, 3707 questions ; `questions-cartes` et `eclairs` → code 0, 0 salle sous le seuil, rapports identiques à ceux d'avant la correction ; `npm test` → code 0 (lint 0 erreur et 21 avertissements, 98 tests unitaires, build, e2e 6 réussis en 25,6 s). Chiffres du lot inchangés.

## Notes du testeur

### Verdict du 2026-12-25 : RENVOYÉ
- Tests : `npm test` → code 0 (lint 0 erreur et 21 avertissements, 98 tests unitaires, build, e2e 6 réussis en 23,8 s). `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3707 questions). `biais`, `questions-cartes`, `eclairs` → code 0.
- Critères :
  - Questions signalées ✅ (0 sur les 10 salles ; 0 leurre suspect ; 0 réponse dans l'énoncé)
  - Réponse la plus longue ✅ (29 / 145, 20,0 % ; strictement 15,9 %)
  - Réponse la plus courte ✅ (13,8 % ; au plus 28,6 %, `armenie-antique`)
  - Indice de longueur ✅ (33 %, `visible.mjs` relu et relancé)
  - Vrai / faux ✅ (10 « vrai » sur 21, 47,6 %)
  - « Pourquoi » ✅ (`perse` 2, `nabateens` 2, les autres 1)
  - `id`, `cards`, `recap` ✅ (aucun `id` retiré, 10 ajoutés, aucun doublon, cartes et récapitulatifs identiques à `main`)
  - Données et tests ✅
  - Seuils ✅ (0 salle sous le seuil ; rapports comparés à ceux d'une copie de `main` : aucun total de salle en baisse)
  - Relecture factuelle : 0 erreur ❌ (corrections 1 à 3)
- Diff : conforme, aucun fichier hors liste. Garde-fou 27 → 26 : c'est toujours une égalité stricte avec le total réel. Exemple `richesse` : mêmes options et mêmes vérifications qu'avant, **test non affaibli**.
- Champ `carte` : les 10 changements sont justifiés (dates des 9 questions d'ordre lisibles sur les cartes citées ; `seleucides/babylone` se lit sur `heritiers`).
- Relecture factuelle (contenu) : 176 questions relues, 3 à corriger.
- Corrections demandées :
  1. `nabateens/aretas` — le leurre « Obodas III » est défendable : Strabon (XVI, 4, 24) place le village d'Egra, souvent rapproché de Hégra, « dans le territoire d'Obodas » en 25 av. J.-C., donc avant Arétas IV. Le roi qui étend le royaume jusque-là n'est pas sûr. — Identifier le roi par ses dates, écrites sur la carte : « Quel roi nabatéen règne de 9 av. J.-C. à 40 apr. J.-C. et couvre sa capitale de monuments ? » Options inchangées.
  2. `nabateens/titre` — même point de départ fragile (« qui étend le royaume jusqu'à Hégra »). — « Quel titre officiel porte le roi nabatéen qui règne de 9 av. J.-C. à 40 apr. J.-C. ? » Options inchangées.
  3. `nabateens/burckhardt` — « révèle […] aux Européens » en 1812 est inexact : il visite la cité en 1812, son récit paraît en 1822. — « En quelle année l'explorateur Burckhardt se fait-il guider jusqu'à la capitale nabatéenne ? » Options inchangées.
- Remarques facultatives (non bloquantes) :
  - `greco-bactriens/piece` : « la plus grosse pièce d'or connue de l'Antiquité » serait plus prudent.
  - `seleucides/capitale` : la carte `villes` cite Antioche en Syrie sans dire qu'elle est capitale ; la réponse se déduit.
  - `parthes/carrhes` : la mort de Crassus est exacte, mais elle est dans la fiche, pas sur la carte ; « vaincu à Carrhes » suffirait.
  - `parthes/ordre` : « les Parnes » se lit sur `origines`, absente du champ `carte`.
  - `nabateens/titre` : le leurre « Celui qui protège les caravanes » rappelle la réponse de `richesse`.
- Points signalés par le développeur, jugés corrects : `pourquoi-soif`, `richesse`, `parthes/pourquoi-chute`, `hittites/pourquoi-chute`, `saba-himyar/nom` (l'énoncé précise « sud-ouest »), `talmud`, `salamine`, `valerien-seul`.
- Hors périmètre (cartes et fiches) : d'accord avec les trois cartes signalées par le développeur. S'y ajoutent `content/people/aretas-iv.json` (« étend son royaume jusqu'à Hégra »), `content/discoveries/petra.json` (« révélée aux Européens […] en 1812 »), la phrase « seul empereur romain fait prisonnier » dans `content/civs/sassanides.json` et `content/events/bataille-d-edesse.json`, et la route royale : ≈ 2 700 km sur la carte de `perse`, environ 2 500 km dans la fiche.
- Limites : sources ouvertes seulement pour les corrections 1 et 3 (Strabon en traduction ; Wikipédia pour la date de 1822). Le reste est relu face aux cartes, aux fiches et de mémoire.

### Verdict du 2026-12-25 (seconde revue, commit c1b4496) : VALIDÉ
- Tests : `npm test` → code 0 (lint 0 erreur et 21 avertissements, 98 tests unitaires, build, e2e 6 réussis en 17,9 s). `npm run data` → code 0, 0 erreur, 0 alerte (3707 questions). `biais`, `questions-cartes`, `eclairs` → code 0.
- Critères :
  - Questions signalées ✅ (0 sur le lot ; 0 leurre suspect ; 0 réponse dans l'énoncé)
  - Réponse la plus longue ✅ (29 / 145, 20,0 % ; strictement 15,9 %)
  - Réponse la plus courte ✅ (13,8 % ; au plus 28,6 %, `armenie-antique`)
  - Indice de longueur ✅ (33 %)
  - Vrai / faux ✅ (10 « vrai » sur 21, 47,6 %)
  - « Pourquoi » ✅ (`perse` 2, `nabateens` 2, les autres 1)
  - `id`, `cards`, `recap` ✅ (aucun `id` retiré, 10 ajoutés, aucun doublon, cartes et récapitulatifs identiques à `main`)
  - Données et tests ✅
  - Seuils ✅ (0 salle sous le seuil ; aucun total de salle en baisse face à une copie de `main`)
  - Relecture factuelle ✅ (0 erreur restante, une seule bonne réponse par question)
- Diff depuis 1b6b43a : 7 questions dans 4 chapitres, et ce ticket ; options inchangées. Aucun fichier hors liste.
- Relecture factuelle (contenu) : les 7 questions changées, puis les 4 chapitres concernés relus d'un bloc ; les 6 autres chapitres n'ont pas changé depuis la première relecture. 0 erreur, aucune réponse soufflée.
  - `nabateens/aretas`, `nabateens/titre` : les dates de règne sont sur la carte `aretas` et écartent les trois autres rois.
  - `nabateens/burckhardt` : conforme à la carte (un guide le mène à Pétra en 1812).
  - `greco-bactriens/piece` : formulation prudente, réponse inchangée.
  - `parthes/carrhes` : se lit entièrement sur la carte ; Crassus est le seul choix possible.
  - `parthes/ordre` : les quatre éléments se lisent sur les trois cartes citées.
  - `seleucides/capitale` : se lit mot pour mot dans la légende de la carte `carte` ; aucun leurre défendable.
- Champ `carte` : 11 changements (9 questions d'ordre, `seleucides/babylone`, `seleucides/capitale`), tous justifiés.
- Reste hors périmètre : les cartes et fiches signalées plus haut, à traiter dans un autre ticket.
