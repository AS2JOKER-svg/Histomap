# Budget des outils

## Antigravity (`agy`, forfait Pro depuis le 04/12/2026)
- **Deux réserves** (`agy usage`) : « Claude and GPT models » et « Gemini Models », chacune avec une limite par **5 h** et une limite **hebdomadaire** (vérifié le 14/12/2026 par `agy usage` ; l'ancienne mention « plus de quota hebdomadaire » était fausse). L'utilisateur veut qu'on s'en serve largement, en mélangeant crédits Claude et crédits Antigravity.
- Depuis le sprint 002, `agy` est lancé par `scripts/relais.sh` (cascade `agy-claude` → `agy-neon` ou `agy-carbon` → Claude Code), qui lit `agy usage` avant chaque moteur et saute une réserve sous 20 %.
- 14/12/2026 (cadrage du sprint 002) : réserve Claude/GPT **à 0 % sur la semaine** (remise le 19/12/2026 vers 10 h) : `agy-claude` sauté jusque-là ; Gemini : 74 % sur la semaine, 100 % sur 5 h.
- Modèles (cascade et règles dans `CLAUDE.md`) : **Carbon** (`gemini-4-carbon-high`, le plus gros : code avec tests, questions, traductions) ; **Neon** (`gemini-4-neon-high` : travail mécanique à spec exacte) ; **Hydrogen** (`gemini-4-hydrogen-medium` : conversions, données en volume). Repli : `claude-opus-5-5-high` / `claude-sonnet-5-5-high` via Antigravity, puis l'agent Claude du ticket.
- Réserve épuisée : le relais passe au moteur suivant et met le moteur en pause ; l'utilisateur dit quand le réactiver.
- Historique : plan Starter (≈ 20 grosses requêtes par semaine) jusqu'au 04/12/2026, jamais utilisé.
- L'utilisateur a autorisé le lancement d'`agy` sans redemander (la validation du ticket au cadrage reste nécessaire).

## Claude Code
- Abonnement **Claude Pro** : limites par fenêtre de 5 h et par semaine, renouvelées chaque semaine.
- 01/12/2026 (mise en place) : 75 % de marge sur la semaine.
- 04/12/2026 (cadrage du sprint 001) : 100 % de marge sur la semaine ; limite de la fenêtre de 5 h atteinte vers 15 h pendant le ticket 106 (reprise à 16 h).
- 14/12/2026 (cadrage du sprint 002) : 100 % de marge sur la fenêtre de 5 h, 92 % sur la semaine. Depuis ce sprint, la ligne de statut (`scripts/statusline-quota.sh`) relève le quota dans `.relais/quota-claude.json` ; le relais ne bascule pas sur Claude Code au-delà de 85 % de la fenêtre de 5 h (réserve de 15 %).
- 17/12/2026 (cadrage du sprint 003) : 100 % de marge sur la fenêtre de 5 h, **27 % sur la semaine** ; Antigravity à 0 % sur la semaine pour les deux réserves (retour le 19/12 pour Claude/GPT, le 20/12 pour Gemini) : développement par Claude Code.
- 18/12/2026 (cadrage du sprint 004) : 66 % de marge sur la fenêtre de 5 h, **18 % sur la semaine** (au-delà du seuil d'alerte) ; Antigravity toujours à 0 % (retour le 19/12 pour Claude/GPT, le 20/12 pour Gemini) ; tickets légers seulement, agents sur Sonnet, arrêt à 5 % de la semaine.
- 24/12/2026 (cadrage du sprint 005) : **60 % de marge sur la fenêtre de 5 h** (2 h 28 restantes), **75 % sur la semaine** (chiffres donnés par l'utilisateur, relevé automatique absent) ; Antigravity à 0 % sur la semaine pour les deux réserves (retour le 29/12 vers 11 h 30 UTC) : développement par Claude Code ; arrêt à 5 % restants sur la semaine ou 85 % consommés sur 5 h.
- 25/12/2026 : la réserve Gemini est revenue avant la date annoncée (99 % sur la semaine au lancement du 108a, 91 % après) ; la réserve Claude/GPT reste à 0 % jusqu'au 29/12.
- 25/12/2026 (cadrage du sprint 006) : crédits Claude doublés pendant Noël (dit par l'utilisateur ; marge exacte non donnée, relevé automatique absent) ; Gemini à 91 % sur la semaine et 100 % sur 5 h ; Claude/GPT à 0 % jusqu'au 29/12.
- 26/12/2026 (cadrage du sprint 007) : marge Claude « très confortable », crédits doublés pendant les vacances (dit par l'utilisateur ; relevé automatique absent) ; Gemini à 67 % sur la semaine et 100 % sur 5 h ; Claude/GPT à 0 % jusqu'au 29/12.
- 28/12/2026 (cadrage du sprint 008) : marge Claude demandée, non chiffrée par l'utilisateur (« go pour tout »), relevé automatique absent ; Gemini à 53 % sur la semaine et 100 % sur 5 h ; Claude/GPT à 0 % jusqu'au 29/12, 11 h 29 UTC.
- 28/12/2026 au soir (cadrage du sprint 009) : marge Claude 76 % sur la semaine (dit par l'utilisateur), relevé automatique absent ; Gemini à 33 % sur la semaine et 19 % sur 5 h (recharge 5 h à 23 h 24, semaine le 29/12 à 12 h 40) ; Claude/GPT à 0 % jusqu'au 29/12, 12 h 29 (heures de Paris).
- 29/12/2026 (cadrage du sprint 010) : marge Claude 44 % sur la fenêtre de 5 h, 1 h 25 avant la remise à zéro (dit par l'utilisateur ; semaine non précisée, relevé automatique absent) ; Antigravity à 100 % sur les deux réserves, 5 h et semaine (`agy usage`).
- Règle : qualité avant économie ; Opus pour le chef de projet, les développeurs, le rédacteur et la relecture du contenu ; Sonnet pour la revue du code et l'UX ; haiku jamais pour du code ni du contenu. Au-delà de 80 % de la semaine consommés, le chef de projet le signale et propose de reporter les tickets lourds.

## Journal de calibrage (une ligne par ticket `agy`)
| date | ticket | exécutant | quota consommé | remarque |
|---|---|---|---|---|
| 04/12/2026 | 009 | agy `gemini-4-neon-high` | à relever (forfait Pro) | 1 ligne de `package.json` ; arrêt sur une commande non autorisée, sans notes ; fini par le chef de projet |
| 04/12/2026 | 008 | agy `gemini-4-neon-high` | à relever | conforme du premier coup, `npm test` lancé, notes remplies |
| 04/12/2026 | 007 | agy `gemini-4-neon-high` | à relever | conforme du premier coup (−48 lignes, 5 fichiers), notes remplies |
| 04/12/2026 | 018 | agy `gemini-4-neon-high` | à relever | 1 ligne de `package.json`, conforme du premier coup |
| 14/12/2026 | 019 | relais → `agy-neon` | réserve Gemini : 74 % → 61 % sur la semaine et 100 % → 49 % sur 5 h **pour les 5 tickets du sprint 002** (`agy usage` avant / après) | conforme du premier coup ; `agy-claude` sauté (réserve Claude/GPT à 0 %) |
| 14/12/2026 | 020 | relais → `agy-carbon` | (inclus ci-dessus) | conforme du premier coup (1er essai coupé par un redémarrage de Claude Code) |
| 14/12/2026 | 017 | relais → `agy-neon` | (inclus ci-dessus) | conforme du premier coup |
| 14/12/2026 | 107 | relais → `agy-carbon` | (inclus ci-dessus) | conforme du premier coup ; totaux exacts |
| 14/12/2026 | 102 | relais → `agy-carbon` | (inclus ci-dessus) | conforme, mais 3 critères d'observation cochés sans pouvoir les vérifier → règle ajoutée |
| 17/12/2026 | 601 | relais → Claude Code, `dev-moteur` sur Opus | environ 160 000 tokens (développement) + 86 000 (revue, Sonnet) | les deux réserves `agy` à 0 % ; validé sans réserve au premier passage |
| 17/12/2026 | 603 | chef de projet (recherche web) | environ 60 000 puis 74 000 tokens (deux revues, Sonnet) | document seul ; 6 réserves mineures corrigées en une fois |
| 17/12/2026 | 026 | relais → Claude Code, `redacteur` sur Sonnet | environ 27 000 tokens | 2 lignes du guide ; conforme du premier coup |
| 18/12/2026 | 602 | relais → Claude Code, `dev-front` sur Opus | environ 176 000 tokens (développement et correction) ; 2e passage : testeur environ 49 000, testeur UX environ 53 000 (Sonnet) ; 1ers passages non relevés | réserves `agy` toujours à 0 % ; UX MAJEUR au 1er passage, une boucle de correction, puis validé sans réserve |
| 18/12/2026 | audit UX | testeur-ux sur Sonnet (mode audit) | environ 169 000 tokens, 18 min | 12 captures, téléphone + PC ; 5 majeurs → idées 607 à 611 |
| 18/12/2026 | 608 | relais → Claude Code, `dev-front` sur Sonnet | environ 330 000 tokens (développement et 2 corrections) ; testeur environ 220 000 (3 revues), testeur UX environ 150 000 (2 passages), Sonnet | réserves `agy` à 0 % ; renvoyé une fois, puis 2e correction accordée par l'utilisateur après un MAJEUR UX ; validé sans réserve |
| 18/12/2026 | 024 | relais → Claude Code, `dev-front` sur Sonnet | environ 72 000 tokens ; testeur environ 55 000, testeur UX environ 46 000 (Sonnet) | conforme du premier coup |
| 18/12/2026 | 606 | relais → Claude Code, `dev-front` sur Sonnet | environ 56 000 tokens ; testeur environ 43 000, testeur UX environ 53 000 (Sonnet) | validé avec une réserve non bloquante, fusion décidée par l'utilisateur |
| 24/12/2026 | 101 | relais → Claude Code, `dev-front` sur Sonnet | environ 228 000 tokens (développement et 2 corrections) ; testeur environ 203 000 (3 revues), testeur UX environ 124 000 (2 passages), Sonnet | réserves `agy` à 0 % ; renvoyé une fois, puis 2e correction accordée par l'utilisateur après un MAJEUR UX ; validé sans réserve |
| 24/12/2026 | 111 | relais → Claude Code, `dev-front` sur Sonnet | environ 268 000 tokens (développement, élargissement et 3 corrections) ; testeur environ 212 000 (4 revues), testeur UX environ 107 000 (2 passages), Sonnet | réserves `agy` à 0 % ; spec de départ insuffisante (aperçu qui cache la carte) ; renvoyé deux fois et un MAJEUR UX, corrections accordées par l'utilisateur ; validé sans réserve |
| 24/12/2026 | 113 | relais → Claude Code, `dev-moteur` sur Sonnet | environ 103 000 tokens ; testeur environ 108 000, testeur UX environ 87 000 (Sonnet) | réserves `agy` à 0 % ; conforme du premier coup |
| 25/12/2026 | 108a | relais → `agy-carbon`, puis `redacteur` sur Opus (retouches et corrections) | réserve Gemini : 99 % → 91 % sur la semaine ; `redacteur` environ 80 000 tokens, testeur environ 165 000 (3 revues), Opus | `agy-claude` sauté (0 %) ; 12 étapes en 17 min, `npm test` vert ; renvoyé deux fois pour des erreurs factuelles (dont deux anciennes), dernière correction accordée par l'utilisateur ; validé sans réserve |
| 25/12/2026 | 118 | relais → `agy-neon`, puis `redacteur` sur Opus (corrections) | réserve Gemini : 91 % sur la semaine avant ; `redacteur` environ 44 000 tokens, testeur environ 133 000 à la 1re revue (Opus) | `agy-claude` sauté (0 %) ; renvoyé une fois (2 leurres), puis validé sans réserve |
| 25/12/2026 | 116 | relais → `agy-neon` | réserve Gemini : voir le 108b1 ; testeur sur Opus (tokens non relevés) | 1 ligne ; conforme du premier coup, validé sans réserve |
| 25/12/2026 | 108b1 | relais → `agy-carbon`, puis `redacteur` sur Opus (équilibrage et corrections) | `redacteur` environ 158 000 tokens (2 passages), testeur environ 154 000 à la 1re revue, 2e non relevée (Opus) | 48 % de bonnes réponses les plus courtes après `agy` → critère ajouté ; renvoyé une fois (réponses soufflées), puis validé sans réserve |
| 25/12/2026 | 105 | relais → `agy-carbon`, puis `dev-front` sur Opus (corrections) | `dev-front` environ 143 000 tokens ; testeur environ 141 000 et testeur UX environ 109 000 (2 passages chacun, Sonnet) | erreur de fait dans la spec → renvoyé une fois ; revue et UX regroupées avant la correction, puis validé sans réserve |
| 25/12/2026 | 112 | relais → Claude Code, `dev-front` sur Sonnet | environ 91 000 tokens ; testeur UX environ 64 000 (Sonnet), testeur non relevé | Gemini à 3 % sur 5 h ; conforme du premier coup, validé sans réserve |
| 25/12/2026 | 108b2 | relais → Claude Code, `redacteur` sur Opus | environ 210 000 tokens au premier passage ; testeur (Opus) environ 153 000 à la première revue | Gemini à 3 % sur 5 h ; renvoyé une fois (3 questions sur 187), puis validé sans réserve |
| 25/12/2026 | 108b3 | relais → Claude Code, `redacteur` sur Opus | environ 212 000 tokens avant la revue ; testeur (Opus) environ 162 000 à la première revue | Gemini à 3 % sur 5 h ; renvoyé une fois (3 questions sur 176), puis validé sans réserve |
| 25/12/2026 | 108b4 | relais → Claude Code, `redacteur` sur Opus | environ 234 000 tokens au premier passage ; testeur (Opus) environ 168 000 à la première revue | Gemini à 3 % sur 5 h ; renvoyé une fois (4 questions sur 183), puis validé sans réserve |
| 26/12/2026 | 108b5 | relais → Claude Code, `redacteur` sur Opus | environ 223 000 tokens au premier passage ; testeur (Opus) environ 155 000 à la première revue | Gemini à 3 % sur 5 h (67 % sur la semaine) ; renvoyé une fois (10 questions sur 175), puis validé sans réserve |
| 26/12/2026 | 027 | relais → `agy-neon` | réserve Gemini : 67 % → 53 % sur la semaine **pour les 6 tickets du relais de ce sprint** ; testeur environ 39 000 (Sonnet) | conforme du premier coup, validé sans réserve |
| 26/12/2026 | 607 | relais → `agy-carbon`, puis `dev-front` sur Opus (corrections) | `dev-front` environ 150 000 tokens ; testeur environ 173 000 et testeur UX environ 84 000 (Sonnet) | renvoyé une fois (paysage, 3 majeurs UX), puis validé sans réserve |
| 26/12/2026 | 028 | relais → `agy-neon` | testeur environ 31 000 (Sonnet) | 1 réglage ; conforme du premier coup |
| 26/12/2026 | 120 | relais → `agy-neon`, puis `dev-front` sur Sonnet (test e2e) | `dev-front` environ 52 000 tokens ; testeur environ 102 000, testeur UX environ 79 000 (Sonnet) | fichier de test oublié dans la spec ; validé sans réserve au premier passage |
| 26/12/2026 | 121 | relais → `agy-neon`, puis `redacteur` sur Opus (corrections) | `redacteur` environ 93 000 tokens, testeur environ 226 000 (2 revues, Opus) | renvoyé une fois (8 corrections), puis validé sans réserve |
| 27/12/2026 | 124 | relais → `agy-neon` | testeur environ 85 000 (Sonnet) | conforme du premier coup, validé sans réserve |
| 26/12/2026 | 108c1 | `redacteur` sur Opus, sans relais | environ 267 000 tokens ; testeur (Opus) environ 167 000, toutes revues comprises | renvoyé une fois, puis validé sans réserve |
| 26/12/2026 | 108c2 | `redacteur` sur Opus, sans relais | environ 277 000 tokens ; testeur (Opus) environ 136 000, toutes revues comprises | renvoyé une fois, puis validé sans réserve |
| 26/12/2026 | 108c3 | `redacteur` sur Opus, sans relais | environ 315 000 tokens ; testeur (Opus) environ 151 000, toutes revues comprises | renvoyé une fois, puis validé sans réserve |
| 26/12/2026 | 108c4 | `redacteur` sur Opus, sans relais | environ 332 000 tokens ; testeur (Opus) environ 145 000, toutes revues comprises | renvoyé une fois ; coupé une fois par la limite Claude de 5 h, repris sans perte, puis validé sans réserve |
| 27/12/2026 | 108c5 | `redacteur` sur Opus, sans relais | environ 279 000 tokens ; testeur (Opus) environ 181 000, toutes revues comprises | renvoyé deux fois (la 2e pour une ligne), reprise accordée par l’utilisateur, puis validé sans réserve |
| 27/12/2026 | 108c6 | `redacteur` sur Opus, sans relais | environ 225 000 tokens ; testeur (Opus) environ 166 000, toutes revues comprises | renvoyé une fois, puis validé sans réserve |
| 27/12/2026 | 108c7 | `redacteur` sur Opus, sans relais | environ 257 000 tokens ; testeur (Opus) environ 177 000, toutes revues comprises | renvoyé deux fois (la 2e pour un leurre), reprise accordée par l’utilisateur, puis validé sans réserve |
| 27/12/2026 | 108c8 | `redacteur` sur Opus, sans relais | environ 299 000 tokens ; testeur (Opus) environ 141 000, toutes revues comprises | renvoyé une fois, puis validé sans réserve |
| 28/12/2026 | 125a | relais → `agy-carbon`, puis `redacteur` sur Opus (retouches et corrections) | réserve Gemini : 53 % → 33 % sur la semaine **pour les 3 tickets du relais de ce sprint** ; `redacteur` environ 284 000 tokens, testeur (Opus) environ 211 000 | renvoyé une fois, puis validé sans réserve |
| 28/12/2026 | 125b | relais → `agy-carbon`, puis `redacteur` sur Opus (retouches et corrections) | `redacteur` environ 337 000 tokens ; testeur (Opus) environ 355 000, toutes revues comprises | renvoyé une fois, puis validé sans réserve |
| 28/12/2026 | 123 | relais → `agy-neon`, puis `redacteur` sur Opus (2 textes) | `redacteur` environ 52 000 tokens ; testeur (Opus) environ 117 000 | validé sans réserve du premier coup |
| 28/12/2026 | 108d1 | `redacteur` sur Opus, sans relais | environ 239 000 tokens ; testeur (Opus) environ 148 000, toutes revues comprises | renvoyé une fois, puis validé sans réserve |
| 28/12/2026 | 108d2 | `redacteur` sur Opus, sans relais | environ 255 000 tokens ; testeur (Opus) environ 132 000, toutes revues comprises | coupé une fois par la limite Claude de 5 h, repris sans perte ; renvoyé une fois, puis validé sans réserve |
| 28/12/2026 | 108d3 | `redacteur` sur Opus, sans relais | environ 234 000 tokens ; testeur (Opus) environ 171 000, toutes revues comprises | renvoyé une fois, puis validé sans réserve |
| 28/12/2026 | 108d4 | `redacteur` sur Opus, sans relais | environ 199 000 tokens ; testeur (Opus) environ 112 000 | validé sans réserve du premier coup |
| 28/12/2026 | 108e1 | `redacteur` sur Opus, sans relais | environ 208 000 tokens ; testeur (Opus) environ 129 000 | renvoyé une fois, puis validé sans réserve |
| 28/12/2026 | 108e2 | `redacteur` sur Opus, sans relais | environ 224 000 tokens ; testeur (Opus) environ 113 000 | validé sans réserve du premier coup |
| 28/12/2026 | 126 | relais → `agy-neon`, puis `redacteur` sur Opus (retouches et corrections) | réserve Gemini : 100 % → 99 % sur la semaine ; `redacteur` environ 62 000 tokens, testeur (Opus) environ 222 000 | `agy-claude` sauté (0 %) ; renvoyé une fois, puis validé sans réserve |
| 28/12/2026 | 108e3 | `redacteur` sur Opus, sans relais | environ 235 000 tokens ; testeur (Opus) environ 120 000 | renvoyé une fois, puis validé sans réserve |
| 29/12/2026 | 108e4 | `redacteur` sur Opus, sans relais | environ 241 000 tokens ; testeur (Opus) environ 128 000 | renvoyé une fois, puis validé sans réserve |
| 29/12/2026 | 108e5 | `redacteur` sur Opus, sans relais | environ 249 000 tokens ; testeur (Opus) environ 151 000 | renvoyé une fois, puis validé sans réserve |
