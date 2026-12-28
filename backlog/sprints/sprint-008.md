# Sprint 008 — Questions des Temps modernes et corrections du Moyen Âge (28/12/2026)

## Cadrage
- Tickets validés par l'utilisateur, dans cet ordre : **125a** et **125b** (cartes et fiches du Moyen Âge à corriger, `redacteur`, `haute`, M), **123** (fiches de l'Antiquité, `redacteur`, `standard`, S), **108d1** à **108d4** (questions des Temps modernes, 35 salles, `redacteur`, `haute`, M). Testeur sur Opus partout, pas de testeur UX (aucun ticket ne touche l'interface).
- Le 125 est découpé en 125a (lots 108c1 à 108c4) et 125b (lots 108c5 à 108c8).
- Décisions de l'utilisateur (« go pour tout », 28/12/2026) :
  - les 7 tickets dans ce sprint ;
  - 108d1 à 108d4 : agent `redacteur` sur Opus directement, sans le relais ; 125a, 125b et 123 passent par le relais ;
  - si le relais s'arrête, passage à Claude Code sans redemander (`CONFIRM_QUOTA_CLAUDE` accepté pour ce sprint) ;
  - deuxième renvoi venu uniquement d'un texte proposé par le testeur : correction et nouveau contrôle sans arrêt, pour tout le sprint ; pour toute autre raison, arrêt comme d'habitude ;
  - push sur `main` à la fin du sprint, `npm test` vert.
- Annoncé au cadrage, sans objection : « Angkor Vat » et « Đại Việt » partout ; Ibn Battuta mort « vers 1377 » ; un point invérifiable n'est pas corrigé, il est noté ; ton neutre et aucun chiffre débattu donné comme sûr sur les sujets sensibles.
- Validation : fusion automatique sur `main` si `done` sans réserve.

## Budget au cadrage
- Claude : marge demandée, non chiffrée ; relevé automatique absent.
- Antigravity : Gemini 53 % sur la semaine, 100 % sur 5 h ; Claude/GPT 0 % jusqu'au 29/12 (11 h 29 UTC) ; aucun moteur en pause.

## État de départ des Temps modernes
- 35 salles, 609 questions (487 QCM) ; 85 signalées ; bonne réponse la plus longue, ex æquo compris : 50 % des QCM ; « vrai » : 63 sur 87 ; environ 39 questions « pourquoi » manquantes.

## Comptes rendus des tickets

### 125a — Cartes et fiches du Moyen Âge, partie 1 (relais : `agy-carbon`, puis `redacteur` sur Opus)
- Relais : `agy-claude` sauté (0 %), `agy-carbon` du premier coup (6 étapes). Retouches et corrections par l'agent `redacteur`.
- Fait : les 30 points signalés, dans 50 fichiers (21 chapitres, 17 fiches, 12 fiches liées). Par exemple : Henri IV roi et non empereur à Canossa, le légat (et non le pape) en 1054, Koulikovo qui n'est plus « la première » victoire, le partage de la Hongrie après 1541. Aucun `id` changé.
- Formulations discutées vérifiées sur le web par le chef de projet avant le lancement (Chioggia, Japon 1274, papier, Pavie, Prague, Khwarezm…). `agy-carbon` a fait une vingtaine de recherches web (résumés lus, pages non ouvertes) ; les notes du ticket disaient à tort « de mémoire », rectifié après la fusion.
- 1re revue (Opus) : **renvoyé**, 3 contradictions entre fiche et carte (deux existaient avant) et 6 retouches. 2e revue : **validé sans réserve**.
- Tests : vert (100 tests unitaires, 6 e2e), rejoués par le chef de projet avant chaque revue. Fusion identique à la branche testée : tests non relancés. Fusion : 0c910ed.
- Quatre points hors fichiers reportés dans le 125b (`moscovie`, `ottomans`, `lombards`, `japon-feodal`).

### 125b — Cartes et fiches du Moyen Âge, partie 2 (relais : `agy-carbon`, puis `redacteur` sur Opus)
- Relais : `agy-claude` sauté (0 %), `agy-carbon` du premier coup (8 étapes). Retouches et correction par l'agent `redacteur`.
- Fait : les points signalés en Asie, en Océanie, en Afrique et aux Amériques, plus 4 reports du 125a, dans 58 fichiers. Par exemple : Monks Mound (fait faux), traité de Waitangi (une quarantaine de chefs le 6 février, puis environ 500), Johor fondé par un fils du sultan, Kongo en 1482, Grand Zimbabwe (10 000 habitants au plus selon une étude de 2017). « Angkor Vat » et « Đại Việt » partout. Aucun `id` changé.
- Écart avec le cadrage : Ibn Battuta meurt en « 1368 ou 1377 » (les sources se partagent), et non « vers 1377 ». Son quiz express affiche encore « 1304 → 1377 » : le champ `mort` n'accepte qu'une année.
- Une question générée en moins (2 105 → 2 104) : le vrai / faux sur le vainqueur de la guerre du Ghana, conquête discutée.
- 1re revue (Opus) : **renvoyé** pour une explication restée à l'ancienne version (`tolteques/turquoise`), plus 2 retouches. 2e revue : **validé sans réserve**.
- Tests : vert (100 tests unitaires, 6 e2e), rejoués par le chef de projet avant chaque revue. Fusion identique à la branche testée : tests non relancés. Fusion : de40afb.
- Six points hors fichiers ajoutés au 123.

### 123 — Fiches de l'Antiquité et reports du 125 (relais : `agy-neon`, puis `redacteur` sur Opus)
- Relais : `agy-claude` sauté (0 %), `agy-neon` du premier coup (6 étapes). Deux textes repris par l'agent `redacteur` : Chavín (apogée et début du déclin à la même date) et Seondeok (trop long).
- Fait : 12 petits points dans 13 fichiers. Par exemple : la moissonneuse gauloise est poussée, et non tirée ; la Hongrie est partagée après la prise de Buda (1541), et non conquise dès 1526 ; Abebe Bikila est « le premier Africain noir champion olympique ».
- Revue (Opus) : **validé sans réserve** du premier coup.
- Tests : vert (100 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : 94b4d76.
- Remarque non bloquante : `chavin.json`, date clé −200, sans la mention « date approximative » ; dans `chavin.js`, apogée « vers −500 » et déclin « entre 500 et 200 av. J.-C. » se touchent. À mettre dans un ticket `idee` au bilan.

### 108d1 — Questions des Temps modernes, lot 1 : Europe de l'Ouest et du Nord (`redacteur` sur Opus, sans relais)
- 9 salles, 154 → 165 questions (11 « pourquoi » ajoutés, aucun `id` retiré). Bonne réponse la plus longue : 51,6 → 19,5 % des QCM ; strictement la plus courte : 10,5 % ; questions signalées : 22 → 0 ; « vrai » : 11 sur 23.
- Trois questions reprises avant la revue (Mohács, New York, Ruyter).
- 1re revue (Opus) : **renvoyé** pour deux noms de compagnies sans doute inventés (`provinces-unies/voc`) et une liste d'ordre qui citait la réponse d'une autre question (`france-mod/religion-ordre`), plus 2 retouches. 0 réponse fausse sur 165. 2e revue : **validé sans réserve**.
- Tests : vert (100 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : 313fdec.
- Cartes à corriger dans un autre ticket : `suede-empire/charles12` (« Roi à 15 ans » : 14 ans à son avènement) ; `espagne/siecle-or` (phrase ambiguë sur Les Ménines).

### 108d2 — Questions des Temps modernes, lot 2 : Europe de l'Est, Empire ottoman, Perse et Inde (`redacteur` sur Opus, sans relais)
- 9 salles, 160 → 172 questions (12 « pourquoi » ajoutés, aucun `id` retiré). Bonne réponse la plus longue : 46,9 → 22,1 % des QCM ; strictement la plus courte : 10,7 % ; questions signalées : 24 → 0 ; « vrai » : 12 sur 23.
- Rédacteur coupé une fois par la limite de 5 h de Claude, repris à 21 h 10 sans perte.
- Un leurre repris avant la revue (`empire-durrani/fragilite-roi`).
- 1re revue (Opus) : **renvoyé** pour 4 questions ambiguës (listes d'ordre dont un événement s'est produit deux fois, « baba », « la religion » pour une branche de l'islam), plus 2 retouches. Trois autres listes d'ordre corrigées par le rédacteur. 2e revue : **validé sans réserve**.
- Tests : vert (100 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : 0132f58.
- Cartes à corriger dans un autre ticket : `hetmanat-cosaque/soulevement` (alliance de Crimée « jusqu'en 1651 » → « par moments », rupture en 1654) ; `empire-durrani/chronologie` (« Les Sikhs prennent Lahore » → « Ranjit Singh prend Lahore ») ; `ottomans/selim` (califat : « selon la tradition »).

### 108d3 — Questions des Temps modernes, lot 3 : Asie de l'Est et Afrique (`redacteur` sur Opus, sans relais)
- 9 salles, 159 → 171 questions (12 « pourquoi » ajoutés, aucun `id` retiré). Bonne réponse la plus longue : 52,0 → 25,5 % des QCM ; strictement la plus courte : 8,0 % ; questions signalées : 14 → 0 ; « vrai » : 12 sur 25.
- Un leurre repris avant la revue (`maroc-saadiens-alaouites/fes` : un accord sur la zone espagnole est signé à Madrid en 1912).
- 1re revue (Opus) : **renvoyé** pour un élément de liste d'ordre (`japon-mod/ordre`, « navires noirs »), plus 3 retouches. Une liste de plus corrigée par le rédacteur (`joseon/ordre`). 2e revue : **validé sans réserve**.
- Tests : vert (100 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : 7caa586.
- Cartes à corriger dans un autre ticket : `kongo-mod/christianisme` (« premier baptême d'un roi du Kongo ») et `royaume-merina/reines` (Radama II, 1861-1863, oublié), vraies erreurs ; `songhai-mod/sankore` (visite vers 1510, livre de 1526) ; `kongo-mod/ambassade` (départ vers 1604, arrivée en 1608) ; `joseon/carte` (remarque).

### 108d4 — Questions des Temps modernes, lot 4 : Amériques (`redacteur` sur Opus, sans relais)
- 8 salles, 136 → 144 questions (8 « pourquoi » ajoutés, aucun `id` retiré). Bonne réponse la plus longue : 49,1 → 20,8 % des QCM ; strictement la plus courte : 12,5 % ; questions signalées : 25 → 0 ; « vrai » : 8 sur 16.
- Trois questions précisées avant la revue (`bresil-colonial/colonisateur`, `inca/capitale`, `mapuches/biobio`).
- Revue (Opus) : **validé sans réserve** du premier coup, 144 questions relues, 0 erreur.
- Tests : vert (100 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : fbb4b50.
- Remarque non bloquante : `bresil-colonial/ordre`, ajouter `cabral` au champ `carte`. Cartes à corriger : voir l'idée 126.

## Bilan (28/12/2026)
- **Les 7 tickets du sprint sont faits** et fusionnés sur `main` : 125a, 125b, 123, 108d1 à 108d4.
- Pour le joueur :
  - les questions des 35 salles des Temps modernes ne se devinent plus à la longueur de la réponse, et chaque salle a au moins une question « pourquoi » (609 → 652 questions) ;
  - erreurs et formulations trop affirmatives corrigées dans les cartes et les fiches du Moyen Âge et de l'Antiquité.
- Chiffres des 35 salles : questions signalées 85 → 0 ; bonne réponse la plus longue, ex æquo compris, 50 % → 22 % ; « vrai » 63 → 43 sur 87 ; 43 `id` ajoutés, aucun retiré. Tout le jeu : 3 834 questions, 86 réponses nettement trop longues (160 avant le sprint).
- Revues : 123 et 108d4 validés du premier coup ; les 5 autres renvoyés une fois. Aucun deuxième renvoi : l'exception accordée au cadrage n'a pas servi.
- À retenir pour 108e :
  - causes de renvoi du sprint : élément d'une liste d'ordre qui cite une réponse ou désigne deux événements, nom inventé comme leurre, second sens réel d'un mot, explication restée à l'ancienne version ;
  - la relecture du chef de projet avant la revue a évité des renvois (un à trois points par lot) ;
  - sauvegarder toutes les trois salles : la limite Claude de 5 h a coupé un rédacteur, sans perte.
- Moteurs : `agy-carbon` (125a, 125b) et `agy-neon` (123) ; agents Claude Code pour les retouches et les 4 lots. Aucun moteur en pause. Réserve Gemini : 53 % → 33 % sur la semaine.
- Non vérifié : une grande partie des faits l'est de mémoire et face aux cartes, car plusieurs sites refusent ou limitent l'accès ; listes dans les notes de chaque ticket.
- Idée créée : **126** (cartes et fiches des Temps modernes à corriger, dont 6 vraies erreurs). L'idée 125 est close.
- `npm test` complet sur `main` après la dernière fusion : vert (100 tests unitaires, 6 e2e, 0 erreur de lint, contenu valide).
- Push de `main` : accordé par l'utilisateur au cadrage (« go pour tout », `npm test` vert).
