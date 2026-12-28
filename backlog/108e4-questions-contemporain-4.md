---
id: 108e4
titre: Questions du Contemporain, lot 4 — Amériques et Océanie (9 salles)
statut: done
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/etats-unis.js, front/src/data/revision/canada.js, front/src/data/revision/mexique.js, front/src/data/revision/haiti.js, front/src/data/revision/cuba.js, front/src/data/revision/bresil.js, front/src/data/revision/argentine.js, front/src/data/revision/royaume-hawai.js, front/src/data/revision/australie.js]
---
## Contexte
Lot 4 sur 5 du Contemporain (tickets 108 et 109, 45 salles), dernière époque de la passe. État au 28/12/2026 sur ces 9 salles (mêmes signaux que `npm run biais`) : 150 questions rédigées, dont 126 QCM ; bonne réponse la plus longue, ex æquo compris : 54,8 % des QCM, strictement 30,2 % ; strictement la plus courte : 13,5 % ; stratégie « écarter la plus longue et la plus courte » : 18,5 % ; **17 questions signalées** (dont 0 leurre(s) suspect(s) et 0 réponse(s) dans l'énoncé) ; vrai / faux : 11 « vrai » sur 15. Il manque environ 8 questions « pourquoi ».
Salles du tronc : `etats-unis`, `mexique`. Les autres sont des annexes.
À faire après : 108e3. Modèles : tickets 108d3 et 108d4 (specs et notes), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

**Moteur** (décision du cadrage, sprint 009) : agent `redacteur` sur Opus directement, sans passer par `scripts/relais.sh`.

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
- **Pièges trouvés au lot 108d4** : pays ou ville qui a vraiment tenu ce rôle à un autre moment (autre colonisateur, ancienne capitale) : dater l'énoncé ou changer le leurre.
- **Pièges trouvés au lot 108e1** :
  - réponse qu'aucune carte n'écrit, même si elle est évidente (la capitale d'un pays) : garder l'`id` et demander un fait écrit sur la carte ;
  - élément d'une liste d'ordre qui peut désigner deux dates (« Prise de Rome », « Indépendance de la Norvège ») ;
  - leurre d'une tout autre époque (la Saint-Barthélemy pour 1938).
- **Pièges trouvés au lot 108e2** :
  - lieu, personne ou objet partagé par deux camps ou deux religions, donné comme faux (al-Aqsa, sur le mont du Temple, pour un lieu saint juif) ;
  - leurre chiffré qui minimise un bilan humain : demander plutôt le sens du mot ou ce qui arrive aux personnes.
- **Pièges trouvés au lot 108e3** :
  - élément d'ordre qui nomme un traité, un armistice ou une invasion : vérifier qu'il ne souffle pas une autre réponse et qu'aucun autre événement ne porte ce nom (« Une flotte européenne attaque », « Invasion de la Mandchourie ») ;
  - question ou vrai / faux dont le cœur est un chiffre débattu : poser le fait, mettre le chiffre dans l'explication, « selon les estimations » ;
  - occupation ou présence militaire non datée ; date de naissance d'un État que certains placent ailleurs, prise comme leurre ;
  - sujet douloureux : affirmer le fait plutôt que son contraire (Tian'anmen).
- **Sources en ligne** : client générique, sans se faire passer pour un navigateur ; un site qui refuse ou limite l'accès n'est pas relancé. Aucun texte copié.
- **Limite de 2020** (décision du cadrage) : les cartes et les fiches s'arrêtent en 2020. Aucune question ne doit être fausse ou périmée aujourd'hui : pas de « actuel », « aujourd'hui », « toujours au pouvoir », « le dernier », « le plus récent » pour un fait qui a pu changer depuis ; dater l'énoncé (« en 2020 », « en 1990 »). Vaut aussi pour les « record », « seul » et « premier » contemporains. Ne rien ajouter sur la période 2021-2025 (ticket 110).
- **Sujets sensibles** (décision du cadrage), dans ce lot : esclavage et ségrégation, guerres indiennes et pensionnats autochtones, révolution et indemnité d'Haïti, embargo et régime cubains, dictatures militaires et disparus, Malouines (deux noms, deux revendications), renversement de la monarchie hawaïenne, Aborigènes et « générations volées ».
  - aucun leurre fantaisiste ou humoristique sur un massacre, un génocide, l'esclavage ou une dictature ;
  - aucun « faux » (vrai / faux) ni leurre qui reprend une thèse négationniste, raciste ou de propagande ;
  - aucun bilan humain débattu sans « selon les estimations », et pas de question sur un chiffre débattu ;
  - aucun camp désigné comme seul responsable quand la carte ne le dit pas ; mots neutres ;
  - personnes vivantes : seulement des faits établis et écrits sur la carte ; aucun leurre qui leur prête un crime ou une faute.
- Cas normaux (nom propre long) : ils peuvent rester, listés avec leur raison dans les notes.
- **Aucun `id` renommé ni supprimé** ; chaque question garde une `carte` où sa réponse se lit ; `cards` et `recap` ne changent pas.
- Hors périmètre : cartes, fiches, autres salles, code.

## Critères d'acceptation
- [x] `npm run biais` : au plus 5 questions encore signalées sur les 9 salles, chacune justifiée dans les notes ; 0 leurre suspect ; 0 réponse dans l'énoncé.
- [x] Bonne réponse la plus longue (ex æquo compris) : moins de 30 % des QCM du lot (avant : 54,8 %).
- [x] Bonne réponse strictement la plus courte : au plus 30 % des QCM du lot, et pas plus de la moitié dans une salle.
- [x] Pas d'indice de longueur : écarter l'option la plus longue et la plus courte, puis tirer au sort, donne au plus 35 % de bonnes réponses sur les QCM du lot (chiffre et méthode dans les notes).
- [x] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [x] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [x] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [x] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [x] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : terminé, en revue
- [x] Étape 1 : `etats-unis.js`
- [x] Étape 2 : `canada.js`
- [x] Étape 3 : `mexique.js`
- [x] Étape 4 : `haiti.js`
- [x] Étape 5 : `cuba.js`
- [x] Étape 6 : `bresil.js`
- [x] Étape 7 : `argentine.js`
- [x] Étape 8 : `royaume-hawai.js`
- [x] Étape 9 : `australie.js`
- [x] Étape 10 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens, réponses soufflées, limite de 2020, sujets sensibles
- [x] Étape 11 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Agent** : `redacteur` (Opus). **Fichiers** : les 9 chapitres et ce ticket. `cards` et `recap` identiques à `main`.

### Chiffres avant → après (lot)
- Questions : 150 → **158** (126 → 134 QCM, 15 vrai / faux, 9 questions d'ordre) ; 133 modifiées, 17 inchangées, 8 ajoutées. Total du site : 3865 → 3873.
- Signalées par `biais` : 17 → **0** ; leurre suspect 0 ; réponse dans l'énoncé 0. Aucune question à justifier.
- Bonne réponse la plus longue, ex æquo compris : 54,8 % → **29,1 %** (39 sur 134, dont 18 questions aux quatre options de même longueur, surtout des années) ; strictement : 30,2 % → **13,4 %**.
- Bonne réponse strictement la plus courte : 13,5 % → **13,4 %** (au plus 5 sur 17, `etats-unis`).
- Stratégie « écarter la plus longue et la plus courte, puis tirer au sort » : 18,5 % → **28,5 %**. Toutes les options de longueur maximale ou minimale sont écartées ; 25 % compté quand il ne reste rien (`lot.mjs`, scratchpad).
- Écart visible (au moins 4 caractères et 15 %) : 24 → **0**.
- Vrai / faux : 11 « vrai » sur 15 → **8 sur 15 (53,3 %)**. Passées à « faux » : `haiti/vertieres`, `cuba/embargo`, `argentine/coups`, `royaume-hawai/abolition`. Passée à « vrai » : `cuba/libertes`.
- « Pourquoi » : 3 → **11** (2 par salle du tronc, 1 par annexe), toutes sur des cartes `tier: 1`.

### `id` ajoutés (8 QCM), aucun retiré
`etats-unis/raison-secession` (carte `lincoln`) et `raison-new-deal` (`krach`), `canada/effet-guerre` (`guerres`), `mexique/effet-reforme` (`juarez`) et `raison-modernisation` (`porfiriato`), `argentine/effet-malouines` (`malouines`), `royaume-hawai/raison-reine` (`renversement`), `australie/raison-anzac` (`gallipoli`). Une question existante devient un « pourquoi » : `cuba/periode`.

### Champ `carte` changé
- `argentine/espagne` : `age-or` → `independance` (la réponse n'était pas sur l'ancienne carte). `royaume-hawai/fondateur` : `carte` → `kamehameha`. `royaume-hawai/abolition` : `chronologie` → `kapu`.
- Questions d'ordre, nouveaux éléments : toutes sauf `bresil`, dont les cartes ne changent pas. Celle du `mexique` garde une carte d'Approfondir (`guadalupe` au lieu de `cardenas`).
- `eclairs`, questions lisibles en Découvrir, `main` → branche : `etats-unis` 16 → 18, `canada` 12 → 13, `mexique` 13 → 15, `argentine` 12 → 13, `royaume-hawai` 13 → 14, `australie` 13 → 14 ; `haiti`, `cuba`, `bresil` identiques. Approfondir identique partout, dans `eclairs` et dans `questions-cartes`.

### Même `id`, fait demandé différent (à regarder de près)
- `etats-unis/fete` : aucune carte n'écrit « fête nationale ». Demande le jour de la proclamation ; la fête est dans l'explication.
- `argentine/capitale` : aucune carte n'écrit que Buenos Aires est la capitale. Demande la ville du palais présidentiel (carte `meres`).
- `royaume-hawai/cook` : la carte `polynesiens` ne dit pas que Cook est tué. Demande qui arrive à Hawaï en 1778.
- `cuba/libertes` : le « faux » disait que Cuba devient une démocratie à plusieurs partis. Devient un « vrai » avec les mots de la carte.
- `cuba/embargo` : devient un « faux » (« lèvent » pour « imposent »). `haiti/vertieres`, `argentine/coups`, `royaume-hawai/abolition` : même fait, énoncé inversé.
- `bresil/traite` : « le pays qui a reçu le plus de captifs » n'est pas écrit sur la carte. Porte sur la durée ; les 40 % passent dans l'explication, « selon les estimations ».
- `australie/mabo` : ce que l'arrêt reconnaît aux Aborigènes. `argentine/pape` : le nom de l'archevêque élu en 2013. `mexique/zapata` : « cri de ralliement » (la carte ne dit pas « devise »).

### Sujets sensibles
- **Esclavage** : `raison-secession` demande pourquoi le Nord entre en guerre (carte `lincoln`) ; l'explication dit que les États du Sud partent pour garder l'esclavage, afin de ne pas laisser croire qu'il n'est pas en cause. `haiti/richesse` garde le travail des esclaves dans la bonne réponse.
- **Ségrégation** : `rosa` et `mlk`, faits de la carte. **Wounded Knee** : aucune question, comme sur `main`.
- **Pensionnats** : « vrai » avec les mots de la carte ; « génocide culturel » attribué à la commission. Aucun « pourquoi » sur ce sujet, car les leurres auraient repris les justifications de l'époque.
- **Haïti** : l'indemnité est présentée comme une exigence de la France, avec ses effets dans l'explication. Le massacre de 1804 n'a pas de question, comme sur `main`.
- **Cuba** : « vrai » sur les libertés supprimées, explication sur l'école et la santé gratuites (les deux sont sur la carte). Aucun camp désigné dans `missiles`.
- **Dictatures** : `disparus` donne les deux chiffres, attribués à leurs auteurs, dans l'explication seulement.
- **Malouines** : l'explication donne les noms Falkland et Malvinas et les deux revendications. Pas dans l'énoncé, car « Falkland » soufflerait la réponse.
- **Conquête du désert, générations volées** : mots de la carte ; leurres sérieux. **Peuples autochtones** : aucun n'est dit disparu ; `aborigenes` parle d'habiter l'Australie « en 1788 ».
- **Hawaï** : « des hommes d'affaires occidentaux », soutien des Marines dans l'explication ; `raison-reine` ajoute « sous la contrainte, en protestant » (source lue).

### Limite de 2020
- Datées : `bresil/foot` (« de 1958 à 2002 »), `argentine/pape` (« élu pape en 2013 »), `canada/quebec` (« en 1980, puis en 1995 »), `canada/hockey` (loi de 1994), `mexique/alena` (« en 1994 »), `cuba/embargo` (« en 1962 »), `cuba/guantanamo` (« après l'indépendance »).
- Au présent, car encore vraies : les capitales, les langues officielles d'Haïti et du Canada, les Inuits majoritaires au Nunavut.
- Aucune question ne porte sur les années 2021-2025.

### Réponses soufflées corrigées (principales)
- Les 9 listes d'ordre sont réécrites. Elles citaient notamment la guerre de Sécession, Vimy, Maximilien, le pétrole, l'occupation américaine, le séisme, la baie des Cochons, la crise des missiles, Brasília, le kapu, la ruée vers l'or et Gallipoli.
- Énoncés : Saint-Domingue et Port-au-Prince (`haiti`), le Portugal (`bresil/fuite`), Brasília (`niemeyer`), « les disparus » (`argentine/meres`), la fin de la dictature en 1983 (`disparus`), Liliʻuokalani (`aloha`), le kapu (`abolition`), « générations volées » (`excuses`), 1865 (`secession`), l'URSS (`cuba/missiles`, `periode`).

### Leurres écartés parce que défendables (principaux)
- `canada/avant` : la Louisiane, dont l'est devient britannique en 1763. `mexique/pemex` : les chemins de fer, nationalisés aussi par Cárdenas (1937).
- `mexique/diaz` : Huerta, autre dictateur chassé par la Révolution ; l'énoncé est daté de 1911. `cuba/independance` : 1898 et 1868.
- `argentine/san-martin` : O'Higgins, qui franchit aussi les Andes. `argentine/ordre` : « Constitution » (1853, 1949, 1994).
- `australie/excuses` : 1992, année du discours de Redfern du Premier ministre Keating (source lue). `australie/colonisateur` : « La Grande-Bretagne », car le Royaume-Uni naît en 1801.
- `etats-unis/louisiane` : le Mexique, pas encore indépendant en 1803.

### Points moins sûrs
- `cuba/embargo` : un premier embargo partiel date de 1960 (de mémoire) ; 1962 est la date de la carte et de l'embargo étendu (source lue).
- `australie/mabo` : Eddie Mabo est un insulaire du détroit de Torres ; la question dit « aux Aborigènes », comme la carte.
- `canada/effet-guerre` : l'énoncé en deux phrases évite de nommer Vimy, réponse d'une autre question.
- `australie/ordre` : un autre référendum sur les Aborigènes a eu lieu en 2023 ; l'élément est placé en dernier, l'ordre reste juste dans les deux cas.
- `argentine/evita` : question facile, déjà le cas sur `main`.

### Commandes (sur le texte final)
- `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3873 questions, 100 tests unitaires).
- `biais`, `questions-cartes`, `eclairs` → code 0 ; aucune des 9 salles dans les listes de `biais` ; 0 salle sous le seuil ; rapports comparés à ceux de `main` : aucune baisse.
- `verif.sh` (équivalent de `npm test`, étapes en parallèle) → code 0 : lint 0 erreur et 19 avertissements, contenu et deux validateurs, 100 tests unitaires, build, 6 e2e réussis (36,9 s).
- `id`, `cards`, `recap` : `lot.mjs`, « structure : OK ». Réponses soufflées et lisibilité : `souffle-e1.mjs` et `lisible-e1.mjs`, tri à la main.

### Sources
- Les cartes des 9 salles. Phrases filtrées par mots-clés (Wikipédia, API, client générique, pas les articles entiers) : « Poundmaker », « Canadian Confederation », « Falkland Islands sovereignty dispute », « Bay of Pigs Invasion », « Overthrow of the Hawaiian Kingdom », « Anzac Day », « United States embargo against Cuba », « Lei Áurea », « Stolen Generations », « Brazil at the FIFA World Cup », « Toussaint Louverture », « Battle of Vertières », « Reform War », « Clark Air Base », « Georges Biassou », « Redfern Park Speech », « Mothers of the Plaza de Mayo », « Kamehameha I ».
- Tout le reste (leurres, dates hors cartes) est vérifié **de mémoire**.

### Cartes à corriger plus tard (signalé, non corrigé)
- `canada/confederation` : « quatre d'entre elles s'unissent » est inexact ; trois colonies s'unissent et forment quatre provinces (source lue). Texte proposé : « trois d'entre elles s'unissent dans une fédération de quatre provinces : le Canada ».
- `etats-unis/ouest` : le Texas est annexé en 1845, avant la guerre (de mémoire ; la carte `mexique/guerre-usa` dit qu'il est annexé avant). Texte proposé pour 1848 : « Victoire sur le Mexique : Californie et Nouveau-Mexique ».
- `argentine/malouines` : « britanniques depuis 1833 » ne dit pas que l'Argentine conteste. Texte proposé : « La junte envahit les îles Malouines (Falkland en anglais), tenues par les Britanniques depuis 1833 et revendiquées par l'Argentine. »
- `mexique/juarez` : « Indien zapotèque » est vieilli. Texte proposé : « Zapotèque devenu avocat ».
- `mexique/alena` (2024) et `bresil/lula` (2023) dépassent la limite de 2020 : à voir avec le ticket 110.

### Corrections après revue
- Les 6 bloquantes et les 2 retouches conseillées sont appliquées mot pour mot : `canada/vimy`, `etats-unis/pearl`, `australie/gallipoli`, `bresil/isabelle`, `mexique/ordre`, `royaume-hawai/cook`, `haiti/napoleon`, `etats-unis/raison-secession`.
- Mêmes défauts cherchés dans les 158 questions ; 9 leurres remplacés, énoncés et bonnes réponses inchangés :
  - leurre qui contient la réponse d'une autre question : `etats-unis/krach` (« Une guerre contre le Mexique » → « Une guerre contre l'Espagne ») et `raison-secession` (« d'avoir aidé le Mexique » → « d'avoir aidé l'Espagne »), à cause de `californie` ; `mexique/cinco` (« La naissance du président Juárez » → « Le début de la guerre de Réforme »), à cause de `juarez` ; `argentine/desert` (« Des troupes espagnoles » → « Des troupes chiliennes »), à cause de `espagne` ;
  - leurre d'un autre siècle : `etats-unis/secession` (« La guerre froide » → « La guerre hispano-américaine ») et `lincoln` (« Franklin D. Roosevelt » → « Rutherford B. Hayes ») ; `mexique/diaz` (« Antonio López de Santa Anna » → « Venustiano Carranza ») et `cristeros` (« Des colons texans » → « Des cheminots du Nord ») ; `argentine/evita` (« La Malinche » → « La Argentinita ») ;
  - lieu ou personne qui a aussi connu l'événement la même année : aucun autre cas trouvé.
  - Ces 9 leurres sont vérifiés de mémoire.
- Laissés tels quels, car pas nets : les énoncés sans date dont les leurres sont de plusieurs époques (`mexique/juarez`, « Le président Vargas » dans `bresil/isabelle`) ; « révolte des esclaves » (`haiti/revolte`, `ordre`), proche de la réponse de `premiere` mais sujet même du chapitre.
- Chiffres finaux (`lot.mjs`) : 158 questions, 0 signalée ; plus longue 29,1 % (inchangé), strictement 13,4 % ; plus courte 12,7 % ; stratégie 28,9 % ; « vrai » 8 sur 15 ; « structure : OK ».
- `npm run data` → code 0, 0 erreur, 0 alerte ; `biais`, `eclairs`, `questions-cartes` → code 0, aucune des 9 salles signalée, `eclairs` et `questions-cartes` identiques à avant les corrections ; `verif.sh` → code 0 (lint 0 erreur et 19 avertissements, 100 tests unitaires, build, 6 e2e réussis en 37,3 s).
- Retouche avant la deuxième revue : `argentine/desert`, « Des troupes chiliennes » → « Des troupes boliviennes » (de mémoire, des accrochages opposent soldats argentins et chiliens en Patagonie vers 1883). `lot.mjs` : chiffres inchangés, « structure : OK » ; `verif.sh` → code 0 (100 tests unitaires, build, 6 e2e réussis en 32,4 s).

## Notes du testeur

### Verdict du 2026-12-29 : RENVOYÉ
- Tests : `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3873 questions, 100 tests unitaires) ; `npm run biais`, `questions-cartes`, `eclairs` → code 0 ; `verif.sh` (script relu : mêmes étapes que `npm test`) → code 0 : lint 0 erreur et 19 avertissements, deux validateurs, 100 tests unitaires, build, 6 e2e réussis. `npm test` lui-même n'a pas été lancé.
- Critères :
  - Signalées ✅ (0 sur les 9 salles, 0 leurre suspect, 0 réponse dans l'énoncé)
  - Plus longue ✅ (39 sur 134, 29,1 %, recalcul séparé) ; strictement la plus courte ✅ (13,4 %, au plus 5 sur 17) ; stratégie ✅ (28,5 %)
  - Vrai / faux ✅ (8 sur 15) ; « pourquoi » ✅ (2 par salle du tronc, 1 par annexe, toutes `tier: 1`)
  - `id`, `cards`, `recap` ✅ (recalcul séparé : seul `quiz` change, 0 `id` perdu, 8 ajoutés, 0 doublon)
  - `questions-cartes`, `eclairs` ✅ (rapports refaits sur une copie de `main` : 0 salle sous le seuil, aucune baisse, Approfondir identique)
  - Relecture factuelle ❌ (6 corrections ci-dessous)
- Diff : conforme (9 chapitres et le ticket).
- Relecture factuelle (contenu) : 158 questions relues, 6 à corriger. Neutralité et sujets sensibles : conformes.
- Corrections demandées (bloquantes) :
  1. `canada/vimy` — le leurre « Ypres » est défendable : à l'automne 1917, les Canadiens prennent aussi la crête de Passchendaele, dans le saillant d'Ypres (source lue) — remplacer « Ypres » par « Reims ».
  2. `etats-unis/pearl` — le leurre « Aux îles Midway » est vrai en partie : le discours de Roosevelt du 8 décembre 1941 cite l'attaque de Midway (source lue) — remplacer par « À San Francisco ».
  3. `australie/gallipoli` — l'énoncé « débarquent-ils en 1915 » souffle la réponse de `raison-anzac` (« un débarquement de 1915 ») — énoncé : « Où les soldats de l’ANZAC combattent-ils l’armée ottomane en 1915 ? » ; et remplacer « À Ostende » (hors de l'Empire ottoman) par « À Jérusalem ».
  4. `bresil/isabelle` — le leurre « L’empereur Pierre II » souffle la réponse de `regime` (« Un empire ») — remplacer par « Le ministre Rio Branco ».
  5. `mexique/ordre` — « Traité de Guadalupe Hidalgo » cite le nom demandé dans `hidalgo`, juste après « Cri de Dolores » (déjà sur `main`) — remplacer par « Début de la guerre américano-mexicaine » (1846, carte `guerre-usa`, même place dans l'ordre).
  6. `royaume-hawai/cook` — leurres d'une autre époque pour 1778 (Gama 1498, Magellan 1521, Tasman 1642) — options : « James Cook » / « Samuel Wallis » / « Vitus Bering » / « Nicolas Baudin ».
- Retouches non bloquantes :
  - `haiti/napoleon` : en 1802, le Portugal a une reine et un régent, pas de roi — « Le roi du Danemark » au lieu de « Le roi du Portugal ».
  - `etats-unis/raison-secession` : énoncé plus neutre — « Pourquoi le Nord combat-il le Sud à partir de 1861 ? ».
- Les 8 textes ont été essayés ensemble sur une copie : `npm run data` à 0 erreur, 0 question signalée, plus longue 29,1 %, plus courte 13,4 %, stratégie 28,9 %.
- Points tranchés, à garder tels quels :
  - `etats-unis/raison-secession` : l'explication est juste et nécessaire ; la réponse, elle, est sur la carte.
  - `cuba/embargo` : « faux » sans ambiguïté ; des mesures partielles datent de 1960, l'embargo général de février 1962 (proclamation 3447, source lue). `cuba/libertes` : mots de la carte, explication équilibrée.
  - `argentine/malouines` et `disparus` : deux noms, deux revendications, deux chiffres attribués.
  - `royaume-hawai/renversement` et `raison-reine` : conformes à la carte, et la contrainte est dite.
  - `australie/ordre` : 1967 ou 2023, l'élément reste le dernier.
  - `haiti/premiere` : « unique » est admis pour un État né d'une révolte d'esclaves (de mémoire).
  - `canada/avant` : la Nouvelle-Hollande (New York) est prise en 1664, donc exclue par la date ; la Floride est cédée en 1763, pas conquise (de mémoire).
- Cartes à corriger dans un autre ticket : les cinq signalées par le rédacteur (d'accord), plus `canada/pensionnats` : « Jusqu'en 1996 », alors que le dernier pensionnat financé par l'État fédéral ferme en 1997 (source lue).
- Sources : Wikipédia (« Battle of Passchendaele », « Overthrow of the Hawaiian Kingdom », « Canadian Indian residential school system », « Maria I of Portugal », « United States embargo against Cuba », « Samuel Wallis », « 1967 Australian referendum ») et archives.gov (discours du 8 décembre 1941, proclamation 3447). Plusieurs autres pages ont refusé l'accès et n'ont pas été relancées. Tout le reste est vérifié de mémoire.

### Verdict du 2026-12-29 (deuxième revue) : VALIDÉ
- Tests : `npm run data` → code 0, 0 erreur, 0 alerte (3873 questions, 100 tests unitaires) ; `biais`, `eclairs`, `questions-cartes` → code 0, aucune des 9 salles signalée, `eclairs` et `questions-cartes` identiques à la première revue ; `verif.sh` (équivalent de `npm test`) → toutes les étapes à code 0 : lint 0 erreur et 19 avertissements, deux validateurs, 100 tests unitaires, build, 6 e2e réussis.
- Critères : tous ✅. Recalcul séparé : plus longue 29,1 %, strictement la plus courte 12,7 % (au plus 4 sur 17), stratégie 28,9 %, « vrai » 8 sur 15, `cards` et `recap` identiques à `main`, 0 `id` perdu, 8 ajoutés.
- Diff : conforme ; depuis la première revue (`git diff 85ccf5c -- front`), seulement les 8 textes demandés, appliqués mot pour mot, et 9 leurres.
- Relecture factuelle (contenu) : les 158 questions du lot sont relues (première revue), les 17 changements relus dans leur chapitre, 0 erreur. Les 9 nouveaux leurres sont faux, du bon type, et ne soufflent aucune réponse (de mémoire) : `etats-unis/krach`, `raison-secession`, `secession` (guerre de 1898), `lincoln` (Hayes, président de 1877 à 1881) ; `mexique/cinco` (la guerre de Réforme commence vers la fin de 1857), `diaz` (Carranza, renversé en 1920), `cristeros` ; `argentine/desert` ; `evita` (La Argentinita, danseuse espagnole née à Buenos Aires).
- Corrections demandées : aucune.
