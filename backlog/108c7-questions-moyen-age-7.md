---
id: 108c7
titre: Questions du Moyen Âge, lot 7 — Afrique (10 salles)
statut: done
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/mali.js, front/src/data/revision/ghana-med.js, front/src/data/revision/songhai.js, front/src/data/revision/kanem-bornou.js, front/src/data/revision/royaume-du-benin.js, front/src/data/revision/kongo.js, front/src/data/revision/cites-swahilies.js, front/src/data/revision/buganda.js, front/src/data/revision/zimbabwe-civilisation.js, front/src/data/revision/monomotapa.js]
---
## Contexte
Lot 7 sur 8 du Moyen Âge (tickets 108 et 109, 74 salles). État au 26/12/2026 sur ces 10 salles (mêmes signaux que `npm run biais`) : 175 questions rédigées, dont 138 QCM ; bonne réponse la plus longue, ex æquo compris : 67 QCM (49 %), strictement 38 % ; strictement la plus courte : 17 % ; **28 questions signalées** (dont 1 leurres suspects et 3 réponses dans l'énoncé) ; vrai / faux : 17 « vrai » sur 27. Il manque environ 10 questions « pourquoi ».
Salles du tronc : `mali`. Les autres sont des annexes.
À faire après : 027, 108c6. Modèles : tickets 108b4 et 108b5 (specs et notes), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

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
- [x] Bonne réponse la plus longue (ex æquo compris) : moins de 30 % des QCM du lot (avant : 49 %).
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
- [x] Étape 1 : `mali.js`
- [x] Étape 2 : `ghana-med.js`
- [x] Étape 3 : `songhai.js`
- [x] Étape 4 : `kanem-bornou.js`
- [x] Étape 5 : `royaume-du-benin.js`
- [x] Étape 6 : `kongo.js`
- [x] Étape 7 : `cites-swahilies.js`
- [x] Étape 8 : `buganda.js`
- [x] Étape 9 : `zimbabwe-civilisation.js`
- [x] Étape 10 : `monomotapa.js`
- [x] Étape 11 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens et réponses soufflées
- [x] Étape 12 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Agent** : `redacteur` (Opus). **Fichiers** : les 10 chapitres et ce ticket. `cards` et `recap` identiques à `main`. Un seul commit pour les 10 salles (pas de commit `wip` salle par salle).

### Chiffres avant → après (lot)
- Questions : 175 → **183** (138 → 146 QCM, 27 vrai / faux, 10 questions d'ordre). Total du site : 3779 → 3787.
- Signalées par `biais` : 28 → **0** ; leurres suspects : 1 → **0** ; réponse dans l'énoncé : 3 → **0**. Aucune question à justifier.
- Bonne réponse la plus longue, ex æquo compris : 48,6 % → **21,9 %** ; strictement : 37,7 % → **10,3 %**.
- Bonne réponse strictement la plus courte : 16,7 % → **11,0 %** ; au plus 3 QCM dans une salle (3 sur 13 au Bénin).
- Stratégie « écarter la plus longue et la plus courte, puis tirer au sort » : **32,4 %** (avant : 18,5 %). Toutes les options de longueur maximale ou minimale sont écartées ; 25 % compté quand il ne reste rien (`lot.mjs`, scratchpad).
- Écart visible (au moins 4 caractères et 15 %) : 32 questions → **0**.
- Vrai / faux : 17 → **12 « vrai » sur 27 (44 %)**. Passées à « faux » : `mali/chameaux`, `songhai/hostile`, `kanem-bornou/bornou`, `royaume-du-benin/pillage`, `kongo/provinces`, `cites-swahilies/sac`, `buganda/religions`, `zimbabwe-civilisation/mortier`. Passées à « vrai » : `songhai/savants`, `royaume-du-benin/piege`, `kongo/ecriture`.
- « Pourquoi » comptés par `biais` : 2 dans `mali`, 1 dans chacune des 9 autres salles, tous sur une carte `tier: 1`. Dans `ghana-med` et `kanem-bornou`, c'est une question existante reformulée (`douane`, `commerce` : « Grâce à quoi… »). Dans `zimbabwe-civilisation`, c'est le vrai / faux `abandon`, déjà compté sur `main`.

### `id` ajoutés (8 QCM), aucun retiré
`mali/pourquoi-retour` (carte `soundiata`), `mali/pourquoi-chefs` (`charte`), `songhai/role-fleuve` (`flotte`), `royaume-du-benin/pourquoi-manilles` (`portugais`), `kongo/pourquoi-bapteme` (`nzinga`), `cites-swahilies/pourquoi-attaque` (`portugais`), `buganda/pourquoi-executions` (`martyrs`), `monomotapa/cause-declin` (`vassal`).

### Champ `carte` changé (toutes les nouvelles cartes sont en `tier: 1`)
- Les questions d'ordre des 10 salles, sauf `zimbabwe-civilisation` ; `kanem-bornou/pays` (`lac` → `fin`) ; `royaume-du-benin/pillage` (`expedition` → `restitutions`) ; `monomotapa/pays` (`origines` → `or`) ; `monomotapa/europeens` (`or` → `portugais`).
- Questions `eclairs` par salle, Découvrir / Approfondir, `main` → branche : `mali` 16/4 → 19/4, `ghana-med` 14/3 → 15/3, `songhai` 15/1 → 17/1, `kanem-bornou` 15/2 → 15/2, `royaume-du-benin` 14/2 → 15/2, `kongo` 14/4 → 16/4, `cites-swahilies` 15/2 → 16/2, `buganda` 14/2 → 15/2, `zimbabwe-civilisation` 12/5 → 12/5, `monomotapa` 13/3 → 14/3. Aucune baisse.

### Même `id`, fait demandé différent (à regarder de près)
- `ghana-med/meme-lieu` : depuis quand l'État actuel porte ce nom (l'ancien énoncé et `localisation` se donnaient la réponse). `tunka` : le roi à partir de 1063, sans al-Bakri, réponse de `bakri`.
- `songhai/savants` : leur fuite de Tombouctou.
- `kanem-bornou/pays` : le partage colonial (aucune carte n'écrit « Tchad et Nigeria » comme pays du royaume, et `lac` donnait « Tchad »). `kanemi` : ce qu'il fait en 1808 (son nom contient « Kanem »). `bornou` : la cause de l'installation.
- `royaume-du-benin/piege` : le roi sacré (la confusion avec l'actuel Bénin reste dans `pays`, dont « Le Bénin » est un leurre). `bronzes` : le bâtiment décoré par les plaques. `pillage` : la dispersion des œuvres.
- `kongo/fleuve` : au sud du fleuve. `capitale` : sur une colline. `titre` : « Mwene Kongo » (« manikongo » se devinait). `nzimbu` : ce qui sert de monnaie. `provinces` : toujours la nomination des gouverneurs, au « faux ». `ecriture` : la mise par écrit par des Kongo lettrés (l'absence d'écriture donnait `date`).
- `cites-swahilies/sac` : le déclin après 1505 (la réponse de l'ancien énoncé était dans `pourquoi-attaque`).
- `buganda/pays` : ce que le royaume garde sous le protectorat (« Ouganda » était dans `nom`). `martyrs` : qui sont les victimes. `religions` : l'islam arrive avant le christianisme.
- `zimbabwe-civilisation/pays` : le classement de 1986 (« Zimbabwe » est dans le nom de la salle). `ensembles` : même question, « La Digue » à la place du « Port ».
- `monomotapa/pays` : l'océan (« Zimbabwe » donnait `heritage`). `titre` : ce que désigne le mot (« Mwenemutapa » se devinait).
- Faits qui ne sont plus demandés : le Tchad et le Nigeria pour le Kanem-Bornou, l'Ouganda, le Zimbabwe et le Mozambique comme pays actuels ; Mbanza Kongo comme nom de capitale (il est dans deux énoncés).

### Réponses soufflées corrigées (principales)
- Le fondateur n'est plus nommé dans les autres questions : Soundiata (`mali`), Sonni Ali (`songhai`), Mutota (`monomotapa`), Lukeni (`kongo`).
- Listes d'ordre : Kirina, Ibn Battuta et l'Atlas catalan (`mali`) ; le « pays de l'or », al-Bakri et le Mali (`ghana-med`) ; les Touaregs, Djenné et Sonni Ali (`songhai`) ; Ngazargamu, Idris Alaoma et Rabih (`kanem-bornou`) ; Ewuare et les Portugais (`royaume-du-benin`) ; Diogo Cão (`kongo`) ; Ibn Battuta, Vasco de Gama et Kilwa (`cites-swahilies`) ; Mutesa Ier (`buganda`) ; les Shona et Caton-Thompson (`zimbabwe-civilisation`) ; Mutota et le Portugal (`monomotapa`).
- Énoncés : « Soninkés », « Wagadou », « Mauritanie », « al-Bakri » (`ghana-med`) ; « après les Sonni » (`songhai`) ; « lac Tchad », « mai », « Sahara » (`kanem-bornou`) ; « oba », « Edo », « Nigeria » (`royaume-du-benin`) ; « océan Indien », « côte », « mosquées », « Kilwa » (`cites-swahilies`) ; « kabaka » (`buganda`) ; « en shona » (`zimbabwe-civilisation`) ; « Shonas », « or », « Portugais », « Mwenemutapa » (`monomotapa`).

### Leurres défendables évités (principaux)
- `mali` : pas d'Ibn Khaldoun, pas d'autre centre d'études sans la mosquée de Djingareyber dans l'énoncé. `ghana-med` : ni Mandingues ni Berbères (`peuple`), pas de « ville » (`titre`).
- `songhai` : ni Tombouctou (`capitale`), ni Peuls (`mossis`), ni Tarikh al-Fattash (`chroniques`). `kanem-bornou` : ni Njimi ni Kukawa (`capitale`), pas de Nachtigal (`barth`).
- `royaume-du-benin` : pas de Yorubas (`peuple`), pas d'usage des manilles comme monnaie (`pourquoi-manilles`). `kongo` : ni tissus ni cuivre ni sel (`nzimbu`), pas de gouverneurs (`roi-choisi`).
- `cites-swahilies` : ni Sofala ni Mogadiscio (`kilwa`), pas d'alizés (`mousson`), ni terre ni bois ordinaire (`corail`), pas de motif religieux (`pourquoi-attaque`).
- `zimbabwe-civilisation` : pas de Khami ni de Torwa (`successeur`), pas de Phéniciens (`mythe`), « prouve à son tour » (`caton`). `monomotapa` : ni ivoire ni cuivre (`richesse`), pas d'Espagne en 1629, union des deux couronnes (`vassal`).

### Points moins sûrs
- `ghana-med/localisation` contient « le Mali », et `successeur` a pour réponse « L'Empire du Mali » : l'un parle du pays actuel, l'autre de l'empire. Laissé.
- `monomotapa/europeens` et `vassal` ont la même réponse, sans que l'une donne l'autre.
- `royaume-du-benin/technique` parle de statues de métal : un joueur peut en déduire `pourquoi-manilles`.
- `royaume-du-benin/ovonramwen` : les leurres sont de vrais rois du Bénin, peu connus (Osemwende, Akengbuda), choisis parce qu'Ewuare est la réponse d'une autre question.
- `kongo/titre` : trois leurres construits sur de vrais titres d'autres royaumes (« Mansa Kongo »…).
- `ghana-med/almoravides` : l'énoncé dit « offensive », pas « conquête », car la carte signale le débat.
- `buganda/pourquoi-executions` : la carte donne la menace pour l'autorité du roi ; le refus d'obéir des pages, cité par des historiens, n'est pas dans les choix.
- Leurres et faits hors cartes vérifiés de mémoire et par recherche dans les autres salles, sans source ouverte.

### Commandes
- `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3787 questions, 100 tests unitaires).
- `verif.sh` (scratchpad ; mêmes étapes que `npm test`, qui n'a pas été lancé lui-même) → code 0 : lint 0 erreur et 19 avertissements, validateurs, 100 tests unitaires, build, e2e 6 réussis en 21,5 s.
- `npm run biais`, `questions-cartes`, `eclairs` → code 0. 0 salle sous le seuil ; Découvrir 214 salles à 3 ; Approfondir : même répartition que `main` (30 salles à 5, 54 à 4, 67 à 3, 46 à 2, 14 à 1, 3 à 0).
- Comparaison des `id`, `cards` et `recap` avec `main` : `lot.mjs` (scratchpad), « structure : OK ». Réponses soufflées : `souffle.mjs` (scratchpad), tri à la main.
- **Sources** : les cartes et les fiches des 10 salles, les cartes des autres salles sur les mêmes sujets (`songhai-mod`, `kongo-mod`, `califat-de-sokoto`, `maroc-saadiens-alaouites`, `chine-mod`).

### Cartes et fiches à corriger (signalé, non corrigé ; de mémoire, à vérifier)
- Ibn Battuta : mort « vers 1377 » dans `mali`, « vers 1369 » dans `cites-swahilies`. Choisir une seule date.
- `kongo` : la fiche place le premier contact avec les Portugais en 1483, les cartes `contact` et `diogo-cao` en 1482.
- `buganda`, carte `matoke` et fiche : « banane plantain » ; le matoke se fait surtout avec une banane à cuire des hauts plateaux, distincte du plantain.
- `buganda`, carte `martyrs` : « une trentaine de jeunes pages » ; toutes les victimes du 3 juin 1886 n'étaient pas des pages (précision du testeur : 26 pages condamnés par le roi, 31 victimes à Namugongo, dont Luke Banabakintu, au service d'un chef de comté ; dacb.org). Écrire « une trentaine de personnes, surtout de jeunes pages ».
- `kanem-bornou`, carte `islam`, titre : « Afrique noire », expression datée ; préférer « au sud du Sahara ».
- `royaume-du-benin`, carte `portugais` : 1486 sans réserve ; la date (1485 ou 1486) est discutée.
- `ghana-med`, carte `almoravides` : `vainqueur: 'Almoravides'`, alors que le texte dit que la conquête est discutée.
- `zimbabwe-civilisation`, carte `population` : 10 000 à 18 000 habitants ; des travaux récents proposent moins.

### Vérifications du chef de projet (27/12/2026)
- `lot.mjs` et `verif.sh` rejoués : chiffres du rédacteur confirmés (183 questions, 146 QCM, 0 signalée, plus longue 21,9 %, stratégie 32,4 %, « vrai » 12 sur 27), structure identique à `main`, code 0 (100 tests unitaires, 6 e2e).
- Lecture des 183 questions : doutes transmis au testeur sur `buganda/martyrs`, `kongo/fleuve`, `kongo/pourquoi-bapteme`, `cites-swahilies/religion`, `mali/chameaux`, `kanem-bornou/pays`, `zimbabwe-civilisation/pays` et `caton`.

### Corrections après le premier verdict (2026-12-27)
21 questions changées, aucun `id` ni champ `carte` touché. Ces textes et ces chiffres remplacent ceux des sections précédentes.
- **Points bloquants (3)** : `zimbabwe-civilisation/caton`, `buganda/martyrs`, `kongo/fleuve`, textes attendus tels quels.
- **Retouches (4)** : `cites-swahilies/religion`, `zimbabwe-civilisation/pays`, `mali/pourquoi-chefs`, `kongo/pourquoi-bapteme`, textes attendus tels quels.
- **Contrôle des 10 chapitres : 14 autres questions corrigées**
  - Leurre vrai en partie ou défendable :
    - `mali/banco` : « En bois sculpté » (la mosquée a des poutres de bois) → « En brique émaillée ».
    - `mali/griots` : « Les orfèvres » (proches des forgerons, qui ont leurs propres récits) → « Les bergers ».
    - `songhai/armee` : « Des archers et des éléphants » (l'armée avait sans doute des archers) → « Des éléphants et des chars » ; « Des arquebusiers et des canons » → « Des mousquets et des canons » ; « Des chars et des catapultes » → « Des arbalètes et des catapultes ».
    - `kanem-bornou/libye-egypte` : « Le Maroc et l'Espagne » (la fiche cite le Maroc) → « Le Portugal et l'Espagne ».
    - `cites-swahilies/gama` : Bartolomeu Dias (il accompagne la flotte de 1497 au début du voyage) → Amerigo Vespucci.
    - `kongo/roi-choisi` : « Les chefs de l'armée » (ils pouvaient être de la famille du fondateur) → « Les anciens des villages ».
  - Leurre trop facile ou d'un autre type :
    - `songhai/role-fleuve` : « Il éloigne les marchands » → « Il fournit le cuivre du pays ».
    - `songhai/chroniques` : « L'Atlas catalan », qui est une carte → « Le Livre de Roger ».
    - `kanem-bornou/commerce` : « La pêche des perles dans le lac » → « L'exploitation de mines d'argent ».
    - `royaume-du-benin/murs` : « Des colonnes de marbre » → « Des murs de pierre taillée ».
  - Énoncé obscur ou peu naturel, réponse inchangée : `mali/bambouk` (« aurifères » → « riches en or »), `kanem-bornou/libye-egypte` (« commercent-ils surtout »), `cites-swahilies/dhow` (« de la région » → « swahilis »), `buganda/matoke` (énoncé raccourci), `zimbabwe-civilisation/peuple` (« Selon les historiens, qui a bâti… »).
- **Réponses soufflées et grammaire** : `souffle.mjs` (scratchpad) relancé sur les 10 chapitres avec les nouveaux textes, puis tri à la main ; il ne reste que des mots communs et les indices faibles déjà listés dans « Points moins sûrs ». Aucune réponse trahie par sa grammaire trouvée.
- **Chiffres du lot** : 183 questions, 146 QCM, 0 signalée ; la plus longue 20,5 % (strictement 9,6 %) ; strictement la plus courte 10,3 %, au plus 3 dans une salle ; stratégie 33,4 % ; écart visible 0 ; 12 « vrai » sur 27 ; « pourquoi » inchangés.
- **Commandes** : `lot.mjs` → « structure : OK » ; `npm run data` → code 0, 0 erreur, 0 alerte (3787 questions, 100 tests unitaires) ; `biais`, `questions-cartes`, `eclairs` → code 0, 0 salle sous le seuil ; `eclairs` par salle face à `main` : mêmes chiffres qu'au premier passage, aucune baisse ; `verif.sh` (mêmes étapes que `npm test`, non lancé lui-même) → code 0 : lint 0 erreur et 19 avertissements, validateurs, 100 tests unitaires, build, e2e 6 réussis en 21,6 s.
- Nouveaux leurres (hors textes du testeur) vérifiés de mémoire, sans source ouverte.

### Correction après le second verdict (2026-12-27, reprise acceptée par l'utilisateur)
- `mali/pourquoi-chefs` : leurre « Pour déclarer une guerre » → « Pour changer de religion » ; énoncé, réponse, autres choix, `carte` et `id` inchangés. Relu face à la carte `islam` et à `religion` : rien de contredit, rien de soufflé (`religion` porte sur les paysans au XIVe siècle).
- `lot.mjs` sur les 10 salles : « structure : OK », chiffres inchangés (0 signalée, plus longue 20,5 %, plus courte 10,3 %, stratégie 33,4 %). `npm run data` → code 0, 0 erreur, 0 alerte ; `biais` → code 0. `verif.sh` non relancé ici : le chef de projet lance la suite complète.

## Notes du testeur
### Verdict du 2026-12-27 : RENVOYÉ
- **Raison** : 3 questions sur 183 à corriger (`caton`, `martyrs`, `fleuve`). Tout le reste est conforme.
- Tests : `verif.sh` (mêmes étapes que `npm test` et `npm run data`, lancé à leur place selon les consignes) → code 0 : lint 0 erreur et 19 avertissements, validateurs code 0, 100 tests unitaires, build, e2e 6 réussis (21,4 s), 32 s au total. `npm run biais`, `questions-cartes`, `eclairs` → code 0.
- Critères :
  - `biais` ✅ (0 signalée, 0 leurre suspect, 0 réponse dans l'énoncé ; `lot.mjs`)
  - Plus longue, ex æquo compris ✅ (21,9 % des 146 QCM)
  - Strictement la plus courte ✅ (11,0 % ; au plus 3 dans une salle)
  - Indice de longueur ✅ (32,4 %)
  - Vrai / faux ✅ (12 « vrai » sur 27, 44 %)
  - « Pourquoi » ✅ (`mali` 2, 1 dans chaque annexe, toutes en `tier: 1`)
  - `id`, `cards`, `recap` ✅ (« structure : OK », 8 `id` ajoutés, tous listés)
  - `npm run data` et `npm test` ✅ (par `verif.sh`)
  - `questions-cartes` et `eclairs` ✅ (0 salle sous le seuil ; comparaison salle par salle avec `main` : aucune baisse, ni en Découvrir ni en Approfondir, chiffres des notes confirmés)
  - Relecture factuelle ❌ (3 questions)
- Diff : conforme (10 chapitres et le ticket ; ni code, ni `.env`, ni test touché).
- Relecture factuelle : 183 questions relues face aux cartes, 3 à corriger. Réponses soufflées : recherche par script dans les deux sens, puis tri à la main ; aucune bloquante.
- Corrections demandées (bloquantes) :
  1. `zimbabwe-civilisation/caton` — le leurre « Kathleen Kenyon » est défendable : elle a participé à l'expédition de 1929 et dirigé une partie de la fouille (encyclopedia.com, notice Kenyon). « Prouve à son tour » est aussi obscur. — prompt : `Quelle archéologue confirme, en 1929, l’origine africaine du site ?` ; options : `Gertrude Caton-Thompson` (bonne), `Tatiana Proskouriakoff`, `Dorothy Garrod`, `Mary Leakey`.
  2. `buganda/martyrs` — toutes les victimes n'étaient pas des pages : 26 pages condamnés par le roi, 31 victimes à Namugongo, dont Luke Banabakintu, au service d'un chef de comté (dacb.org, notices Lwanga et Banabakintu). « Des soldats prisonniers » est à retirer : les victimes étaient bien prisonnières, et certaines auraient été des gardes (de mémoire). — prompt : `Qui sont, pour la plupart, les victimes du 3 juin 1886, honorées à Namugongo ?` ; options : `De jeunes pages de la cour` (bonne), `Des missionnaires européens`, `Des marchands de Zanzibar`, `Des pêcheurs du lac`.
  3. `kongo/fleuve` — le fleuve coule en biais vers le sud-ouest : selon le tronçon, le royaume est aussi à l'est ou à l'ouest du fleuve. — prompt : `Selon la tradition, où le royaume du Kongo est-il né ?` ; options : `Au sud du fleuve Congo` (bonne), `Au nord du fleuve Congo`, `Sur une île du Congo`, `À la source du Congo`.
- Retouches conseillées (non bloquantes, à faire dans la même passe) :
  1. `cites-swahilies/religion` — « fait partie de » est faible — prompt : `Quelle religion est au cœur de la culture swahilie ?` (options inchangées).
  2. `zimbabwe-civilisation/pays` — deux leurres trop faciles — options : `Un site du patrimoine mondial` (bonne), `Un lieu de pèlerinage chrétien`, `Une réserve de chasse privée`, `Un camp militaire`.
  3. `mali/pourquoi-chefs` — « fêter un mariage » trop facile — prompt : `Selon la tradition, pourquoi le fondateur du Mali réunit-il les chefs ?` ; options : `Pour organiser la société` (bonne), `Pour préparer un pèlerinage`, `Pour déclarer une guerre`, `Pour bâtir une mosquée`.
  4. `kongo/pourquoi-bapteme` — « accepte » laisse croire qu'on le lui impose — prompt : `Pourquoi le roi Nzinga a Nkuwu se fait-il baptiser ?` (options inchangées).
- Effet mesuré des 7 textes appliqués ensemble (simulation, rien d'écrit) : 0 signalée, plus longue 21,2 %, plus courte 10,3 %, stratégie 33,4 %, écart visible 0, « pourquoi » inchangés. Aucun champ `carte` à changer. Aucun ne souffle une autre réponse.
- Doutes tranchés, rien à changer :
  - `mali/chameaux` : les chevaux sont bien sur la carte `or`, et c'est exact. `pourquoi-retour` : se lit sur `soundiata`.
  - `kongo/pourquoi-bapteme` : les « alliés puissants » sont écrits sur `nzinga`.
  - `kanem-bornou/pays` : partage britannique, français et allemand écrit sur `fin` ; leurres faux mais crédibles.
  - `cites-swahilies/mousson` et `corail` : une seule réponse possible.
  - `royaume-du-benin` (`expedition`, `pillage`, `restitution`) : ton neutre et factuel. `ghana-med/almoravides` : « offensive », comme la carte.
  - Listes d'ordre : un seul ordre possible, aucun nom qui réponde à une autre question.
  - Même `id`, fait changé : nouveaux faits utiles. Perte du pays actuel acceptable : il reste écrit sur les cartes, et `buganda/nom` relie Buganda et Ouganda.
- Cartes à corriger plus tard (ne bloquent pas) : liste du rédacteur relue. Vérifiés dans les fichiers : les deux dates de mort d'Ibn Battuta, et 1482 / 1483 pour le Kongo. Carte `buganda/martyrs` : écrire « une trentaine de personnes, surtout de jeunes pages ». Les autres points de la liste n'ont pas été vérifiés en ligne.
- Non vérifié : Britannica a refusé l'accès (403), non relancé. Les autres faits hors cartes ont été relus de mémoire.

### Verdict du 2026-12-27 (seconde revue, commit 2af915b) : RENVOYÉ
- **Raison** : un seul leurre à changer, dans `mali/pourquoi-chefs`. **L'erreur vient du testeur** : c'est le texte que j'avais proposé au premier verdict, le rédacteur l'a repris tel quel.
- Correction demandée (bloquante) :
  1. `mali/pourquoi-chefs` — le leurre « Pour déclarer une guerre » est défendable : la carte `kirina` cite une « coalition des clans mandingues » menée par Soundiata, et l'épopée raconte qu'il rassemble ses alliés à Sibi avant d'affronter Soumaoro (Sibi : de mémoire, pas de source ouverte). L'énoncé ne dit pas de quelle réunion il s'agit. — remplacer ce leurre par `Pour changer de religion` ; énoncé et autres options inchangés. Longueurs 25/27/24/22, identiques à celles d'aujourd'hui : aucun chiffre du lot ne bouge, `signauxBiais` ne signale rien, rien de soufflé.
- Les 20 autres questions changées : relues comme neuves, conformes. Les 3 points bloquants du premier verdict sont corrigés.
  - `kanem-bornou/libye-egypte` : la carte `commerce` ne dit pas « surtout », mais la Libye et l'Égypte sont les seules régions reliées qu'elle nomme ; une seule réponse possible.
  - `songhai/role-fleuve` : le sel et le cuivre viennent de mines du Sahara ; le fleuve peut les transporter, il ne les « fournit » pas.
  - `songhai/armee` : aucun leurre défendable.
  - `kongo/roi-choisi` : la carte dit « parmi les descendants du fondateur » ; les anciens des villages sont faux et crédibles.
  - `kongo/fleuve` : conforme à la carte `fondation` (titre et « selon la tradition »).
- Tests : `BROWSER=none verif.sh` (à la place de `npm test` et `npm run data`) → code 0 : lint 0 erreur et 19 avertissements, 100 tests unitaires, build, e2e 6 réussis (20,9 s). `biais`, `questions-cartes`, `eclairs` → code 0.
- Critères : tous ✅ sauf la relecture factuelle ❌ (1 leurre). `lot.mjs` : structure OK, 0 signalée, plus longue 20,5 %, plus courte 10,3 % (au plus 3 par salle), stratégie 33,4 %, « vrai » 12 sur 27, « pourquoi » 2 dans `mali` et 1 par annexe. 0 salle sous le seuil ; `eclairs` par salle face à `main` : aucune baisse.
- Diff : conforme (10 chapitres et le ticket).
- Préférences de style : aucune.

### Verdict du 2026-12-27 (troisième passage, commit 5969ee5, reprise autorisée par l'utilisateur) : VALIDÉ
- Correction contrôlée : le diff de `front` depuis 2af915b ne contient que la ligne `mali/pourquoi-chefs`. Les quatre options ont été relues face à toutes les cartes de `mali` : une seule bonne réponse, écrite sur `charte`. « Pour changer de religion » est faux (la carte parle de règles pour la société ; la carte `islam` ne parle ni de Soundiata ni d'une réunion) et ne souffle pas la question `religion`, qui porte sur les paysans au XIVe siècle.
- Les 182 autres questions sont inchangées depuis la seconde revue ; leurres reparcourus une nouvelle fois, validations maintenues, aucun doute. Limite : les faits hors cartes, sauf Kenyon et les martyrs, sont relus de mémoire.
- Tests : `BROWSER=none verif.sh` (à la place de `npm test` et `npm run data`) → code 0 : lint 0 erreur et 19 avertissements, 100 tests unitaires, build, e2e 6 réussis (29,4 s), 49 s au total. `biais`, `questions-cartes`, `eclairs` → code 0.
- Critères : tous ✅. `lot.mjs` : structure OK, 0 signalée, plus longue 20,5 %, plus courte 10,3 % (au plus 3 par salle), stratégie 33,4 %, « vrai » 12 sur 27, « pourquoi » 2 dans `mali` et 1 par annexe. 0 salle sous le seuil ; `eclairs` par salle face à `main` : aucune baisse.
- Diff : conforme (10 chapitres et le ticket).
- Aucune réserve. Les cartes à corriger plus tard, déjà listées, ne rendent aucune question fausse.
