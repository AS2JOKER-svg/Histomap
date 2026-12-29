---
id: 108e5
titre: Questions du Contemporain, lot 5 — Afrique (10 salles)
statut: done
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/afrique-sud.js, front/src/data/revision/ethiopie-contemp.js, front/src/data/revision/algerie.js, front/src/data/revision/dahomey.js, front/src/data/revision/califat-de-sokoto.js, front/src/data/revision/nigeria.js, front/src/data/revision/rd-congo.js, front/src/data/revision/kenya.js, front/src/data/revision/royaume-zoulou.js, front/src/data/revision/empire-wassoulou.js]
---
## Contexte
Lot 5 sur 5 du Contemporain (tickets 108 et 109, 45 salles), dernière époque de la passe. État au 28/12/2026 sur ces 10 salles (mêmes signaux que `npm run biais`) : 167 questions rédigées, dont 136 QCM ; bonne réponse la plus longue, ex æquo compris : 53,7 % des QCM, strictement 39,0 % ; strictement la plus courte : 14,7 % ; stratégie « écarter la plus longue et la plus courte » : 20,0 % ; **26 questions signalées** (dont 1 leurre(s) suspect(s) et 2 réponse(s) dans l'énoncé) ; vrai / faux : 17 « vrai » sur 21. Il manque environ 9 questions « pourquoi ».
Salles du tronc : `afrique-sud`. Les autres sont des annexes.
À faire après : 108e4. Modèles : tickets 108d3 et 108d4 (specs et notes), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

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
- **Relecture complète** : relire toutes les questions des 10 salles, y compris celles qui ne sont pas modifiées, et corriger toute erreur trouvée dans une question. Une erreur dans une **carte** est signalée dans les notes, pas corrigée.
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
- **Pièges trouvés au lot 108e4** :
  - lieu ou personne qui a connu le même événement la même année (Midway, bombardée aussi le 7 décembre 1941 ; une autre crête près d'Ypres en 1917) ;
  - énoncé, leurre ou élément d'ordre qui contient la réponse d'une autre question du chapitre (« Guadalupe Hidalgo », « L'empereur Pierre II », « Une guerre contre le Mexique ») ;
  - leurre d'un autre siècle que la question ;
  - peuple ou armée qui a aussi pris part aux combats (des Chiliens en Patagonie) ;
  - sujet douloureux : pas de « pourquoi » dont les leurres reprendraient les justifications de l'époque (pensionnats).
- **Sources en ligne** : client générique, sans se faire passer pour un navigateur ; un site qui refuse ou limite l'accès n'est pas relancé. Aucun texte copié.
- **Limite de 2020** (décision du cadrage) : les cartes et les fiches s'arrêtent en 2020. Aucune question ne doit être fausse ou périmée aujourd'hui : pas de « actuel », « aujourd'hui », « toujours au pouvoir », « le dernier », « le plus récent » pour un fait qui a pu changer depuis ; dater l'énoncé (« en 2020 », « en 1990 »). Vaut aussi pour les « record », « seul » et « premier » contemporains. Ne rien ajouter sur la période 2021-2025 (ticket 110).
- **Sujets sensibles** (décision du cadrage), dans ce lot : traite et esclavage (y compris dans les royaumes africains), colonisation, guerre d'Algérie, État indépendant du Congo, guerre du Biafra, conflits du Congo, révolte des Mau Mau, apartheid, occupation italienne de l'Éthiopie, jihad de Sokoto, portraits de Samori et de Chaka.
  - aucun leurre fantaisiste ou humoristique sur un massacre, un génocide, l'esclavage ou une dictature ;
  - aucun « faux » (vrai / faux) ni leurre qui reprend une thèse négationniste, raciste ou de propagande ;
  - aucun bilan humain débattu sans « selon les estimations », et pas de question sur un chiffre débattu ;
  - aucun camp désigné comme seul responsable quand la carte ne le dit pas ; mots neutres ;
  - personnes vivantes : seulement des faits établis et écrits sur la carte ; aucun leurre qui leur prête un crime ou une faute.
- Cas normaux (nom propre long) : ils peuvent rester, listés avec leur raison dans les notes.
- **Aucun `id` renommé ni supprimé** ; chaque question garde une `carte` où sa réponse se lit ; `cards` et `recap` ne changent pas.
- Hors périmètre : cartes, fiches, autres salles, code.

## Critères d'acceptation
- [x] `npm run biais` : au plus 5 questions encore signalées sur les 10 salles, chacune justifiée dans les notes ; 0 leurre suspect ; 0 réponse dans l'énoncé.
- [x] Bonne réponse la plus longue (ex æquo compris) : moins de 30 % des QCM du lot (avant : 53,7 %).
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
- [x] Étape 1 : `afrique-sud.js`
- [x] Étape 2 : `ethiopie-contemp.js`
- [x] Étape 3 : `algerie.js`
- [x] Étape 4 : `dahomey.js`
- [x] Étape 5 : `califat-de-sokoto.js`
- [x] Étape 6 : `nigeria.js`
- [x] Étape 7 : `rd-congo.js`
- [x] Étape 8 : `kenya.js`
- [x] Étape 9 : `royaume-zoulou.js`
- [x] Étape 10 : `empire-wassoulou.js`
- [x] Étape 11 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens, réponses soufflées, limite de 2020, sujets sensibles
- [x] Étape 12 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Agent** : `redacteur` (Opus). **Fichiers** : les 10 chapitres et ce ticket. `cards` et `recap` identiques à `main`.
- Écart avec la méthode : les 10 salles ont été rédigées d'une traite, avec un seul commit `wip`, puis relues ensemble ; le journal a été coché à la fin.

### Chiffres avant → après (lot)
- Questions : 167 → **177** (136 → 146 QCM, 21 vrai / faux, 10 questions d'ordre) ; 145 modifiées, 22 inchangées, 10 ajoutées. Total du site : 3873 → 3883.
- Signalées par `biais` : 26 → **0** ; leurre suspect 1 → 0 ; réponse dans l'énoncé 2 → 0. Aucune question à justifier.
- Bonne réponse la plus longue, ex æquo compris : 53,7 % → **26,7 %** ; strictement : 39,0 % → **15,8 %**.
- Bonne réponse strictement la plus courte : 14,7 % → **13,7 %** (au plus 3 par salle).
- Stratégie « écarter la plus longue et la plus courte, puis tirer au sort » : 20,0 % → **32,4 %** (`lot.mjs`, scratchpad : toutes les options de longueur maximale ou minimale sont écartées ; 25 % compté quand il ne reste rien).
- Écart visible (au moins 4 caractères et 15 %) : 28 → **0**.
- Vrai / faux : 17 « vrai » sur 21 → **12 sur 21 (57,1 %)**. Passées à « faux » : `afrique-sud/isandlwana`, `algerie/parti`, `califat-de-sokoto/emirats`, `nigeria/peuple`, `royaume-zoulou/ulundi`, `empire-wassoulou/est`. Passée à « vrai » : `afrique-sud/vote`.
- « Pourquoi » (compte de `lot.mjs`) : 2 → **12**, 2 pour `afrique-sud`, au moins 1 par annexe, toutes sur des cartes `tier: 1`. Le compte inclut `nigeria/famine`, un vrai / faux repéré par le mot « cause ».

### `id` ajoutés (10 QCM), aucun retiré
`afrique-sud/raison-trek` (carte `trek`) et `role-mandela` (`mandela`), `ethiopie-contemp/raison-magdala` (`tewodros`), `algerie/effet-independance` (`depart`), `dahomey/effet-port` (`origines`), `califat-de-sokoto/raison-djihad` (`usman`) et `barth` (`barth`), `nigeria/effet-delta` (`petrole`), `rd-congo/raison-reprise` (`caoutchouc`), `empire-wassoulou/raison-est` (`est`).
`barth` n'est pas un « pourquoi » : elle garde 5 questions en Approfondir à Sokoto, car `fondateur` passe sur une carte de Découvrir.

### Champ `carte` changé
- `afrique-sud/vote` : `elections` → `apartheid` ; `president` : `mandela` → `elections`. `kenya/colonisateur` : `mau-mau` → `protectorat`.
- `califat-de-sokoto/fondateur` : `bello` → `usman` (l'ancienne carte ne dit pas qui fonde le califat).
- Questions d'ordre : éléments nouveaux dans les 10 salles, toutes les cartes en Découvrir.
- `eclairs` et `questions-cartes`, comparés à `main` : aucune baisse, Approfondir identique partout ; Découvrir : `afrique-sud` 15 → 17, `califat-de-sokoto` 11 → 13, `ethiopie-contemp`, `algerie`, `dahomey`, `nigeria`, `rd-congo`, `empire-wassoulou` + 1 ; `kenya` et `royaume-zoulou` identiques.

### Même `id`, fait demandé différent (à regarder de près)
- `algerie/conquete` : l'année de la prise d'Alger (le pays était donné par trois autres énoncés).
- `empire-wassoulou/fondateur` : le métier de Samory avant l'empire (son nom est dans presque tous les autres énoncés).
- `nigeria/fleuve` : d'où vient le nom (« Du nom d'un fleuve ») ; l'ancien énoncé contenait « Niger ».
- `rd-congo/guerre-mondiale` : quelle guerre porte ce surnom (sens inversé).
- `kenya/mpesa` : à quoi sert M-Pesa. `nigeria/peuple` : comparaison avec l'Égypte. `afrique-sud/isandlwana` : issue de la guerre et non de la bataille.
- `afrique-sud/britanniques` : la cession de 1814, écrite sur la carte. `ethiopie-contemp/invasion` : « qui dirige le pays qui envahit » (la carte ne dit pas « ordonne »).

### Sujets sensibles
- **Apartheid** : le « faux » sur le vote devient un « vrai » avec les mots de la carte. `raison-trek` dit que les Boers refusent l'abolition de l'esclavage ; l'autre cause de la carte (le refus de la domination britannique) est dans l'explication, sans nommer les Britanniques, qui sont la réponse d'une autre question.
- **Guerre d'Algérie** : Sétif garde la formulation de `main` ; aucun bilan demandé ; harkis définis comme sur la carte, leurres neutres ; `effet-independance` constate le départ sans en donner la cause.
- **Traite et esclavage** : l'explication d'`effet-port` rappelle que ce commerce comprend la traite ; `esclaves` (Sokoto) reprend les mots de la carte, sans « l'économie repose sur », plus fort qu'elle.
- **État indépendant du Congo** : aucun chiffre ; `raison-reprise` parle du scandale, l'explication cite les violences écrites sur la carte. **Lumumba** : seulement le fait et la date, aucun responsable désigné.
- **Biafra** : la famine sans bilan ; pas de « pourquoi » sur la sécession. **Conflits du Congo** : le surnom, sans bilan ni pays accusé.
- **Mau Mau** : « vrai » sur les camps et les tortures, mots de la carte.
- **Éthiopie** : les gaz toxiques n'ont pas de question, comme sur `main` ; l'occupation est datée 1936-1941.
- **Samori, Chaka** : `memoire` garde les deux mémoires ; `deplacements` ne désigne plus les seuls Zoulous et rappelle le débat des historiens.
- **Personnes vivantes** : Uhuru Kenyatta et Joseph Kabila ne sont plus des leurres.

### Limite de 2020
- Datées : `nigeria/civils`, `rd-congo/cobalt`, `califat-de-sokoto/sultan`, `royaume-zoulou/reconciliation` (« En 2020 ») ; `ethiopie-contemp/ua` (« depuis 2002 »).
- Au présent, car encore vraies : les capitales, les langues officielles du Kenya, l'Algérie pays le plus étendu, le Nigeria pays le plus peuplé, le zoulou langue maternelle la plus parlée.
- `dahomey/restitution` porte sur 2021 : elle existe sur `main`, sa carte aussi ; gardée, à voir avec le ticket 110.

### Réponses soufflées corrigées (principales)
- Les 10 listes d'ordre : Grand Trek, Tewodros, Italie, Érythrée, Abd el-Kader, Ouidah, Ghézo, Béhanzin, Muhammad Bello, conquête britannique, Biafra, Congo belge, Mobutu, protectorat britannique, Mau Mau, Chaka, almamy, Bissandougou.
- Énoncés : Néerlandais (`boers`), 1994 (`vote`), 1896 (`adoua`), Addis-Abeba (`ua`), Bénin, Abomey et la France (`restitution`), Ghézo (`tribut`), Béhanzin (`exil`), Usman dan Fodio (cinq énoncés), Nigeria (`sultan`), Biafra (`famine`), Kinshasa (`francophone`), Mobutu (`zaire`), Lumumba (`assassinat`), Nairobi (`nairobi`), Mau Mau (`camps`), Afrique du Sud (`reconciliation`, `aujourdhui`), Chaka (`lance`, `mort`), Cetshwayo (`victoria`), les Français (`est`).

### Leurres écartés parce que défendables (principaux)
- `algerie/setif` : Alger et Oran (manifestations réprimées le 1er mai 1945, de mémoire). `ethiopie-contemp/ua` : l'ONU, dont une commission siège à Addis-Abeba. `ethiopie-contemp/independants` : l'Égypte.
- `rd-congo/independance` : toutes les dates sont de 1960 ; le 15 août 1960 (l'autre Congo) est exclu. `rd-congo/katanga` : le Sud-Kasaï, qui fait aussi sécession.
- `afrique-sud/president` : 1991, année où Mandela prend la tête de l'ANC. `kenya/safari` : « Chasse », sens courant en français.
- `kenya/constitution` : 2005, année d'un référendum rejeté.

### Points moins sûrs
- `algerie/evian` : « met fin à la guerre », comme sur `main` ; des violences continuent après mars 1962.
- `algerie/fln` : le MTLD et l'UDMA sont des partis d'avant la guerre ; le MNA, qui combat aussi, est écarté.
- `afrique-sud/boers` : « premiers colons » au lieu de « colons néerlandais », pour ne pas souffler `fondation`.
- `algerie/capitale` : Alger est cité dans d'autres énoncés, jamais comme capitale ; déjà le cas sur `main`.
- `empire-wassoulou/ennemi` : les autres énoncés ne nomment plus la France, sauf le leurre « En France » d'`exil`.

### Commandes (sur le texte final)
- `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3883 questions, 100 tests unitaires).
- `biais`, `questions-cartes`, `eclairs` → code 0 ; aucune des 10 salles dans le rapport de `biais` ; 0 salle sous le seuil.
- `verif.sh` (équivalent de `npm test`, étapes en parallèle ; `npm test` lui-même n'a pas été lancé) → code 0 : lint 0 erreur et 19 avertissements, contenu et deux validateurs, 100 tests unitaires, build, 6 e2e réussis (31,8 s).
- `id`, `cards`, `recap` : `lot.mjs`, « structure : OK ». Réponses soufflées : `souffle-e1.mjs`, tri à la main.

### Sources
- Les cartes des 10 salles. Phrases filtrées par mots-clés (Wikipédia, API, client générique, pas les articles entiers) : « Massacres de Sétif, Guelma et Kherrata », « Great Trek », « Tewodros II », « Battle of Magdala », « Harki », « African Development Bank », « Abebe Bikila », « Rorke's Drift », « Elections in Nigeria », « Turkana Boy », « Day of Reconciliation », « Kidney transplantation », « Samori Ture », « Oyo Empire », « Heinrich Barth », « Joseph Kasa-Vubu ». Deux autres requêtes (« Algerian nationalism », « Second Boer War ») ont échoué et n'ont pas été relancées.
- Tout le reste (leurres, dates hors cartes) est vérifié **de mémoire**.

### Cartes à corriger plus tard (signalé, non corrigé)
- `kenya/turkana` : « un jeune homme fossile » est imprécis ; c'est un enfant ou un adolescent d'une espèce humaine ancienne (de mémoire). Texte proposé : « le squelette presque complet d'un jeune garçon, un humain fossile vieux d'environ 1,5 million d'années ».
- `kenya/independance` : le parti unique existe de fait dès 1969 (de mémoire). Texte proposé : « Daniel arap Moi inscrit le parti unique dans la loi, de 1982 à 1991 ».
- `algerie/depart` : les harkis sont surtout des supplétifs (source lue). Texte proposé : « harkis, Algériens engagés comme auxiliaires de l'armée française ».
- `dahomey/restitution` (2021), `ethiopie-contemp/depuis-1991` (2022) et `afrique-sud/de-klerk` (mort en 2021) dépassent la limite de 2020 : à voir avec le ticket 110.
- `empire-wassoulou/est` et `chronologie` : date de la prise de Bissandougou à contrôler (1891 ou 1892 selon les sources).
- Orthographe à unifier : « Isandlwana » (`afrique-sud`) et « Isandhlwana » (`royaume-zoulou`).

### Corrections après revue
- Les 2 bloquantes et les 3 retouches sont appliquées mot pour mot : `algerie/harkis`, `kenya/turkana`, `algerie/fln`, `ethiopie-contemp/occupation`, `royaume-zoulou/formation`. Pour `turkana`, l'explication et les leurres restent accordés (32 caractères contre 33, 33 et 30).
- Mêmes défauts cherchés dans les 177 questions ; 6 cas nets corrigés, bonnes réponses inchangées :
  - leurre d'une tout autre époque : `ethiopie-contemp/princes` (« Les Royaumes combattants », « La dynastie des Zagwé », « Le Grand Interrègne » → « Le siècle des Lumières », « L'ère des Tulipes », « L'époque d'Edo » ; l'énoncé précise « l'empereur d'Éthiopie », car le Japon d'Edo a aussi un empereur sans pouvoir) ; `royaume-zoulou/regiments` (« Les légions » → « Les askaris ») ;
  - leurre éliminé par son seul adjectif : `kenya/mau-mau` (« L'insurrection malgache » → « La rébellion Simba », au Congo, dans les années 1960) ; `ethiopie-contemp/sdn` (« L'Union panaméricaine » → « La Petite Entente » ; « Le Commonwealth britannique » → « Le Commonwealth ») ;
  - formulation inexacte ou fragile : `rd-congo/ebola` (« identifié au Congo en 1976 » → « identifié en 1976, après une épidémie dans le nord du pays », comme la carte) ; `empire-wassoulou/raison-est` (« à partir de 1891 » retiré, la date étant à contrôler) ;
  - leurre ou explication qui contient la réponse d'une autre question : aucun autre cas net trouvé.
- Sources lues (extraits) : « Rébellion Simba », « Petite Entente », « Askari », « Ebola virus disease ». Les autres nouveaux leurres sont vérifiés de mémoire.
- Chiffres finaux (`lot.mjs`) : 177 questions, 0 signalée ; plus longue 26,0 %, strictement 15,1 % ; plus courte 13,7 % (au plus 3 par salle) ; stratégie 32,4 % ; « vrai » 12 sur 21 ; « structure : OK ».
- `npm run data` → code 0, 0 erreur, 0 alerte ; `biais`, `eclairs`, `questions-cartes` → code 0, aucune des 10 salles signalée, `eclairs` et `questions-cartes` identiques à avant les corrections ; `verif.sh` → code 0 (lint 0 erreur et 19 avertissements, 100 tests unitaires, build, 6 e2e réussis en 53,1 s).

## Notes du testeur

### Verdict du 2026-12-29 : RENVOYÉ
- Tests : `npm run data`, `biais`, `questions-cartes`, `eclairs` → code 0 (0 erreur, 0 alerte, 3883 questions, 100 tests unitaires) ; `verif.sh` → code 0 (lint 0 erreur et 19 avertissements, contenu, deux validateurs, 100 tests unitaires, build, 6 e2e). Script lu : il couvre toutes les étapes de `npm test`, qui n'a donc pas été relancé en plus.
- Critères :
  - `biais` ✅ (0 signalée sur les 10 salles, 0 leurre suspect, 0 réponse dans l'énoncé)
  - Longueurs ✅ (recalcul par un script séparé : plus longue 26,7 %, strictement 15,8 % ; plus courte 13,7 %, au plus 3 par salle ; stratégie 32,4 %)
  - Vrai / faux ✅ (12 sur 21, 57,1 %) ; « pourquoi » ✅ (2 pour `afrique-sud`, au moins 1 par annexe)
  - Structure ✅ (tous les `id` de `main` présents, 10 ajoutés ; tout le chapitre hors `quiz` identique à `main`)
  - `questions-cartes`, `eclairs` ✅ (comparés à une copie de `main` : 0 salle sous le seuil, aucune baisse, Approfondir identique)
  - Relecture factuelle ❌ (2 erreurs, voir plus bas)
- Diff : conforme (10 chapitres et le ticket).
- Relecture factuelle : 177 questions relues face à leur carte, 2 erreurs. Neutralité et sujets sensibles : rien à redire.
- Corrections demandées (bloquantes) :
  1. `algerie/harkis` — le leurre « Des Algériens ayant combattu dans les rangs du FLN » donne la réponse de `algerie/fln` — le remplacer par « Des Algériens ayant combattu pour l’indépendance » (48 caractères, comme la bonne réponse ; un autre leurre en a 50).
  2. `kenya/turkana` — « jeune homme » est inexact : l'individu avait de 7 à 12 ans environ selon les estimations (vérifié en ligne) — bonne réponse : « Le squelette d’un garçon fossile » (se lit sur la carte, titrée « Le garçon de Turkana »).
- Retouches conseillées (non bloquantes) :
  1. `algerie/fln` — remplacer « Le MTLD » par « L’Istiqlal » (parti marocain). Le MTLD est dissous le 5 novembre 1954 et une partie de ses membres rejoint le FLN (vérifié) : le leurre est faux, mais discutable.
  2. `ethiopie-contemp/occupation`, explication — « Elle dure cinq ans : en 1941, des résistants éthiopiens, les « patriotes », et des troupes alliées libèrent le pays. » (ne nomme pas le Royaume-Uni, réponse de `magdala`).
  3. `royaume-zoulou/formation` — « macédonienne » et « romaine » éliminent deux leurres : « La ligne de tirailleurs » et « La charge en colonne » à la place.
  - Chiffres simulés : les 2 corrections seules → plus longue 26,0 %, stratégie 32,7 % ; avec les retouches → 26,0 % et 32,4 %.
- Points tranchés, à garder tels quels :
  - `algerie/evian` : formulation courante, une seule réponse possible.
  - `afrique-sud/raison-trek` : l'autre cause est dans l'explication, les trois leurres sont faux.
  - `rd-congo/guerre-mondiale` : garder « commencée en 1998 », car la première guerre du Congo porte parfois un surnom proche (vérifié) ; aucun surnom de ce genre trouvé pour la guerre Éthiopie-Érythrée.
  - `dahomey/restitution` : exacte et stable, déjà sur `main` ; à voir avec le ticket 110.
  - `empire-wassoulou/duree` et l'ordre : aucune date dans la liste, la durée ne s'y lit pas.
  - `royaume-zoulou/isandhlwana` : la liste d'ordre nomme trois des quatre options, sans dire laquelle est la victoire.
- Vérifié en ligne (Wikipédia, extraits) : Sétif (Mascara, Tiaret, Ouargla, Ghardaïa, Laghouat et Adrar absents de l'article), MTLD, garçon de Turkana, Samory, guerres du Congo, guerre Éthiopie-Érythrée, Magdala, Debre Berhan, Dahomey, Béhanzin, Agoli-agbo. Le site a ensuite limité l'accès (12 requêtes sans réponse, non relancées) : Sokoto, royaume zoulou, Grand Trek et tout le reste sont vérifiés **de mémoire**.
- Cartes, pour un autre ticket : celles des notes du développeur (`kenya/turkana` en premier). À contrôler aussi : `empire-wassoulou/est` et `chronologie` datent la prise de Bissandougou de 1891 (exact de mémoire), l'article français de Wikipédia dit juin 1892. Orthographe à unifier : « Isandlwana » (`afrique-sud`) et « Isandhlwana » (`royaume-zoulou`).

### Verdict du 2026-12-29 (deuxième revue, commit `e2dcbad`) : VALIDÉ
- Tests : `npm run data`, `biais`, `eclairs`, `questions-cartes` → code 0 (0 erreur, 0 alerte) ; `verif.sh` → code 0 (lint 0 erreur et 19 avertissements, contenu, deux validateurs, 100 tests unitaires, build, 6 e2e). `npm test` lui-même n'a pas été lancé (mêmes étapes).
- Critères : tous ✅. Recalcul séparé : plus longue 26,0 %, strictement 15,1 % ; plus courte 13,7 %, au plus 3 par salle ; stratégie 32,4 % ; « vrai » 12 sur 21 ; `id` de `main` tous présents, `cards` et `recap` identiques ; `eclairs` et `questions-cartes` identiques à la première revue.
- Diff depuis `52bb16f` : les 2 corrections et les 3 retouches sont mot pour mot ; le reste correspond aux 6 cas listés dans « Corrections après revue », rien d'autre.
- Relecture factuelle : 11 questions changées relues dans leur chapitre, 0 erreur ; les 166 autres sont inchangées depuis la première revue.
  - `ethiopie-contemp/princes` : trois vrais noms de périodes du XVIIIe siècle ailleurs (Europe, Empire ottoman, Japon) ; « d'Éthiopie » écarte le Japon.
  - `ethiopie-contemp/sdn` : la Petite Entente et le Commonwealth existent en 1936, l'appel de Genève ne s'adresse pas à eux.
  - `royaume-zoulou/regiments` : les askaris sont des soldats africains des armées coloniales.
  - `kenya/mau-mau` : la rébellion Simba a lieu au Congo, dans les années 1960.
  - `rd-congo/ebola` et `empire-wassoulou/raison-est` : énoncés conformes à la carte, une seule réponse possible.
  - Aucune réponse soufflée par ces textes. Aucun point douteux : pas de nouvelle recherche en ligne, ces faits sont vérifiés **de mémoire**.
- Corrections demandées : aucune. Les cartes signalées à la première revue restent pour un autre ticket.
