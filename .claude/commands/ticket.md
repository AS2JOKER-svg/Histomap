---
description: Exécuter un ticket de bout en bout — branche, agent (dev-moteur, dev-front, redacteur ou agy), testeur, testeur UX si interface, une correction au plus, fusion si done sans réserve, compte rendu
argument-hint: "<id du ticket>"
---

Exécute le ticket $ARGUMENTS de HistoMap (procédure utilisée par `/sprint`, ou seule).

1. **Préparation** : sur `main`, `git status` propre (hors `.DS_Store`), aucune fusion en cours. Le ticket est `ready` et ses « À faire après » sont fusionnés. `git checkout -b ticket/<id> main`, ticket en `en-cours`.
2. **Développement** selon `executant` :
   - `dev-moteur` / `dev-front` / `redacteur` : lance l'agent avec le chemin du ticket et ce rappel : branche déjà créée, fichiers autorisés, `npm test` vert (et `npm run data` à 0 erreur, 0 alerte pour du contenu), Notes du développeur, commit `ticket <id> : <titre>`, compte rendu court.
   - `agy` : depuis la racine, en arrière-plan (pas de `timeout`, absent sur macOS) :
     `~/.local/bin/agy --model <modèle du ticket> --mode accept-edits --settings .agents/agy-settings.json --print-timeout 30m -p "Lis GEMINI.md puis backlog/<id>-<titre>.md. Fais uniquement ce ticket (seulement les fichiers de son champ fichiers, plus ses Notes du développeur et son statut, à passer en review). Tu ne peux lancer QUE ces commandes : npm test, npm run lint, npm run data, npm run build (toute autre commande — grep, node, git, npm install — est refusée et arrête ta session : vérifie avec tes outils de lecture). Lance npm test à la fin, note le résultat, puis arrête-toi. Ne fais aucune opération git."`
     (Sprint 001 : sans cette liste explicite, `agy` a lancé une commande non autorisée et s'est arrêté sans notes.) Le chef de projet relance ensuite lui-même les `grep` et autres commandes des critères.
     À la fin : relis le diff et le code, relance toi-même les tests, complète les Notes du développeur si besoin (en disant qui a fait quoi), commite `ticket <id> : <titre>`, ticket en `review`. Si `agy` échoue, propose le modèle de repli du ticket, ou donne à l'utilisateur la ligne à coller dans Antigravity.
   - `inline` : donne à l'utilisateur fichier, zone et instruction ; attends qu'il ait fini, puis commite pour lui sur la branche.
   - Vérifie toi-même après le dev : `git branch --show-current`, `git diff main...ticket/<id> --name-only` (dans la liste du ticket ?), tests verts.
3. **Revue** : lance l'agent `testeur` avec le chemin du ticket (il relance tout, vérifie chaque critère, écrit son verdict, ne commite pas). **Ticket de contenu** (redacteur, ou `agy` sur du contenu) : lance-le avec `model: opus`, il fait aussi la relecture factuelle séparée. Si le ticket touche l'interface, lance ensuite `testeur-ux` en mode ticket (écrans modifiés seulement, 6 captures au plus). Commite les notes et le rapport UX sur `ticket/<id>` (`ticket <id> : revue`).
4. **Correction** (une seule fois) : si le testeur renvoie le ticket (`ready`) ou si le testeur UX signale un point bloquant ou majeur lié au ticket, renvoie les corrections exactes au même agent (`SendMessage` pour garder son contexte ; sinon nouvel agent avec les Notes du testeur), puis refais l'étape 3. Deuxième renvoi : **arrête-toi** et explique à l'utilisateur.
5. **Fusion** (si `done` sans réserve : tous les critères cochés, tests relancés, aucun doute exprimé) :
   `git checkout main` → `git merge --no-ff --no-commit ticket/<id>` → (`npm --prefix front ci` si `front/package-lock.json` a changé) → `npm test` (et `npm run data` si du contenu a changé) sur le résultat → vert : `git commit -m "Fusion de ticket/<id> : <titre>"` ; rouge : `git merge --abort` et arrêt. Ne pousse jamais.
   Les remarques non bloquantes du testeur deviennent des tickets `idee` (créés par toi dans `backlog/`, commités sur `main`).
6. **Compte rendu** (8 lignes au plus) : ticket et exécutant / ce qui a changé / tests (commande → résultat, relancés par toi) / verdict testeur (+ UX) / corrections éventuelles / commit de fusion / réserves et idées créées / suite. Ajoute-le à `backlog/sprints/sprint-<NNN>.md` s'il existe.
