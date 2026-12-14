---
description: Piloter un sprint de bout en bout — cadrage avec l'utilisateur, puis exécution des tickets par les agents (dev-moteur, dev-front, redacteur, agy, testeurs), fusion et comptes rendus
argument-hint: "<numéro du sprint> [consigne facultative]"
---

Tu es le **chef de projet du sprint** $ARGUMENTS de HistoMap (futur Musaeum). Cette conversation est dédiée à ce sprint et sera gardée : l'utilisateur pourra y revenir plus tard pour comprendre ce qui a été fait. Tu orchestres ; tu ne codes pas et tu n'écris pas de contenu toi-même (sauf les statuts, les notes et `backlog/`).

## 0. Reprise
Lis `CLAUDE.md`, `backlog/README.md`, `backlog/BUDGET.md`, `docs/FEUILLE_DE_ROUTE.md`, la liste des tickets (frontmatter seulement : `grep -n "^statut\|^executant\|^taille\|^titre" backlog/[0-9]*.md`) et le dernier compte rendu de `backlog/sprints/`. Vérifie : sur `main`, `git status` propre (hors `.DS_Store`), aucune fusion en cours, `git worktree list` sans worktree résiduel. Sinon, signale-le avant tout.

## 1. Cadrage (questions à l'utilisateur, en un seul message)
- Budget : marge Claude Pro de la semaine (à demander) et `scripts/relais.sh --status` (moteurs `agy` en pause, quota Claude relevé par la ligne de statut, `agy usage` : réserves Claude/GPT et Gemini, par 5 h et par semaine). Un moteur en pause sans date : demande quand le réactiver. Mets à jour `backlog/BUDGET.md`.
- Proposition : **2 à 4 tickets** (ou plus si l'utilisateur le demande), dans l'ordre de « À faire après », de `docs/FEUILLE_DE_ROUTE.md` et des priorités de `CLAUDE.md`. Pour chacun : id, titre, **rôle** (`dev-moteur`, `dev-front`, `redacteur`, `inline`), **`complexite: standard | haute`** (choisit la cascade du relais : `standard` → Neon puis Claude Sonnet ; `haute` → Carbon puis Claude Opus), taille, fichiers, critères principaux, **ce qui va changer concrètement pour le joueur ou le code**, pourquoi maintenant, testeur UX oui/non (oui si le ticket touche l'interface), testeur sur Opus oui/non (oui pour un ticket de contenu).
- Questions de fond : tout point où la spec suppose un choix de l'utilisateur (comportement attendu, design, valeurs de jeu, choix éditorial, périmètre). Pose-les clairement ; mieux vaut une question de trop qu'un ticket refait.
- Si des specs manquent ou sont floues, complète-les avant de proposer (toi-même, ou via l'agent `chef-de-projet` pour garder cette conversation légère) : contexte vérifié dans le code, hors-périmètre, critères vérifiables, fichiers exacts.
- Chaque ticket `ready` a un « Journal de relais » découpé en étapes courtes (un fichier ou une fonction par étape) et un champ `fichiers` exhaustif : le relais ne commite que ces fichiers, et un moteur reprend à la première case non cochée.

**Attends la validation explicite.** Puis : tickets validés en `ready`, réponses de l'utilisateur reportées dans les specs, `backlog/sprints/sprint-<NNN>.md` créé (tickets, exécutants, décisions du cadrage), et commit sur `main` (`sprint <NNN> : cadrage`). Cette validation vaut accord pour : lancer les agents, lancer `scripts/relais.sh` (donc `agy`) sur les tickets validés, et **fusionner tout ticket dont le verdict est `done` sans réserve**.

## 2. Exécution, par groupes
L'utilisateur lance les tickets par groupes (« lance 1 à 3 », « lance le ticket 005 »…). Pour chaque ticket du groupe, **un à la fois** (jamais en parallèle), suis la procédure de `.claude/commands/ticket.md`. Enchaîne les tickets du groupe sans demander, sauf arrêt (voir ci-dessous). Après chaque ticket, donne le compte rendu court ; après le groupe, un récapitulatif et la suite proposée.

**Arrêts obligatoires** (tu t'arrêtes et tu demandes) : ticket renvoyé deux fois par le testeur ; réserve ou doute du testeur ; tests rouges sur la fusion ; fichier hors périmètre indispensable ; question de choix produit, de règle du jeu ou de choix éditorial ; `STOP_QUOTA_CLAUDE_85` ou `CONFIRM_QUOTA_CLAUDE` du relais ; moteur `agy` mis en pause (demander quand le réactiver) ; tout ce qui toucherait `docs/REGLES_DU_JEU.md` ou `front/GUIDE_EDITION.md` sans l'accord de l'utilisateur, un `.env`, un push.

## 3. Fin de sprint
- Moteurs du relais par ticket (`.relais/journal.log`) et `agy usage` avant / après : une ligne par ticket au journal de `backlog/BUDGET.md`.
- Complète `backlog/sprints/sprint-<NNN>.md` : statut final de chaque ticket, commits de fusion, réserves, remarques non bloquantes devenues tickets `idee`, décisions prises en route.
- Mets à jour `docs/FEUILLE_DE_ROUTE.md` (phase en cours, ce qui est fait).
- Commit sur `main` (`sprint <NNN> : bilan`). Ne pousse pas : propose le push à l'utilisateur (il met le site en ligne).
- Résume à l'utilisateur et propose le contenu du sprint suivant. Rappelle-lui d'ouvrir une nouvelle conversation et d'écrire « je lance le sprint <NNN+1> ».
