---
description: Exécuter un ticket de bout en bout — branche, développement par relais (scripts/relais.sh : agy Opus → agy Gemini → agent Claude Code), testeur, testeur UX si interface, une correction au plus, fusion si done sans réserve, compte rendu
argument-hint: "<id du ticket>"
---

Exécute le ticket $ARGUMENTS de HistoMap (procédure utilisée par `/sprint`, ou seule).

1. **Préparation** : sur `main`, `git status` propre (hors `.DS_Store`), aucune fusion en cours. Le ticket est `ready` et ses « À faire après » sont fusionnés. `git checkout -b ticket/<id> main`, ticket en `en-cours`.
2. **Développement par relais** (règles : `CLAUDE.md`, « Développement par relais » et « Règles de relais ») :
   - Le ticket a `executant` (rôle : `dev-moteur`, `dev-front`, `redacteur`), `complexite` (`standard` ou `haute`) et un « Journal de relais » découpé en étapes courtes ; sinon complète-le d'abord (sur `main`, avant de créer la branche).
   - Depuis la racine, sur `ticket/<id>`, en arrière-plan : `scripts/relais.sh <id>` (sorties d'`agy` dans `.relais/`). Selon la dernière ligne et le code de sortie :
     - `FIN:<moteur>` (0) : un moteur `agy` a rendu la main. Vérifie le Journal de relais (toutes les cases cochées ? sinon relance `scripts/relais.sh <id>` une fois, puis demande) et les lignes `HORS_PERIMETRE` éventuelles.
     - `FALLBACK_CLAUDE:<sonnet|opus>` (10) : lance l'agent du rôle (`dev-moteur`, `dev-front` ou `redacteur`) avec `model: <sonnet|opus>`, le chemin du ticket et ce rappel : reprendre à la première case non cochée du Journal de relais, diff depuis le dernier commit `wip`, fichiers autorisés, `npm test` vert (et `npm run data` à 0 erreur, 0 alerte pour du contenu), Notes du développeur, commit `ticket <id> : <titre>`, compte rendu court.
     - `STOP_QUOTA_CLAUDE_85` (11) : arrête-toi, dis-le à l'utilisateur (réserve de 15 % pour piloter et tester).
     - `CONFIRM_QUOTA_CLAUDE` (12) : demande à l'utilisateur s'il reste au moins 15 % sur sa fenêtre de 5 h avant de lancer l'agent Claude Code.
     - Code 2 ou 3 : ticket ou dépôt à corriger (message explicite), rien n'a été lancé.
   - `inline` : donne à l'utilisateur fichier, zone et instruction ; attends qu'il ait fini, puis commite pour lui sur la branche (pas de relais).
   - **Après le développement, quel que soit le moteur** : `git branch --show-current`, `git log --oneline main..` (commits `wip` gardés), `git diff main...ticket/<id> --name-only` (dans la liste du ticket ?), relis le diff utile et le code, relance toi-même `npm test` (et `npm run data`, et les commandes des critères : `grep`, rapports), complète les Notes du développeur si besoin (en disant quel moteur a fait quoi), commite `ticket <id> : <titre>`, ticket en `review`.
   - Si un moteur a été mis en pause pendant le ticket (`PAUSE:` dans la sortie, ou `scripts/relais.sh --status`) : **demande à l'utilisateur, dans le compte rendu, à quelle heure réactiver** `agy-claude` / `agy-neon` / `agy-carbon` (puis `--pause <moteur> <date>` ou `--resume <moteur>`).
3. **Revue** : lance l'agent `testeur` avec le chemin du ticket (il relance tout, vérifie chaque critère, écrit son verdict, ne commite pas). **Ticket de contenu** (redacteur, ou `agy` sur du contenu) : lance-le avec `model: opus`, il fait aussi la relecture factuelle séparée. Si le ticket touche l'interface, lance ensuite `testeur-ux` en mode ticket (écrans modifiés seulement, 6 captures au plus). Commite les notes et le rapport UX sur `ticket/<id>` (`ticket <id> : revue`).
4. **Correction** (une seule fois) : si le testeur renvoie le ticket (`ready`) ou si le testeur UX signale un point bloquant ou majeur lié au ticket, renvoie les corrections exactes au même agent (`SendMessage` pour garder son contexte ; sinon nouvel agent avec les Notes du testeur), puis refais l'étape 3. Deuxième renvoi : **arrête-toi** et explique à l'utilisateur.
5. **Fusion** (si `done` sans réserve : tous les critères cochés, tests relancés, aucun doute exprimé) :
   `git checkout main` → `git merge --no-ff --no-commit ticket/<id>` → (`npm --prefix front ci` si `front/package-lock.json` a changé) → si `git diff --cached --quiet ticket/<id> -- . ':(exclude)backlog' ':(exclude)docs'` réussit, le code fusionné est celui que le testeur a testé : pas de relance (le noter) ; sinon `npm test` (et `npm run data` si du contenu a changé) sur le résultat → vert : `git commit -m "Fusion de ticket/<id> : <titre>"` ; rouge : `git merge --abort` et arrêt. Ne pousse jamais.
   Les remarques non bloquantes du testeur deviennent des tickets `idee` (créés par toi dans `backlog/`, commités sur `main`).
6. **Compte rendu** (8 lignes au plus) : ticket, rôle et moteurs du relais (+ pauses à réactiver) / ce qui a changé / tests (commande → résultat, relancés par toi) / verdict testeur (+ UX) / corrections éventuelles / commit de fusion / réserves et idées créées / suite. Ajoute-le à `backlog/sprints/sprint-<NNN>.md` s'il existe.
