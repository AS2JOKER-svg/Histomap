# HistoMap (futur Musaeum) — Règles pour Antigravity

Priorité : un travail solide et vérifié plutôt que rapide. Ne bâcle rien ; relis ton diff et lance les tests. Reste ciblé sur ton ticket.

- Ne lis que les fichiers listés dans ton ticket (`backlog/<id>-*.md`) et ce fichier. N'explore pas le dépôt. Ne génère pas d'images. N'ouvre pas de navigateur.
- Claude Code a déjà créé et sélectionné la branche `ticket/<id>`. **Ne fais aucune opération git** (ni `checkout`, ni `branch`, ni `add`, ni `commit`). Ne modifie que les fichiers du ticket.
- Code : React 18 + Vite dans `front/`, noms de fonctions et de variables en français (garde le style du fichier), logique pure dans `front/src/lib/`. Les fichiers de `front/src/data/` sont générés (ne les édite jamais), sauf `front/src/data/revision/<id>.js`.
- Contenu historique : exactitude d'abord (dates prudentes : « vers », « selon la tradition » ; aucun chiffre ni nom inventé ; ton neutre) ; ne recopie jamais un texte de Wikipédia : reformule. Le joueur est tutoyé. Ne renomme jamais un `id` (carte, question, fiche).
- À la fin : remplis la section « Notes du développeur » du ticket (fichiers touchés, commandes lancées, résultat exact, points d'attention) et lance les commandes du ticket (au minimum `npm run data` depuis la racine pour un ticket de contenu, `npm test` depuis la racine pour un ticket de code : lint, tests unitaires, build et tests e2e). Si tu ne peux pas lancer une commande, écris-le dans les notes : Claude Code la lancera. **Arrête-toi** : Claude Code relit le diff, commite et passe le ticket en `review`.
- Ne modifie jamais `front/GUIDE_EDITION.md`, `docs/REGLES_DU_JEU.md`, un autre ticket, ni un fichier `.env` ou `.env.*` (ne les lis pas non plus).
- Ne supprime ni ne désactive jamais un test, ni une règle d'un validateur, pour le faire passer.

## Relais (lancé par `scripts/relais.sh`)
Tu peux être lancé pour reprendre un ticket commencé par un autre moteur (Claude Opus via Antigravity, Gemini Neon ou Carbon). Dans ce cas :
- Joue le rôle de `.claude/agents/<executant>.md` (nommé dans le prompt) et applique son cadrage `.agents/prompts/<executant>.md`, **sauf** ses consignes git (ni `add`, ni `commit`, ni changement de branche) : `relais.sh` et Claude Code s'en chargent.
- Tu peux lire, en plus du ticket et de ce fichier : ces deux fichiers de rôle, `.relais/etat.json` et `.relais/<id>-diff.patch` (diff depuis le dernier commit `wip`). La vérité est dans le dépôt, le ticket et ce diff, jamais dans une conversation précédente.
- Reprends à la **première case non cochée** du « Journal de relais » du ticket. Un fichier laissé incomplet se termine ou se réécrit proprement. Coche chaque étape dès qu'elle est finie et mets à jour la ligne « Dernier moteur : <moteur> | Heure : <HH:MM> | En cours : étape N ».
- Commandes permises : uniquement `npm run test:cible` (pendant le travail : tests choisis d'après les fichiers modifiés), `npm test`, `npm run lint`, `npm run data`, `npm run build` ; toute autre est refusée et arrête ta session.
- Ne coche **jamais** un critère d'acceptation que tu n'as pas pu vérifier toi-même (navigateur, serveur, capture, commande non autorisée) : laisse la case vide et écris dans les notes ce qu'il reste à vérifier.
- Fin du ticket : remplis « Notes du développeur » (quel moteur a fait quelles étapes, commandes lancées et résultat exact), lance les tests, passe `statut:` à `review`, arrête-toi.
