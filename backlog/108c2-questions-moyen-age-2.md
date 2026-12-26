---
id: 108c2
titre: Questions du Moyen Âge, lot 2 — Europe des royaumes (9 salles)
statut: done
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/france-capet.js, front/src/data/revision/serg.js, front/src/data/revision/etat-bourguignon.js, front/src/data/revision/angleterre.js, front/src/data/revision/ecosse.js, front/src/data/revision/boheme.js, front/src/data/revision/pologne-piast.js, front/src/data/revision/hongrie-medievale.js, front/src/data/revision/moscovie.js]
---
## Contexte
Lot 2 sur 8 du Moyen Âge (tickets 108 et 109, 74 salles). État au 26/12/2026 sur ces 9 salles (mêmes signaux que `npm run biais`) : 153 questions rédigées, dont 124 QCM ; bonne réponse la plus longue, ex æquo compris : 58 QCM (47 %), strictement 38 % ; strictement la plus courte : 10 % ; **27 questions signalées** (dont 3 leurres suspects et 2 réponses dans l'énoncé) ; vrai / faux : 16 « vrai » sur 20. Il manque environ 9 questions « pourquoi ».
Salles du tronc : `france-capet`, `serg`. Les autres sont des annexes.
À faire après : 027, 108c1. Modèles : tickets 108b4 et 108b5 (specs et notes), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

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
- [x] Bonne réponse la plus longue (ex æquo compris) : moins de 30 % des QCM du lot (avant : 47 %).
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
- [x] Étape 1 : `france-capet.js`
- [x] Étape 2 : `serg.js`
- [x] Étape 3 : `etat-bourguignon.js`
- [x] Étape 4 : `angleterre.js`
- [x] Étape 5 : `ecosse.js`
- [x] Étape 6 : `boheme.js`
- [x] Étape 7 : `pologne-piast.js`
- [x] Étape 8 : `hongrie-medievale.js`
- [x] Étape 9 : `moscovie.js`
- [x] Étape 10 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens et réponses soufflées
- [x] Étape 11 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Agent** : `redacteur` (Opus). **Fichiers** : les 9 chapitres et ce ticket. `cards` et `recap` identiques à `main`.

### Chiffres avant → après (lot)
- Questions : 153 → **165** (124 → 136 QCM, 20 vrai / faux, 9 questions d'ordre). 135 questions existantes modifiées. Total du site : 3736 → 3748.
- Signalées par `biais` : 27 → **0** ; leurres suspects : 3 → **0** ; réponse dans l'énoncé : 2 → **0**. Aucune question à justifier.
- Bonne réponse la plus longue, ex æquo compris : 46,8 % → **19,1 %** ; strictement : 37,9 % → **11,8 %**.
- Bonne réponse strictement la plus courte : 9,7 % → **11,0 %** ; au plus 4 QCM sur 15 dans une salle (`etat-bourguignon`).
- Stratégie « écarter la plus longue et la plus courte, puis tirer au sort » : **30,9 %** (avant : 21,0 %, parce que la bonne réponse était souvent la plus longue). Toutes les options de longueur maximale ou minimale sont écartées ; 25 % compté quand il ne reste rien (`lot.mjs`, scratchpad).
- Écart visible (au moins 4 caractères et 15 %) : 27 questions → **0**.
- Vrai / faux : 16 → **10 « vrai » sur 20 (50 %)**. Passées à « faux » : `france-capet/vassaux`, `france-capet/sorbonne`, `etat-bourguignon/arras`, `angleterre/broderie`, `ecosse/macbeth`, `hongrie-medievale/langue`.
- « Pourquoi » comptés par `biais` : `france-capet` 3 ; `serg`, `angleterre` 2 ; `etat-bourguignon` 2 (dont `beaune`, carte `tier: 2`) ; `pologne-piast` 2 (dont `hedwige`, `tier: 2`) ; les autres 1. Les 12 ajouts se lisent tous sur une carte `tier: 1`.

### `id` ajoutés (12 QCM), aucun retiré
`france-capet/pourquoi-sacre-fils` (carte `duree`), `france-capet/consequence-bouvines` (`bouvines`), `serg/consequence-lechfeld` (`lechfeld`), `serg/consequence-imprimerie` (`gutenberg`), `etat-bourguignon/pourquoi-guerre-civile` (`guerre-civile`), `angleterre/pourquoi-becket` (`becket`), `angleterre/consequence-magna-carta` (`magna-carta`), `ecosse/pourquoi-alliance` (`alliance`), `boheme/pourquoi-critique-eglise` (`hus`), `pologne-piast/pourquoi-bapteme` (`bapteme`), `hongrie-medievale/consequence-1526` (`mohacs`), `moscovie/consequence-ougra` (`ougra`).

### Champ `carte` changé (7 questions)
- `ordre` de `serg`, `etat-bourguignon`, `ecosse`, `boheme`, `hongrie-medievale` : éléments remplacés, chaque date se lit sur les cartes citées. L'`ordre` de `moscovie` change un élément, pas ses cartes ; celui de `pologne-piast` et sa carte `chronologie` sont inchangés (test unitaire).
- `ecosse/ennemi` : `bruce` → `wallace` ; `pologne-piast/pays` : `chronologie` → `bapteme`.

### Même `id`, fait demandé différent (à regarder de près)
- `etat-bourguignon/region` : les villes réunies (« bourguignon » donnait « Bourgogne », `habsbourg` donnait les Pays-Bas).
- `ecosse/ennemi` : quel roi tente de soumettre l'Écosse (l'Angleterre était donnée par trois questions).
- `ecosse/region` : quelle partie de son île (`1707` demande « La Grande-Bretagne »).
- `boheme/charles` : le roi et empereur qui fonde une université dans sa capitale. « Capitale de l'Empire » contredisait `serg` (« pas de capitale fixe ») et donnait Prague.
- `pologne-piast/pays` : la chrétienté latine (« la Pologne » était dans le titre de la salle et dans plusieurs énoncés).
- `pologne-piast/universite` : la date (Cracovie est dans l'`ordre`, que le test impose de garder).
- `moscovie/capitale` : à quoi ressemble Moscou au XIIIe siècle (la ville est nommée partout).
- `moscovie/donskoi` : l'origine du surnom (« Donskoï » donnait « Du Don »).
- `france-capet/sorbonne` : à qui le collège est destiné (« Sorbon » donnait « Sorbonne »).
- `serg/heredite` (depuis la revue) : si l'empereur gouverne seul (`electeurs` disait déjà qu'il est élu).

### Réponses soufflées corrigées (principales)
- `serg` : « Frédéric Barberousse » dans `otton`, `noyade` et `legnano`, Otton dans `lechfeld` et `ordre`, Henri IV dans `gregoire`, les sept électeurs dans `heredite`.
- `etat-bourguignon` : Philippe le Hardi dans `flandre` et `ordre`, l'assassinat de Louis d'Orléans dans `ordre`.
- `angleterre` : « conquête normande » dans `bayeux`, « Guillaume le Conquérant » parmi trois listes de leurres, 927 et 1215 parmi ceux de `hastings-date`.
- `ecosse` : Bannockburn dans `bruce` et `ordre`, « Réforme protestante » dans `knox` et `ordre`, Marie Stuart dans `elisabeth`, les Anglais dans `wallace`.
- `boheme` : Prague dans trois énoncés et l'`ordre`, « hussites » dans `croisades` et `zizka`, Jan Hus dans `langue` et `ordre`, Venceslas dans `ordre`, « Tchèques » dans `venceslas` et `dynastie`.
- `pologne-piast` : Casimir III dans `universite`. `moscovie` : Koulikovo dans `ordre`, « byzantin » dans `aigle`.
- `hongrie-medievale` : Étienne Ier dans `an1000` et `ordre`, « invasion mongole » dans `chateaux` et `ordre`, la Bulle d'or et Mohács dans `ordre`, Mohács dans `soliman`.
- Laissés : des noms repris comme leurres d'une question voisine, sans dire lequel est juste ; « Cracovie » dans `universite` et `ordre` de `pologne-piast`, qui ne disent pas qu'elle est la capitale.

### Leurres défendables retirés ou évités (principaux)
- `serg/gregoire` : pas d'Urbain II (il s'oppose aussi à Henri IV) ; l'énoncé demande qui a excommunié le roi de Canossa. `serg/gutenberg` : pas de Strasbourg (Gutenberg y travaille avant 1450). `serg/charles4` : pas de Frédéric II, auteur d'autres « bulles d'or ».
- `etat-bourguignon/temeraire` : pas de Philippe le Bon, qui a négocié un titre royal. `eyck` : pas de Van der Weyden. `dynastie` : pas de Habsbourg, ducs titulaires après 1477.
- `angleterre/magna-roi` : ni Henri III ni Édouard Ier, qui confirment la Charte. `tyler` : pas de John Ball. `becket` : pas de chancelier d'Angleterre, sa fonction d'avant.
- `ecosse/knox` : ni Luther ni Calvin. `ecosse/wallace` : pas d'Andrew Moray, vainqueur avec lui.
- `boheme/venceslas` : pas d'Adalbert, autre patron du pays. `boheme/croisades` : pas de « Quatre ». `boheme/langue` : pas de latin (il a aussi prêché en latin à l'université). `boheme/argent` : pas de cuivre, extrait aussi à Kutná Hora.
- `hongrie-medievale/mongols` : pas de Coumans, qui pillent aussi le pays en 1241.
- `moscovie/rome` : pas de Jérusalem, comparaison faite à l'époque. `roublev` : ni Théophane le Grec, ni Daniel Tcherny, ni Simon Ouchakov.
- `france-capet/consequence-bouvines` : pas d'invasion de l'Angleterre (le prince Louis y débarque en 1216).

### Points moins sûrs
- `boheme/croisades` : le nombre de croisades varie selon les historiens (quatre ou cinq) ; la carte et deux fiches disent cinq.
- `serg/habsbourg` : 1438 est l'élection d'Albert II comme roi ; la carte parle de « couronne impériale ».
- `hongrie-medievale/consequence-1526` : le partage en trois s'installe peu à peu, jusqu'en 1541 ; la carte le donne comme suite de la bataille.
- `pologne-piast/capitale` et `moscovie/roublev` : leurres vérifiés de mémoire (Sandomierz ; Philothée de Pskov, Nil Sorski).

### Commandes
- `verif.sh` (scratchpad ; mêmes étapes que `npm test`, qui n'a pas été lancé lui-même) → code 0 : lint 0 erreur et 19 avertissements, validateurs, 99 tests unitaires, build, e2e 6 réussis en 18,3 s.
- `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3748 questions). `npm run biais` → code 0.
- `npm run questions-cartes` → code 0, 0 salle sous le seuil. `npm run eclairs` → code 0, Découvrir 3 / 3 partout, répartition d'Approfondir inchangée pour le site.
- Comparaison des `id`, `cards` et `recap` avec `main` : `lot.mjs` (scratchpad), « structure : OK », aucun doublon.
- **Sources** : les cartes et les fiches des 9 salles, les cartes des autres salles sur les mêmes sujets ; leurres vérifiés de mémoire, sans source ouverte.

### Cartes et fiches à corriger (signalé, non corrigé)
- `ecosse`, carte `clans` : « Chaque clan porte un tissu à carreaux, le tartan ». Le tartan est ancien, mais un motif propre à chaque clan est surtout une mode du XIXe siècle. Même idée dans la fiche (`quotidien`).
- `boheme`, carte `charles` : « il fait de Prague la capitale du Saint-Empire ». La carte `nom` de `serg` dit que l'Empire « n'a pas de capitale fixe » ; « sa résidence et le cœur de l'Empire » accorderait les deux.
- `boheme`, carte `hussites` : « empereur Sigismond » en 1420 ; il n'est couronné empereur qu'en 1433.
- `serg`, carte `etapes` : « 1438 : Les Habsbourg obtiennent la couronne impériale » ; Albert II est élu roi, le premier Habsbourg couronné empereur est Frédéric III, en 1452.
- `france-capet`, carte `territoire` : « la Bretagne, encore indépendante » ; c'est un duché très autonome, mais vassal du roi.
- `etat-bourguignon`, carte `philippe` : « Allié aux Anglais, ses troupes capturent Jeanne d'Arc » ; tournure fautive (c'est le duc qui est allié).
- Points relevés par le testeur (aucune question n'en devient fausse) :
  - `boheme`, `recap` et fiche : même « capitale de l'Empire » que la carte `charles`.
  - `serg`, carte `lechfeld` : « Leurs raids cessent » ; plutôt « en Europe de l'Ouest », comme la fiche.
  - `hongrie-medievale`, carte `mohacs` : le partage en trois se fixe peu à peu, après la prise de Buda en 1541.
  - `etats-pontificaux`, carte `empereurs` et question `canossa` : « l'empereur Henri IV » en 1077 ; il n'est que roi, couronné empereur en 1084.

### Vérifications du chef de projet (26/12/2026)
- `lot.mjs` et `verif.sh` rejoués : chiffres du rédacteur confirmés (165 questions, 136 QCM, 0 signalée, stratégie 30,9 %, « vrai » 10 sur 20), structure identique à `main`, code 0 (99 tests unitaires, 6 e2e).
- Lecture des 165 questions sans les cartes : aucune erreur nette ; points à regarder transmis au testeur.

### Corrections après le premier verdict (2026-12-26)
- **Points bloquants**
  - `pologne-piast/pourquoi-bapteme` : leurre « Il fait de leur duc un empereur », texte attendu.
  - `serg/heredite` : « L'empereur gouverne seul toutes les terres du Saint-Empire. » (faux), explication attendue. Écart : l'énoncé attendu disait deux fois « Empire ».
  - `ecosse/pourquoi-alliance` : « Menacée par ce puissant voisin, elle cherche un allié. » Écart : « sur le continent » retiré, il écartait l'Irlande dans `alliance`.
  - `ecosse/ennemi` : explication attendue.
- **Retouches conseillées** : `boheme/electeur`, `boheme/horloge` et `serg/gutenberg` au texte attendu. `serg/consequence-lechfeld` : énoncé attendu ; l'explication devient « Ils la pillaient depuis des décennies. » pour ne pas répéter « l'Europe ».
- **Explications des 9 chapitres relues contre toutes les questions de leur chapitre** : deux autres réponses soufflées, toutes deux dans `france-capet`, corrigées.
  - `templiers` : « C'est Philippe le Bel, en 1307 » donnait `etats-generaux` (1302) → « Ils sont arrêtés en 1307, bien avant le règne de ce roi. »
  - `vassaux` : « Le duc de Normandie ou le comte de Flandre » écartait deux leurres de `domaine-987` → « Ses plus grands vassaux sont souvent plus puissants que lui. »
- **Relecture** : `france-capet`, `serg`, `ecosse`, `boheme` et `pologne-piast` relus en entier, dans les deux sens. Ni `id`, ni `carte`, ni bonne réponse changés.
- **Chiffres du lot** : inchangés (165 questions, 136 QCM, 0 signalée, la plus longue 19,1 %, la plus courte 11,0 %, stratégie 30,9 %, écart visible 0, 10 « vrai » sur 20). Questions existantes modifiées face à `main` : 137.
- **Commandes** : `lot.mjs` → « structure : OK » ; `verif.sh` → code 0 (lint 0 erreur et 19 avertissements, validateurs, 99 tests unitaires, build, e2e 6 réussis en 18,9 s).

## Notes du testeur
### Verdict du 2026-12-26 : RENVOYÉ (4 corrections bloquantes, chacune d'une ligne)
- Tests : `verif.sh` (mêmes étapes que `npm test` et `npm run data`, lancé à la place des deux) → code 0 : lint 0 erreur et 19 avertissements, validateurs OK, 99 tests unitaires, build, 6 e2e.
- Critères :
  - `biais` ✅ (0 signalée sur les 9 salles, 0 leurre suspect, 0 réponse dans l’énoncé)
  - plus longue, ex æquo compris ✅ 19,1 % ; strictement la plus courte ✅ 11,0 %, au plus 4 sur 15 (`etat-bourguignon`) ; stratégie ✅ 30,9 % (`lot.mjs` rejoué)
  - vrai / faux ✅ 10 « vrai » sur 20 ; « pourquoi » ✅ 3 et 2 dans le tronc, 1 ou 2 par annexe, au moins un en `tier: 1` partout
  - `id` ✅ aucun retiré, 12 ajoutés, conformes à la liste ; `cards` et `recap` identiques à `main`
  - `questions-cartes` et `eclairs` ✅ comparés à une copie de `main` : 0 salle sous le seuil, aucun total en baisse
  - relecture factuelle ❌ 1 leurre défendable et 3 réponses soufflées (ci-dessous)
- Diff : conforme (9 chapitres et le ticket ; aucun code, aucun test, aucun `.env`).
- Relecture factuelle : 165 questions relues face à leur carte ; 0 réponse fausse, 0 explication fausse, 1 leurre défendable, 3 réponses soufflées. Relecture faite de mémoire et avec les cartes et fiches du jeu, sans source extérieure ouverte.
- Corrections demandées (bloquantes) :
  1. `pologne-piast.js`, `pourquoi-bapteme` — le leurre « Il les libère du Saint-Empire » est défendable : beaucoup d’historiens expliquent ce baptême, reçu par l’intermédiaire de la Bohême, par la volonté d’échapper à la tutelle germanique. — Attendu : « Il fait de leur duc un empereur ».
  2. `serg.js`, `heredite` — l’énoncé de `electeurs` (« Combien de princes élisent l’empereur… ») dit que « sans élection » est faux. — Attendu, même carte `nom`, toujours « faux » : « L’empereur du Saint-Empire gouverne seul toutes les terres de l’Empire. » ; explication : « Ducs, évêques, comtes et villes libres administrent leurs propres terres. » L’élection reste demandée par `electeurs`.
  3. `ecosse.js`, `pourquoi-alliance`, explication — « son voisin du sud » donne « Le nord » à `region`. — Attendu : « Menacée par ce puissant voisin, elle cherche un allié sur le continent. »
  4. `ecosse.js`, `ennemi`, explication — « Le roi d’Angleterre Édouard Ier… », avec « à la fin du XIIIe siècle » dans l’énoncé, donne la réponse de `pourquoi-alliance` (1295). — Attendu : « Les Écossais lui résistent pendant des années. »
- Retouches conseillées (non bloquantes, à faire dans le même passage) :
  1. `serg.js`, `consequence-lechfeld` — les raids hongrois continuent vers Byzance jusque vers 970 ; la fiche dit « en Europe de l’Ouest ». → « Quelle conséquence la bataille du Lechfeld a-t-elle en Europe de l’Ouest ? »
  2. `boheme.js`, `electeur` — « électeurs de l’empereur » aide un peu pour `empire`, sans désigner la réponse (les quatre choix sont des empires ; déjà ainsi sur `main`). → « Le roi de Bohême est l’un des sept princes-électeurs. »
  3. `boheme.js`, `horloge` — « dans la capitale » est vague hors du chapitre. → « L’horloge astronomique installée en 1410 dans la capitale de la Bohême fonctionne toujours. »
  4. `serg.js`, `gutenberg` — l’imprimerie existe déjà en Asie (salles `goryeo` et `chine-tang-song`). → « Dans quelle ville Gutenberg met-il au point son imprimerie ? »
- Les 9 questions au même `id` : justes et lisibles sur leur carte ; les faits retirés sont donnés dans un énoncé voisin ou demandés ailleurs. Seule `ecosse/ennemi` est à retoucher (point 4).
- Points moins sûrs du rédacteur : acceptés. `boheme/croisades` : cinq est le compte courant, et « quatre » n’est pas proposé. `serg/habsbourg` : juste, « à partir de 1438 » vaut pour la famille ; Luxembourg s’arrête en 1437. `hongrie-medievale/consequence-1526` : l’énoncé demande une conséquence, sans dire qu’elle est immédiate. Leurres de `pologne-piast/capitale` et `moscovie/roublev` : corrects.
- Autres points signalés : `moscovie/ivan-iii` (les énoncés qui le citent ne parlent pas de la Horde) et les questions autour de Mohács (aucune ne nomme la bataille, le sultan ou le partage avant la réponse) : rien de soufflé.
- Cohérence avec les autres salles : aucune contradiction dans les questions (« troisième Rome », Kalka, Novgorod, Mongols en 1241, Mohács, Charles IV et les sept électeurs).
- Cartes à corriger : les 6 signalements du rédacteur sont exacts. À ajouter (aucune question n’en devient fausse) :
  - `boheme`, `recap` et fiche : même « capitale de l’Empire » que la carte `charles`.
  - `serg`, carte `lechfeld` : « Leurs raids cessent » ; plutôt « en Europe de l’Ouest », comme la fiche.
  - `hongrie-medievale`, carte `mohacs` : le partage en trois se fixe peu à peu, après la prise de Buda en 1541.
  - `etats-pontificaux`, carte `empereurs` et question `canossa` : « l’empereur Henri IV » en 1077 ; il n’est que roi, couronné empereur en 1084 (`serg` dit bien « futur empereur »).

### Verdict du 2026-12-26 (seconde revue, commit 38908b4) : VALIDÉ, sans réserve
- Tests : `verif.sh` (mêmes étapes que `npm test` et `npm run data`, lancé à la place des deux) → code 0 : lint 0 erreur et 19 avertissements, validateurs OK, 99 tests unitaires, build, 6 e2e.
- Critères : tous ✅. `lot.mjs` rejoué : 165 questions, 136 QCM, 0 signalée ; la plus longue 19,1 % ; strictement la plus courte 11,0 % (au plus 4 sur 15) ; stratégie 30,9 % ; 10 « vrai » sur 20 ; « structure : OK ». `questions-cartes` et `eclairs` non relancés : comparés à `main` à la première revue, et ni `id`, ni `carte`, ni type n'ont changé depuis.
- Diff depuis le premier verdict : conforme (10 questions dans 5 chapitres, et le ticket).
- Points bloquants : les 4 sont corrigés. Retouches : les 4 sont faites.
- Écarts du rédacteur : acceptés, tous les trois améliorent mon texte. `serg/heredite` évite de répéter « Empire » ; `ecosse/pourquoi-alliance` n'écarte plus l'Irlande dans `alliance` ; `serg/consequence-lechfeld` évite de répéter « l'Europe » et reste claire.
- `france-capet/templiers` et `vassaux` : corrections justes. L'explication de `templiers` donnait bien la réponse de `etats-generaux`, ce que ma première revue n'avait pas relevé.
- Relecture factuelle : les 10 questions relues comme neuves, face à leur carte, et leurs 5 chapitres relus en entier dans les deux sens : 0 erreur, une seule bonne réponse, rien de soufflé ni contredit. Les 4 autres chapitres sont inchangés depuis la première relecture. Relecture de mémoire et avec les cartes du jeu, sans source extérieure ouverte.
- Cartes à corriger : mes 4 points sont bien dans les notes, à traiter dans un autre ticket.
