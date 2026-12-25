# Sprint 006 — Questions de l'Antiquité et annexes lisibles (25/12/2026)

## Cadrage
- Tickets validés par l'utilisateur, dans cet ordre : **118** (Préhistoire, finitions, `redacteur`, `standard`, S), **116** (Aztèques en 1492, `redacteur`, `standard`, S), **108b1** (`redacteur`, `haute`, M), **105** (annexes sur la carte du parcours, `dev-front`, `haute`, M, testeur UX), **112** (correction d'une question, `dev-front`, `standard`, S, testeur UX), **108b2** à **108b5** (`redacteur`, `haute`, M). Testeur sur Opus pour les tickets de contenu.
- Décisions de l'utilisateur :
  - 105 : un bouton « N annexes » par salle, qui ouvre la liste existante ; les lignes du guide d'édition qui décrivent les bulles sont mises à jour.
  - Push à la fin du sprint.
- Contenu des specs validées, sans réponse séparée de l'utilisateur :
  - 108b1 à 108b5 : les questions « pourquoi » (109) sont ajoutées dans les mêmes lots.
  - 116 : les Incas ne sont pas reliés au territoire « Quechua » de 1492, trop petit.
- Sans réponse, donc règle habituelle : une seule boucle de correction par ticket ; seuils du sprint 005 (arrêt à 5 % restants sur la semaine Claude ou 85 % consommés sur 5 h).
- Validation : fusion automatique sur `main` si `done` sans réserve.

## Budget au cadrage
- Claude : crédits doublés pendant Noël (dit par l'utilisateur) ; marge exacte non donnée.
- Antigravity : Gemini 91 % sur la semaine, 100 % sur 5 h ; Claude/GPT 0 % jusqu'au 29/12 ; aucun moteur en pause.

## Comptes rendus des tickets

### 118 — Préhistoire, finitions (relais : `agy-neon`, puis `redacteur` sur Opus)
- Relais : `agy-claude` sauté (0 %), `agy-neon` du premier coup (5 étapes) ; corrections de la revue par l'agent `redacteur`.
- Fait : la fiche Europe paléolithique ne lie plus l'aiguille à chas et le propulseur à l'arrivée de Sapiens (environ 20 000 ans en Europe de l'Ouest, aiguille connue bien plus tôt en Sibérie) ; 7 questions retouchées. Aucun `id` ni carte changé.
- 1re revue (Opus) : **renvoyé**, deux leurres (`harpon` : hameçons de pierre attestés au Sahara ; `debat` : mal formulé) → correction. 2e revue : **validé sans réserve**.
- Tests : `npm test` vert (98 tests unitaires, 6 e2e), relancé par le chef de projet avant la revue ; `npm run biais` : 0 question signalée en Préhistoire.
- Fusion identique à la branche testée : `npm test` non relancé. Fusion : 8a16184.

### 116 — Aztèques sur la carte de 1492 (relais : `agy-neon`)
- Relais : `agy-claude` sauté (0 %), `agy-neon` du premier coup.
- Fait : le territoire « Mexihcah (Triple Alliance) » de 1492 est relié à la fiche `azteque`. L'Empire aztèque est coloré et nommé en 1492 ; la carte de 1500 est inchangée. L'onglet Carte de la fiche propose maintenant 1492 et 1500.
- Incas : non reliés à « Quechua » (ni Quito, ni la côte, ni le Chili central), choix confirmé par la relecture factuelle.
- Revue (Opus) : **validé sans réserve** au 1er passage. Remarque : le tracé englobe Tlaxcala et Metztitlan, restées indépendantes (simplification de la source, déjà présente en 1500).
- Tests : vert (98 tests unitaires, 6 e2e), rejoué par le chef de projet ; carte regardée à l'écran.
- Fusion identique à la branche testée : `npm test` non relancé. Fusion : 2818db4.

### 108b1 — Questions de l'Antiquité, lot 1 : Orient, Égypte et Afrique (relais : `agy-carbon`, puis `redacteur` sur Opus)
- Relais : `agy-claude` sauté (0 %), `agy-carbon` du premier coup (12 étapes) ; équilibrage et corrections par l'agent `redacteur`.
- Fait, sur 10 salles : 176 → 189 questions (13 « pourquoi » ajoutées, aucun `id` retiré, cartes inchangées). Bonne réponse la plus longue : 42 % → 1 % des QCM ; « vrai » : 59 % → 47 % ; questions signalées : 19 → 5, justifiées.
- **Défaut vu par le chef de projet avant la revue** : la bonne réponse était devenue la plus courte dans 48 % des QCM. Critère ajouté (30 % au plus), rééquilibrage : 18 %.
- 1re revue (Opus, 189 questions relues) : **renvoyé**, aucune erreur de fait, mais 7 réponses données par une autre question du chapitre et 1 leurre douteux → correction, avec 15 autres questions reprises pour le même défaut. 2e revue : **validé sans réserve**.
- Tests : vert (98 tests unitaires, 6 e2e), rejoué par le chef de projet après chaque étape.
- Fusion identique à la branche testée : `npm test` non relancé. Fusion : 7241e0f.
- Pour les lots 108b2 à 108b5 : les deux règles (longueur dans les deux sens, réponses soufflées entre questions) sont ajoutées aux specs.
- Signalé, hors périmètre : carte `amarna` d'`egypte` (tombe de Toutânkhamon « intacte », règnes brefs omis avant lui).

### 105 — Bouton « N annexes » sur la carte du parcours (relais : `agy-carbon`, puis `dev-front` sur Opus)
- Relais : `agy-claude` sauté (0 %), `agy-carbon` du premier coup (7 étapes) ; corrections par l'agent `dev-front`.
- Fait : les bulles à initiales disparaissent. Chaque salle qui a des annexes montre un bouton (« 5 annexes, fermées », « 2 / 4 faites », « faites ») qui ouvre la liste avec les noms entiers, les dates et l'état. Les 163 annexes sont atteignables avec les 33 fils ; les liens `?annexes=` et `?salle=` restent valides.
- 1re revue (Sonnet) : **renvoyé**. La phrase « elles s'ouvrent quand tu as découvert la salle à côté », écrite dans la spec par le chef de projet, était fausse pour 56 annexes (elles s'ouvrent avec leur salle parente). Le test UX a été passé avant la correction pour tout regrouper : unités sur le bouton, « 1 à jouer », « s'ouvre après … », croix toujours visible, focus rendu au bon endroit, noms mieux lus.
- 2e revue : **validé sans réserve** ; 2e passage UX : **OK**.
- Tests : vert (98 tests unitaires, 6 e2e), rejoué par le chef de projet après chaque étape. Deux tests d'îlots remplacés par ceux du bouton, non affaiblis.
- `front/GUIDE_EDITION.md` : seules les mentions des bulles et des îlots ont changé (accord au cadrage).
- Fusion identique à la branche testée : `npm test` non relancé. Fusion : bebcea9.
- Idée créée : **119** (focus dans les panneaux, finitions).

### 112 — Correction d'une question, finitions (relais : palier 3, Claude Code Sonnet)
- Relais : `agy-claude` (0 %) et `agy-neon` (3 % sur 5 h) sautés → `CONFIRM_QUOTA_CLAUDE` (accord de l'utilisateur le 25/12/2026 pour passer à Claude Code quand Gemini est à sec) → agent `dev-front` sur Sonnet.
- Fait : dans le quiz express, la page ne défile plus que du nécessaire après la réponse ; la bonne réponse reste visible (avant : jusqu'à 200 px au-dessus de l'écran à 360 × 640). Feuille « Revoir la carte » : poignée retirée, fondu quand il reste du texte. Test e2e : les deux apostrophes de « Valider l'ordre » sont acceptées.
- Écrans du 101 (Découvrir, Épreuve, « À revoir », bienvenue, défis, quiz infini) : résultats identiques à `main`, mesurés par le testeur.
- Revue (Sonnet) : **validé sans réserve** au 1er passage ; testeur UX : **OK**.
- Tests : vert (98 tests unitaires, 6 e2e), rejoué par le chef de projet.
- Fusion identique à la branche testée : `npm test` non relancé. Fusion : 66dbebc.
- Idée créée : **120** (quiz express sur petit téléphone : énoncé suivant caché sous l'en-tête, présent avant le ticket).

### 108b2 — Questions de l'Antiquité, lot 2 : Grèce, Rome et Europe (relais : palier 3, Claude Code Opus)
- Relais : `agy-claude` (0 %) et `agy-carbon` (3 % sur 5 h) sautés → `CONFIRM_QUOTA_CLAUDE` → agent `redacteur` sur Opus.
- 10 salles, 175 → 187 questions (12 « pourquoi » ajoutées, 0 `id` retiré, cartes identiques). Signalées par `biais` : 23 → 0. Bonne réponse la plus longue : 48 % → 14 % ; la plus courte : 10,5 % → 13 % ; « vrai » : 15 sur 32.
- Revue (Opus), relecture factuelle des 187 questions : **renvoyé une fois** (`rome/pourquoi-mer` anachronique, leurres défendables dans `rome/hannibal` et `celtes/dieu`), puis **validé sans réserve**.
- Décision en route : la consigne de longueur du chef de projet poussait la bonne réponse toujours « au milieu » (51 % de réussite en écartant la plus longue et la plus courte). Rééquilibré pendant la correction (34 %) ; specs des lots 3 à 5 complétées.
- Cartes à revoir (hors périmètre) : `celtes`, carte `carte` (« soumis par Rome au Ier siècle av. J.-C. » : trop général, la Bretagne est conquise plus tard, l'Irlande jamais) ; `germains`, carte `origines` (Goths, Francs et Saxons cités pour « vers −500 »).
- Tests : vert (98 tests unitaires, 6 e2e), rejoué par le chef de projet.
- Fusion identique à la branche testée : `npm test` non relancé. Fusion : c3037d4.

### 108b3 — Questions de l'Antiquité, lot 3 : Perse, Anatolie et Arabie (relais : palier 3, Claude Code Opus)
- Relais : `agy-claude` (0 %) et `agy-carbon` (3 % sur 5 h) sautés → `CONFIRM_QUOTA_CLAUDE` → agent `redacteur` sur Opus.
- 10 salles, 166 → 176 questions (10 `id` ajoutés, 0 retiré, cartes identiques). Signalées par `biais` : 32 → 0. Bonne réponse strictement la plus longue : 38 % → 16 % ; la plus courte : 11 % → 14 % ; « vrai » : 16 → 10 sur 21 ; « pourquoi » : 0 → 12.
- Décision en route (chef de projet) : dans `test-aventure.mjs`, l'exemple du test « biais : leurres suspects » est écrit en dur (« Du pétrole » devait partir de `nabateens/richesse`), vérifications inchangées ; test non affaibli d'après le testeur. Garde-fou `reponseDansEnonce` : 27 → 26.
- Revue (Opus), relecture factuelle des 176 questions : **renvoyé une fois** (3 énoncés de `nabateens` : `aretas`, `titre`, `burckhardt`), puis **validé sans réserve**.
- Cartes et fiches à revoir (hors périmètre) : `sassanides`, carte `valerien`, avec `civs/sassanides.json` et `events/bataille-d-edesse.json` (« seul empereur romain fait prisonnier » : Romain IV l'est en 1071) ; `perse`, carte `religion` (zoroastrisme des Achéménides débattu) et route royale (2 700 km sur la carte, 2 500 km dans la fiche) ; `greco-bactriens`, carte `monnaies` (« connue ») ; `people/aretas-iv.json` (« étend son royaume jusqu'à Hégra ») ; `discoveries/petra.json` (« révélée » en 1812, récit publié en 1822).
- Tests : vert (98 tests unitaires, 6 e2e), rejoué par le chef de projet.
- Fusion identique à la branche testée : `npm test` non relancé. Fusion : 1111d9b.

### 108b4 — Questions de l'Antiquité, lot 4 : steppes, Inde et Chine (relais : palier 3, Claude Code Opus)
- Relais : `agy-claude` (0 %) et `agy-carbon` (3 % sur 5 h) sautés → `CONFIRM_QUOTA_CLAUDE` → agent `redacteur` sur Opus.
- 10 salles, 174 → 183 questions (9 `id` ajoutés, 0 retiré, cartes identiques). Signalées par `biais` : 30 → 0. Bonne réponse la plus longue : 50 % → 24 % (égalités comprises) ; strictement la plus courte : 10 % → 15 % ; « vrai » : 17 → 13 sur 27. Garde-fou `reponseDansEnonce` : 26 → 24.
- Revue (Opus), relecture factuelle des 183 questions : **renvoyé une fois** (`xiongnu/ordre` ambigu ; réponses soufflées pour `xiongnu/heqin`, `maurya/role-edits`, `maurya/premier`), aucun fait faux ; puis **validé sans réserve**.
- Cartes à revoir (hors périmètre) : `chine-imperiale`, cartes `han` (« les Chinois s'appellent encore Han » : l'ethnie majoritaire) et `armee` (« chaque visage est différent ») ; `xiongnu`, cartes `vie` (« n'écrivent pas ») et `lettre` (Modu écrit à l'impératrice Lü) ; `gupta`, carte `chandragupta` (« commercent avec le monde entier ») ; `maurya`, carte `carte` (étendue dans le Deccan discutée) ; `huns`, carte `legende` (trop affirmatif).
- Tests : vert (98 tests unitaires, 6 e2e), rejoué par le chef de projet.
- Fusion identique à la branche testée : `npm test` non relancé. Fusion : 22c6a19.

### 108b5 — Questions de l'Antiquité, lot 5 : Corée, Japon, Amériques et Océanie (relais : palier 3, Claude Code Opus)
- Relais : `agy-claude` (0 %) et `agy-carbon` (3 % sur 5 h) sautés → `CONFIRM_QUOTA_CLAUDE` → agent `redacteur` sur Opus.
- 10 salles, 168 → 175 questions (7 `id` ajoutés, 0 retiré, cartes identiques). Signalées par `biais` : 33 → 0. Bonne réponse la plus longue : 51 % → 23 % (égalités comprises) ; strictement la plus courte : 9 % → 12 % ; « vrai » : 18 → 14 sur 28.
- Revue (Opus), relecture factuelle des 175 questions : **renvoyé une fois** (10 formulations trop affirmatives, ambiguës ou soufflées ; aucun fait faux), puis **validé sans réserve**.
- Cartes à revoir : reprises dans le ticket 121.
- Tests : vert (98 tests unitaires, 6 e2e), rejoué par le chef de projet.
- Fusion identique à la branche testée ; `npm test` relancé quand même sur `main` avant le push : vert. Fusion : 60e7cd6.

## Bilan (26/12/2026)
- **Les 9 tickets du sprint sont faits** et fusionnés sur `main` : 118, 116, 108b1, 105, 112, 108b2, 108b3, 108b4, 108b5.
- Pour le joueur :
  - les questions des 50 salles de l'Antiquité ne se devinent plus à la longueur de la réponse, et chaque salle a au moins une question « pourquoi » (859 → 910 questions) ;
  - sur le parcours, un bouton « N annexes » par salle ouvre la liste des annexes ;
  - après une erreur dans le quiz express, la bonne réponse reste visible sur petit écran ;
  - l'Empire aztèque apparaît sur la carte de 1492.
- Chiffres : QCM de l'Antiquité, bonne réponse strictement la plus longue 11 %, strictement la plus courte 14 % (autres époques non traitées : 30 à 37 % de plus longues). 98 tests unitaires, 6 parcours e2e, inchangés en nombre.
- Revues : 116 et 112 validés du premier coup ; les 7 autres renvoyés une fois, puis validés. Aucun deuxième renvoi.
- À retenir pour 108c à 108e :
  - viser un équilibre de longueur (10 à 20 % de plus longues, 10 à 20 % de plus courtes), pas un maximum ;
  - lister les pièges dans la spec : leurre défendable, réponse soufflée dans les deux sens, « seul » et « premier », élément d'ordre ambigu ;
  - une question citée par un test unitaire peut bloquer une correction : vérifier `questionRedigee(…)` dans `test-aventure.mjs` au cadrage ;
  - 105 : une phrase fausse venait de la spec du chef de projet → vérifier dans les données toute règle annoncée au joueur.
- Moteurs : `agy-neon` et `agy-carbon` sur les premiers tickets, puis Claude Code (Gemini à 3 % sur 5 h). Aucun moteur en pause.
- Non vérifié : faits relus surtout de mémoire et face aux cartes (sources ouvertes pour quelques points seulement) ; vrai téléphone, Safari, lecteur d'écran.
- Idées créées : **119** (panneaux, focus au clavier), **120** (quiz express sur petit téléphone, un défaut majeur antérieur au sprint), **121** (cartes et fiches de l'Antiquité à corriger).
- Push de `main` : accordé par l'utilisateur au cadrage (« push à la fin »).
