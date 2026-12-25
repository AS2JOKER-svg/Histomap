---
id: 108b4
titre: Questions de l'Antiquité, lot 4 — Steppes, Inde et Chine (10 salles)
statut: done
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/scythes.js, front/src/data/revision/sarmates.js, front/src/data/revision/huns.js, front/src/data/revision/xiongnu.js, front/src/data/revision/kouchans.js, front/src/data/revision/maurya.js, front/src/data/revision/gupta.js, front/src/data/revision/anuradhapura.js, front/src/data/revision/chine-imperiale.js, front/src/data/revision/six-dynasties.js, front/scripts/test-aventure.mjs]
---
## Contexte
Lot 4 sur 5 de l'Antiquité (tickets 108 et 109, 50 salles). État au 25/12/2026 (`npm run biais`, compté sur ces 10 salles) : 174 questions rédigées, dont 137 QCM ; bonne réponse plus longue que tous les leurres : 69 QCM (50 %) ; **30 questions signalées** (dont 2 leurres suspects et 2 réponse(s) dans l'énoncé) ; vrai / faux : 17 « vrai » sur 27. Il manque environ 10 questions « pourquoi ».
Salles du tronc : `maurya`, `chine-imperiale`. Les autres sont des annexes.
À faire après : 108b3. Modèle : ticket 108a (`backlog/108a-questions-prehistoire.md`), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

## Spec
- **Longueur** : quand la bonne réponse est la plus longue, la raccourcir ou étoffer les leurres, à sens égal. Traiter les questions signalées, puis les autres jusqu'à la cible.
- **Longueur, équilibre** : la bonne réponse ne doit être reconnaissable à sa longueur dans aucun sens. Elle est strictement la plus longue dans 10 à 20 % des QCM et strictement la plus courte dans 10 à 20 %, toujours de peu (moins de 4 caractères ou de 15 % d'écart) ; pour le reste, égalités ou longueur intermédiaire. (Lot 1 : 48 % de réponses les plus courtes après la première passe. Lot 2 : 0 % dans les deux sens, donc toujours « au milieu » : écarter la plus longue et la plus courte donnait 51 % de réussite, à reprendre.) Ne jamais forcer une tournure bancale pour un chiffre.
- **Leurres** : plausibles, du même type et de la même époque, jamais vrais d'après une autre carte du chapitre ni dans la réalité. Pour un outil ou une invention, vérifier que le leurre n'est pas un second usage réel et que la date vaut pour le lieu indiqué.
- **Pièges des lots 1 à 3** (chacun renvoyé une fois) : leurre défendable par un historien (homonymes, prédécesseurs, faits attestés ailleurs) ; « premier », « seul », « jusqu'à » contestables ou contredits par une autre salle du jeu ; fait présent dans la fiche mais pas sur la carte indiquée ; date d'un voyage confondue avec celle de sa publication ; cause anachronique ; leurre d'une autre époque.
- **Énoncé** : il ne contient pas la réponse et ne donne pas celle d'une autre question du chapitre.
- **Réponses soufflées** : dans chaque chapitre, vérifier qu'aucun énoncé, leurre, explication ou élément de la question d'ordre ne donne la réponse d'une autre question (lot 1 : « Alexandrie » donnait « Alexandre », « empire d'Akkad » donnait « Sargon d'Akkad »). Les listes d'ordre citent des faits sans le nom demandé ailleurs.
- **Vrai / faux** : réécrire quelques « vrai » en « faux » plausibles, avec une `explanation` qui rétablit le fait.
- **« Pourquoi »** (ticket 109) : au moins 1 question de cause, de conséquence ou de rôle par annexe et 2 par salle du tronc, comptées par `npm run biais`. Les ajouter en QCM à 4 choix, avec un nouvel `id` unique ; la réponse se lit sur une carte de **Découvrir** ; les leurres sont des causes crédibles mais fausses.
- **Relecture complète** : relire toutes les questions des 10 salles, y compris celles qui ne sont pas modifiées, et corriger toute erreur trouvée dans une question. Une erreur dans une **carte** est signalée dans les notes, pas corrigée.
- Cas normaux (nom propre long) : ils peuvent rester, listés avec leur raison dans les notes.
- **Aucun `id` renommé ni supprimé** ; chaque question garde une `carte` où sa réponse se lit ; les cartes ne changent pas.
- Garde-fou `reponseDansEnonce` de `front/scripts/test-aventure.mjs` (test « biais : totaux sur tous les chapitres ») : abaisser le nombre attendu à **24**, le total réel après ce lot. C'est la seule ligne de code modifiable.
- Hors périmètre : cartes, fiches, autres salles, code (sauf mention ci-dessus).

## Critères d'acceptation
- [x] `npm run biais` : au plus 5 questions encore signalées sur les 10 salles, chacune justifiée dans les notes ; 0 leurre suspect ; 0 réponse dans l'énoncé.
- [x] Bonne réponse plus longue que tous les leurres : moins de 30 % des QCM du lot (avant : 50 %).
- [x] Bonne réponse plus courte que tous les leurres : au plus 30 % des QCM du lot, et pas plus de la moitié dans une salle.
- [x] Pas d'indice de longueur : écarter l'option la plus longue et la plus courte, puis tirer au sort, donne au plus 35 % de bonnes réponses sur les QCM du lot (chiffre et méthode dans les notes).
- [x] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [x] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [x] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [x] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [x] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : redacteur (Opus) | Heure : - | En cours : terminé
- [x] Étape 1 : `scythes.js`
- [x] Étape 2 : `sarmates.js`
- [x] Étape 3 : `huns.js`
- [x] Étape 4 : `xiongnu.js`
- [x] Étape 5 : `kouchans.js`
- [x] Étape 6 : `maurya.js`
- [x] Étape 7 : `gupta.js`
- [x] Étape 8 : `anuradhapura.js`
- [x] Étape 9 : `chine-imperiale.js`
- [x] Étape 10 : `six-dynasties.js`
- [x] Étape 11 : garde-fou de `test-aventure.mjs`
- [x] Étape 12 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens et réponses soufflées
- [x] Étape 13 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Agent** : `redacteur` (Opus). **Fichiers** : les 10 chapitres, `front/scripts/test-aventure.mjs` (garde-fou 26 → 24, le total réel, une ligne) et ce ticket. `cards` et `recap` identiques à `main`.

### Chiffres avant → après (lot)
- Questions : 174 → **183** (137 → 146 QCM, 27 vrai / faux, 10 questions d'ordre). 155 questions existantes modifiées. Total du site : 3707 → 3716.
- Signalées par `biais` : 30 → **0** ; leurres suspects : 2 → **0** ; réponse dans l'énoncé : 2 → **0**. Aucune question à justifier.
- Bonne réponse la plus longue, ex æquo compris : 69 / 137 (50 %) → **34 / 146 (23,3 %)** ; strictement : 36,5 % → **15,1 %**.
- Bonne réponse strictement la plus courte : 10,2 % → **15,1 %** ; au plus 3 QCM sur 14 dans une salle (`huns`, 21 %).
- Stratégie « écarter la plus longue et la plus courte, puis tirer au sort » (`visible.mjs`, scratchpad ; 25 % compté quand il ne reste aucune option) : **33 %** (avant : 21 %, parce que la bonne réponse était souvent la plus longue).
- Écart visible (au moins 4 caractères et 15 %) : 0 % dans les deux sens.
- Vrai / faux : 17 → **13 « vrai » sur 27 (48,1 %)**. Passées à « faux » : `sarmates/tombes`, `kouchans/carrefour`, `maurya/premier`, `anuradhapura/bodhi`, `six-dynasties/nord`. Passée à « vrai » : `xiongnu/heqin-respect`.
- « Pourquoi » comptés par `biais` : `maurya` 3, `chine-imperiale` 2, les autres 1. Tous se lisent sur une carte `tier: 1`.

### `id` ajoutés (9 QCM), aucun retiré
`scythes/pourquoi-retraite` (carte `darius`), `sarmates/pourquoi-raid` (`roxolans`), `huns/pourquoi-italie` (`italie`), `xiongnu/consequence-yuezhi` (`modu`), `maurya/pourquoi-paix` (`kalinga`, remplace `role-edits` après la revue), `maurya/pourquoi-declin` (`fin`), `chine-imperiale/consequence-routes` (`soie`), `chine-imperiale/role-soldats` (`armee`), `six-dynasties/pourquoi-jin` (`jin`).
Pas d'ajout dans trois annexes : `kouchans/chasses` et `gupta/huns` demandent maintenant la cause (même fait, même `id`) ; `anuradhapura/reservoirs` (« À quoi servent… ») existait déjà.

### Champ `carte` changé (9 questions)
- `ordre` de `scythes`, `huns`, `xiongnu`, `gupta`, `anuradhapura`, `six-dynasties` : éléments remplacés, chaque date se lit sur les cartes citées.
- `maurya/tolerance` : `ashoka` → `edits`.
- `gupta/region` : `huns` → `fondation` (« dans la vallée du Gange » y est écrit) ; `six-dynasties/jin` : `carte` → `jin` (280 y est écrit).

### Réponses soufflées corrigées (principales)
- `scythes` : Darius et la mer Noire dans `ordre`, les « nomades » dans `sarmates`. `sarmates` : Marc Aurèle et les Huns dans `ordre`.
- `huns` : Attila dans huit énoncés, les Goths et la Nedao dans `ordre`, Aetius et Léon Ier dans les options de `bleda`.
- `xiongnu` : « chanyu » dans trois questions, Modu dans `fleche` et `ordre`, Huhanye dans `zhaojun` et `ordre`, la Mongolie dans `heqin`.
- `kouchans` : les Yuezhi dans `chasses`, le Bouddha dans `grec`, Kujula Kadphisès, Kanishka, Ban Chao et les Sassanides dans `ordre`.
- `maurya` : Chandragupta dans quatre questions, Pataliputra dans `fleuve` et `megasthene`, le bouddhisme dans `sri-lanka` et `tolerance`, les piliers dans `embleme`, le Kalinga et l'assassinat dans `ordre`.
- `gupta` : Aryabhata dans `terre`, `pi` et `ordre`, Samudragupta et le titre royal dans `ordre`.
- `anuradhapura` : Sri Lanka, Mahinda, le bouddhisme et les Chola dans plusieurs énoncés et dans `ordre`.
- `chine-imperiale` : 1974 dans l'explication de `xian`, Cai Lun et la soie dans `livres`, Cai Lun dans `ordre`.
- `six-dynasties` : les Han, les Jin, les Sui et la rivière Fei dans `ordre`, les Jin dans `jiankang`, le bouddhisme dans `longmen`.
- Laissés : des noms repris comme leurres d'une question voisine (Modu / Huhanye, Wudi / Gaozu, Jin / Sui, Samudragupta), sans dire lequel est juste.

### Leurres défendables retirés (principaux)
- `six-dynasties/jiankang` : Chang'an (une cour jin y règne de 313 à 316). `xiongnu/huhanye` : Zhizhi, rival qui négocie aussi avec les Han. `xiongnu/source` : Zhang Qian, dont le récit est aussi une source.
- `gupta/conquerant` : l'énoncé porte sur le tribut des rois du Sud, car d'autres piliers gupta portent des inscriptions royales. `gupta/aryabhata` : Ptolémée explique aussi les éclipses ; énoncé daté de 499.
- `chine-imperiale/confucianisme` : le légisme. `kouchans/origine` : Scythes et Huns. `kouchans/or` : pas de cuivre ni d'argent parmi les leurres.
- `scythes/mode-vie` : l'agriculture (Hérodote cite des Scythes laboureurs).
- `maurya/tolerance` : l'énoncé porte sur les édits, car des légendes tardives prêtent des persécutions à Ashoka.
- `huns/hongrie` : l'énoncé porte sur les dates d'arrivée ; l'ascendance est un sujet encore discuté.
- Leurres d'une autre époque ou absurdes remplacés (Vikings, canon, plastique, Mayas, pyramides, Marco Polo, Cléopâtre).

### Commandes
- `npm run biais` → code 0. `npm run data` → code 0, aucune erreur ni alerte (214 chapitres, 2978 cartes, 3716 questions).
- `npm run questions-cartes` → code 0, 0 salle sous le seuil. `npm run eclairs` → code 0, Découvrir 3 / 3 partout. Comparés à une copie de `main` : aucun total en baisse pour les 10 salles.
- `npm test` → code 0 (lint 0 erreur et 21 avertissements, 98 tests unitaires, build, e2e 6 réussis en 24,7 s).
- Comparaison des `id`, `cards` et `recap` : `cmp.mjs` (scratchpad), aucun doublon.
- **Sources** : les cartes et les fiches des 10 salles ; leurres vérifiés de mémoire, sans source ouverte.

### À regarder de près par le testeur
- `huns/hongrie` et `maurya/premier` : énoncés réécrits, même `id` (`premier` porte maintenant sur la date de fondation).
- `xiongnu/huns` : inchangée ; elle dit que le lien avec les Huns est débattu.
- `sarmates/pourquoi-raid` : la carte donne trois causes (dégel, butin, armures) ; seul le butin est proposé.
- `huns/pourquoi-italie` : la carte cite aussi une attaque de l'Empire d'Orient ; elle n'est pas dans les options.
- `chine-imperiale/han-nom` : « des Chinois s'appellent « Han » », plus prudent que « les Chinois ».
- `huns/wisigoths` : se lit aussi sur `catalauniques` (Découvrir) ; laissée sur `aetius` pour ne pas retirer une question éclair à Approfondir.

### Cartes à revoir (signalé, non corrigé)
- `chine-imperiale`, carte `han` : « Les Chinois s'appellent encore aujourd'hui « Han » » ; c'est le nom de l'ethnie majoritaire, pas de tous les citoyens chinois.
- `xiongnu` : la carte `vie` dit qu'ils n'écrivent pas, la carte `lettre` que Modu écrit à l'impératrice Lü ; préciser « selon les chroniques, il fait écrire ».
- `gupta`, carte `chandragupta` : « ses ports commercent avec le monde entier » est exagéré.
- `maurya`, carte `carte` : l'étendue réelle du contrôle maurya, surtout dans le Deccan, est discutée.
- `chine-imperiale`, carte `armee` : « chaque visage est différent » est à nuancer (visages faits à partir de quelques moules, puis retouchés à la main).
- `huns`, carte `legende` : « ne descendent pas des Huns » est très affirmatif.

### Correction après revue (2026-12-25)
- **Points bloquants** :
  - `xiongnu/ordre` : 3e élément remplacé par « Un empereur han rompt la paix » (133 av. J.-C.) ; dates 209, 200, 133 et 51 av. J.-C., lues sur `confederation` et `chronologie`, champ `carte` inchangé.
  - `xiongnu/zhaojun` : « part vivre chez les Xiongnu », sans le mariage.
  - `maurya/role-edits` → `maurya/pourquoi-paix` (carte `kalinga`). Elle ne nomme pas le Kalinga, et l'énoncé de `kalinga` ne parle pas de remords.
  - `maurya/premier` : revient à la carte `fondation`, toujours « faux ». `maurya/pourquoi-declin` : leurre « Il est conquis par Séleucos ».
- **Ajout lié** : `maurya/fondateur`, leurre « Alexandre le Grand » → « Darius le Grand », car le nouvel énoncé de `premier` écartait Alexandre.
- **Retouches facultatives faites** : `six-dynasties/ordre`, `huns/hongrie` (explication), `xiongnu/heqin-respect` (explication), `huns/pape` (Urbain II → Jules Ier), `anuradhapura/chola` (Gupta, Pallava, Rashtrakuta).
- **Non faite** : `huns/arrivee`. Sans « en 376 » dans `goths`, « Les Vandales » (entrés en 406) deviendrait un leurre défendable.
- **À savoir** : `xiongnu/ordre` et `xiongnu/wudi` disent qu'un empereur han rompt la paix, ce qui aide un peu `heqin-respect` ; `wudi` le disait déjà avant la correction. `maurya/seleucos` rend le leurre « Il est conquis par Séleucos » un peu moins crédible.
- Les 5 chapitres touchés sont relus d'un bloc, réponses soufflées cherchées dans les deux sens.
- **Chiffres du lot** : 183 questions, 146 QCM ; 0 signalée ; la plus longue 35 / 146 (24,0 %), strictement 15,8 % ; strictement la plus courte 15,1 % ; stratégie 33 % ; 13 « vrai » sur 27 ; `maurya` 3 « pourquoi ».
- **Commandes** : `biais`, `data` (0 erreur, 0 alerte, 3716 questions), `questions-cartes` et `eclairs` (0 salle sous le seuil, aucun total en baisse) → code 0 ; `npm test` → code 0 (lint 0 erreur et 21 avertissements, 98 tests unitaires, build, e2e 6 réussis en 19,1 s).

## Notes du testeur

### Verdict du 2026-12-25 : RENVOYÉ
- **Tests** : `npm test` → code 0 (lint 0 erreur et 21 avertissements, 98 tests unitaires, build, e2e 6 réussis en 25,6 s). `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3716 questions). `biais`, `questions-cartes`, `eclairs` → code 0.
- **Critères** :
  - Questions signalées ✅ (0 sur les 10 salles ; 0 leurre suspect ; 0 réponse dans l'énoncé)
  - Réponse la plus longue ✅ (34 / 146, 23,3 % ; strictement 15,1 %)
  - Réponse la plus courte ✅ (15,1 % ; au plus 21,4 %, `huns`)
  - Indice de longueur ✅ (33 %, `visible.mjs` relu et relancé)
  - Vrai / faux ✅ (13 « vrai » sur 27, 48,1 %)
  - « Pourquoi » ✅ (`maurya` 3, `chine-imperiale` 2, les autres 1)
  - `id`, `cards`, `recap` ✅ (aucun `id` retiré, 9 ajoutés et listés, aucun doublon, cartes et récapitulatifs identiques à `main`)
  - Données et tests ✅
  - Seuils ✅ (0 salle sous le seuil ; aucun total de salle en baisse face à une copie de `main`)
  - Relecture factuelle, 0 erreur et une seule bonne réponse ❌ (corrections 1 à 4)
- **Diff** : conforme (10 chapitres, le ticket et le total du garde-fou, 26 → 24). Le garde-fou reste une égalité stricte avec le total réel : test non affaibli.
- **Relecture factuelle (contenu)** : 183 questions relues sur 183, face à leur carte, au chapitre et à la fiche. Aucun fait faux ni leurre défendable trouvé ; 1 ordre discutable et 3 réponses soufflées.
- **Corrections demandées** :
  1. `xiongnu/ordre` — ordre discutable : « Grande défaite face aux généraux han » vise 119 av. J.-C., mais la carte `ikh-bayan` montre une autre défaite écrasante face à un général han, en 89 apr. J.-C., donc après la soumission de 51 av. J.-C. — Remplacer cet élément par « Un empereur han rompt la paix » (133 av. J.-C., carte `chronologie`), à la même place.
  2. `xiongnu/zhaojun` — souffle `heqin` : « donnée en mariage à un chef xiongnu » donne « Une princesse et de la soie ». — « Quelle dame de la cour Han part vivre chez les Xiongnu en 33 av. J.-C. ? » Options inchangées.
  3. `maurya/role-edits` (ajoutée par ce ticket) — soufflée par `tolerance`, dont l'explication dit ce que demandent les édits, et par `dharma` (« la loi morale qu'Ashoka veut faire respecter »). — La remplacer par une cause lue sur `kalinga` : « Pourquoi Ashoka renonce-t-il aux conquêtes ? » → « Il est pris de remords » / « Il a perdu la guerre » / « Il manque d'éléphants » / « Il craint les Grecs ». L'`id` n'existe pas sur `main` : il peut changer (par exemple `pourquoi-remords`).
  4. `maurya/premier` — soufflée par `pointe-sud` : demander « quelle partie » échappe à l'empire à son apogée montre qu'il couvre presque tout le reste. À l'inverse, `premier` écarte le leurre « Le nord-ouest ». — Revenir à la carte `fondation` : « L'Empire maurya est fondé avant le passage d'Alexandre le Grand en Inde. » → FAUX {Il est fondé peu après, vers 322 av. J.-C.}. Changer alors dans `pourquoi-declin` le leurre « Il est vaincu par Alexandre », que cette question écarterait : « Il est conquis par Séleucos », par exemple.
  - Après correction : relancer `biais`, `visible.mjs` et la relecture des réponses soufflées sur `xiongnu` et `maurya`.
- **Remarques facultatives** (non bloquantes) :
  - `six-dynasties/ordre` : « Une armée du Sud bat celle du Nord » est vague (le Wu bat aussi le Wei avant 280) ; les cartes ne montrent que 383. Plus précis : « Le Sud arrête l'invasion des Qin antérieurs ».
  - `huns/hongrie` : l'explication serait plus exacte avec « Les Hongrois s'installent en Europe centrale bien plus tard, à la fin du IXe siècle » ; ils sont déjà au nord de la mer Noire avant.
  - `huns/arrivee` : « en 376 » dans `goths` aide à trouver 370 ; déduction, déjà possible sur `main`.
  - `xiongnu/heqin-respect` : l'explication ne cite que les raids nomades, alors que Wudi rompt aussi la paix (carte `chronologie`). Plus neutre : « Les raids et les guerres reprennent malgré les traités. »
  - `anuradhapura/chola` (Moghols, Vijayanagara) et `huns/pape` (Urbain II) : leurres d'une autre époque, faux sans ambiguïté mais faciles.
- **Points soumis au testeur** :
  - `sarmates/pourquoi-raid` : acceptée. Tacite et la carte citent le butin ; aucune autre cause réelle n'est dans les options.
  - `huns/pourquoi-italie` : acceptée. Famine et épidémies sont sur la carte ; les trois leurres sont faux en 452.
  - `huns/hongrie` : acceptée. Le faux est sûr et se lit sur `legende`.
  - `maurya/premier` : le fait est exact, mais la question est soufflée (correction 4).
  - Même `id`, sujet changé : acceptable. La progression garde des listes d'`id` (questions posées, ratées), pas l'énoncé ; au pire, un joueur qui avait raté l'ancienne question revoit la nouvelle. Rien n'est perdu.
- **Champ `carte`** : 9 changements sur 10 justifiés, les éléments se lisent sur les cartes citées. `maurya/premier` → `carte` était juste pour le nouvel énoncé, mais revient à `fondation` avec la correction 4.
- **Hors périmètre (cartes)** : d'accord avec les cinq cartes signalées par le développeur. S'y ajoute `chine-imperiale`, carte `armee` : « chaque visage est différent » est à nuancer (visages faits à partir de quelques moules, puis retouchés à la main) ; `visages` reste juste.
- **Limites** : faits vérifiés face aux cartes, aux fiches et de mémoire, sans source ouverte. L'effet du changement d'énoncé sur une partie en cours n'a pas été essayé dans l'application.

### Verdict du 2026-12-25 (seconde revue, commit 7ddeab1) : VALIDÉ
- **Tests** : `npm test` → code 0 (lint 0 erreur et 21 avertissements, 98 tests unitaires, build, e2e 6 réussis en 26,6 s). `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3716 questions). `biais`, `questions-cartes`, `eclairs` → code 0.
- **Critères** :
  - Questions signalées ✅ (0 sur le lot ; 0 leurre suspect ; 0 réponse dans l'énoncé ; total du site 24, comme le garde-fou)
  - Réponse la plus longue ✅ (35 / 146, 24,0 %)
  - Réponse la plus courte ✅ (15,1 % ; au plus 21,4 %, `huns`)
  - Indice de longueur ✅ (33 %)
  - Vrai / faux ✅ (13 « vrai » sur 27, 48,1 %)
  - « Pourquoi » ✅ (`maurya` 3, `chine-imperiale` 2, les autres 1)
  - `id`, `cards`, `recap` ✅ (aucun `id` de `main` retiré, 9 ajoutés et listés, aucun doublon, cartes et récapitulatifs identiques à `main`)
  - Données et tests ✅
  - Seuils ✅ (0 salle sous le seuil ; aucun total de salle en baisse face à une copie de `main`)
  - Relecture factuelle ✅ (0 erreur restante, une seule bonne réponse par question)
- **Diff depuis 23cf2ce** : 11 questions dans 5 chapitres, et ce ticket. Aucun fichier hors liste.
- **Relecture factuelle (contenu)** : les 11 questions changées, puis `xiongnu`, `maurya`, `huns`, `six-dynasties` et `anuradhapura` relus d'un bloc. Les 5 autres chapitres n'ont pas changé depuis la première relecture. 0 erreur.
  - `xiongnu/ordre` : 209, 200, 133 et 51 av. J.-C., lisibles sur les deux cartes citées ; une seule rupture par un empereur han dans le chapitre, l'ordre est sûr.
  - `xiongnu/zhaojun` : exacte, ne donne plus la réponse de `heqin`.
  - `maurya/pourquoi-paix` : la cause est écrite sur `kalinga` ; les trois leurres sont faux. `kalinga` nomme une guerre, pas la raison.
  - `maurya/premier` : faux sans ambiguïté ; aucune autre question ne cite plus Alexandre.
  - `maurya/fondateur` : changement justifié, `premier` écartait Alexandre ; « Darius le Grand » est faux.
  - `maurya/pourquoi-declin` : Séleucos meurt vers 281 av. J.-C., avant Ashoka ; leurre faux.
  - `six-dynasties/ordre` : l'élément désigne clairement 383 et se lit sur `fei`, sans nommer la bataille.
  - `anuradhapura/chola` : Gupta, Pallava et Rashtrakuta ont perdu leur empire avant 993.
  - `huns/pape` : Jules Ier est pape au IVe siècle. `huns/hongrie`, `xiongnu/heqin-respect` : explications exactes.
- **Aides légères signalées, acceptées** :
  - `xiongnu/ordre` et `wudi` avec `heqin-respect` : une rupture en 133 ne dit pas que les traités sont « souvent » rompus.
  - `maurya/seleucos` avec `pourquoi-declin` : un seul leurre est affaibli, il en reste deux, et la réponse n'est pas donnée.
- **`huns/arrivee` laissée** : raison fondée. Sans la date dans `goths`, « Les Vandales » deviendrait défendable.
- **Champ `carte`** : 9 changements, tous justifiés (6 questions d'ordre, `maurya/tolerance`, `gupta/region`, `six-dynasties/jin`).
- **Hors périmètre** : les cartes signalées plus haut restent à traiter dans un autre ticket.
- **Limites** : faits vérifiés face aux cartes, aux fiches et de mémoire, sans source ouverte.
