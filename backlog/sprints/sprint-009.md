# Sprint 009 — Questions du Contemporain et corrections des Temps modernes (28/12/2026)

## Cadrage
- Tickets validés par l'utilisateur : **126** (cartes et fiches des Temps modernes à corriger, `redacteur`, `standard`, M) et **108e1** à **108e5** (questions du Contemporain, 45 salles, `redacteur`, `haute`, M). Testeur sur Opus partout, pas de testeur UX (aucun ticket ne touche l'interface).
- Décisions de l'utilisateur (« ok go », 28/12/2026) :
  - les 6 tickets dans ce sprint, lancés à la suite ;
  - 108e1 à 108e5 : agent `redacteur` sur Opus directement, sans le relais ; 126 par le relais, dès que la réserve Gemini de 5 h est revenue (23 h 24) : on commence donc par le 108e1 ;
  - limite de 2020 : questions datées, aucune ne doit être périmée aujourd'hui ; l'extension à 2025 (110) attend le sprint 010 et les règles de l'historien ;
  - sujets sensibles : aucun leurre fantaisiste, aucun « faux » qui reprend une thèse négationniste ou de propagande, aucun bilan débattu sans « selon les estimations », aucun camp désigné seul responsable quand la carte ne le dit pas ;
  - si le relais s'arrête, passage à Claude Code sans redemander (`CONFIRM_QUOTA_CLAUDE` accepté pour ce sprint) ;
  - deuxième renvoi venu uniquement d'un texte proposé par le testeur : correction et nouveau contrôle sans arrêt ; pour toute autre raison, arrêt ;
  - push sur `main` à la fin du sprint, `npm test` vert.
- Validation : fusion automatique sur `main` si `done` sans réserve.

## Budget au cadrage
- Claude : 76 % de marge sur la semaine (dit par l'utilisateur).
- Antigravity : Gemini 33 % sur la semaine, 19 % sur 5 h ; Claude/GPT 0 % jusqu'au 29/12 ; aucun moteur en pause.

## État de départ du Contemporain
- 45 salles, 771 questions (628 QCM) ; 90 signalées ; bonne réponse la plus longue, ex æquo compris : 51 % des QCM ; « vrai » : 73 sur 98 ; environ 51 questions « pourquoi » manquantes.

## Comptes rendus des tickets

### 108e1 — Questions du Contemporain, lot 1 : Europe de l'Ouest et du Nord (`redacteur` sur Opus, sans relais)
- 8 salles, 141 → 153 questions (12 « pourquoi » ajoutés, aucun `id` retiré). Bonne réponse la plus longue : 52,7 → 28,2 % des QCM ; strictement la plus courte : 12,9 % ; questions signalées : 11 → 0 ; « vrai » : 11 sur 21.
- 1re revue (Opus) : **renvoyé** pour une question dont la réponse n'est écrite sur aucune carte (`grece-moderne/capitale`), plus 3 retouches. Une liste d'ordre de plus corrigée par le rédacteur (`pays-nordiques/ordre`). 2e revue : **validé sans réserve**.
- Tests : vert (100 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : 8a61f2b.
- Quatre cartes à corriger : idée 127.

### 108e2 — Questions du Contemporain, lot 2 : Europe de l'Est et Moyen-Orient (`redacteur` sur Opus, sans relais)
- 9 salles, 156 → 166 questions (10 « pourquoi » ajoutés, aucun `id` retiré). Bonne réponse la plus longue : 48,8 → 25,7 % des QCM ; strictement la plus courte : 11,8 % ; questions signalées : 14 → 0 ; « vrai » : 11 sur 21.
- Une question reprise avant la revue (`israel-palestine/jerusalem` : al-Aqsa donnée comme leurre pour un lieu saint juif).
- Revue (Opus) : **validé sans réserve** du premier coup, 166 questions relues, contrôle de neutralité à part.
- Tests : vert (100 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : 3a9bccf.
- Cinq cartes à corriger : idée 127.

### 126 — Cartes et fiches des Temps modernes à corriger (relais : `agy-neon`, puis `redacteur` sur Opus)
- Relais : `agy-claude` sauté (0 %), `agy-neon` du premier coup (7 étapes en 5 min). Quatre retouches de lisibilité par l'agent `redacteur` avant la revue.
- Fait : les 6 vraies erreurs et les formulations à préciser, dans 21 fichiers. Par exemple : reconnaissance du Mexique par l'Espagne en 1836, Charles XII roi à 14 ans, Radama II, « premier baptême d'un roi du Kongo ». `joseon/carte` laissée telle quelle (rien ne la contredit). Aucun `id` changé.
- 1re revue (Opus) : **renvoyé** pour une date discutée tranchée par erreur (Chavín) et une contradiction plus ancienne entre fiche et carte (Luanda, 1575 / 1576), plus 3 retouches. 2e revue : **validé sans réserve**.
- Tests : vert (100 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : 692d702.
- Trois petits reports des Temps modernes : idée 127.

### 108e3 — Questions du Contemporain, lot 3 : Asie (`redacteur` sur Opus, sans relais)
- 9 salles, 157 → 166 questions (9 `id` ajoutés, aucun retiré ; 13 questions « pourquoi »). Bonne réponse la plus longue : 47,2 → 27,4 % des QCM ; strictement la plus courte : 16,3 % ; questions signalées : 22 → 0 ; « vrai » : 11 sur 22.
- Deux questions reprises avant la revue (`coree-contemp/capitales`, réponse non écrite sur la carte ; `chine-contemp/tiananmen`, passée en « vrai » pour affirmer le fait : choix de formulation du chef de projet, signalé à l'utilisateur).
- 1re revue (Opus) : **renvoyé** pour 4 questions (élément d'ordre à double sens au Viêt Nam, réponse soufflée et date imprécise en Corée, chiffre débattu pour la Partition de l'Inde), plus 3 retouches. Une liste d'ordre de plus corrigée par le rédacteur (`japon/ordre`). 2e revue : **validé sans réserve**.
- Tests : vert (100 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : 7c8f609.
- Cinq cartes à corriger : idée 127.

### 108e4 — Questions du Contemporain, lot 4 : Amériques et Océanie (`redacteur` sur Opus, sans relais)
- 9 salles, 150 → 158 questions (8 `id` ajoutés, aucun retiré ; 11 questions « pourquoi »). Bonne réponse la plus longue : 54,8 → 29,1 % des QCM ; strictement la plus courte : 12,7 % ; questions signalées : 17 → 0 ; « vrai » : 8 sur 15.
- 1re revue (Opus) : **renvoyé** pour 6 questions, plus 2 retouches. Par exemple : une autre bonne réponse possible (Midway, bombardée aussi le 7 décembre 1941) et des réponses soufflées par un autre énoncé. Neuf réponses fausses de plus changées par le rédacteur, qui a cherché les mêmes défauts dans tout le lot. 2e revue : **validé sans réserve**.
- Tests : vert (100 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : 4591e30.
- Sept cartes à corriger ou à dater : idée 127.
