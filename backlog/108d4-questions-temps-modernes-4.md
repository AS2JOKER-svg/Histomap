---
id: 108d4
titre: Questions des Temps modernes, lot 4 — Amériques (8 salles)
statut: done
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/azteque.js, front/src/data/revision/nouvelle-espagne.js, front/src/data/revision/bresil-colonial.js, front/src/data/revision/nouvelle-france.js, front/src/data/revision/inca.js, front/src/data/revision/confederation-iroquoise.js, front/src/data/revision/mapuches.js, front/src/data/revision/usa-moderne.js]
---
## Contexte
Lot 4 sur 4 des Temps modernes (tickets 108 et 109, 35 salles). État au 28/12/2026 sur ces 8 salles (mêmes signaux que `npm run biais`) : 136 questions rédigées, dont 112 QCM ; bonne réponse la plus longue, ex æquo compris : 49,1 % des QCM, strictement 37,5 % ; strictement la plus courte : 10,7 % ; stratégie « écarter la plus longue et la plus courte » : 23,4 % ; **25 questions signalées** (dont 0 leurre(s) suspect(s) et 2 réponse(s) dans l'énoncé) ; vrai / faux : 10 « vrai » sur 16. Il manque environ 7 questions « pourquoi ».
Salles du tronc : `azteque`, `inca`, `usa-moderne`. Les autres sont des annexes.
À faire après : 108d3. Modèles : tickets 108c6 à 108c8 (specs et notes), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

**Moteur** (décision du cadrage, sprint 008) : agent `redacteur` sur Opus directement, sans passer par `scripts/relais.sh`.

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
- **Pièges qui ont fait renvoyer les lots du Moyen Âge** (sprint 007) :
  - leurre vrai en partie, ou défendable si on connaît le sujet ;
  - nom demandé ailleurs cité dans une liste d'ordre ;
  - réponse qui se déduit, mais que la carte n'écrit pas ;
  - superlatif (« le plus grand », « le premier ») plus large que ce que dit la carte ;
  - relier une question d'Approfondir à une carte de Découvrir la sort d'Approfondir : comparer `npm run eclairs` salle par salle avec `main`.
- **Pièges trouvés au lot 108d1** :
  - nom propre inventé comme leurre (compagnie, ville, traité) : tout leurre est un vrai nom, faux pour la question ;
  - élément d'une liste d'ordre qui cite la réponse d'une autre question du chapitre, même si `main` le faisait déjà : contrôler chaque liste ;
  - question plus affirmative que la carte (« roi de Hongrie » pour « d'une partie de la Hongrie », « ses plus célèbres victoires »).
- **Pièges trouvés au lot 108d2** :
  - élément d'une liste d'ordre qui s'est produit plusieurs fois à des dates différentes (deux batailles du même lieu, ville prise deux fois) : préciser lequel, ou en choisir un autre ;
  - traduction ou surnom dont un leurre est un second sens réel ;
  - mot ambigu (« religion » pour une branche de l'islam).
- **Pièges trouvés au lot 108d3** :
  - nom d'un élément d'ordre qui désigne deux événements ou deux objets d'époques différentes (« navires noirs », « traité de Ganghwa ») ;
  - traité ou accord cité comme leurre alors qu'il porte sur le même sujet la même année ;
  - explication qui généralise (« des marchands enlèvent » quand la carte dit « certains »).
- **Sources en ligne** : client générique, sans se faire passer pour un navigateur ; un site qui refuse ou limite l'accès n'est pas relancé. Aucun texte copié.
- **Sujets sensibles du lot** : conquête, épidémies, esclavage et sacrifices humains : aucune cause unique donnée comme sûre, aucun chiffre débattu sans « selon les estimations » ; peuples autochtones toujours vivants (Mapuches, Haudenosaunee, Nahuas, Quechuas) : ne jamais les dire disparus.
- Cas normaux (nom propre long) : ils peuvent rester, listés avec leur raison dans les notes.
- **Aucun `id` renommé ni supprimé** ; chaque question garde une `carte` où sa réponse se lit ; `cards` et `recap` ne changent pas.
- Hors périmètre : cartes, fiches, autres salles, code.

## Critères d'acceptation
- [x] `npm run biais` : au plus 5 questions encore signalées sur les 8 salles, chacune justifiée dans les notes ; 0 leurre suspect ; 0 réponse dans l'énoncé.
- [x] Bonne réponse la plus longue (ex æquo compris) : moins de 30 % des QCM du lot (avant : 49,1 %).
- [x] Bonne réponse strictement la plus courte : au plus 30 % des QCM du lot, et pas plus de la moitié dans une salle.
- [x] Pas d'indice de longueur : écarter l'option la plus longue et la plus courte, puis tirer au sort, donne au plus 35 % de bonnes réponses sur les QCM du lot (chiffre et méthode dans les notes).
- [x] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [x] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [x] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [x] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [x] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : redacteur (Opus) | Heure : 28/12/2026 | En cours : revue
- [x] Étape 1 : `azteque.js`
- [x] Étape 2 : `nouvelle-espagne.js`
- [x] Étape 3 : `bresil-colonial.js`
- [x] Étape 4 : `nouvelle-france.js`
- [x] Étape 5 : `inca.js`
- [x] Étape 6 : `confederation-iroquoise.js`
- [x] Étape 7 : `mapuches.js`
- [x] Étape 8 : `usa-moderne.js`
- [x] Étape 9 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens et réponses soufflées
- [x] Étape 10 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Agent** : `redacteur` (Opus). **Fichiers** : les 8 chapitres et ce ticket. `cards` et `recap` identiques à `main`. Trois commits `wip` (salles 1 à 3, 4 à 6, 7 et 8), puis relecture des 144 questions.

### Chiffres avant → après (lot)
- Questions : 136 → **144** (112 → 120 QCM, 16 vrai / faux, 8 questions d'ordre). Total du site : 3826 → 3834.
- Signalées par `biais` : 25 → **0** ; leurres suspects : 0 → **0** ; réponse dans l'énoncé : 2 → **0**. Aucune question à justifier.
- Bonne réponse la plus longue, ex æquo compris : 49,1 % → **21,7 %** ; strictement : 37,5 % → **9,2 %** (juste sous la fourchette de rédaction de 10 à 20 %, rien n'a été forcé).
- Bonne réponse strictement la plus courte : 10,7 % → **11,7 %** ; au plus 3 dans une salle (`inca`, `mapuches`, `usa-moderne`).
- Stratégie « écarter la plus longue et la plus courte, puis tirer au sort » : 23,4 % → **31,9 %**. Toutes les options de longueur maximale ou minimale sont écartées ; 25 % compté quand il ne reste rien (`lot.mjs`, scratchpad ; second calcul séparé, même résultat).
- Écart visible (au moins 4 caractères et 15 %) : 23 questions → **0**.
- Vrai / faux : 10 → **8 « vrai » sur 16 (50 %)**. Passées à « faux » : `inca/mortier`, `usa-moderne/capitale`.
- « Pourquoi » comptés par `biais` : `azteque` 3 (dont `malinche`, carte `tier: 2`), `inca` 2, `usa-moderne` 2, `confederation-iroquoise` 2, 1 dans les 4 autres annexes. Chaque salle atteint son minimum avec des cartes `tier: 1`.

### `id` ajoutés (8 QCM), aucun retiré
`azteque/raison-alliance` (carte `triple-alliance`), `nouvelle-france/cause-guerres` (`allies`), `inca/role-quipu` (`quipu`), `inca/cause-chute` (`pizarro`), `confederation-iroquoise/effet-1784` (`revolution`), `mapuches/effet-conquete` (`occupation`), `usa-moderne/cause-taxes` (`representation`), `usa-moderne/raison-constitution` (`constitution`).

### Champ `carte` changé
- `nouvelle-france` : `pays` (`quebec` → `cartier`), `abraham` (`chronologie` → `chronologie`, `conquete`), `ordre` (`chronologie` → `cartier`, `quebec`, `louisiane`, `conquete`). `mapuches/ordre` : `chronologie` → `chronologie`, `arauco`. Toutes sont des cartes de Découvrir.
- `eclairs`, questions lisibles en Découvrir / Approfondir, `main` → branche : `azteque` 15/3 → 16/3, `nouvelle-france` 15/2 → 16/2, `inca` 16/1 → 18/1, `confederation-iroquoise` 15/2 → 16/2, `mapuches` 13/3 → 14/3, `usa-moderne` 15/3 → 17/3 ; `nouvelle-espagne` et `bresil-colonial` inchangées. Aucune baisse.

### Même `id`, fait demandé différent (à regarder de près)
- `nouvelle-france/pays` : la réponse « La France » était dans l'énoncé ; la question demande le roi de 1534 (François Ier).
- `nouvelle-espagne/pays` : « Le Mexique » était soufflé partout ; elle demande l'autre pays couvert en partie (les États-Unis). `galion` : l'ancien énoncé contenait « Manille » ; elle demande le port mexicain (même réponse, Acapulco).
- `azteque/tribut` : ce qui est livré, car « Un tribut » se devinait. `azteque/taille` : comparaison avec Séville au lieu de Paris (voir les cartes).
- `confederation-iroquoise/fondateurs` : Hiawatha seul, le Pacificateur étant dans l'énoncé.
- `usa-moderne/colonies` : l'énoncé citait 1776, réponse de `date`.

### Réponses soufflées corrigées (principales)
- `azteque` : Tenochtitlan (cinq énoncés, `ordre`), Cortés (`moctezuma`, `allies`, `malinche`, `ordre`), l'aigle (`drapeau`), le nombre de cités (`ordre`).
- `nouvelle-espagne` : Mexico (`ruines`, `philippines`), Tenochtitlan (`cortes`, `ordre`), l'argent (`peso`), le vice-roi (`ordre`).
- `bresil-colonial` : le Portugal (`cour`, `nom`, `quilombo`), Rio (`cour`, `ordre`), Cabral (`ordre`, `aleijadinho`).
- `nouvelle-france` : Cartier (`fleuve`, `ordre`), la Grande Paix et le traité de Paris (`ordre`), les fourrures (`castor`).
- `inca` : Pachacútec (`ordre`), Pizarro (`lima`). `confederation-iroquoise` : le nombre cinq et la Grande Paix (`ordre`), les Tuscaroras (`revolution`). `mapuches` : les parlements (`ordre`). `usa-moderne` : le thé (énoncé et `ordre`), Saratoga (`ordre`).

### Sujets sensibles
- Épidémies : `nouvelle-espagne/epidemies` cite aussi les guerres et le travail forcé ; `inca/cause-chute` cite aussi la guerre civile. Sacrifices : `azteque/soleil` précise « dans les croyances aztèques ».
- Esclavage : `bresil-colonial/traite` dit « amenés de force ». Aucun chiffre débattu ajouté.
- Peuples vivants : les énoncés sur la langue, les pays et le Grand Conseil d'aujourd'hui restent au présent ; aucun leurre des nouvelles questions ne dit un peuple disparu.

### Leurres écartés parce que défendables (principaux)
- `inca/pizarro` : Almagro, associé de Pizarro. `mapuches/lautaro` : Caupolicán, présent à Tucapel selon des récits. `mapuches/lonko` : « cacique », mot employé par les Espagnols.
- `usa-moderne/paris` : le traité de Versailles, signé lui aussi en 1783. `confederation-iroquoise/ennemis` : la Virginie. `lacrosse` : le hockey sur glace.
- `nouvelle-france/acadiens` : les Cajuns, leurs descendants. `bresil-colonial/hollandais` : les Espagnols (union des couronnes, 1580-1640).

### Points moins sûrs
- `confederation-iroquoise/ordre` : il y a deux traités de Fort Stanwix (1768 et 1784) ; tous deux suivent 1722, l'ordre ne change pas.
- `inca/ecriture` : la carte dit « pas d'écriture » ; des chercheurs discutent du rôle des quipus. La question porte seulement sur une écriture alphabétique, mais son explication reprend la carte.
- `nouvelle-espagne/capitale` : « Mexique » reste dans d'autres énoncés ; l'indice est inévitable.
- `mapuches/arauco` et `araucana` : les deux noms se ressemblent, comme dans `main`.
- `azteque/huitzilopochtli` : réponse raccourcie à « dieu de la guerre » ; la carte dit aussi dieu du Soleil.

### Commandes
- `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3834 questions, 100 tests unitaires).
- `npm test` (avec `BROWSER=none`) → code 0 : lint 0 erreur et 19 avertissements, validateurs, 100 tests unitaires, build, e2e 6 réussis (21,5 s).
- `biais`, `eclairs`, `questions-cartes` → code 0 ; 0 salle sous le seuil ; rapports comparés à ceux de `main`.
- Comparaison des `id`, `cards` et `recap` avec `main` : `lot.mjs`, « structure : OK ». Réponses soufflées : `souffle.mjs`, tri à la main.

### Sources
- Les cartes des 8 salles. Phrases filtrées par mots-clés (Wikipédia en anglais, API, client générique, pas les articles entiers) : « Santa María–Calatrava Treaty », « Royal and Pontifical University of Mexico », « Tenochtitlan », « Mapuche », « Battle of Curalaba », « Caupolicán », « Treaty of Fort Stanwix (1768) », « Treaty of Amiens ».
- Tout le reste (leurres, dates hors cartes, noms absents des cartes) est vérifié **de mémoire**.

### Cartes à corriger plus tard (signalé, non corrigé)
- `nouvelle-espagne/independance` : vraie erreur. « L'Espagne reconnaît en 1821 l'indépendance du Mexique » : l'accord de 1821 est rejeté par Madrid, la reconnaissance date du traité du 28 décembre 1836 (source lue). Écrire « le Mexique devient indépendant en 1821 ». La question `independance` reste juste.
- `azteque/tenochtitlan` : « Plus que Paris » est discutable ; la source lue cite Paris parmi les rares villes comparables. Écrire « plus que Séville ».
- `nouvelle-espagne/imprimerie` : l'université est fondée en 1551 (source lue) ; les cours ouvrent en 1553 (de mémoire). Aucune question ne porte dessus.
- `azteque/epidemie` : « Plus que les chevaux et les armes à feu, ce sont les maladies » est très affirmatif ; la carte `cortes` insiste sur les alliés. À nuancer.

### Retouche avant revue (demandée par le chef de projet)
3 questions changées, aucun `id` ajouté ni retiré. Ces textes et ces chiffres remplacent ceux des sections précédentes.
- `bresil-colonial/colonisateur` : « De quel pays le Brésil devient-il indépendant en 1822 ? » Réponse « Du Portugal » ; leurres « De l’Espagne », « De la France », « Des Pays-Bas ». L'Espagne (union des couronnes, 1580-1640) et la Hollande (Nord-Est, 1630-1654) étaient défendables ; la date de 1822 les écarte. Champ `carte` : `carte` → `carte`, `independance` (deux cartes `tier: 1`). La question ne donne la réponse ni d'`independance` (qui ?) ni de `cour` (pourquoi ?), et aucune des deux ne nomme le Portugal.
- Même défaut cherché dans les 144 questions, 2 autres cas corrigés :
  - `inca/capitale` : « Quito » → « Nazca ». Quito a été la capitale du nord de l'empire (source lue).
  - `mapuches/biobio` : « Le Maule » → « L’Amazone ». Lors du soulèvement de 1655, les Mapuches attaquent jusqu'au Maule (source lue), qui a pu servir de limite un temps ; il est aussi la limite des Incas sur la carte `incas`.
- **Examinés et gardés**, car la date de l'énoncé écarte l'autre rôle : `bresil-colonial/capitale` (Salvador, capitale avant 1763), `bresil-colonial/hollandais` (les Français, ailleurs et plus tôt), `usa-moderne/capitale` (Philadelphie, capitale à partir de 1790), `mapuches/occupation` (l'Espagne).
- **Chiffres du lot** : 144 questions, 120 QCM, 0 signalée ; plus longue 20,8 % (strictement 9,2 %) ; strictement la plus courte 12,5 % (au plus 3 dans une salle) ; stratégie 31,7 % ; écart visible 0 ; 8 « vrai » sur 16.
- **Commandes** : `lot.mjs` → « structure : OK » ; `npm run data` → code 0, 0 erreur, 0 alerte ; `npm test` (avec `BROWSER=none`) → code 0 : lint 0 erreur et 19 avertissements, 100 tests unitaires, build, e2e 6 réussis (16,1 s) ; `eclairs` → code 0, rapport identique à celui d'avant la retouche, aucune baisse face à `main` ; `biais` → code 0. `questions-cartes` non relancé.
- **Sources ajoutées** (phrases filtrées, Wikipédia en anglais) : « Mapuche uprising of 1655 », « Quito ». Le reste est de mémoire.

## Notes du testeur

### Verdict du 2026-12-28 : VALIDÉ
- Tests : `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3834 questions) ; `npm test` (avec `BROWSER=none`) → code 0 : lint 0 erreur et 19 avertissements, 100 tests unitaires, build, e2e 6 réussis (12,4 s) ; `biais`, `eclairs`, `questions-cartes` → code 0.
- Critères :
  - Signalées, leurres suspects, réponse dans l'énoncé ✅ (0 / 0 / 0, `lot.mjs` ; aucune des 8 salles dans les listes de `biais`)
  - Plus longue, ex æquo compris ✅ (25 / 120 = 20,8 %, calcul séparé ; strictement 11 / 120 = 9,2 %, sous la cible de rédaction, accepté par le chef de projet)
  - Strictement la plus courte ✅ (15 / 120 = 12,5 % ; au plus 3 dans une salle)
  - Stratégie « écarter les extrêmes » ✅ (31,7 %, calcul séparé)
  - Vrai / faux ✅ (8 « vrai » sur 16)
  - « Pourquoi » ✅ (`azteque` 3 dont 2 en `tier: 1`, `inca` 2, `usa-moderne` 2, au moins 1 par annexe, toutes en `tier: 1`)
  - `id`, `cards`, `recap` ✅ (calcul séparé et « structure : OK » ; 8 ajouts, aucun retrait, aucun doublon)
  - `data` et `npm test` ✅
  - `eclairs`, `questions-cartes` ✅ (rapports comparés à `main` : seules des salles du lot changent, aucune baisse, Approfondir identique, 0 salle sous le seuil)
  - Relecture factuelle ✅
- Diff : conforme, les 8 chapitres et ce ticket ; aucun test ni validateur touché.
- Relecture factuelle (contenu) : 144 questions relues face à leur carte et à leur chapitre, 0 erreur ; les 8 listes d'ordre n'ont qu'un ordre possible ; sorties de `souffle.mjs` triées, aucune réponse soufflée.
- Corrections demandées : aucune.
- Remarques non bloquantes :
  1. `azteque/capitale` et `inca/capitale` : aucune carte n'écrit le mot « capitale » (seul le `recap` le dit, en clair pour `inca`). Déjà le cas sur `main` ; fait exact, une seule réponse possible.
  2. `bresil-colonial/ordre` : « Prise de possession de la côte » se lit sur `cabral` ; la carte `chronologie` écrit « Arrivée de Cabral ». Ajouter `cabral` au champ `carte` serait plus net.
  3. `nouvelle-france/castor` : la carte dit que les fourrures sont recherchées, la question le dit des chapeaux. Exact aussi, simple glissement.
- Cartes signalées (hors périmètre, pour un autre ticket) :
  1. `nouvelle-espagne/independance` : vraie erreur. Texte : « Après onze ans de guerre, le Mexique devient indépendant en 1821 ; l'Espagne ne le reconnaît qu'en 1836. »
  2. `nouvelle-espagne/imprimerie` : vraie erreur de date. Texte : « La première imprimerie des Amériques s'installe à Mexico en 1539 ; l'université, fondée en 1551, y ouvre en 1553. »
  3. `azteque/tenochtitlan` : comparaison trop affirmative, à corriger. Paris était peut-être aussi peuplée. Texte : « Bien plus que Séville à la même époque ! »
  4. `azteque/epidemie` : remarque. Le rôle majeur des maladies est admis, mais le classement est trop tranché. Texte possible : « Avec les combats et le siège, les maladies venues d'Europe ravagent les Aztèques. »
  5. Les erreurs 1 et 2 sont aussi dans la fiche `front/content/civs/nouvelle-espagne.json` (« Par le traité de Córdoba, l’Espagne reconnaît l’indépendance du Mexique », « l’université y ouvre en 1551 ») : corriger la fiche et la carte ensemble.
- Sources : en ligne (Wikipédia, API, client générique, phrases filtrées) : traité de 1836, traité de Córdoba rejeté par l'Espagne, population de Tenochtitlan, université de Mexico (1551 et 1553, version espagnole), variole de 1520, galion de Manille, Tuscaroras (1722), Curalaba, Caupolicán à Tucapel, Ganga Zumba, Quito (1534), Machu Picchu (1911). Tout le reste, dont la plupart des leurres, est vérifié de mémoire.
