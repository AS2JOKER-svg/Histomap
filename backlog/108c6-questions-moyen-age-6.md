---
id: 108c6
titre: Questions du Moyen Âge, lot 6 — Inde, Insulinde et Océanie (9 salles)
statut: done
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/chola.js, front/src/data/revision/sultanat-de-delhi.js, front/src/data/revision/vijayanagara.js, front/src/data/revision/srivijaya.js, front/src/data/revision/majapahit.js, front/src/data/revision/sultanat-de-malacca.js, front/src/data/revision/maoris.js, front/src/data/revision/tui-tonga.js, front/src/data/revision/rapa-nui.js]
---
## Contexte
Lot 6 sur 8 du Moyen Âge (tickets 108 et 109, 74 salles). État au 26/12/2026 sur ces 9 salles (mêmes signaux que `npm run biais`) : 150 questions rédigées, dont 122 QCM ; bonne réponse la plus longue, ex æquo compris : 62 QCM (51 %), strictement 40 % ; strictement la plus courte : 7 % ; **38 questions signalées** (dont 7 leurres suspects et 4 réponses dans l'énoncé) ; vrai / faux : 15 « vrai » sur 19. Il manque environ 4 questions « pourquoi ».
Salles du tronc : . Les autres sont des annexes.
À faire après : 027, 108c5. Modèles : tickets 108b4 et 108b5 (specs et notes), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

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
- [x] Bonne réponse la plus longue (ex æquo compris) : moins de 30 % des QCM du lot (avant : 51 %).
- [x] Bonne réponse strictement la plus courte : au plus 30 % des QCM du lot, et pas plus de la moitié dans une salle.
- [x] Pas d'indice de longueur : écarter l'option la plus longue et la plus courte, puis tirer au sort, donne au plus 35 % de bonnes réponses sur les QCM du lot (chiffre et méthode dans les notes).
- [x] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [x] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [x] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [x] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [x] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : redacteur (Opus) | Heure : 2026-12-27 | En cours : terminé
- [x] Étape 1 : `chola.js`
- [x] Étape 2 : `sultanat-de-delhi.js`
- [x] Étape 3 : `vijayanagara.js`
- [x] Étape 4 : `srivijaya.js`
- [x] Étape 5 : `majapahit.js`
- [x] Étape 6 : `sultanat-de-malacca.js`
- [x] Étape 7 : `maoris.js`
- [x] Étape 8 : `tui-tonga.js`
- [x] Étape 9 : `rapa-nui.js`
- [x] Étape 10 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens et réponses soufflées
- [x] Étape 11 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Agent** : `redacteur` (Opus). **Fichiers** : les 9 chapitres et ce ticket. `cards` et `recap` identiques à `main`. Un seul commit pour les 9 salles (pas de commit `wip` salle par salle).

### Chiffres avant → après (lot)
- Questions : 150 → **154** (122 → 126 QCM, 19 vrai / faux, 9 questions d'ordre). 145 questions existantes modifiées (parfois l'apostrophe seule). Total du site : 3775 → 3779.
- Signalées par `biais` : 38 → **0** ; leurres suspects : 7 → **0** ; réponse dans l'énoncé : 4 → **0**. Aucune question à justifier.
- Bonne réponse la plus longue, ex æquo compris : 50,8 % → **15,9 %** ; strictement : 40,2 % → **12,7 %**.
- Bonne réponse strictement la plus courte : 7,4 % → **13,5 %** ; au plus 4 QCM sur 14 dans une salle (`vijayanagara`).
- Stratégie « écarter la plus longue et la plus courte, puis tirer au sort » : **32,3 %** (avant : 21,1 %, la bonne réponse étant souvent la plus longue). Toutes les options de longueur maximale ou minimale sont écartées ; 25 % compté quand il ne reste rien (`lot.mjs`, scratchpad).
- Écart visible (au moins 4 caractères et 15 %) : 33 questions → **0**.
- Vrai / faux : 15 → **9 « vrai » sur 19 (47 %)**. Passées à « faux » : `chola/marine`, `sultanat-de-delhi/daulatabad`, `srivijaya/taxes`, `majapahit/ruse`, `maoris/haka`, `tui-tonga/sacre`, `rapa-nui/patate`. Passée à « vrai » : `tui-tonga/colonise`.
- « Pourquoi » comptés par `biais` : 2 dans `chola` et `tui-tonga`, 1 dans chacune des 7 autres salles, tous sur une carte `tier: 1`.

### `id` ajoutés (4 QCM), aucun retiré
`chola/pourquoi-flotte` (carte `srivijaya`), `vijayanagara/pourquoi-guerres` (`rivaux`), `majapahit/pourquoi-religions` (`religions`), `maoris/consequence-moas` (`moas`).

### Champ `carte` changé (toutes les cartes ajoutées sont en `tier: 1`)
`chola/rajaraja` (+ `temple`), `chola/lanka` (+ `rajendra`), et les questions d'ordre de `chola` (+ `srivijaya`), `sultanat-de-delhi` (+ `panipat`), `vijayanagara` (+ `talikota`), `majapahit` (+ `apogee`), `maoris` (+ `waitangi`), `tui-tonga` (+ `guerres`), `rapa-nui` (+ `paques`).

### Même `id`, fait demandé différent (à regarder de près)
- `chola/gange` : pourquoi Rajendra Ier fonde une capitale (le nom « Gangaikonda Cholapuram » donnait sa traduction) ; compte comme « pourquoi ». `chola/marine` : le résultat du raid (l'expédition navale est dans trois autres questions). `chola/nataraja` : ce que fait le dieu (« Shiva » donnait `shiva`).
- `sultanat-de-delhi/capitale` : le pays de Muhammad de Ghor (« Delhi » est dans le nom de la salle et dans presque tous les énoncés). `langue` : la langue d'Amir Khusrau, seule écrite sur la carte `khusrau`. `razia` : qui règne de 1236 à 1240, sans « seule femme ».
- `vijayanagara/raichur` : le lieu de la victoire de 1520 (la carte ne parle pas d'une forteresse prise).
- `majapahit/pays` : le pays qui a repris la formule comme devise (`devise` donnait l'Indonésie). `poeme` : il énumère des terres (la carte ne dit pas qu'il décrit la cour). `bali` : le refuge de la noblesse (« hindoue » donnait la moitié de `religions`).
- `sultanat-de-malacca/pays` : où la ville est fondée (aucune carte ne dit que Malacca est en Malaisie ; c'est dans l'explication, d'après la fiche). `malais` : la langue du commerce (« Malaisie » et « malais » donnaient `pays`).
- `maoris/mousquets` : l'arme qui donne son nom aux guerres (texte de la carte `chronologie`). `cook` : « arrive », car aucune carte ne parle d'un tour des îles.
- `tui-tonga/pays` : la constitution de 1875 (« Tonga » est dans le nom de la salle). `titre` : le sens de « tuʻi ». `origine` : le père du premier Tuʻi Tonga. `kava` : d'où on le tire. `colonise` : le protectorat de 1900 à 1970.
- `rapa-nui/roggeveen` : qui donne le nom européen (l'ancienne question et `nom` se donnaient la réponse) ; le jour de Pâques est dans l'explication de `nom`. `isolee` : la distance, au lieu de « l'une des plus isolées ».

### Réponses soufflées corrigées (principales)
- Listes d'ordre : Thanjavur et Srivijaya (`chola`) ; Razia, Tamerlan et Panipat (`sultanat-de-delhi`) ; Talikota et les sultanats (`vijayanagara`) ; les Chola, Majapahit et Cœdès (`srivijaya`) ; le Nagarakertagama (`majapahit`) ; Parameswara, la Chine et les Portugais (`sultanat-de-malacca`) ; Cook et Waitangi (`maoris`) ; Tasman et George Tupou Ier (`tui-tonga`) ; les Polynésiens, Roggeveen et le Chili (`rapa-nui`).
- Énoncés : « tamoule » (`chola/ramayana`), Krishnadevaraya (`poete`, `raichur`), « moine » et « bouddhiste » (`srivijaya`), Sumatra (`atisha`), Java et les Mongols (`majapahit/mongols`, `ruse`), les Portugais (`albuquerque`, `epices`), « chinois » (`zhenghe`), la Nouvelle-Zélande (`date`, `aotearoa`, `cook`), Waitangi (`versions`).

### Leurres défendables évités (principaux)
- `chola` : ni Uraiyur, ni Madurai, ni Gangaikonda Cholapuram ; `pandya` : pas de Hoysala ; `pourquoi-flotte` : ni butin, ni prestige.
- `sultanat-de-delhi` : pas d'Iltutmish (`premier`), pas de sanskrit ni de persan (`hindoustani`), pas de Nader Shah (`tamerlan`), pas de refus des marchands ni de manque de métal (`monnaie`).
- `vijayanagara` : ni Orissa ni Ceylan (`rivaux`), pas de sage (`fondateurs`), pas de Raichur (`talikota`), pas de motif religieux ni de diamants (`pourquoi-guerres`).
- `srivijaya` : pas de détroit de la Sonde, pas d'hindouisme, aucun savant qui a préparé l'identification. `majapahit/religions` : pas d'islam (tombes musulmanes près de la capitale).
- `sultanat-de-malacca` : pas d'hindouisme ni de bouddhisme (`religion`), pas de Siam (`chine`), pas de Magellan (`albuquerque`). `maoris` : ni `hapū`, ni `whānau`, ni Hawaiki ; `date` : ni le Xe ni le XIVe siècle, dates d'anciennes hypothèses. `rapa-nui` : ni Incas ni Mélanésiens (`habitants`), pas de sécheresse (`palmiers`), pas de navigateurs (`moai`).

### Points moins sûrs
- `sultanat-de-delhi/premier` et `esclave` : la carte donne Aibak comme premier sultan ; des historiens réservent ce titre à Iltutmish, qui n'est pas dans les choix.
- `majapahit/pourquoi-religions` : la carte dit que les deux religions sont « souvent vues comme deux chemins vers la même vérité », sans écrire « parce que ».
- `maoris/consequence-moas` : la carte dit la chasse puis la disparition ; le feu et les animaux introduits, cités par des chercheurs, ne sont pas dans les choix.
- `srivijaya/majapahit` parle de Palembang vers 1377 : un joueur peut en déduire la réponse de `disparition` (déjà le cas sur `main`).
- Leurres et faits hors cartes vérifiés de mémoire et par recherche dans les autres salles, sans source ouverte.

### Commandes
- `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3779 questions, 100 tests unitaires).
- `verif.sh` (scratchpad ; mêmes étapes que `npm test`, qui n'a pas été lancé lui-même) → code 0 : lint 0 erreur et 19 avertissements, validateurs, 100 tests unitaires, build, e2e 6 réussis en 28,8 s.
- `npm run biais`, `questions-cartes`, `eclairs` → code 0. 0 salle sous le seuil ; Découvrir 214 salles à 3 ; Approfondir : même répartition que `main` (30 salles à 5, 54 à 4, 67 à 3, 46 à 2, 14 à 1, 3 à 0).
- Comparaison des `id`, `cards` et `recap` avec `main` : `lot.mjs` (scratchpad), « structure : OK ».
- **Sources** : les cartes des 9 salles, la fiche de Malacca, les cartes des autres salles sur les mêmes sujets (`moghols`, `timourides`, `chine-mod`, `singapour`, `anuradhapura`, `gupta`, `lapita`).

### Cartes et fiches à corriger (signalé, non corrigé ; de mémoire, à vérifier)
- `sultanat-de-malacca`, carte `portugais`, `recap` et fiche : « Le sultan se réfugie plus au sud et fonde le sultanat de Johor » ; la fondation est en général attribuée à son fils, vers 1528. `johor` dit seulement « est fondé plus au sud ».
- `sultanat-de-malacca` : aucune carte ne dit que Malacca est en Malaisie ; l'ajouter à `fondation` permettrait de reposer la question. Carte `detroit` : les navires « doivent passer » par Malacca, alors que la carte `carte` de `srivijaya` cite aussi le détroit de la Sonde.
- `sultanat-de-delhi`, carte `fondation` : Aibak « premier sultan de Delhi », sans réserve ; il a surtout gouverné depuis Lahore, et son titre est discuté.
- `maoris`, carte `mousquets` : `fin: 1842`, mais le texte dit « jusqu'à la fin des années 1830 ».
- `majapahit`, cartes `declin` et `chronologie` : 1527 est une date parmi d'autres (1478 est aussi citée).
- `vijayanagara`, carte `capitale` : « Vers 1500 », mais Domingo Paes visite la ville vers 1520.
- `maoris`, carte `waitangi` : plus de 500 chefs signent « le 6 février 1840 » (voir « Corrections après le premier verdict »).

### Vérifications du chef de projet (27/12/2026)
- `lot.mjs` et `verif.sh` rejoués : chiffres du rédacteur confirmés (154 questions, 126 QCM, 0 signalée, plus longue 15,9 %, stratégie 32,3 %, « vrai » 9 sur 19), structure identique à `main`, code 0 (100 tests unitaires, 6 e2e).
- Lecture des 154 questions : doutes transmis au testeur sur `maoris/pa` (leurre « maison de réunion » : le mot désigne aussi un village d'aujourd'hui autour de sa maison commune), `maoris/pays` (« occupent »), `rapa-nui/regard` (« soleil levant »), `rapa-nui/palmiers` (« neiges abondantes »), `majapahit/pourquoi-religions` et `sultanat-de-delhi/capitale`.

### Corrections après le premier verdict (2026-12-27)
19 questions changées, aucun `id` touché.
- **Points bloquants (6)** : `chola/ordre`, `vijayanagara/ordre`, `majapahit/ordre`, `vijayanagara/paes`, `rapa-nui/palmiers` : textes attendus. `majapahit/pourquoi-religions` : texte attendu, sauf un leurre. Écart : « Elles sont nées à Java même » → « Elles sont nées dans l’archipel », car « Java » est la réponse d'`ile`.
- **Retouches (4)** : `maoris/pa`, `rapa-nui/regard`, `maoris/pays`, `majapahit/religions`, textes attendus.
- **Contrôle des 9 chapitres : 9 autres questions corrigées**
  - Leurre absurde pour le lieu ou l'époque :
    - `chola/chine` : Shang (IIe millénaire avant notre ère) → Tang.
    - `sultanat-de-delhi/monnaie` : « Des pirates volent les pièces » (Delhi est loin de la mer) → « Des voleurs vident le trésor ».
    - `vijayanagara/rivaux` : Birmanie et Népal, qui ne sont pas des voisins → Cachemire et Bengale.
    - `srivijaya/detroit` : Gibraltar, exclu par l'énoncé → Bab-el-Mandeb.
    - `majapahit/epices` : fourrures, laine et vin → « Celui du sel et des chevaux », « Celui de l’ivoire et du jade ».
    - `sultanat-de-malacca/epices` : fourrures, laine, sel → ivoire, tapis, thé.
    - `maoris/pounamu` : « Des roues de chariot » → « Des dalles de tombeau ».
    - `tui-tonga/pirogues` : « Des canots en peau de phoque » → « De grands radeaux de bambou ».
  - Réponse trahie par sa grammaire : `rapa-nui/rongorongo`, seul pluriel des quatre choix → deux leurres au pluriel.
- **Réponses soufflées** : `souffle.mjs` (scratchpad) cherche les mots de chaque bonne réponse dans les énoncés, choix, explications et listes d'ordre du chapitre ; tri à la main. Il ne reste que des homonymies ou des mots communs, dont :
  - `srivijaya/detroit` et `malacca` ont la même réponse, sans que l'une donne l'autre ; « mer de Chine » et « Chine des Ming » (`sultanat-de-malacca`) ;
  - `rapa-nui/patate` dit « En Polynésie », sans parler de Rapa Nui : laissé.
- **« Pourquoi »** : les autres causes sont énoncées par leur carte. Rien d'autre à changer.
- **Champ `carte`** : changé pour `chola/ordre` et `vijayanagara/ordre` (cartes `tier: 1`). Questions `eclairs` par salle, Découvrir / Approfondir, `main` → branche : `chola` 14/5 → 15/5, `vijayanagara` 13/3 → 14/3, `majapahit` 13/3 → 14/3, `maoris` 14/2 → 15/2, les 5 autres identiques.
- **Chiffres du lot** : 154 questions, 126 QCM, 0 signalée ; la plus longue 17,5 % (strictement 12,7 %) ; strictement la plus courte 13,5 %, au plus 4 sur 14 ; stratégie 31,7 % ; écart visible 0 ; 9 « vrai » sur 19. Ces chiffres et les textes ci-dessus remplacent ceux des sections précédentes.
- **Commandes** : `lot.mjs` → « structure : OK » ; `npm run data` → code 0, 0 erreur, 0 alerte (3779 questions, 100 tests unitaires) ; `biais`, `questions-cartes`, `eclairs` → code 0, 0 salle sous le seuil, répartition d'Approfondir du site inchangée ; `verif.sh` (mêmes étapes que `npm test`, non lancé lui-même) → code 0 : lint 0 erreur et 19 avertissements, validateurs, 100 tests unitaires, build, e2e 6 réussis en 27,7 s.
- Nouveaux leurres vérifiés de mémoire, sans source ouverte.
- **Carte à corriger, en plus** : `maoris`, carte `waitangi` : « Le 6 février 1840, plus de 500 chefs […] signent » ; une quarantaine de chefs signent ce jour-là, les plus de 500 signatures sont réunies dans les mois suivants (signalé par le testeur, de mémoire, à vérifier). `waitangi` et `versions` restent justes.

## Notes du testeur

### Verdict du 2026-12-27 : RENVOYÉ
- Tests : `verif.sh` (mêmes étapes que `npm test`, qui n'a pas été lancé lui-même) → code 0 : lint 0 erreur et 19 avertissements, validateurs, 100 tests unitaires, build, e2e 6 réussis, 42 s. `npm run data` → code 0, 0 erreur, 0 alerte (3779 questions). `biais`, `questions-cartes`, `eclairs` → code 0.
- Critères :
  - `biais` ✅ 0 signalée, 0 leurre suspect, 0 réponse dans l'énoncé (avant : 38, 7, 4)
  - plus longue ✅ 15,9 % ; plus courte ✅ 13,5 %, au plus 4 sur 14 dans une salle ; stratégie ✅ 32,3 % ; « vrai » ✅ 9 sur 19
  - « pourquoi » ✅ 2 dans `chola` et `tui-tonga`, 1 dans chacune des 7 autres salles, tous sur une carte `tier: 1`
  - `id`, `cards`, `recap` ✅ `lot.mjs` : « structure : OK », 4 `id` ajoutés, conformes à la liste
  - `questions-cartes` ✅ 0 salle sous le seuil ; `eclairs` ✅ comparé salle par salle (questions de Découvrir / d'Approfondir) : `chola` 14/5 → 15/5, `vijayanagara` 13/3 → 14/3, `majapahit` 13/3 → 14/3, `maoris` 14/2 → 15/2, les 5 autres identiques ; aucune question ne change de niveau
  - relecture factuelle ❌ 6 points bloquants ci-dessous
- Diff : conforme (9 chapitres et le ticket).
- Relecture factuelle (contenu) : 154 questions relues face à leur carte et comparées à `main` ; 0 bonne réponse fausse, 0 explication fausse ; 3 réponses soufflées par la question d'ordre, 1 leurre défendable, 1 leurre absurde, 1 cause absente de la carte.
- Corrections demandées (bloquantes) :
  1. `chola/ordre` — « Début du règne de Rajaraja Ier » donne le nom demandé par `rajaraja` et le place avant l'expédition de 1025 (la spec l'interdit) — `carte: ['vijayalaya', 'chronologie', 'temple', 'srivijaya']`, `items: ['Prise d’une ville par Vijayalaya', 'Achèvement du temple de Brihadishvara', 'Expédition navale à travers le golfe du Bengale', 'Fin de la dynastie chola']`
  2. `vijayanagara/ordre` — « Krishnadevaraya », seul empereur cité, est la réponse d'`apogee` — `carte: ['chronologie', 'krishnadevaraya', 'talikota']`, `items: ['Fondation de la ville', 'Apogée de l’empire', 'Pillage de la capitale', 'Fin de l’empire']`
  3. `majapahit/ordre` — « Hayam Wuruk », seul roi cité, est la réponse de `hayam` — `carte` inchangée, `items: ['Fondation de Majapahit', 'Poème énumérant les terres du royaume', 'Guerre de Paregreg', 'Fin de l’empire']`
  4. `vijayanagara/paes` — leurre « Lisbonne », ajouté par ce lot : dans son récit, Paes compare aussi le palais royal au château de Lisbonne (traduction de Sewell, « A Forgotten Empire ») — `options: ['Rome', 'Paris', 'Venise', 'Séville']`
  5. `majapahit/pourquoi-religions` — la carte ne dit pas pourquoi les deux religions se mêlent, seulement comment on les voit ; et le conditionnel « mèneraient », seul de son espèce, désigne la réponse — énoncé « Aux yeux de beaucoup à la cour de Majapahit, pourquoi les deux religions s’accordent-elles ? », `options: ['Elles mènent à la même vérité', 'Elles ont le même fondateur', 'Elles partagent un livre sacré', 'Elles sont nées à Java même']`
  6. `rapa-nui/palmiers` — « À cause de neiges abondantes » est absurde sur une île subtropicale — le remplacer par « À cause d’un tremblement de terre ». Le reste ne change pas : réponse et explication disent la même chose que la carte, débat compris.
- Retouches conseillées (non bloquantes, à faire dans le même passage) :
  1. `maoris/pa` — un pā peut aussi désigner un village d'aujourd'hui ; le leurre parle d'une maison, donc il reste faux, mais trop proche — « Une maison de réunion décorée » → « Une grande pirogue sculptée ».
  2. `rapa-nui/regard` — l'orientation de quelques plateformes vers le soleil est étudiée ; « la plupart » garde une seule réponse, mais mieux vaut l'éviter — « Vers le soleil levant » → « Vers les îlots voisins ».
  3. `maoris/pays` — « occupent » est le mot de la carte et n'est pas faux ; plus neutre : « Quelles grandes îles les Maoris peuplent-ils ? »
  4. `majapahit/religions` — le bouddhisme est dans 3 choix sur 4, ce qui aide à deviner — « Le bouddhisme et le taoïsme » → « Le jaïnisme et le taoïsme ».
- Mesure avec les 6 corrections et les 4 retouches (simulation, rien d'écrit dans les chapitres) : 0 question signalée parmi celles qui changent, plus longue 15,9 %, plus courte 13,5 %, stratégie 32,7 %, écart visible 0, toutes les cartes citées en `tier: 1`, mêmes comptes `eclairs` par salle que la branche.
- Doutes tranchés, rien à changer :
  - `sultanat-de-delhi/capitale` : la carte dit « un souverain de l'Afghanistan actuel » ; aucun autre choix n'est possible. `premier` : conforme à la carte, Iltutmish n'est pas proposé ; `esclave` reste vrai dans les deux lectures.
  - `maoris/consequence-moas` : la chasse puis la disparition « en un ou deux siècles » sont sur la carte.
  - `tui-tonga/colonise` : énoncé et explication conformes à la carte `royaume`.
  - Questions au même `id` et au fait changé : toutes justes, une seule réponse. Faits qui ne sont plus demandés : Malacca en Malaisie (gardé dans l'explication), l'origine des langues nationales de Malaisie et d'Indonésie, Bali hindoue, le persan comme langue de gouvernement. Pertes acceptables.
- Sources : cartes et fiches du jeu ; « A Forgotten Empire » (Project Gutenberg) pour Paes ; Te Aka Māori Dictionary pour « pā » (village fortifié, fort). Te Ara a refusé l'accès (403), sans nouvel essai. Le reste est vérifié de mémoire, dont l'orientation des plateformes de Rapa Nui et le sens actuel de « pā ».
- Cartes à corriger (non bloquant) : les signalements du rédacteur me paraissent fondés (de mémoire). J'ajoute `maoris`, carte `waitangi` : le 6 février 1840, une quarantaine de chefs signent ; les plus de 500 signatures sont réunies dans les mois suivants (de mémoire, à vérifier). `waitangi` et `versions` restent justes.

### Verdict du 2026-12-27 (seconde revue, commit 4851a83) : VALIDÉ
- Tests : `BROWSER=none verif.sh` (mêmes étapes que `npm test`, non lancé lui-même) → code 0 : lint 0 erreur et 19 avertissements, validateurs, 100 tests unitaires, build, e2e 6 réussis, 36 s. `npm run data` → code 0, 0 erreur, 0 alerte (3779 questions). `biais`, `questions-cartes`, `eclairs` → code 0.
- Critères : tous vérifiés ✅
  - `lot.mjs` : « structure : OK » ; 0 question signalée ; plus longue 17,5 % (strictement 12,7 %) ; plus courte 13,5 %, au plus 4 sur 14 ; stratégie 31,7 % ; écart visible 0 ; « vrai » 9 sur 19 ; « pourquoi » 2 dans `chola` et `tui-tonga`, 1 dans les 7 autres salles
  - `questions-cartes` : 0 salle sous le seuil ; `eclairs` par salle face à `main` : +1 en Découvrir pour `chola`, `vijayanagara`, `majapahit`, `maoris`, les 5 autres identiques, aucune question perdue
- Diff : conforme (9 chapitres et le ticket) ; 19 questions changées, comme annoncé.
- Relecture factuelle (contenu) : les 19 questions relues comme neuves face à leur carte, puis les 9 chapitres dans les deux sens ; 0 erreur, une seule bonne réponse, aucune réponse soufflée. Les 6 points bloquants et les 4 retouches sont faits. Nouveaux leurres vérifiés de mémoire.
- Points regardés de près :
  - `chola/chine` : la dynastie Tang finit en 907 ; « au XIe siècle » l'exclut, une seule réponse.
  - `majapahit/pourquoi-religions` : écart accepté et meilleur que mon texte (« Java » est la réponse d'`ile`) ; les deux religions viennent de l'Inde, le leurre est faux.
  - `rapa-nui/patate` : l'énoncé ne dit pas que Rapa Nui est en Polynésie ni qui l'a peuplée ; il ne donne pas `habitants`.
- Aucune réserve. Les cartes signalées dans les notes restent à corriger dans un autre ticket ; aucune question n'en devient fausse.
