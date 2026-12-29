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
