---
id: 108c5
titre: Questions du Moyen Âge, lot 5 — Chine, Japon, Corée et Asie du Sud-Est continentale (8 salles)
statut: done
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/chine-tang-song.js, front/src/data/revision/japon-feodal.js, front/src/data/revision/khmer.js, front/src/data/revision/goryeo.js, front/src/data/revision/champa.js, front/src/data/revision/dai-viet.js, front/src/data/revision/pagan.js, front/src/data/revision/ayutthaya.js]
---
## Contexte
Lot 5 sur 8 du Moyen Âge (tickets 108 et 109, 74 salles). État au 26/12/2026 sur ces 8 salles (mêmes signaux que `npm run biais`) : 136 questions rédigées, dont 109 QCM ; bonne réponse la plus longue, ex æquo compris : 55 QCM (50 %), strictement 38 % ; strictement la plus courte : 14 % ; **29 questions signalées** (dont 5 leurres suspects et 2 réponses dans l'énoncé) ; vrai / faux : 14 « vrai » sur 19. Il manque environ 8 questions « pourquoi ».
Salles du tronc : `chine-tang-song`, `japon-feodal`, `khmer`. Les autres sont des annexes.
À faire après : 027, 108c4. Modèles : tickets 108b4 et 108b5 (specs et notes), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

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
- **Relecture complète** : relire toutes les questions des 8 salles, y compris celles qui ne sont pas modifiées, et corriger toute erreur trouvée dans une question. Une erreur dans une **carte** est signalée dans les notes, pas corrigée.
- Cas normaux (nom propre long) : ils peuvent rester, listés avec leur raison dans les notes.
- **Aucun `id` renommé ni supprimé** ; chaque question garde une `carte` où sa réponse se lit ; `cards` et `recap` ne changent pas.
- Hors périmètre : cartes, fiches, autres salles, code.

## Critères d'acceptation
- [x] `npm run biais` : au plus 5 questions encore signalées sur les 8 salles, chacune justifiée dans les notes ; 0 leurre suspect ; 0 réponse dans l'énoncé.
- [x] Bonne réponse la plus longue (ex æquo compris) : moins de 30 % des QCM du lot (avant : 50 %).
- [x] Bonne réponse strictement la plus courte : au plus 30 % des QCM du lot, et pas plus de la moitié dans une salle.
- [x] Pas d'indice de longueur : écarter l'option la plus longue et la plus courte, puis tirer au sort, donne au plus 35 % de bonnes réponses sur les QCM du lot (chiffre et méthode dans les notes).
- [x] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [x] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [x] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [x] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [x] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : agent redacteur (Opus) | Heure : - | En cours : terminé
- [x] Étape 1 : `chine-tang-song.js`
- [x] Étape 2 : `japon-feodal.js`
- [x] Étape 3 : `khmer.js`
- [x] Étape 4 : `goryeo.js`
- [x] Étape 5 : `champa.js`
- [x] Étape 6 : `dai-viet.js`
- [x] Étape 7 : `pagan.js`
- [x] Étape 8 : `ayutthaya.js`
- [x] Étape 9 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens et réponses soufflées
- [x] Étape 10 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Agent** : `redacteur` (Opus). **Fichiers** : les 8 chapitres et ce ticket. `cards` et `recap` identiques à `main`.

### Chiffres avant → après (lot)
- Questions : 136 → **144** (109 → 117 QCM, 19 vrai / faux, 8 questions d'ordre). 113 questions existantes modifiées (parfois l'apostrophe seule). Total du site : 3767 → 3775.
- Signalées par `biais` : 29 → **0** ; leurres suspects : 5 → **0** ; réponse dans l'énoncé : 2 → **0**. Aucune question à justifier.
- Bonne réponse la plus longue, ex æquo compris : 50,5 % → **21,4 %** ; strictement : 37,6 % → **15,4 %**.
- Bonne réponse strictement la plus courte : 13,8 % → **17,1 %** ; au plus 4 QCM sur 16 dans une salle (`japon-feodal`).
- Stratégie « écarter la plus longue et la plus courte, puis tirer au sort » : **31,4 %** (avant : 19,7 %, parce que la bonne réponse était souvent la plus longue). Toutes les options de longueur maximale ou minimale sont écartées ; 25 % compté quand il ne reste rien (`lot.mjs`, scratchpad).
- Écart visible (au moins 4 caractères et 15 %) : 26 questions → **0**.
- Vrai / faux : 14 → **9 « vrai » sur 19 (47 %)**. Passées à « faux » : `chine-tang-song/inventions`, `khmer/plus-grand`, `champa/mongols`, `dai-viet/epee`, `pagan/unesco`.
- « Pourquoi » comptés par `biais` : `chine-tang-song` 3, `japon-feodal` 2, `khmer` 2, `dai-viet` 2, `pagan` 2 (dont `dons`, carte `tier: 2`), `goryeo`, `champa`, `ayutthaya` 1. Tous les autres sur une carte `tier: 1`.

### `id` ajoutés (8 QCM), aucun retiré
`chine-tang-song/pourquoi-marchands` (cartes `tang` et `changan`), `chine-tang-song/consequence-755` (`an-lushan`), `japon-feodal/pourquoi-1281` (`mongols`), `khmer/pourquoi-abandon` (`fin`), `goryeo/pourquoi-planches` (`tripitaka`), `champa/pourquoi-riz` (`riz`), `dai-viet/pourquoi-villes` (`mongols`), `ayutthaya/pourquoi-port` (`port`).
- `pagan` : pas d'ajout, `mongols` (`tier: 1`) et `dons` portent déjà sur une cause.

### Champ `carte` changé (4 questions d'ordre)
`goryeo` : `chronologie`, `jikji`. `champa` : ajoute `chebongnga`. `dai-viet` : `independance`, `thanglong`, `mongols`, `leloi`. `pagan` : ajoute `fondation`, `anawrahta`, `mongols`. Toutes en `tier: 1`.

### Même `id`, fait demandé différent (à regarder de près)
- `japon-feodal/samourai` : comment ils combattent (leur nom est dans le titre de la salle et dans deux énoncés). `japon-feodal/zen` : ce qui attire les samouraïs (« shintō » et « confucianisme » n'étaient pas des formes de bouddhisme) ; compte comme « pourquoi ».
- `khmer/baray` : à quoi il sert (compte comme « pourquoi »). `khmer/religion-auj` : « chez les Khmers » au lieu de « du Cambodge », qui donnait `pays`.
- `goryeo/vassal` : les mariages avec des princesses mongoles (`gongmin` parle de la « tutelle mongole ») ; la vassalité est dans l'explication. `goryeo/tripitaka` : ce qu'il contient. `goryeo/bnf` : le pays, la bibliothèque est dans l'explication.
- `champa/peuple` : un peuple de marins (« Chams » est dans presque tous les énoncés). `champa/fin` : le siècle au lieu de l'année.
- `dai-viet/capitale` : la ville choisie en 1010 (« Hanoï » donnait `pays`). `dai-viet/litterature` : le penseur étudié par les lettrés (aucune carte ne dit à qui le temple est dédié).
- `pagan/ananda` : la forme du temple (son nom était dans l'`ordre`, et « temple » dans l'énoncé).
- `ayutthaya/birmanie` : qui prend la ville en 1569 (« affronte souvent » valait aussi pour les Khmers). `ayutthaya/ancien` : le nom actuel du Siam (« Thaïlande » dans l'énoncé donnait `pays`) ; `pays` et `ancien` ont la même réponse, sans que l'une donne l'autre. `ayutthaya/naresuan` : qui proclame l'indépendance en 1584 (« domination birmane » donnait `birmanie`). `ayutthaya/religion` : « bouddhisme » seul, car la carte ne parle pas du theravada.

### Réponses soufflées corrigées (principales)
- `chine-tang-song` : An Lushan dans `ordre`, Chang'an dans `changan` et `hangzhou`.
- `japon-feodal` : Kyoto dans `empereur`, Kamakura dans `sengoku`, « samouraïs » dans `bushido` et `zen`.
- `khmer` : Jayavarman II, les Chams et Ayutthaya dans `ordre`, « roi-dieu » parmi les leurres de `baray`, Jayavarman VII dans `bayon`.
- `goryeo` : Wang Geon dans `reunif`, le coup d'État des militaires dans `ordre` et `choe`, les Khitan dans `tripitaka`.
- `champa` : Angkor dans `ordre`, la « flotte » dans `angkor`.
- `dai-viet` : le Vietnam dans `chine`, `quocngu` et `capitale`, Thăng Long et Lê Lợi dans `ordre`, « dynastie Lê » dans `ming`.
- `pagan` : la Birmanie dans `anawrahta` et `ecriture`, Anawrahta dans `thaton` et `ordre`, les Môns dans `thaton`, les Mongols dans `ordre`.
- `ayutthaya` : Angkor dans `ordre`, Naresuan et « birman » dans `elephant`, la Thaïlande dans `colonise`.

### Leurres défendables évités (principaux)
- `chine-tang-song/examens` : ni hérédité ni achat de charges, qui ont existé sous les Song. `capitale-tang` : ni Luoyang ni Chengdu. `hangzhou` : pas de Nankin.
- `japon-feodal/genji` : pas de Fujiwara no Michinaga, à qui une tradition prête une part du texte. `samourai` : pas de lance. `pourquoi-1281` : ni résistance des samouraïs, ni mur de pierre, ni épidémie.
- `khmer/pourquoi-abandon` : ni épidémie, ni séisme. `baray` : pas de rôle religieux, avancé par des historiens. `bayon` : pas d'autre temple à visages (Ta Prohm, Banteay Kdei). `apsaras` : pas de devatas.
- `goryeo/capitale` : ni Pyongyang ni Gyeongju, capitales secondaires. `examens` : pas de privilège de naissance, réel à Goryeo. `reunif` : ni Paekche ni Parhae.
- `champa/pays` : ni Cambodge ni Laos. `bois` : ni soie ni ambre.
- `dai-viet/pieux` : ni brûlots ni fausse retraite, cités pour ces batailles. `litterature` : ni Bouddha ni Lao-tseu (concours des « trois enseignements »). `pourquoi-villes` : ni chaleur ni maladies. `concours` : pas de vente de charges.
- `pagan/ecriture` : pas des Pyus, hypothèse discutée. `anawrahta` : pas de Kyansittha. `dons` : ni sécheresses ni séismes.
- `ayutthaya/bangkok` : pas de Thonburi, capitale de Taksin. `venise` : ni Amsterdam ni Bruges.

### Dates discutées et sujets sensibles
- 802 et 1431 : « selon la tradition » dans `khmer/fondateur` et `khmer/ayutthaya`, « vers 1431 » dans `ayutthaya/angkor`. Chute de Pagan : les Mongols « affaiblissent » le royaume. Aucune question ne parle de l'arrivée des Chams ni ne donne 192.
- 1274 : aucune question ne parle d'un typhon cette année-là.
- Bushidō : « plus tard » est dans l'énoncé ; la « fidélité absolue » de la carte n'est pas demandée. Aucune question sur la servitude chez les Khmers : aucune carte n'en parle.

### Points moins sûrs
- `pagan/ecriture` : l'origine môn est l'opinion la plus courante, discutée par des historiens (origine pyu) ; la question reprend la carte.
- `chine-tang-song/pourquoi-marchands` : la réponse croise deux cartes ; `tang` dit que l'empire contrôle une partie des routes de la soie, pas mot pour mot qu'elles mènent à Chang'an.
- `ayutthaya/religion` : la réponse se déduit de la carte `bouddha` (temple et tête de Bouddha), aucune carte ne la dit en toutes lettres.
- `ayutthaya/pourquoi-port` : la carte donne les produits exportés, pas le mot « attire ».
- Leurres vérifiés de mémoire, sans source ouverte.

### Commandes
- `verif.sh` (scratchpad ; mêmes étapes que `npm test`, qui n'a pas été lancé lui-même) → code 0 : lint 0 erreur et 19 avertissements, validateurs, 99 tests unitaires, build, e2e 6 réussis en 22,6 s.
- `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3775 questions). `npm run biais` → code 0.
- `npm run questions-cartes` → code 0, 0 salle sous le seuil ; questions lisibles dans Découvrir : en hausse de 1 ou 2 dans 7 salles, 11 → 11 pour `pagan`. `npm run eclairs` → code 0, Découvrir 3 / 3 partout, répartition d'Approfondir inchangée pour le site.
- Comparaison des `id`, `cards` et `recap` avec `main` : `lot.mjs` (scratchpad), « structure : OK », aucun doublon.
- **Sources** : les cartes des 8 salles, le début de leurs fiches, les cartes des autres salles sur les mêmes sujets (`mongols`, `ouighours`, `tibet-empire`, `japon-ancien`, `japon-mod`, `joseon`, `trois-royaumes-coree`, `serg`, `thailande`).

### Cartes et fiches à corriger (signalé, non corrigé)
- `ayutthaya`, carte `angkor` : « En 1431, les armées d'Ayutthaya prennent Angkor », sans réserve ; la carte `fin` de `khmer` dit « selon la tradition » et « vers 1431 ». Même remarque pour la `chronologie` et la fiche.
- `japon-feodal`, carte `samourais` : « Ils doivent fidélité absolue à leur maître et suivent un code d'honneur » ; c'est l'idéal, mis en forme bien plus tard (époque d'Edo), et les changements de camp sont fréquents.
- `dai-viet`, carte `thanglong` : ne dit pas que le temple de la Littérature est dédié à Confucius ; l'ajouter permettrait de reposer la question.
- `ayutthaya` : aucune carte ne dit que la religion du royaume est le bouddhisme theravada (la fiche le dit).
- `khmer` : la fiche place la fondation d'Angkor en 889, la carte `angkor` « vers 900 ».
- `pagan`, carte `ecriture` : origine môn donnée comme sûre ; « sans doute » serait plus prudent.
- Orthographes différentes d'une salle à l'autre : « Angkor Wat » et « Angkor Vat », « Dai Viet » (`khmer`) et « Đại Việt ».
- Point relevé par le testeur (aucune question n'en devient fausse) : `japon-feodal`, carte `kamikaze` et `recap`, qui attribuent aussi l'échec de 1274 à un typhon ; c'est discuté, et la carte `mongols` dit seulement « repoussée ».

### Vérifications du chef de projet (26/12/2026)
- `lot.mjs` et `verif.sh` rejoués : chiffres du rédacteur confirmés (144 questions, 117 QCM, 0 signalée, stratégie 31,4 %, « vrai » 9 sur 19), structure identique à `main`, code 0 (99 tests unitaires, 6 e2e).
- Lecture des 144 questions : doutes transmis au testeur sur `goryeo/capitale` (leurre Séoul, capitale secondaire sous le nom de Namgyeong), `dai-viet/pieux` (« deux fois » : 981 est aussi cité), `ayutthaya/religion`, `ayutthaya/pourquoi-port` et `chine-tang-song/pourquoi-marchands` (réponse déduite, pas lue sur la carte).

### Corrections après le premier verdict (2026-12-26)
- **Points bloquants**
  - `khmer/apsaras`, `dai-viet/pieux`, `ayutthaya/pourquoi-port` : textes attendus.
  - `goryeo/capitale` : énoncé attendu. Écart : « Cheongju » → « Daejeon », car la cour y a séjourné en 1362 (capitale de passage). Choix : Gaegyeong, Daejeon, Daegu, Busan.
  - `ayutthaya/religion` : texte attendu. Écart : « Un grand lion de pierre » au lieu de « Un lion de pierre », pour les longueurs. La question porte maintenant sur la tête de Bouddha ; la religion est dans l'explication, d'après la fiche.
  - `chine-tang-song/pourquoi-marchands` : écart, « L'empire contrôle des routes de la soie » au lieu de « tient » (le verbe de la carte ; 2 caractères de plus que le leurre le plus long).
- **Retouches** : `khmer/devaraja`, `ayutthaya/bangkok` et `japon-feodal/yoritomo` (`carte: ['shogun', 'yoritomo']`), textes attendus.
- **Contrôle des quatre défauts dans les 8 chapitres : 12 autres questions corrigées**
  - Réponse déduite de la carte, ou énoncé qui ajoute à la carte :
    - `khmer/pays` : « Sur quel pays actuel l'Empire khmer est-il centré ? » (la carte ne dit pas où est Angkor).
    - `khmer/religion-auj` : « dans le pays où se trouve Angkor » (la carte parle du Cambodge, pas des Khmers).
    - `dai-viet/pays` : « Dans quel pays actuel naît en 939 le royaume qui deviendra le Đại Việt ? » (la carte ne dit pas le nom de Đại Việt).
    - `japon-feodal/shogun-def` : « Il dirige l'armée et le pays » (« avec ses guerriers » n'est pas sur la carte).
  - Leurre qui a été capitale :
    - `chine-tang-song/capitale-tang` : Nankin (capitale des Tang du Sud) → Suzhou.
    - `chine-tang-song/hangzhou` : Kaifeng (capitale des Song avant 1127) → Chengdu ; Canton (région où se replie la cour à la fin) → Suzhou.
    - `dai-viet/capitale` : Huế (capitale des seigneurs Nguyễn, puis du Vietnam) → Vientiane.
  - Synonyme courant : `goryeo/celadon`, « La terre cuite » (terme général de céramique) → « La majolique ».
  - « Premier » ou « le plus » contestable :
    - `japon-feodal/kamakura` : « Dans quelle ville est installé le shōgun en 1192 ? » au lieu du « premier shogunat ».
    - `japon-feodal/samourai` : « Au Moyen Âge » au lieu des « premiers samouraïs ».
    - `khmer/plus-grand`, explication : « est considéré comme le plus grand monument religieux du monde ».
    - `pagan/ordre` : « Construction des remparts de la ville » au lieu des « premiers remparts ».
  - Laissés, conformes à la carte et à l'opinion courante : `chine-tang-song/wu` (« seule femme »), `sutra` (« plus ancien livre imprimé daté connu »), `goryeo/bnf` (« seul volume »), `ayutthaya/colonise` (« seul pays »), `pagan/temples` (« plus de 10 000 »), `dai-viet/mongols` (trois invasions). `dai-viet/ordre` garde « Première bataille du fleuve Bạch Đằng » : 938 précède 981 et 1288.
- **Deux leurres défendables vus à la relecture, corrigés avec l'accord du chef de projet**
  - `chine-tang-song/li-bai` : « Un moine » → « Un médecin » ; Li Bai a reçu une initiation taoïste.
  - `pagan/nats` : « Des rois » → « Des poètes » ; selon la tradition, plusieurs nats sont d'anciens rois ou princes.
- **Relecture** : les 7 chapitres modifiés relus en entier, dans les deux sens ; `champa` contrôlé, inchangé. Aucun `id` changé ; seul champ `carte` changé : `japon-feodal/yoritomo`. Leurres nouveaux écartés de mémoire, sans source ouverte.
- **Chiffres du lot** : 144 questions, 117 QCM, 0 signalée ; la plus longue 21,4 % (strictement 15,4 %) ; strictement la plus courte 18,8 %, au plus 4 sur 16 ; stratégie 31,2 % ; écart visible 0 ; 9 « vrai » sur 19. Ces chiffres et les textes ci-dessus remplacent ceux des sections précédentes.
- **Commandes** : `lot.mjs` → « structure : OK » ; `verif.sh` → code 0 (lint 0 erreur et 19 avertissements, validateurs, 99 tests unitaires, build, e2e 6 réussis en 19,1 s, relancé après les deux derniers leurres) ; `npm run biais` → code 0 ; `npm run questions-cartes` → code 0, 0 salle sous le seuil.

### Correction après la seconde revue (2026-12-27)
- `japon-feodal/yoritomo` : `carte: 'yoritomo'` (comme sur `main`) et énoncé « Qui devient shōgun à la fin du XIIe siècle ? » ; choix, réponse et `id` inchangés. Avec la carte `shogun` (`tier: 1`), la question sortait d'Approfondir.
- `npm run eclairs` → code 0 : `japon-feodal` revient à 4 questions en Approfondir, 54 salles à 4 pour le site, Découvrir 3 / 3 partout.
- `npm run data` → code 0, 0 erreur, 0 alerte (3775 questions, 100 tests unitaires) ; `npm run biais` → code 0 ; `lot.mjs` sur les 8 salles → « structure : OK », 0 signalée, chiffres du lot inchangés. Suite complète non relancée ici : le chef de projet la lance.

## Notes du testeur

### Verdict du 2026-12-26 : RENVOYÉ
- Tests : `verif.sh` (mêmes étapes que `npm test`, qui n'a pas été lancé lui-même) → code 0 : lint 0 erreur et 19 avertissements, validateurs, 99 tests unitaires, build, 6 e2e réussis en 26,3 s (37 s en tout). `npm run data` → code 0, 0 erreur, 0 alerte (3775 questions).
- Critères :
  - `biais` ✅ 0 question signalée sur les 8 salles, 0 leurre suspect, 0 réponse dans l'énoncé.
  - Bonne réponse la plus longue ✅ 21,4 % (strictement 15,4 %). Strictement la plus courte ✅ 17,1 %, au plus 4 sur 16.
  - Stratégie de longueur ✅ 31,4 %. « Vrai » ✅ 9 sur 19 (47 %).
  - « Pourquoi » ✅ au moins 2 par salle du tronc et 1 par annexe, sur une carte `tier: 1`.
  - `id`, `cards`, `recap` ✅ comparés à `main` par `lot.mjs` et par un second script : identiques, 8 `id` ajoutés, aucun retiré.
  - `questions-cartes` et `eclairs` ✅ code 0, 0 salle sous le seuil, Découvrir 214 salles à 3.
  - Relecture factuelle ❌ 6 questions à corriger (ci-dessous).
- Diff : conforme, les 8 chapitres et le ticket ; ni code, ni test, ni validateur, ni `.env`.
- Relecture factuelle (contenu) : 144 questions relues face à leur carte et à leur version de `main` ; 6 bloquantes, 3 retouches. Sources ouvertes consultées (Wikipédia en anglais et en coréen) pour Séoul sous Goryeo, le séjour de la cour à Cheongju, l'origine de l'écriture birmane, la bataille de 981, le riz de Champa et le rôle des barays ; le reste de mémoire et avec les autres salles, dont le séjour de la cour à Séoul à la fin du XIVe siècle, les pieux de 981 et la définition des apsaras, que je n'ai pas pu confirmer dans une source.
- Corrections demandées (bloquantes) :
  1. `goryeo/capitale` — le leurre « Séoul » est défendable : capitale du Sud (Namgyeong) avec un palais royal dès 1104, et la cour s'y installe brièvement à la fin du XIVe siècle. L'énoncé rend aussi « Cheongju » discutable (Gongmin y séjourne environ quatre mois en 1362) — énoncé « Quelle est la capitale du royaume de Goryeo ? », choix « Gaegyeong », « Cheongju », « Daegu », « Busan » (pas Incheon : l'île de Ganghwa en fait partie aujourd'hui).
  2. `khmer/apsaras` — le leurre « Les nymphes » est défendable : on définit couramment les apsaras comme des « nymphes célestes » — « Les sirènes ».
  3. `dai-viet/pieux` — « sert deux fois » est contestable : des récits vietnamiens citent aussi des pieux en 981 — « En 938, quelle ruse permet de détruire la flotte ennemie sur le fleuve Bạch Đằng ? » (choix inchangés ; ne pas écrire « chinoise », qui soufflerait `chine`).
  4. `ayutthaya/religion` — aucune carte ne dit la religion du royaume, et l'explication ne la justifie pas — énoncé « Dans les ruines d'un temple d'Ayutthaya, que voit-on pris dans les racines d'un arbre ? », choix « Une tête de Bouddha », « Une cloche de bronze », « Un masque de théâtre », « Un lion de pierre » ; explication « Elle se trouve au temple Wat Mahathat. Le bouddhisme est la religion principale du royaume. » (ne pas écrire « Thaïlande », qui soufflerait `pays` et `ancien`).
  5. `ayutthaya/pourquoi-port` — la carte dit ce que le royaume exporte, pas ce qui « attire » ; et le leurre « Ses chevaux et ses fourrures » est proche des « peaux de cerf » de la carte — énoncé « Pourquoi des marchands étrangers viennent-ils à Ayutthaya ? », choix « Pour y acheter du riz et du bois », « Pour y acheter de la laine et du lin », « Pour y acheter des chevaux », « Pour y acheter du vin et de l'huile ». Acheter ce que le royaume exporte : la réponse se lit alors sur la carte.
  6. `chine-tang-song/pourquoi-marchands` — « Des routes de la soie y mènent » n'est écrit sur aucune carte ; la carte `tang` dit que l'empire en contrôle une partie — énoncé et cartes inchangés, choix « L'empire tient des routes de la soie », « La ville possède un grand port de mer », « L'empire leur donne des mines d'or », « Les Arabes gouvernent la ville ».
- Retouches (non bloquantes, à faire dans le même passage) :
  1. `khmer/devaraja` — « rois khmers » dans l'énoncé fait écho à « Roi des dieux » — « Que signifie « devaraja », nom d'un culte de l'Empire khmer ? ».
  2. `ayutthaya/bangkok` — « ensuite » ne renvoie à rien quand la question est posée seule, et Thonburi vient avant Bangkok — « Après la destruction d'Ayutthaya, quelle ville finit par devenir la capitale du Siam ? ».
  3. `japon-feodal/yoritomo` — la date de 1192 est sur la carte `shogun`, pas sur `yoritomo` — `carte: ['shogun', 'yoritomo']`.
- Les 8 textes proposés ci-dessus passent `signauxBiais` sans signal, et les deux « pourquoi » restent comptés. Relancer `lot.mjs` après correction.
- Même `id`, autre fait : les 16 changements sont justifiés, sauf `ayutthaya/religion` (point 4). Rien d'important n'est perdu : la vassalité de Goryeo est dans une explication, et le nom des samouraïs dans le titre de sa carte.
- Points examinés et acceptés :
  - `pagan/ecriture` : l'origine môn est l'opinion la plus courante, et aucun leurre ne cite les Pyus.
  - `dai-viet/pourquoi-villes` : la carte enchaîne « abandonne les villes, harcèle l'ennemi ».
  - `khmer/baray` : un rôle religieux est aussi avancé, mais il n'est pas dans les choix.
  - `ayutthaya/pays` et `ancien` : même réponse, sans que l'une donne l'autre.
- Faits partagés entre salles : invasions mongoles, Angkor 1177 et 1431, Vijaya 1471, imprimerie, Chang'an et Heian-kyō, Koguryo et Goryeo ; pas de contradiction dans les questions. Ton neutre sur les sujets sensibles.
- Cartes et fiches à corriger : les 7 signalements du rédacteur sont fondés ; aucun ne rend une question fausse. À ajouter : `japon-feodal`, carte `kamikaze` et `recap`, qui attribuent aussi l'échec de 1274 à un typhon (discuté ; la carte `mongols` dit seulement « repoussée »).

### Verdict du 2026-12-26 (seconde revue, commit 9097b88) : RENVOYÉ, pour un seul point, né de ma propre retouche
- Tests : `verif.sh` (mêmes étapes que `npm test`, qui n'a pas été lancé lui-même) → code 0 : lint 0 erreur et 19 avertissements, validateurs, 99 tests unitaires, build, 6 e2e réussis en 18,8 s. `npm run data` → code 0, 0 erreur, 0 alerte. `biais`, `questions-cartes`, `eclairs` → code 0.
- Critères :
  - Longueurs, vrai / faux, « pourquoi », `id`, `cards`, `recap` ✅ `lot.mjs` : 144 questions, 117 QCM, 0 signalée, la plus longue 21,4 %, strictement la plus courte 18,8 % (au plus 4 sur 16), stratégie 31,2 %, 9 « vrai » sur 19, « structure : OK ».
  - `questions-cartes` ✅ 0 salle sous le seuil.
  - `eclairs`, « pas de régression » ❌ `japon-feodal` passe de 4 questions en Approfondir sur `main` à 3 (site : 54 → 53 salles à 4). Cause : `carte: ['shogun', 'yoritomo']`, que j'avais demandé sans mesurer l'effet ; une séance d'Approfondir ne contient pas la carte `shogun` (`tier: 1`). Les notes du rédacteur ne citent pas de nouveau passage d'`eclairs`.
  - Relecture factuelle ✅ (ci-dessous).
- Correction demandée :
  1. `japon-feodal/yoritomo` — remettre `carte: 'yoritomo'` et écrire l'énoncé « Qui devient shōgun à la fin du XIIe siècle ? » (choix inchangés). La réponse se lit alors sur cette seule carte (« Premier shōgun de Kamakura », 1147 – 1199), rien n'est soufflé, et la salle revient à 4 questions en Approfondir (vérifié par calcul). Relancer `eclairs`.
- Diff : conforme, 7 chapitres du lot et le ticket.
- Relecture factuelle (contenu) : les 23 questions changées relues comme neuves, puis les 7 chapitres dans les deux sens ; 0 erreur, une seule bonne réponse par question, rien de soufflé. Nouveaux leurres vérifiés de mémoire et par recherche dans les autres salles, sans source ouverte.
  - Mes 6 points bloquants et mes 3 retouches sont faits.
  - Écarts acceptés : `goryeo/capitale` (Daejeon et Daegu n'ont jamais été capitales de Goryeo), `chine-tang-song/pourquoi-marchands` (« contrôle » est le mot de la carte, 1 ou 2 caractères de plus ne se voient pas), `ayutthaya/religion` (se lit sur la carte ; l'explication est exacte d'après la fiche).
  - `khmer/pays` et `religion-auj` : clairs, réponses sur leur carte ; l'un parle de l'Empire khmer, l'autre d'Angkor, sans nommer le Cambodge ni la religion.
  - `dai-viet/pays` : un peu long, mais clair ; ne souffle ni `chine` ni `capitale`.
  - `japon-feodal/shogun-def` : « l'armée et le pays » reprend « chef militaire » et « vrai pouvoir » de la carte.
- Mon point sur la carte `kamikaze` et le `recap` de `japon-feodal` est bien dans « Cartes et fiches à corriger ».
- Aucune autre réserve : ce point corrigé et `eclairs` revenu à 54 salles à 4, le ticket peut passer `done`.

### Verdict du 2026-12-27 (troisième revue, commit af1ebe2) : VALIDÉ, sans réserve
- Tests : `BROWSER=none verif.sh` (mêmes étapes que `npm test`, qui n'a pas été lancé lui-même) → code 0 : lint 0 erreur et 19 avertissements, validateurs, 100 tests unitaires, build, 6 e2e réussis en 31,2 s (47 s en tout).
- Critères : tous ✅. `lot.mjs` : 0 question signalée, chiffres de la seconde revue inchangés, « structure : OK ». `eclairs` : `japon-feodal` à 4 en Approfondir, 54 salles à 4, comme sur `main`. `questions-cartes` : 0 salle sous le seuil. `biais` → code 0.
- Diff : depuis 9097b88, une seule ligne change dans `front/src/data/revision` (`japon-feodal/yoritomo`) ; le reste vient de `main` (ticket 124) ou de ce ticket. Face à `main` : les 8 chapitres et le ticket, rien d'autre.
- Relecture factuelle (contenu) : `japon-feodal/yoritomo` relue avec toute la salle, 0 erreur. La réponse se lit sur la carte `yoritomo` (« Premier shōgun de Kamakura », 1147 – 1199) ; Yoshitsune n'a jamais été shōgun, Takauji le devient au XIVe siècle, Tokimune est régent au XIIIe. Elle ne souffle rien aux autres questions et n'en reçoit rien.
- Les 143 autres questions sont identiques à celles de la seconde revue : ma validation tient. Limite inchangée : relecture en partie de mémoire, sans doute restant sur une question.
