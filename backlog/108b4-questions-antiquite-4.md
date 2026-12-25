---
id: 108b4
titre: Questions de l'Antiquité, lot 4 — Steppes, Inde et Chine (10 salles)
statut: review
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
- [ ] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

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
`scythes/pourquoi-retraite` (carte `darius`), `sarmates/pourquoi-raid` (`roxolans`), `huns/pourquoi-italie` (`italie`), `xiongnu/consequence-yuezhi` (`modu`), `maurya/role-edits` (`edits`), `maurya/pourquoi-declin` (`fin`), `chine-imperiale/consequence-routes` (`soie`), `chine-imperiale/role-soldats` (`armee`), `six-dynasties/pourquoi-jin` (`jin`).
Pas d'ajout dans trois annexes : `kouchans/chasses` et `gupta/huns` demandent maintenant la cause (même fait, même `id`) ; `anuradhapura/reservoirs` (« À quoi servent… ») existait déjà.

### Champ `carte` changé (10 questions)
- `ordre` de `scythes`, `huns`, `xiongnu`, `gupta`, `anuradhapura`, `six-dynasties` : éléments remplacés, chaque date se lit sur les cartes citées.
- `maurya/premier` : `fondation` → `carte` (l'étendue de l'empire) ; `maurya/tolerance` : `ashoka` → `edits`.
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
- `huns/hongrie` et `maurya/premier` : énoncés réécrits, même sujet et même `id`.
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
- `huns`, carte `legende` : « ne descendent pas des Huns » est très affirmatif.

## Notes du testeur
