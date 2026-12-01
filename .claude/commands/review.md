---
description: Tester les tickets en review, puis résumer ce qui est prêt à fusionner et ce qui est renvoyé
argument-hint: "[id de ticket facultatif]"
---

Revue des tickets de HistoMap. Ticket ciblé (facultatif) : $ARGUMENTS

1. Liste les tickets de `backlog/` au statut `review` (ou seulement celui demandé). S'il n'y en a aucun, dis-le et arrête-toi.
2. `git status` doit être propre (hors `.DS_Store`). Sinon, demande à l'utilisateur.
3. Un ticket à la fois (même dossier de travail) : lance l'agent `testeur` avec le chemin du ticket, **quelle que soit la taille et quel que soit l'exécutant** (S, M, L, `agy` compris : aucune exception) ; sur Opus (`model: opus`) pour un ticket de contenu. Le testeur ne commite pas : une fois son verdict écrit, commite toi-même la modification du ticket sur `ticket/<id>` (`git branch --show-current` d'abord ; message `ticket NNN : revue`), puis reviens sur `main`.
4. Après chaque ticket, vérifie que tu es revenu sur `main` et que l'arbre est propre.
5. Résume :

   **Prêts à fusionner** (`done`) : `<id>` titre — tests — diff en une ligne
   **Renvoyés** (`ready`) : `<id>` titre — pourquoi — corrections demandées

6. Ne fusionne rien et ne pousse rien. Propose `git merge --no-ff ticket/<id>` pour chaque ticket `done` et attends l'accord de l'utilisateur, ticket par ticket.
