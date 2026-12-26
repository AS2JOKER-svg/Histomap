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
