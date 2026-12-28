---
id: 108e3
titre: Questions du Contemporain, lot 3 — Asie (9 salles)
statut: done
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/chine-contemp.js, front/src/data/revision/japon.js, front/src/data/revision/coree-contemp.js, front/src/data/revision/inde-contemp.js, front/src/data/revision/pakistan-bangladesh.js, front/src/data/revision/indonesie.js, front/src/data/revision/viet-nam.js, front/src/data/revision/thailande.js, front/src/data/revision/singapour.js]
---
## Contexte
Lot 3 sur 5 du Contemporain (tickets 108 et 109, 45 salles), dernière époque de la passe. État au 28/12/2026 sur ces 9 salles (mêmes signaux que `npm run biais`) : 157 questions rédigées, dont 127 QCM ; bonne réponse la plus longue, ex æquo compris : 47,2 % des QCM, strictement 28,3 % ; strictement la plus courte : 13,4 % ; stratégie « écarter la plus longue et la plus courte » : 21,1 % ; **22 questions signalées** (dont 2 leurre(s) suspect(s) et 2 réponse(s) dans l'énoncé) ; vrai / faux : 13 « vrai » sur 21. Il manque environ 12 questions « pourquoi ».
Salles du tronc : `chine-contemp`, `japon`, `inde-contemp`. Les autres sont des annexes.
À faire après : 108e2. Modèles : tickets 108d3 et 108d4 (specs et notes), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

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
- **Sources en ligne** : client générique, sans se faire passer pour un navigateur ; un site qui refuse ou limite l'accès n'est pas relancé. Aucun texte copié.
- **Limite de 2020** (décision du cadrage) : les cartes et les fiches s'arrêtent en 2020. Aucune question ne doit être fausse ou périmée aujourd'hui : pas de « actuel », « aujourd'hui », « toujours au pouvoir », « le dernier », « le plus récent » pour un fait qui a pu changer depuis ; dater l'énoncé (« en 2020 », « en 1990 »). Vaut aussi pour les « record », « seul » et « premier » contemporains. Ne rien ajouter sur la période 2021-2025 (ticket 110).
- **Sujets sensibles** (décision du cadrage), dans ce lot : massacre de Nankin, « femmes de réconfort », bombes atomiques, Grand Bond en avant et Révolution culturelle, Tian'anmen, partition de l'Inde, guerre de 1971 au Bangladesh, massacres de 1965-1966 et Timor oriental, guerre du Viêt Nam, guerre de Corée, Taïwan, Cachemire, monarchie thaïlandaise.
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
- [x] Bonne réponse la plus longue (ex æquo compris) : moins de 30 % des QCM du lot (avant : 47,2 %).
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
- [x] Étape 1 : `chine-contemp.js`
- [x] Étape 2 : `japon.js`
- [x] Étape 3 : `coree-contemp.js`
- [x] Étape 4 : `inde-contemp.js`
- [x] Étape 5 : `pakistan-bangladesh.js`
- [x] Étape 6 : `indonesie.js`
- [x] Étape 7 : `viet-nam.js`
- [x] Étape 8 : `thailande.js`
- [x] Étape 9 : `singapour.js`
- [x] Étape 10 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens, réponses soufflées, limite de 2020, sujets sensibles
- [x] Étape 11 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Agent** : `redacteur` (Opus). **Fichiers** : les 9 chapitres et ce ticket. `cards` et `recap` identiques à `main`. Un commit `wip` toutes les trois salles.

### Chiffres avant → après (lot)
- Questions : 157 → **166** (127 → 135 QCM, 21 → 22 vrai / faux, 9 questions d'ordre) ; 111 modifiées, 46 inchangées, 9 ajoutées. Total du site : 3856 → 3865.
- Signalées par `biais` : 22 → **0** ; leurre suspect 2 → **0** ; réponse dans l'énoncé 2 → **0**. Aucune question à justifier.
- Bonne réponse la plus longue, ex æquo compris : 47,2 % → **27,4 %** (37 sur 135, dont 18 questions aux quatre options de même longueur) ; strictement : 28,3 % → **10,4 %**.
- Bonne réponse strictement la plus courte : 13,4 % → **16,3 %** (au plus 4 sur 13, `thailande`).
- Stratégie « écarter la plus longue et la plus courte, puis tirer au sort » : 21,1 % → **26,5 %**. Toutes les options de longueur maximale ou minimale sont écartées ; 25 % compté quand il ne reste rien (`lot.mjs`, scratchpad).
- Écart visible (au moins 4 caractères et 15 %) : 22 → **0**.
- Vrai / faux : 13 « vrai » sur 21 → **11 sur 22 (50 %)**. Passées à « faux » : `chine-contemp/traites`, `japon/tokyo`, `inde-contemp/couronne`, `pakistan-bangladesh/deux-parties`, `indonesie/havelaar`, `thailande/colonise`. Passées à « vrai » : `chine-contemp/grand-bond` et `tiananmen`, `inde-contemp/partition`.
- « Pourquoi » : 0 → **13** (2 par salle du tronc, 2 pour `indonesie`, 1 pour chaque autre annexe), toutes sur des cartes `tier: 1`.

### `id` ajoutés (9 QCM), aucun retiré
`chine-contemp/raison-opium` (carte `opium`) et `raison-bond` (`mao-crises`), `japon/raison-meiji` (`empereur-meiji`) et `effet-1945` (`pacifique`), `coree-contemp/effet-guerre` (`morts`), `inde-contemp/raison-trains` et `effet-tissus` (`raj`), `indonesie/raison-reconnaissance` (`independance`), `viet-nam/effet-doi-moi` (`doi-moi`).
Quatre questions existantes deviennent des « pourquoi » : `pakistan-bangladesh/pourquoi`, `indonesie/cultures`, `thailande/1932`, `singapour/port-finance`.

### Champ `carte` changé
- `indonesie/colon` : `java` → `carte` (l'énoncé porte sur l'archipel vers 1900). `thailande/1932` : `chronologie` → `1932`.
- Questions d'ordre, nouveaux éléments : `chine-contemp`, `japon`, `inde-contemp`, `pakistan-bangladesh`, `indonesie`, `viet-nam`, `thailande`. Celle d'`inde-contemp` garde une carte d'Approfondir (`ambedkar` au lieu de `pakistan`).
- `eclairs`, questions lisibles en Découvrir, `main` → branche : `chine-contemp` 15 → 17, `japon` 14 → 16, `coree-contemp` 16 → 17, `inde-contemp` 14 → 16, `indonesie` 14 → 15, `viet-nam` 12 → 13 ; les trois autres identiques. Approfondir identique partout.

### Même `id`, fait demandé différent (à regarder de près)
- `chine-contemp/nankin` : demandait quelle armée commet le massacre, avec « L'armée communiste chinoise » comme leurre. L'énoncé nomme maintenant l'armée japonaise et demande la ville.
- `chine-contemp/grand-bond` : le « faux » disait que le Grand Bond apporte la prospérité, ce qui était le discours du pouvoir. Devient un « vrai » sur la famine.
- `coree-contemp/bilan-guerre` : QCM sur un nombre de morts débattu, avec des leurres minimisants. Devient un vrai / faux, « vrai » : une grande partie des morts sont des civils.
- `inde-contemp/partition` : le « faux » disait « sans violence ». Devient un « vrai » sur les millions de personnes qui doivent fuir ; l'explication donne les chiffres de la carte.
- `inde-contemp/compagnie` : demande qui conquiert l'Inde (une entreprise de commerce), car le nom complet était soufflé par d'autres questions.
- `singapour/eau` : « Le sable » et « La main-d'œuvre » étaient défendables (Singapour en importe). Demande maintenant comment l'île lutte contre le manque d'eau.
- `singapour/port-finance` et `indonesie/cultures` : la raison, ou l'usage, au lieu de la liste. `pakistan-bangladesh/pourquoi` : la raison, au lieu de « pour qui ».
- `japon/tokyo` : la carte n'écrit pas « capitale » ; le « faux » porte sur le nouveau nom d'Edo.

### Sujets sensibles
- **Nankin, Grand Bond, guerre de Corée, Partition** : voir ci-dessus. **« Femmes de réconfort »** : ni carte ni question, rien ajouté.
- **Bombes atomiques** : seule question, la ville du 6 août ; ni chiffre ni jugement. `effet-1945` porte sur l'occupation, pas sur la cause de la capitulation, débattue.
- **Tian'anmen** : « vrai » qui affirme la répression avec les mots de la carte ; l'explication dit que le nombre de morts reste inconnu.
- **Taïwan** : seulement 1895 et 1949, sans mot sur le statut. **Cachemire** : « se disputent », aucun camp désigné.
- **1971** : la date et l'aide de l'Inde, sans bilan. **1965-1966** : aucune question, comme sur `main`. **Timor oriental** : mots de la carte (« envahi », « devient indépendant »).
- **Viêt Nam** : `agent-orange` ne nomme plus l'armée américaine, car cela donnait la réponse de `usa` ; la carte ne la nomme pas non plus pour les défoliants.
- **Sook Ching** : les leurres sont d'autres habitants de Singapour (« Des soldats japonais » retiré).
- **Monarchie thaïlandaise** : des faits et des dates ; aucun leurre ne cite le roi actuel.

### Limite de 2020
- Datées : `singapour/pap` (« de 1959 à 2020 »), `singapour/logement` (« Vers 2020 »), `indonesie/musulmans` (« En 2020 »). `thailande/dynastie` porte sur la fondation en 1782, au lieu de « règne depuis ».
- Au présent, car encore vrais : les capitales, les langues officielles de Singapour, le différend du Cachemire. Jakarta n'est dans aucune question.

### Réponses soufflées corrigées (principales)
- Listes d'ordre qui citaient une réponse d'une autre question : les 9 salles, toutes réécrites.
- Énoncés : le Royaume-Uni (`hong-kong`), 1868 (`shogun`), 1947 (`inde-contemp/pakistan` et `partition`, `pakistan-bangladesh/deux-parties`), les Néerlandais (quatre énoncés d'`indonesie`), la France, les États-Unis, Diên Biên Phu et 1975 (`viet-nam`), le Siam (quatre énoncés de `thailande`), Raffles et 1819, la Malaisie et 1965 (`singapour`).

### Leurres écartés parce que défendables (principaux)
- `inde-contemp/cachemire` : le Gujarat (Junagadh, réclamé par le Pakistan, source lue). `pakistan-bangladesh/capitale-pk` : Karachi, ancienne capitale.
- `coree-contemp/occupants` : le Japon, qui occupe le pays jusqu'en août 1945. `indonesie/colon` : le Portugal reste un leurre, car l'énoncé dit « presque tout l'archipel vers 1900 ».
- `viet-nam/viet-cong` : les Khmers rouges, un temps alliés du Nord. `singapour/ordre` : « Colonie de la Couronne » valait pour 1867 et 1946, précisé avec Penang.

### Points moins sûrs
- `viet-nam/viet-cong` : leurres faciles à écarter (autres régions du monde), choix de prudence.
- `inde-contemp/raison-trains` : les historiens citent aussi des raisons militaires ; la question garde « surtout », le mot de la carte, et l'armée n'est pas un leurre.
- `inde-contemp/pakistan` se devine par `bangladesh` et `cachemire`, déjà le cas sur `main`.

### Commandes (sur le texte final)
- `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3865 questions, 100 tests unitaires).
- `biais`, `questions-cartes`, `eclairs` → code 0 ; aucune des 9 salles dans les listes de `biais` ; 0 salle sous le seuil ; rapports comparés à ceux d'une copie de `main` : aucune baisse.
- `verif.sh` (équivalent de `npm test`, étapes en parallèle) → code 0 : lint 0 erreur et 19 avertissements, contenu et deux validateurs, 100 tests unitaires, build, 6 e2e réussis (27,4 s).
- `id`, `cards`, `recap` : `lot.mjs`, « structure : OK ». Réponses soufflées et lisibilité : `souffle-e1.mjs` et `lisible-e1.mjs`, tri à la main.

### Sources
- Les cartes des 9 salles. Phrases filtrées par mots-clés (Wikipédia, API, client générique, pas les articles entiers) : « Cultivation System », « Sook Ching », « Massacre de Sook Ching », « Atomic bombings of Hiroshima and Nagasaki », « Islam in Indonesia », « People's Action Party », « Thailand », « Junagadh », « Straits Settlements », « Chulalongkorn », « Diponegoro », « Grameen Bank », « Vietnam War », « French conquest of Vietnam », « Kartini », « Annexation of Tibet by the People's Republic of China ».
- Tout le reste (leurres, dates hors cartes) est vérifié **de mémoire**.

### Cartes à corriger plus tard (signalé, non corrigé)
- `viet-nam/carte` : « en 1880, le Viêt Nam passe sous domination française » est imprécis ; le protectorat date de 1884 (source lue et carte `conquete`). Texte proposé : « en 1880, la France ne tient que la Cochinchine, au sud ; elle domine tout le pays à partir de 1884. »
- `japon/atome` : « plus de 200 000 personnes » est dans le haut des estimations (90 000 à 166 000 à Hiroshima, 60 000 à 80 000 à Nagasaki, source lue). Texte proposé : « Elles tuent entre 150 000 et 250 000 personnes environ d'ici la fin de 1945, selon les estimations. »
- `singapour/sook-ching` : la fourchette « de 25 000 à 50 000 » ne dit pas que les chiffres sont très débattus (moins de 5 000 selon les autorités japonaises, jusqu'à 100 000 selon la communauté chinoise de Singapour, source lue). Texte proposé : « Le bilan est débattu : souvent estimé entre 25 000 et 50 000 morts. »
- `chine-contemp/carte` : le contrôle du Tibet s'établit en 1950-1951 (source lue). Texte proposé : « prend le contrôle du Tibet en 1950-1951 ».
- `indonesie/kartini` : « fête nationale » peut faire croire à un jour férié (de mémoire, il ne l'est pas). Texte proposé : « une journée nationale lui est consacrée, le 21 avril ».

### Retouche avant revue (relecture du chef de projet)
- `coree-contemp/capitales` : aucune carte n'écrit que Pyongyang est la capitale. Même `id`, même carte ; demande l'année où naissent les deux États (1948). Leurres : 1945, 1953, 1919 ; aucun n'est la réponse de `debut` (1950), `parallele`, `occupants` ou `demo`, et l'ordre ne cite pas ce fait.
- Les autres questions « capitale » du lot ont le mot écrit sur leur carte : `pakistan-bangladesh/capitale-pk` et `capitale-bd`, `indonesie/batavia`, `viet-nam/capitale`, `thailande/capitale`.
- `chine-contemp/tiananmen` : « faux » → « vrai » (voir « Sujets sensibles »). Les trois vrai / faux de cette salle sont maintenant « vrai » ; le lot reste dans la fourchette.
- `inde-contemp/raison-trains` : un leurre changé (« les artisans indiens » → « les paysans pauvres »), pour garder 10,4 % de bonnes réponses strictement les plus longues.
- Chiffres du lot (`lot.mjs`) : 0 signalée ; plus longue 27,4 % ; plus courte 16,3 % ; stratégie 26,5 % ; « structure : OK ».
- `npm run data` → code 0, 0 erreur, 0 alerte ; `biais`, `eclairs` → code 0, `eclairs` identique ; `verif.sh` → code 0 (lint 0 erreur et 19 avertissements, 100 tests unitaires, build, 6 e2e réussis en 31,0 s).

### Corrections après revue
- Bloquantes, appliquées telles que demandées : `viet-nam/ordre` (1er élément, « l'empire des Nguyễn » se lit sur la carte `conquete`), `coree-contemp/ordre` (4e élément), `coree-contemp/occupants`, `inde-contemp/partition`.
- Conseillées, appliquées : `chine-contemp/traites` (« faux »), `coree-contemp/capitales` (1919 → 1961), `indonesie/reconnaissance` (1947 → 1952).
- Mêmes défauts cherchés dans les 166 questions. Un cas net corrigé, `japon/ordre` : « Invasion de la Mandchourie » peut aussi désigner l'invasion russe de 1900 (de mémoire), antérieure à l'annexion de la Corée ; devient « Invasion japonaise de la Mandchourie ». Aucune autre réponse soufflée par une liste d'ordre. Aucune autre question sur un chiffre débattu (`indonesie/iles` et `singapour/logement` demandent un ordre de grandeur).
- Chiffres finaux (`lot.mjs`) : 166 questions, 0 signalée ; plus longue 27,4 %, strictement 10,4 % ; plus courte 16,3 % ; stratégie 26,5 % ; « vrai » 11 sur 22 (50 %) ; « structure : OK ».
- `npm run data` → code 0, 0 erreur, 0 alerte ; `biais`, `eclairs`, `questions-cartes` → code 0, aucune des 9 salles signalée, `eclairs` et `questions-cartes` identiques à avant les corrections ; `verif.sh` → code 0 (lint 0 erreur et 19 avertissements, 100 tests unitaires, build, 6 e2e réussis en 40,7 s).

## Notes du testeur

### Verdict du 2026-12-28 : RENVOYÉ
- Tests : `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3865 questions, 100 tests unitaires) ; `biais`, `questions-cartes`, `eclairs` → code 0 ; `verif.sh` (script lu : mêmes étapes que `npm test`) → code 0 : lint 0 erreur et 19 avertissements, contenu et deux validateurs, 100 tests unitaires, build, 6 e2e réussis (28,3 s).
- Critères :
  - `biais` : 0 signalée sur les 9 salles ✅
  - plus longue 27,4 % (37 sur 135), strictement 10,4 % ✅ ; plus courte 16,3 %, au plus 4 sur 13 (`thailande`) ✅ ; stratégie 26,5 % ✅ (recalculé avec un script séparé, mêmes chiffres)
  - vrai / faux : 12 sur 22, 54,5 % ✅ ; « pourquoi » : 2 par salle du tronc, 1 ou 2 par annexe, toutes `tier: 1` ✅
  - `id` : 0 perdu, 9 ajoutés comme annoncé ; `cards` et `recap` identiques à `main` (script séparé) ✅
  - `questions-cartes` : 0 salle sous le seuil ; `questions-cartes` et `eclairs` comparés à une copie de `main` : aucune baisse, Approfondir identique ✅
  - relecture factuelle ❌ : 4 corrections bloquantes
- Diff : conforme (9 chapitres et le ticket).
- Relecture factuelle (contenu) : 166 questions relues face à leur carte, 4 à corriger, 3 retouches conseillées. Neutralité et sujets sensibles : conformes, sauf le chiffre de `inde-contemp/partition`.
- Sources : lu en ligne (Wikipédia, API, client générique) : « Partition of India », « Haiphong incident », « Linggadjati Agreement », « Thailand ». Le site a ensuite limité l'accès, non relancé : tout le reste est vérifié **de mémoire**.
- Corrections demandées (bloquantes) :
  1. `viet-nam/ordre`, 1er élément — « Une flotte européenne attaque le Viêt Nam » peut aussi désigner le bombardement naval français de Haïphong (novembre 1946, source lue), postérieur à l'élément 2 (1945) : l'ordre changerait — « Une flotte européenne attaque l’empire des Nguyễn » (mots de la carte `conquete`).
  2. `coree-contemp/ordre`, 4e élément — « Armistice de Panmunjom » souffle la réponse de `paix` (déjà le cas sur `main`) — « Invasion du Sud par l’armée du Nord » (1950, carte `guerre`, déjà dans le champ `carte` ; ne donne la réponse d'aucune autre question).
  3. `coree-contemp/occupants` — « Après la Seconde Guerre mondiale » n'est plus daté (`main` disait « en 1945 ») : les forces de l'ONU dirigées par les États-Unis occupent une grande partie du Nord à l'automne 1950, et des troupes chinoises y restent jusqu'en 1958 (de mémoire) — « À la fin de la Seconde Guerre mondiale, qui occupe le nord de la Corée ? », options inchangées.
  4. `inde-contemp/partition` — le « vrai » porte sur un chiffre débattu (de 12 à 20 millions selon la source lue), ce que la spec exclut — énoncé : « Lors de la Partition, des millions de personnes doivent fuir pour changer de pays. » ; `answer` : true ; explication : « Elles sont environ 15 millions. Les violences entre communautés font plusieurs centaines de milliers de morts, peut-être un million ou davantage. »
- Retouches conseillées (non bloquantes) :
  1. `chine-contemp/traites` — les 3 vrai / faux de la salle sont « vrai » — énoncé : « Au XIXe siècle, la Chine impose les « traités inégaux » aux puissances étrangères. » ; `answer` : false ; explication : « C’est l’inverse : les puissances étrangères les imposent à la Chine. » Le lot passerait à 11 sur 22 (50 %).
  2. `coree-contemp/capitales` — 1919 est l'année du gouvernement provisoire, que certains en Corée du Sud tiennent pour la naissance de leur État (de mémoire) — remplacer « 1919 » par « 1961 ».
  3. `indonesie/reconnaissance` — 1947 est l'année de la signature définitive de l'accord de Linggadjati (année de mémoire), qui reconnaît une autorité de fait à la République (source lue) — remplacer « 1947 » par « 1952 ».
- Points tranchés, rien à changer : `chine-contemp/tiananmen` en « vrai » (mots de la carte, bilan présenté comme inconnu) ; `nankin` ; `raison-opium` ; `coree-contemp/capitales` pour 1948 ; `inde-contemp/raison-trains` (« surtout », mot de la carte, et aucun leurre militaire) ; `viet-nam/agent-orange` ; `viet-cong` (leurres faciles, mais tous faux) ; `thailande/nom` (1939 seule date possible parmi les options ; dans `ordre`, tous les changements de nom tombent entre les éléments voisins).
- Cartes à corriger dans un autre ticket : les 5 des notes du développeur sont fondées ; aucune de plus.

### Verdict du 2026-12-28 (deuxième revue) : VALIDÉ
- Tests : `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3865 questions, 100 tests unitaires) ; `biais`, `eclairs`, `questions-cartes` → code 0 ; `verif.sh` → code 0 (lint 0 erreur et 19 avertissements, contenu et deux validateurs, 100 tests unitaires, build, 6 e2e réussis en 30,7 s).
- Critères : 0 question signalée sur les 9 salles ✅ ; plus longue 27,4 %, strictement 10,4 % ✅ ; plus courte 16,3 %, au plus 4 sur 13 ✅ ; stratégie 26,5 % ✅ ; « vrai » 11 sur 22 (50 %) ✅ ; « pourquoi » inchangés ✅ ; `id`, `cards`, `recap` conformes à `main` ✅ ; `eclairs` et `questions-cartes` identiques à la première revue, 0 salle sous le seuil ✅. Chiffres recalculés avec un script séparé.
- Diff : conforme (9 chapitres et le ticket). Le commit de corrections ne change que 8 lignes de questions, toutes annoncées.
- Relecture factuelle (contenu) : les 4 corrections et les 3 retouches sont appliquées, 0 erreur restante. Les 8 questions modifiées ont été relues face à leur carte et à leur chapitre : une seule bonne réponse, ordre unique, aucune réponse soufflée.
- Nouveautés relues : « selon les estimations » dans `inde-contemp/partition`, plus prudent ; `japon/ordre`, « Invasion japonaise de la Mandchourie », nom usuel de l'événement de 1931 (de mémoire), qui écarte les invasions russe de 1900 et soviétique de 1945.
