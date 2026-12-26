---
id: 108c3
titre: Questions du Moyen Âge, lot 3 — Méditerranée et monde musulman (9 salles)
statut: done
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/califat.js, front/src/data/revision/seldjoukides.js, front/src/data/revision/al-andalus.js, front/src/data/revision/reconquista-royaumes.js, front/src/data/revision/italie-maritime.js, front/src/data/revision/etats-pontificaux.js, front/src/data/revision/almoravides-almohades.js, front/src/data/revision/mamelouks.js, front/src/data/revision/nubie-chretienne.js]
---
## Contexte
Lot 3 sur 8 du Moyen Âge (tickets 108 et 109, 74 salles). État au 26/12/2026 sur ces 9 salles (mêmes signaux que `npm run biais`) : 154 questions rédigées, dont 124 QCM ; bonne réponse la plus longue, ex æquo compris : 48 QCM (39 %), strictement 29 % ; strictement la plus courte : 16 % ; **17 questions signalées** (dont 0 leurres suspects et 0 réponses dans l'énoncé) ; vrai / faux : 16 « vrai » sur 21. Il manque environ 10 questions « pourquoi ».
Salles du tronc : `califat`. Les autres sont des annexes.
À faire après : 027, 108c2. Modèles : tickets 108b4 et 108b5 (specs et notes), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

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
- [x] Bonne réponse la plus longue (ex æquo compris) : moins de 30 % des QCM du lot (avant : 39 %).
- [x] Bonne réponse strictement la plus courte : au plus 30 % des QCM du lot, et pas plus de la moitié dans une salle.
- [x] Pas d'indice de longueur : écarter l'option la plus longue et la plus courte, puis tirer au sort, donne au plus 35 % de bonnes réponses sur les QCM du lot (chiffre et méthode dans les notes).
- [x] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [x] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [x] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [x] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [x] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : terminé
- [x] Étape 1 : `califat.js`
- [x] Étape 2 : `seldjoukides.js`
- [x] Étape 3 : `al-andalus.js`
- [x] Étape 4 : `reconquista-royaumes.js`
- [x] Étape 5 : `italie-maritime.js`
- [x] Étape 6 : `etats-pontificaux.js`
- [x] Étape 7 : `almoravides-almohades.js`
- [x] Étape 8 : `mamelouks.js`
- [x] Étape 9 : `nubie-chretienne.js`
- [x] Étape 10 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens et réponses soufflées
- [x] Étape 11 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Agent** : `redacteur` (Opus). **Fichiers** : les 9 chapitres et ce ticket. `cards` et `recap` identiques à `main`.

### Chiffres avant → après (lot)
- Questions : 154 → **164** (124 → 134 QCM, 21 vrai / faux, 9 questions d'ordre). 147 questions existantes modifiées. Total du site : 3748 → 3758.
- Signalées par `biais` : 17 → **0** ; leurres suspects : 0 ; réponse dans l'énoncé : 0. Aucune question à justifier.
- Bonne réponse la plus longue, ex æquo compris : 38,7 % → **21,6 %** ; strictement : 29,0 % → **10,4 %**.
- Bonne réponse strictement la plus courte : 16,1 % → **12,7 %** ; au plus 3 QCM par salle (sur 14 ou 15).
- Stratégie « écarter la plus longue et la plus courte, puis tirer au sort » : **31,3 %** (avant : 25,2 %). Toutes les options de longueur maximale ou minimale sont écartées ; 25 % compté quand il ne reste rien (`lot.mjs`, scratchpad).
- Écart visible (au moins 4 caractères et 15 %) : 20 questions → **0**.
- Vrai / faux : 16 → **10 « vrai » sur 21 (48 %)**. Passées à « faux » : `califat/fatimides`, `seldjoukides/calife`, `al-andalus/mosquee`, `almoravides-almohades/maimonide`, `mamelouks/calife`, `nubie-chretienne/mosquee`.
- « Pourquoi » comptés par `biais` : `califat` 2, chaque annexe 1, tous sur une carte `tier: 1`.

### `id` ajoutés (10 QCM), aucun retiré
`califat/role-savants` (carte `sagesse`), `califat/consequence-1258` (`bagdad-1258`), `seldjoukides/pourquoi-division` (`fin`), `al-andalus/consequence-traductions` (`savoirs`), `reconquista-royaumes/pourquoi-privileges` (`repoblacion`), `italie-maritime/pourquoi-croises` (`dandolo`), `etats-pontificaux/pourquoi-conflit` (`empereurs`), `almoravides-almohades/pourquoi-espagne` (`youssef`), `mamelouks/pourquoi-defaite` (`ottomans`), `nubie-chretienne/role-traite` (`baqt`).

### Champ `carte` changé (3 questions d'ordre)
- `italie-maritime/ordre` : ajoute `dandolo`. `etats-pontificaux/ordre` : `donation`, `empereurs`, `avignon`, `prise`. `mamelouks/ordre` : ajoute `acre`. Toutes en `tier: 1`, chaque date s'y lit.

### Même `id`, fait demandé différent (à regarder de près)
- `seldjoukides/peuple` : d'où ils viennent (« Turcs » est dans plusieurs énoncés). `seldjoukides/rumi` : comment prient les derviches (« derviches tourneurs » n'avait que des leurres absurdes).
- `al-andalus/gibraltar` : la langue d'origine (« la montagne de Tariq » donnait `tariq`). `al-andalus/navas` : qui est vaincu en 1212 (le nom de la bataille est dans l'`ordre`).
- `italie-maritime/quatre` : quelle ville en fait partie (Amalfi) ; `tour` citait les quatre républiques, ce qui donnait « Florence ».
- `etats-pontificaux/pays` : quelle partie de l'Italie (`1870` répond « Le royaume d'Italie »). `chef` : les deux fonctions du pape (« pape » est partout). `calendrier` : quel pape (« Grégoire » donnait « grégorien »). `garde` : de quel pays viennent les soldats.
- `etats-pontificaux/canossa` : « roi de Germanie » au lieu d'« empereur » ; l'explication dit que Henri IV n'est couronné empereur qu'en 1084. La carte `empereurs` n'est pas touchée (idée 125).
- `almoravides-almohades/capitale` : où Marrakech est fondée (la ville est nommée par cinq questions ; `surnom` dit qu'elle est la capitale). `navas` : qui bat les Almohades. `or` : garde le dinar, demande quelle monnaie est imitée.
- `mamelouks/pays` : quelle région en plus de l'Égypte (« Égypte » est partout). `mot` : d'où viennent les premiers mamelouks (le sens du mot ne se lit sur aucune carte, et il donnait `origine`). `baybars` : qui prend Antioche (« le plus célèbre » est un jugement).
- `nubie-chretienne/religion` : de quel patriarche dépend l'Église (le titre de la salle donnait « christianisme »). `archers` : ce qu'ils visent.
- `califat/omeyyades` : la capitale choisie en 661. Cordoue était un leurre défendable (carte `fragmentation`).

### Réponses soufflées corrigées (principales)
- `califat` : « successeur » dans `chiites`. `seldjoukides` : Tughril dans `ordre`, l'Anatolie dans `croisade` et `ottomans`.
- `al-andalus` : Tariq et Abd al-Rahman III dans `ordre`, Cordoue dans `calife` et `maimonide`, « impôt spécial » dans `dhimmis` et dans l'explication d'`egalite`.
- `reconquista-royaumes` : Ferdinand dans `fusion`, 1469 et 1085 parmi les leurres de `grenade`, Valence dans `majorque`, « royaume chrétien » dans `uni` et `asturies`.
- `italie-maritime` : « doge » dans `dandolo`, `democratie` et `polo-prison`, saint Marc et Constantinople dans `ordre`.
- `etats-pontificaux` : Pépin, Charlemagne, Avignon et Rome dans `ordre`. `almoravides-almohades` : Las Navas de Tolosa dans `ordre`.
- `mamelouks` : Le Caire dans `calife`, `voyageur` et `hopital`, Acre et les Ottomans dans `ordre`. `nubie-chretienne` : Dongola dans `dongola` et `mosquee`, « baqt » dans `duree` et `ordre`, les Mamelouks dans `ordre`.
- Laissés : Cordoue dans `al-andalus/mosquee`, qui ne dit pas qu'elle est la capitale ; des noms repris comme leurres d'une question voisine.

### Leurres défendables évités (principaux)
- `califat/karbala` : ni Ali ni Abou Bakr ni Othman (des proches de Husayn portant ces noms y meurent aussi) ; l'énoncé demande un petit-fils du Prophète. `califat/1258` : ni Géorgiens, ni Arméniens, ni Seldjoukides, présents aux côtés des Mongols. `califat/avicenne` : pas de livre des animaux.
- `seldjoukides/konya` : pas de Nicée, capitale avant Konya. `seldjoukides/capitale` : ni Bagdad ni Merv. `pourquoi-division` : pas de famine.
- `al-andalus/capitale` : pas de Séville, siège des premiers gouverneurs. `al-andalus/averroes` : pas de Platon, qu'Averroès commente aussi.
- `reconquista-royaumes/mudejars` : pas de morisques. `tolede` : pas de Madrid, prise à la même époque.
- `italie-maritime/croisade` : ni Zara ni Thessalonique. `pourquoi-croises` : ni reliques, ni promesse d'argent. `ducat` : le florin est de Florence.
- `etats-pontificaux/election` : pas de « peuple de Rome », vrai avant le XIe siècle. `jules` : ni Sixte IV ni Paul III. `avignon` : pas de Viterbe.
- `almoravides-almohades/zallaqa` : pas d'Aragon, dont des troupes sont présentes. `averroes` : pas d'Ibn Tufayl. `youssef` : pas d'Abu Bakr ibn Umar.
- `mamelouks/acre` : ni Tyr ni Sidon, tombées aussi en 1291. `pourquoi-defaite` : pas de trahison, motif avancé par des historiens.

### Points moins sûrs
- `almoravides-almohades/youssef` : des sources attribuent la fondation de Marrakech à Abu Bakr ibn Umar ; l'énoncé dit « selon la tradition », la carte non.
- `califat/talas` : le lien entre la bataille et la diffusion du papier est discuté ; la question reprend la carte (« après la bataille »).
- `reconquista-royaumes/reconquista` : l'explication ajoute que le mot est moderne, ce que la carte ne dit pas.
- `italie-maritime/polo-chine` : quelques historiens doutent du séjour en Chine ; la carte et l'opinion la plus courante l'acceptent.
- Leurres vérifiés de mémoire : `koutoubia` (Zitouna à Tunis, Qarawiyyine à Fès), `fin` (Hafsides), `shajar` (Sitt al-Mulk, Razia Sultana, Zubayda), `theodora` (Irène, Hélène, Eudoxie).

### Commandes
- `verif.sh` (scratchpad ; mêmes étapes que `npm test`, qui n'a pas été lancé lui-même) → code 0 : lint 0 erreur et 19 avertissements, validateurs, 99 tests unitaires, build, e2e 6 réussis en 23,5 s.
- `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3758 questions). `npm run biais` → code 0.
- `npm run questions-cartes` → code 0, 0 salle sous le seuil. `npm run eclairs` → code 0, Découvrir 3 / 3 partout, répartition d'Approfondir inchangée pour le site.
- Comparaison des `id`, `cards` et `recap` avec `main` : `lot.mjs` (scratchpad), « structure : OK », aucun doublon.
- **Sources** : les cartes et les fiches des 9 salles, les cartes des autres salles sur les mêmes sujets (`byzance`, `francs`, `mongols`, `serg`, `espagne`, `wisigoths`) ; leurres vérifiés de mémoire, sans source ouverte.

### Cartes et fiches à corriger (signalé, non corrigé)
- `etats-pontificaux`, fiche (`datesCles` 1077 et note de Grégoire VII) : « L'empereur Henri IV », même inexactitude que la carte `empereurs` (idée 125).
- `etats-pontificaux`, carte `pape` : « élu par les cardinaux » ; ce n'est vrai qu'à partir du XIe siècle (décret de 1059), alors que la salle commence en 754.
- `almoravides-almohades`, carte `youssef` : « Il fonde Marrakech vers 1070 » ; « selon la tradition » serait plus prudent.
- `mamelouks`, carte `ain-jalut` et fiche : « première grande défaite des Mongols dans une bataille rangée » ; discutable (Parwan, 1221). « L'une des premières » suffirait.
- `califat`, carte `papier` : la diffusion du papier « après la bataille de Talas » est un récit traditionnel, discuté par les historiens.
- Points relevés par le testeur (aucune question n'en devient fausse) :
  - `mamelouks`, carte `mamelouks` : « steppes d'Asie » ; préciser « du nord de la mer Noire à l'Asie centrale » (beaucoup des premiers mamelouks sont des Kiptchaks).
  - `italie-maritime`, carte `chioggia` : ne dit pas que la paix de Turin (1381) coûte la Dalmatie à Venise.

### Vérifications du chef de projet (26/12/2026)
- `lot.mjs` et `verif.sh` rejoués : chiffres du rédacteur confirmés (164 questions, 134 QCM, 0 signalée, stratégie 31,3 %, « vrai » 10 sur 21), structure identique à `main`, code 0 (99 tests unitaires, 6 e2e).
- Lecture des 164 questions sans les cartes : aucune erreur nette ; la liste des questions au même `id` qui demandent un autre fait est à contrôler une par une par le testeur.

### Corrections après le premier verdict (2026-12-26)
- **Points bloquants**
  - `califat/consequence-1258` : le leurre sur Damas est retiré. Écart : « Il ramène les Omeyyades au pouvoir » dirait que les Omeyyades ont perdu le pouvoir avant Bagdad, ce qui aide pour `bagdad` ; remplacé par « Il chasse les musulmans de l'Irak ». Les deux autres leurres sont retouchés : « livre » au lieu de « rend », et l'Inde au lieu de l'Espagne (elle aidait pour `espagne`).
  - `al-andalus/ordre` : « Fondation d'un émirat par un prince omeyyade ». Écart de forme : les autres éléments sont des noms, pas des phrases.
  - `italie-maritime/chioggia` : « La Hongrie » → « Florence ». En plus, « Padoue », alliée de Gênes, → « Sienne ».
- **Retouches** : `mamelouks/mot`, `etats-pontificaux/chef`, `nubie-chretienne/role-traite` et `almoravides-almohades/navas` au texte attendu.
- **Contrôle des trois défauts dans les 9 chapitres : autres cas trouvés et corrigés**
  - Leurre ou choix qui aide pour une autre question :
    - `seldjoukides/pourquoi-division` : « Les Mongols prennent sa capitale » (aidait `mongols`) → « Les Arabes… » ; « Le calife partage l'empire… » (disait que le califat existe encore, réponse de `calife`) → « Son sultan meurt sans laisser de fils ».
    - `reconquista-royaumes/uni` : les choix d'`asturies` et de `majorque` montrent plusieurs royaumes, donc « un seul royaume » était forcément faux. L'énoncé devient « Au Moyen Âge, les royaumes chrétiens d'Espagne vivent en paix entre eux. » (faux, même carte) ; explication réécrite. `reconquista` : la guerre « entre la Castille et le Portugal » → « entre les Français et les Anglais ».
    - `almoravides-almohades/pourquoi-espagne` : « Ils fuient une révolte à Marrakech » (disait que la ville existe avant 1086, donc l'`ordre`) → « Ils fuient une épidémie de peste ».
  - Élément d'ordre à deux sens :
    - `califat/expansion-ordre` : l'Égypte et l'Espagne ont connu d'autres conquêtes ; l'énoncé précise « tous antérieurs à l'an 800 ».
    - `al-andalus/ordre` : « Chute de Grenade » → « Chute du royaume de Grenade ».
    - `reconquista-royaumes/ordre` : Tolède est prise aussi par les musulmans vers 711 ; l'énoncé demande des « victoires chrétiennes ».
    - `etats-pontificaux/ordre` : « Fin du grand schisme d'Occident », pour écarter celui de 1054.
    - `nubie-chretienne/ordre` : le siège de Dongola et sa paix pouvaient désigner 1276, et Faras a eu une première église avant 652. Nouveaux éléments : « Fin du royaume de Méroé », « Conversion de la Nobadie au christianisme », « Premier traité de paix avec le califat », « Chute de l'Alodie ». `carte` : `chronologie` → `royaumes`, `dongola`, `chronologie`, toutes en `tier: 1`.
  - Allié ou protecteur d'un camp parmi les leurres :
    - `califat/1258` : croisés (des Francs d'Antioche sont cités aux côtés des Mongols) → Mamelouks. `mamelouks/ain-jalut` : croisés (Antioche, alliée des Mongols) → Berbères.
    - `seldjoukides/mongols` : croisés et Byzantins (des Francs et des Grecs combattent avec le sultan) → Hongrois et Fatimides.
    - `etats-pontificaux/1870` : l'Empire français, protecteur du pape, et la Prusse, ancienne alliée de l'Italie → l'Empire russe et le royaume d'Espagne.
    - `almoravides-almohades/fin` : Hafsides, dont les Mérinides reconnaissent alors l'autorité → Idrissides.
    - `mamelouks/ottomans` : Safavides, en contact avec les Mamelouks contre les Ottomans → Espagnols. `mamelouks/baybars` : Qalawun, émir de Baybars à cette époque → Barquq ; Qutuz n'était déjà plus proposé.
    - `mamelouks/pourquoi-defaite` : « Les croisés débarquent à nouveau » → « Une flotte de croisés les attaque » (plus d'allusion à une croisade passée).
- **Relecture** : les 9 chapitres relus en entier après les changements, dans les deux sens, leurres et explications compris. Aucune bonne réponse changée, sauf le texte de `mamelouks/mot`.
- **Moins sûr** : ces alliances et contingents sont vérifiés de mémoire ; dans le doute, le leurre est changé.
- **Chiffres du lot** : 164 questions, 134 QCM, 0 signalée ; la plus longue 21,6 % (strictement 10,4 %) ; strictement la plus courte 13,4 % (au plus 4 sur 14, `seldjoukides`) ; stratégie 31,3 % ; écart visible 0 ; 10 « vrai » sur 21.
- **Commandes** : `lot.mjs` → « structure : OK » ; `verif.sh` → code 0 (lint 0 erreur et 19 avertissements, validateurs, 99 tests unitaires, build, e2e 6 réussis en 14,2 s).

## Notes du testeur

### Verdict du 2026-12-26 : RENVOYÉ
- Tests : `verif.sh` (mêmes étapes que `npm test`, qui n'a pas été lancé lui-même) → code 0 : lint 0 erreur et 19 avertissements, validateurs, 99 tests unitaires, build, 6 e2e réussis. `npm run data` → code 0, 0 erreur, 0 alerte (3758 questions).
- Critères :
  - `biais` ✅ 0 question signalée sur les 9 salles, 0 leurre suspect, 0 réponse dans l'énoncé.
  - Bonne réponse la plus longue ✅ 21,6 % (strictement 10,4 %). Strictement la plus courte ✅ 12,7 %, au plus 3 par salle.
  - Stratégie de longueur ✅ 31,3 %. « Vrai » ✅ 10 sur 21.
  - « Pourquoi » ✅ 2 dans `califat`, 1 par annexe, toutes sur une carte `tier: 1`.
  - `id`, `cards`, `recap` ✅ `lot.mjs` : structure OK, 10 `id` ajoutés, aucun retiré.
  - `questions-cartes` et `eclairs` ✅ code 0, 0 salle sous le seuil, Découvrir 3 / 3 partout, Approfondir inchangé.
  - Relecture factuelle ❌ 3 questions à corriger (ci-dessous).
- Diff : conforme, les 9 chapitres et le ticket ; aucun test ni validateur touché.
- Relecture factuelle : 164 questions relues avec leurs cartes et leur version de `main`, de mémoire et avec les autres salles, sans source externe ouverte ; 3 bloquantes, 4 retouches. Les faits partagés entre salles (Las Navas, Zallaqa, Manzikert, 1204, Aïn Djalout, Bagdad 1258, Canossa) concordent. Sujets sensibles : ton neutre, rien à reprendre.
- Même `id`, autre fait : changements justifiés, aucune question moins bonne au point d'être refusée. Seule perte notable : `nubie-chretienne/religion` ne demande plus la conversion au christianisme, mais `theodora` la couvre et le titre de la salle la donnait.
- Points moins sûrs du rédacteur : `youssef` (« selon la tradition », Abu Bakr ibn Umar absent des choix), `talas` (énoncé seulement chronologique), `reconquista` (le mot est bien moderne) et `polo-chine` (opinion la plus courante) sont acceptés.
- Corrections demandées (bloquantes) :
  1. `califat/consequence-1258` — le leurre « Il ramène la capitale à Damas » dit que Damas a déjà été capitale : il souffle `califat/omeyyades` — le remplacer par « Il ramène les Omeyyades au pouvoir ».
  2. `al-andalus/ordre` — « Fondation d'un émirat » peut aussi désigner l'émirat de Grenade (XIIIe siècle, après Las Navas de Tolosa), donc deux ordres possibles — « Un prince omeyyade fonde un émirat ».
  3. `italie-maritime/chioggia` — leurre « La Hongrie » défendable : à la paix de Turin (1381), Venise lui laisse la Dalmatie et lui verse un tribut — le remplacer par « Florence ».
- Retouches de style (non bloquantes, à faire dans le même passage) :
  1. `mamelouks/mot` — réponse conforme à la carte et seule possible, mais beaucoup des premiers mamelouks du sultanat sont des Kiptchaks des steppes au nord de la mer Noire — « Des grandes steppes ».
  2. `etats-pontificaux/chef` — « États pontificaux » dans l'énoncé fait écho à « chef d'État » — « Au Moyen Âge, quelles sont les deux fonctions du pape ? ».
  3. `nubie-chretienne/role-traite` — l'Égypte de 652 est une province du califat, pas un royaume — leurre « Il unit les deux pays ».
  4. `almoravides-almohades/navas` — le leurre « Une révolte de tribus berbères » rappelle la réponse de `peuple` — « Une révolte de tribus du Sahara ».
- Cartes et fiches à corriger : les 5 signalements du rédacteur sont fondés. À ajouter, sans bloquer : `mamelouks`, carte `mamelouks`, « steppes d'Asie » (préciser « du nord de la mer Noire à l'Asie centrale ») ; `italie-maritime`, carte `chioggia`, qui ne dit pas que la paix de Turin coûte la Dalmatie à Venise.

### Verdict du 2026-12-26 (seconde revue) : VALIDÉ
- Tests : `verif.sh` (mêmes étapes que `npm test`, qui n'a pas été lancé lui-même) → code 0 : lint 0 erreur et 19 avertissements, validateurs, 99 tests unitaires, build, 6 e2e réussis en 22,9 s. `npm run data` → code 0, 0 erreur, 0 alerte (3758 questions).
- Critères, tous ✅ :
  - `biais` : 0 question signalée, 0 leurre suspect, 0 réponse dans l'énoncé.
  - Longueurs : la plus longue 21,6 % (strictement 10,4 %) ; strictement la plus courte 13,4 %, au plus 4 sur 14 ; stratégie 31,3 %.
  - « Vrai » 10 sur 21 ; « pourquoi » 2 dans `califat`, 1 par annexe.
  - `id`, `cards`, `recap` : `lot.mjs`, structure OK.
  - `questions-cartes` et `eclairs` : code 0, résumés identiques à ceux de la première revue malgré le champ `carte` changé.
- Diff : conforme, les 9 chapitres et le ticket.
- Relecture factuelle : les questions changées relues comme neuves, puis les 9 chapitres dans les deux sens ; 0 erreur. Les 3 points bloquants et les 4 retouches sont corrigés.
  - `califat/consequence-1258` : écart accepté. « Il chasse les musulmans de l'Irak » est faux, neutre et naturel, et ne souffle rien.
  - `al-andalus/ordre` : écart accepté, un seul ordre possible.
  - `nubie-chretienne/ordre` : IVe siècle (carte `royaumes`), 543 (`chronologie`), 652 (`dongola`), vers 1504 (`chronologie`) ; ordre sans ambiguïté, les trois cartes en `tier: 1`.
  - `reconquista-royaumes/uni` : faux d'après la carte `royaumes`, et l'explication reprend la carte.
- Limite de méthode : relecture faite avec les cartes, les autres salles et de mémoire, sans source externe ouverte. Aucun doute sur une question.
- Aucune réserve.
