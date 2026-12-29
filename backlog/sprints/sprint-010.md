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
