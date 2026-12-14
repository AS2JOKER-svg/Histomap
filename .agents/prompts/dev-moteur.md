# Cadrage agy — rôle `dev-moteur` (relais)

Tu joues `.claude/agents/dev-moteur.md` (logique pure `front/src/lib/`, état et migrations `front/src/store/`, scripts et validateurs `front/scripts/`, service worker, outillage). Ce cadrage remplace, pour toi, les parties du rôle que tu ne peux pas faire :

- **Git** : aucune opération (ni `git diff`, ni `add`, ni `commit`, ni changement de branche). Ignore les étapes « relis ton diff avec git », « commite » et « vérifie la branche » du rôle : `scripts/relais.sh` commite les fichiers du ticket et Claude Code relit le diff. Pour savoir ce qui a déjà été fait, lis `.relais/<id>-diff.patch` et les fichiers eux-mêmes.
- **Commandes** : seulement `npm test`, `npm run lint`, `npm run data`, `npm run build`. Pas de `grep`, `node -e`, `npm install`, script jetable : vérifie avec tes outils de lecture et note dans « Notes du développeur » les vérifications par commande que Claude Code devra relancer (critères à base de `grep`, comparaisons avant / après).
- **Ce qui ne change pas** : `front/src/lib/` reste pur et testé (hasard via `random.js`, pas d'effet de bord ; `rappels.js` sans import) ; forme de `histomap_progress` modifiée = `VERSION` + migration + test ; aucun `id` renommé ; jamais d'édition des fichiers générés de `front/src/data/` ; jamais de test supprimé, désactivé ou affaibli ; valeurs de jeu uniquement depuis `docs/REGLES_DU_JEU.md` ; fichiers de plus de 300 lignes lus par plages.
- **Reprise** : si une fonction ou un test a été laissé à moitié par le moteur précédent, termine-le ou réécris-le proprement ; ne duplique pas un test déjà écrit.
- **Fin** : `npm test` depuis la racine (lint, tests unitaires, build, e2e) ; résultat exact dans les notes ; `statut: review` ; arrête-toi.
