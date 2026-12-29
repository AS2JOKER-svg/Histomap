# Sprint 010 — Fin de la passe des questions, corrections du Contemporain, règles pour 2025 (29/12/2026)

## Cadrage
- Tickets validés par l'utilisateur (« GO », 29/12/2026), dans cet ordre : **109** (10 questions « pourquoi » de la Préhistoire, `redacteur`, `haute`, S), **127** (cartes et fiches du Contemporain à corriger, `redacteur`, `standard`, M), **128** (guide : règles pour 2025 et seuils de biais, `historien` sur Opus, S), **023** (contrôle automatique des biais, `dev-moteur`, `standard`, S).
- Testeur sur Opus pour 109, 127 et 128, sur Sonnet pour 023 ; pas de testeur UX (aucun ticket ne touche l'interface).
- Décisions de l'utilisateur :
  - borne du Contemporain : **2025**, sauf fait postérieur qui rend un texte faux ;
  - Iran : « Ali Khamenei de 1989 à 2026 », corrigé dès le 127 ;
  - seuils du 023 : aucune réponse nettement trop longue, soufflée par l'énoncé, ni leurre suspect ; par salle, au plus 35 % de QCM où la bonne réponse est **strictement** la plus longue ; au moins 2 « pourquoi » par salle du tronc et 1 par annexe ; 40 à 60 % de « vrai » par époque ;
  - 128 : arrêt pour lecture du texte par l'utilisateur avant la fusion ; le 023 attend cette lecture ;
  - si le relais s'arrête, passage à Claude Code sans redemander (`CONFIRM_QUOTA_CLAUDE` accepté pour ce sprint) ;
  - deuxième renvoi venu uniquement d'un texte proposé par le testeur : correction et nouveau contrôle sans arrêt ; pour toute autre raison, arrêt ;
  - push de `main` à la fin du sprint, `npm test` vert.
- Validation : fusion automatique sur `main` si `done` sans réserve (128 : après lecture).

## Budget au cadrage
- Claude : 44 % de marge sur la fenêtre de 5 h, 1 h 25 avant la remise à zéro (dit par l'utilisateur).
- Antigravity : 100 % sur les deux réserves ; aucun moteur en pause.

## Comptes rendus des tickets

### 109 — Questions « pourquoi » de la Préhistoire (relais : `agy-claude`, puis `agy-carbon` pour les corrections)
- 10 questions ajoutées dans 7 salles, aucune question existante modifiée (3 883 → 3 893 questions). Chaque salle du jeu a maintenant ses questions « pourquoi » : 2 au moins par salle du tronc, 1 par annexe.
- Avant la revue, corrections demandées par le chef de projet : bonne réponse presque toujours la plus courte, un leurre douteux (Néandertal), deux leurres anachroniques (Caral).
- 1re revue (Opus) : **renvoyé** pour un leurre des mégalithes trop proche d'une hypothèse publiée. 2e revue : **validé sans réserve**.
- `agy-claude` s'est arrêté deux fois sur une commande non autorisée : notes remplies par le chef de projet.
- Tests : vert (100 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : ebca58b.

### 127 — Cartes et fiches du Contemporain à corriger (relais : `agy-neon`)
- Une quarantaine de textes corrigés dans 31 fichiers de contenu : par exemple Schuman, la Grèce de 1974, le Canada de 1867, le garçon de Turkana, « Ali Khamenei de 1989 à 2026 », Christine de Suède reine à 5 ans. Aucun `id` changé.
- Textes exacts et sources écrits dans la spec par le chef de projet : `agy-neon` les a appliqués du premier coup.
- 1re revue (Opus) : **renvoyé** pour 3 contradictions avec d'autres textes du jeu (Christine de Suède, Hiroshima, Espagne de 1808) et une date trop simplifiée (Bissandougou, attaquée dès 1891, occupée en 1892). 2e revue : **validé sans réserve**.
- Périmètre élargi à `conflicts.json` et `guerres-napoleoniennes.json` avec l'accord de l'utilisateur (le premier avait été modifié sur la branche avant l'accord).
- Tests : vert (100 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : 19a348c.
- Idée créée : 129 (bilan immédiat d'Hiroshima dans le dossier de la Seconde Guerre mondiale).

### 128 — Guide : règles pour 2025 et seuils de biais (`historien` sur Opus, sans relais)
- Nouvelle section du guide « Époque contemporaine : jusqu'en 2025 » (borne, dirigeants en fonction, conflits récents, bilans humains, questions, sources, cartes), seuils de biais, journal des décisions.
- **Texte lu et validé par l'utilisateur** : agences de presse acceptées pour une date ou un fait, pas pour une analyse ; deux sources indépendantes pour chaque fait postérieur à 2020 ; le mot « génocide » à propos de Gaza se tranchera avec lui au cadrage du 110f.
- Découpage du 110 en 6 lots (39 fiches), reporté dans le ticket 110.
- 1re revue (Opus) : **renvoyé** pour une précision technique (`npm run biais` compte les ex æquo, pas le seuil de 35 %). 2e revue : **validé sans réserve**.
- Tests : vert (100 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : 493aff3.

### 023 — Contrôle automatique des biais des questions (relais : `agy-neon`)
- `npm run data`, donc `npm test` et la mise en ligne, échouent si une question est biaisée : réponse nettement trop longue, soufflée par l'énoncé, leurre suspect ; plus de 35 % de bonnes réponses strictement les plus longues dans une salle ; pas assez de « pourquoi » ; « vrai » hors de 40 à 60 % dans une époque. Le message nomme la salle ou l'époque.
- Exceptions possibles, avec une raison obligatoire (`EXCEPTIONS_BIAIS`, vide aujourd'hui).
- 10 essais fautifs par le chef de projet dans une copie du projet : tous bloqués. Une retouche avant la revue (un test aurait interdit toute exception).
- Revue (Sonnet) : **validé sans réserve** du premier coup.
- Tests : vert (101 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : 8143b98.

## Bilan (29/12/2026)
- **Les 4 tickets du sprint sont faits** et fusionnés sur `main` : 109, 127, 128, 023.
- Pour le joueur :
  - 10 questions « pourquoi » de plus : les 214 salles en ont toutes (3 893 questions au total) ;
  - une quarantaine de textes corrigés dans les cartes et les fiches, surtout du Contemporain.
- Pour le projet : règles écrites pour étendre 39 fiches à 2025, et contrôle automatique qui garde la qualité obtenue par la passe 108.
- Revues : 023 validé du premier coup ; 109, 127 et 128 renvoyés une fois. Aucun deuxième renvoi.
- À retenir :
  - 127 : chercher chaque fait dans **tout** le contenu avant d'écrire la spec, dossiers de guerre et fiches liées compris (3 contradictions trouvées par le testeur) ;
  - un fichier indispensable hors du champ `fichiers` se demande à l'utilisateur **avant** d'être modifié (`conflicts.json`, accord donné après coup) ;
  - des textes exacts et sourcés dans la spec : `agy-neon` les applique sans erreur, et à peu de frais ;
  - `agy-claude` s'arrête sur toute commande non autorisée : dire dans le ticket lesquelles le sont.
- Moteurs : `agy-claude` et `agy-carbon` (109), `agy-neon` (127, 023), agent `historien` (128). Aucun moteur en pause. Réserves Antigravity sur la semaine : Gemini 100 % → 96 %, Claude/GPT 100 % → 59 % pour le seul 109.
- Vérifié de mémoire seulement : listes dans les notes des tickets 109 et 127.
- Idées créées : **129** (bilan d'Hiroshima dans le dossier de guerre), **130** (fin de l'époque contemporaine à 2025, avant le 110). Test redondant à retirer : noté dans le 021.
- Reste de la phase 1 : 110 (6 lots), 104, 016, 025, et les finitions d'écran 015, 119, 122.
- Push de `main` : accordé par l'utilisateur au cadrage, `npm test` vert.
