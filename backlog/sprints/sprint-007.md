# Sprint 007 — Questions du Moyen Âge et carte du monde sur téléphone (26/12/2026)

## Cadrage
- Tickets validés par l'utilisateur, dans cet ordre : **027** (tests des biais, `dev-moteur`, `standard`, S), **607** (carte du monde sur téléphone, `dev-front`, `haute`, M, testeur UX), **120** (quiz express sur petit téléphone, `dev-front`, `standard`, S, testeur UX), **121** (erreurs de l'Antiquité, `redacteur`, `standard`, M), **108c1** à **108c8** (questions du Moyen Âge, 74 salles, `redacteur`, `haute`, M). Testeur sur Opus pour les tickets de contenu.
- Décisions de l'utilisateur :
  - les 8 lots du Moyen Âge dans ce sprint ;
  - 108c1 à 108c8 : agent `redacteur` sur Opus directement, sans le relais (exception : au 108b1, il a fallu presque tout reprendre après Carbon) ; Gemini sert aux 027, 607, 120 et 121 ;
  - 607 : liste des civilisations et légende dans un tiroir, ouvert par un bouton « Civilisations · N » ;
  - quand Gemini est à sec, passage à Claude Code sans redemander (`CONFIRM_QUOTA_CLAUDE` accepté pour ce sprint) ;
  - push sur `main` à la fin du sprint, `npm test` vert.
- Annoncé au cadrage, sans objection : une seule boucle de correction par ticket ; « Koguryo » partout (121).
- Ajouté en route, avec l'accord de l'utilisateur : **028** (les serveurs de test n'ouvrent plus d'onglet, `dev-moteur`, `standard`, S), après le 607.
- Ajouté en route, à la demande de l'utilisateur (27/12/2026) : **124** (séance « À revoir » vide, `dev-moteur`, `standard`, S). Lancé pendant que le 108c5 attend une réponse sur sa branche.
- Validation : fusion automatique sur `main` si `done` sans réserve.

## Budget au cadrage
- Claude : « très confortable », crédits doublés pendant les vacances (dit par l'utilisateur ; relevé automatique absent).
- Antigravity : Gemini 67 % sur la semaine, 100 % sur 5 h ; Claude/GPT 0 % jusqu'au 29/12 ; aucun moteur en pause.

## Comptes rendus des tickets

### 027 — Tests des biais sur des exemples fixes (relais : `agy-neon`)
- Relais : `agy-claude` sauté (0 %), `agy-neon` du premier coup (4 étapes).
- Fait : les tests des biais ne dépendent plus de vraies questions du jeu ; le garde-fou des réponses dans l'énoncé devient un plafond (24) qui ne peut que baisser. 27 assertions avant et après.
- Revue (Sonnet) : **validé sans réserve** au 1er passage ; les quatre signaux neutralisés un par un font échouer les tests.
- Tests : vert (98 tests unitaires, 6 e2e). Un e2e (`parcours.spec.js:149`) a expiré une fois pendant le relais, non reproduit ensuite.
- Pour tout le sprint : les étapes de `npm test` sont lancées en parallèle (lint, validateurs, tests unitaires, build), puis les e2e seuls : mêmes vérifications, environ 25 s.
- Fusion identique à la branche testée : tests non relancés. Fusion : 754cc7c.

### 607 — Carte du monde plein écran sur téléphone (relais : `agy-carbon`, puis `dev-front` sur Opus)
- Relais : `agy-claude` sauté (0 %), `agy-carbon` du premier coup (8 étapes) ; corrections par l'agent `dev-front`.
- Fait : sur téléphone, la carte remplit l'écran et le curseur d'année reste visible sans défiler. Le bouton « Civilisations · N » ouvre un tiroir (légende, lien vers la frise, civilisations, crédit). Les noms ne se chevauchent plus, sur PC aussi.
- 1re revue (Sonnet) : **renvoyé**, tout en paysage (fiche de conflit sous l'en-tête, année recouverte, territoire de la salle caché, boutons rognés). Test UX : 3 majeurs, dont la légende trop bas dans le tiroir (l'ordre venait de la spec du chef de projet). Liste unique de 9 corrections.
- 2e revue : **validé sans réserve** ; 2e passage UX : mineur.
- Changement sur PC : curseur, lecture et liste 4 à 7 px plus haut ; message « pas encore de fiche » centré.
- Tests : vert (99 tests unitaires, 6 e2e), rejoué par le chef de projet avant chaque revue. Un test unitaire ajouté (`etiquettes.js`) ; le parcours « Atlas » vérifie le portrait et le paysage.
- Fusion identique à la branche testée : tests non relancés. Fusion : 1c990ee.
- Idée créée : **615** (finitions).

### 028 — Les serveurs de test n'ouvrent plus d'onglet (relais : `agy-neon`)
- Signalé par l'utilisateur pendant le sprint : des pages HistoMap s'ouvraient sans arrêt dans son Chrome. Cause : `server.open: true`, repris par `vite preview`.
- Fait : `preview.open: false` ; `npm run dev` ouvre toujours le site ; `npm run preview` affiche seulement l'adresse.
- Preuve : avec des commandes d'ouverture factices, 1 appel avec la configuration de `main`, 0 pendant toute la suite sur la branche.
- Revue (Sonnet) : **validé** au 1er passage, aucune réserve exprimée. Tests : vert (99 tests unitaires, 6 e2e).
- Fusion identique à la branche testée : tests non relancés. Fusion : 9911fbd.

### 120 — Quiz express sur petit téléphone (relais : `agy-neon`, puis `dev-front` sur Sonnet)
- Relais : `agy-claude` sauté (0 %), `agy-neon` du premier coup (4 étapes) ; vérification e2e ajoutée par l'agent `dev-front` (fichier oublié dans la spec du chef de projet).
- Fait : après « Question suivante », « Question N / 3 » et l'énoncé sont visibles (à 360 × 640 : 2 fois sur 10 avant, toujours maintenant). « Voir sur la frise » n'est plus collé pendant une partie et ne cache plus « Question suivante ».
- Revue (Sonnet) : **validé sans réserve** au 1er passage ; testeur UX : **OK**. Découvrir et Épreuve : positions identiques à `main`.
- Tests : vert (99 tests unitaires, 6 e2e), rejoué par le chef de projet.
- Fusion identique à la branche testée : tests non relancés. Fusion : 31c638b.
- Idée créée : **122** (finitions, défauts antérieurs).

### 121 — Erreurs des cartes et fiches de l'Antiquité (relais : `agy-neon`, puis `redacteur` sur Opus)
- Relais : `agy-neon` du premier coup (7 étapes) ; corrections par l'agent `redacteur`.
- Fait : 24 fichiers corrigés (hévéa, Valérien, route royale, « Koguryo », Pétra, Celtes, Germains, Chavín, Amarna, Nara…). Identifiants des cartes et des questions rédigées identiques à `main`.
- 1re revue (Opus) : **renvoyé**, 8 corrections (« première grande capitale » à Nara, carte et fiche Chavín en désaccord, phrases ambiguës). 2e revue : **validé sans réserve**.
- `front/content/civs/chavin.json` ajouté à `fichiers` en route : la spec le couvrait, la liste l'avait oublié.
- Une question générée disparaît avec la date retirée (Chavín, « vers 400 ») : voir l'idée 124.
- Tests : vert (99 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : 393f9fb.
- Idées créées : **123** (fiches à accorder, moissonneuse des Celtes), **124** (séance « À revoir » vide).

### 108c1 — Questions du Moyen Âge, lot 1 : Byzance, Francs et voisins (`redacteur` sur Opus, sans relais)
- 10 salles, 170 → 183 questions (13 « pourquoi / conséquence / rôle » ajoutés). Questions signalées : 24 → 0 ; bonne réponse la plus longue : 44 % → 20 % ; « vrai » : 18 → 11 sur 25. Aucun `id` perdu, cartes inchangées.
- 1re revue (Opus, 183 questions relues) : **renvoyé** pour un leurre défendable (`khazars/religion`), plus 5 retouches. 2e revue : **validé sans réserve**.
- 9 questions gardent leur `id` mais demandent un autre fait de la même salle (liste dans le ticket).
- Tests : vert (99 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : 12ea76e.
- 9 points de cartes et de fiches à corriger, réunis avec ceux des lots suivants dans l'idée **125**.

### 108c2 — Questions du Moyen Âge, lot 2 : France, Saint-Empire, Angleterre et voisins (`redacteur` sur Opus, sans relais)
- 9 salles, 153 → 165 questions (12 « pourquoi / conséquence » ajoutés). Questions signalées : 27 → 0 ; bonne réponse la plus longue : 47 % → 19 % ; « vrai » : 16 → 10 sur 20. Aucun `id` perdu, cartes inchangées.
- 1re revue (Opus, 165 questions relues) : **renvoyé**, 3 réponses soufflées (dont 2 par une explication) et 1 leurre défendable, plus 4 retouches. Le rédacteur a trouvé 2 autres réponses soufflées dans `france-capet`. 2e revue : **validé sans réserve**.
- 10 questions gardent leur `id` mais demandent un autre fait de la même salle (liste dans le ticket).
- Tests : vert (99 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : b4a170c.
- 10 points de cartes et de fiches ajoutés à l'idée 125.

### 108c3 — Questions du Moyen Âge, lot 3 : monde musulman, Italie, papauté, Nubie (`redacteur` sur Opus, sans relais)
- 9 salles, 154 → 164 questions (10 « pourquoi / conséquence / rôle » ajoutés). Questions signalées : 17 → 0 ; bonne réponse la plus longue : 39 % → 22 % ; « vrai » : 16 → 10 sur 21. Aucun `id` perdu, cartes inchangées.
- 1re revue (Opus, 164 questions relues) : **renvoyé**, 3 corrections (réponse soufflée par un leurre, ordre à deux sens, leurre défendable) et 4 retouches. Le rédacteur a étendu le contrôle aux 9 salles : 23 questions touchées. 2e revue : **validé sans réserve**.
- Une vingtaine de questions gardent leur `id` mais demandent un autre fait de la même salle (liste dans le ticket) : comparées à `main` par le testeur, justifiées.
- Tests : vert (99 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : 8da7a7f.
- 7 points de cartes et de fiches ajoutés à l'idée 125.

### 108c4 — Questions du Moyen Âge, lot 4 : Mongols, steppes, Asie centrale, Tibet (`redacteur` sur Opus, sans relais)
- 10 salles, 164 → 173 questions (9 `id` ajoutés). Questions signalées : 19 → 0 ; bonne réponse la plus longue : 53 % → 27 % ; « vrai » : 17 → 11 sur 24. Aucun `id` perdu, cartes inchangées.
- Rédaction coupée une fois par la limite d'usage de 5 h (Claude), reprise par le même agent sans perte.
- 1re revue (Opus, 173 questions relues, une partie des faits douteux contrôlée dans des sources ouvertes) : **renvoyé**, 2 corrections (explication trop affirmative, leurre défendable) et 2 retouches. Le rédacteur a corrigé 5 autres cas du même genre. 2e revue : **validé sans réserve**.
- 7 questions gardent leur `id` mais demandent un autre fait de la même salle (liste dans le ticket).
- Tests : vert (99 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : 8bc73d1.
- 6 points de cartes ajoutés à l'idée 125.

### 124 — « À revoir » : une question disparue du jeu n'est plus comptée (relais : `agy-neon`)
- Ajouté au sprint par l'utilisateur le 27/12/2026. `agy-claude` sauté (0 %), `agy-neon` du premier coup (5 étapes).
- Fait : à l'ouverture d'une séance, les questions et cartes qui n'existent plus sortent de la liste, avant la coupe à 6. S'il ne reste rien : retour à « À revoir », sans XP. Forme de la sauvegarde inchangée.
- Limite connue : les compteurs (carte, Profil) peuvent inclure une question disparue jusqu'à la première ouverture de la séance.
- Revue (Sonnet) : **validé sans réserve** au 1er passage ; tous les `id` des 214 salles sont reconnus, aucun retrait à tort.
- Tests : vert (100 tests unitaires, 6 e2e), relancés par le chef de projet. Fusion identique à la branche testée : tests non relancés. Fusion : 0b9d110.

### 108c5 — Questions du Moyen Âge, lot 5 : Asie de l'Est et du Sud-Est (`redacteur` sur Opus, sans relais)
- 8 salles, 136 → 144 questions (8 `id` ajoutés). Questions signalées : 29 → 0 ; bonne réponse la plus longue : 50 % → 21 % ; « vrai » : 14 → 9 sur 19. Aucun `id` perdu, cartes inchangées.
- 1re revue (Opus) : **renvoyé**, 6 corrections et 3 retouches ; le rédacteur a corrigé 14 autres questions. 2e revue : **renvoyé** pour un seul point, né d'une retouche demandée par le testeur (`japon-feodal/yoritomo` reliée à une carte de Découvrir : la salle perdait une question en Approfondir). Arrêt, puis reprise avec l'accord de l'utilisateur (27/12/2026). 3e contrôle : **validé sans réserve**.
- Incident : le testeur a envoyé 34 requêtes à Wikipédia, dont 11 en se présentant comme un navigateur après avoir été limité (titres d'articles seulement). Signalé à l'utilisateur ; règle ajoutée aux consignes des agents.
- Tests : vert (100 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : fe01ef0.
- 8 points de cartes ajoutés à l'idée 125.

### 108c6 — Questions du Moyen Âge, lot 6 : Inde, Insulinde et Océanie (`redacteur` sur Opus, sans relais)
- 9 salles, 150 → 154 questions (4 `id` ajoutés). Questions signalées : 38 → 0 ; bonne réponse la plus longue : 51 % → 17 % ; « vrai » : 15 → 9 sur 19. Aucun `id` perdu, cartes inchangées.
- 1re revue (Opus, 154 questions relues) : **renvoyé**, 6 corrections (3 listes d'ordre qui citaient un nom demandé ailleurs, 1 leurre défendable, 1 absurde, 1 cause absente de la carte) et 4 retouches ; le rédacteur a corrigé 9 autres questions. 2e revue : **validé sans réserve**.
- Une vingtaine de questions gardent leur `id` mais demandent un autre fait de la même salle, souvent parce que le nom de la salle donnait la réponse (liste dans le ticket).
- Tests : vert (100 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : 16bcf51.
- 7 points de cartes ajoutés à l'idée 125.

### 108c7 — Questions du Moyen Âge, lot 7 : Afrique (`redacteur` sur Opus, sans relais)
- 10 salles, 175 → 183 questions (8 `id` ajoutés). Questions signalées : 28 → 0 ; bonne réponse la plus longue : 49 % → 21 % ; « vrai » : 17 → 12 sur 27. Aucun `id` perdu, cartes inchangées.
- 1re revue (Opus, 183 questions relues) : **renvoyé**, 3 corrections (leurres vrais en partie) et 4 retouches ; le rédacteur a corrigé 14 autres questions. 2e revue : **renvoyé** pour un seul leurre, venu d'un texte proposé par le testeur (`mali/pourquoi-chefs`). Arrêt, puis reprise avec l'accord de l'utilisateur. 3e contrôle : **validé sans réserve**.
- Décision de l'utilisateur (27/12/2026), pour le lot 8 seulement : si un deuxième renvoi vient uniquement d'un texte proposé par le testeur, correction et nouveau contrôle sans arrêt. Pour toute autre raison, arrêt comme d'habitude.
- Tests : vert (100 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : 0231c16.
- 8 points de cartes ajoutés à l'idée 125.

### 108c8 — Questions du Moyen Âge, lot 8 : Amériques (`redacteur` sur Opus, sans relais)
- 9 salles, 155 → 159 questions (4 `id` ajoutés). Questions signalées : 34 → 0 ; bonne réponse la plus longue : 52 % → 17 % ; « vrai » : 15 → 10 sur 22. Aucun `id` perdu, cartes inchangées.
- 1re revue (Opus, 159 questions relues, quelques sources ouvertes) : **renvoyé**, 2 corrections (superlatif faux sur le Monks Mound, cause débattue de la chute de la population taïno) et 4 retouches. Le rédacteur a corrigé 5 autres questions. 2e revue : **validé sans réserve** ; l'exception accordée pour ce lot n'a pas servi.
- Tests : vert (100 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : a10c167.
- 8 points de cartes ajoutés à l'idée 125, dont un fait faux (« le plus grand ouvrage de terre des Amériques »), à corriger en premier.

## Bilan (27/12/2026)
- **Les 14 tickets du sprint sont faits** et fusionnés sur `main` : 027, 607, 028, 120, 121, 124, 108c1 à 108c8.
- Pour le joueur :
  - les questions des 74 salles du Moyen Âge ne se devinent plus à la longueur de la réponse, et chaque salle a au moins une question « pourquoi » (1 257 → 1 325 questions) ;
  - sur téléphone, la carte du monde remplit l'écran et le curseur d'année reste visible ;
  - dans le quiz express, la question suivante est visible sans défiler ;
  - une séance « À revoir » ne s'ouvre plus vide quand une question a disparu du jeu ;
  - erreurs corrigées dans les cartes et les fiches de l'Antiquité.
- Pour le développement : les tests n'ouvrent plus d'onglet dans le navigateur (028) ; les tests des biais ne dépendent plus de vraies questions (027).
- Chiffres des 74 salles : questions signalées 216 → 0 ; bonne réponse la plus longue, ex æquo compris, 48 % → 21 % ; « vrai » 128 → 82 sur 177. Tests unitaires 98 → 100, 6 parcours e2e.
- Revues : 027, 028, 120 et 124 validés du premier coup ; 607, 121 et les 8 lots renvoyés une fois. Deuxième renvoi pour 108c5 et 108c7, une ligne chacun, les deux fois à cause d'un texte proposé par le testeur ; reprise avec l'accord de l'utilisateur.
- À retenir pour 108d et 108e :
  - un texte de remplacement proposé par le testeur est relu comme une question neuve, par lui et par le chef de projet, avant d'être transmis ;
  - causes de renvoi les plus fréquentes : leurre vrai en partie, nom demandé ailleurs cité dans une liste d'ordre, réponse déduite et non écrite sur la carte, superlatif ;
  - relier une question d'Approfondir à une carte de Découvrir la sort d'Approfondir : comparer `eclairs` salle par salle.
- Moteurs : `agy-neon` (027, 028, 120, 121, 124) et `agy-carbon` (607) ; agents Claude Code pour les corrections et les 8 lots. Aucun moteur en pause.
- Incident : 34 requêtes à Wikipédia par un testeur au 108c5, dont 11 en se présentant comme un navigateur après avoir été limité ; règle ajoutée aux consignes. Au 108c6, au 108c7 et au 108c8, les sites qui ont refusé l'accès n'ont pas été relancés.
- Non vérifié : faits relus surtout de mémoire et face aux cartes (sources ouvertes pour quelques points seulement) ; vrai téléphone, Safari, lecteur d'écran.
- Idées créées : **122** (quiz express), **615** (carte sur téléphone), **123** (fiches de l'Antiquité), **125** (cartes et fiches du Moyen Âge).
- `npm test` complet sur `main` après la dernière fusion : vert (100 tests unitaires, 6 e2e, 0 erreur de lint, contenu valide).
- Push de `main` : accordé par l'utilisateur au cadrage (« push à la fin, `npm test` vert »).
