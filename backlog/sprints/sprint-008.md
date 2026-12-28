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
