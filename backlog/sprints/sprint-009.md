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
