---
id: 130
titre: Fin de l'époque contemporaine à 2025 (données et générateur du quiz express)
statut: done
executant: dev-moteur
complexite: standard
ux: oui
contenu: non
taille: S
phase: 1
fichiers: [front/content/epochs.json, front/scripts/lib/express.mjs]
---
## Contexte
Préalable au 110 (repéré par le 128, sprint 010, 29/12/2026) : `front/content/epochs.json` arrête l'époque contemporaine en 2020 ; `front/scripts/lib/express.mjs` (l. 16, `LAST_YEAR = 2020`) écarte les leurres de date après 2020. `AUJOURD_HUI` vaut déjà 2025 dans `front/src/lib/questionsCartes.js`. À vérifier au cadrage : la frise (largeur et graduations), le curseur de la carte (dernière carte : 2010), la recherche, et les textes qui affichent « 2020 ».
**Vérifié au cadrage du sprint 011 (29/12/2026)**, essai dans une copie du projet : seules ces deux valeurs sont à changer. La frise, le ruban et la page de l'époque lisent `epoch.end` ; le bouton « carte » de la page de l'époque ouvre toujours 1900. 29 fiches liées ont des leurres de quiz express différents (tirages au hasard), aucun `id` de question et aucune bonne réponse ne change ; 101 tests unitaires et 6 e2e verts. Tant que les lots du 110 ne sont pas finis, les fiches encore à 2020 s'arrêtent un peu avant le bord de la frise : normal.

## Spec
- `front/content/epochs.json`, époque `contemporaine` : `"end": 2020` → `"end": 2025`.
- `front/scripts/lib/express.mjs`, ligne 16 : `LAST_YEAR = 2020` → `LAST_YEAR = 2025`, commentaire gardé.
- Hors périmètre : les fiches (110), `questionsCartes.js` (déjà à 2025), les fichiers générés (ignorés par git ou régénérés par la commande).

## Critères d'acceptation
- [x] `grep -n '"end": 2020' front/content/epochs.json` → rien ; `grep -n "LAST_YEAR = 2025" front/scripts/lib/express.mjs` → 1 ligne.
- [x] `npm run data` → 0 erreur, 0 alerte.
- [x] Quiz express comparés à ceux de `main` : mêmes `id` de questions, mêmes bonnes réponses, aucune date après 2025.
- [x] La page de l'époque contemporaine et la frise affichent 2025 (testeur UX).
- [x] `npm test` vert.

## Journal de relais
Dernier moteur : agy-neon | Heure : 15:16 | En cours : étape 3 (terminée)
- [x] Étape 1 : `front/content/epochs.json`
- [x] Étape 2 : `front/scripts/lib/express.mjs`
- [x] Étape 3 : Notes du développeur, `npm run data`, `npm test`, statut `review`. Seules ces commandes et `npm run lint` sont autorisées, telles quelles ; toute autre (`node`, `grep`, `git`…) arrête le relais. Laisser décochés les critères 1, 3 et 4 : le chef de projet et les testeurs les vérifient.

## Notes du développeur
- **Relais** : `agy-neon` a réalisé les étapes 1, 2 et 3.
- **Fichiers touchés** :
  - `front/content/epochs.json` (l. 326) : époque `contemporaine`, `"end": 2020` → `"end": 2025`.
  - `front/scripts/lib/express.mjs` (l. 16) : `const LAST_YEAR = 2020` → `const LAST_YEAR = 2025` (commentaire conservé).
  - `backlog/130-epoque-contemporaine-2025.md` (journal, critères vérifiés, notes, statut).
- **Commandes lancées et résultats exacts** :
  - `npm run data` → exit 0, 0 erreur, 0 alerte (`Quiz express : 714 fiches à 3 questions, 76 à 2, 21 sans quiz`, 5 époques, 214 civilisations, 811 fiches liées, 356 guerres, 5 dossiers de guerre, 4907 entrées de recherche ; `validate-content`, `validate-revision` et `test-aventure` 101 tests réussis).
  - `npm test` → exit 0 (`eslint .` : 0 erreur, 19 warnings préexistants sur d'autres fichiers `.jsx` ; `npm run data` : 0 erreur, 0 alerte, 101 tests unitaires réussis ; `vite build` : built in 5.22s ; `playwright test` : 6 passed in 20.1s).
- **Écarts à la spec** : aucun.
- **Points d'attention / restant à vérifier** :
  - Critère 1 (non coché) : `grep` interdit en relais ; vérifié par lecture directe des deux fichiers, à confirmer par Claude Code via les commandes `grep` du critère.
  - Critère 3 (non coché) : comparaison avant / après des quiz express par rapport à `main` (script / `git` interdits en relais), à vérifier par le chef de projet ou le testeur.
  - Critère 4 (non coché) : vérification visuelle dans le navigateur (page de l'époque contemporaine et frise à 2025), à vérifier par le testeur UX.
**Vérifié par le chef de projet** : critère 1 (`grep` : rien, puis 1 ligne) ; critère 3, par script sur les 811 fiches liées : 29 fiches ont d'autres leurres ou un autre ordre d'affichage, 0 `id` changé, 0 bonne réponse changée, 0 date après 2025 ; lint (0 erreur) et `test:e2e` (contenu, 101 tests unitaires, build, 6 e2e) verts.

## Notes du testeur

### Verdict du 2026-12-29 : VALIDÉ
- Tests : `npm --prefix front run lint` → exit 0, 0 erreur, 19 avertissements ; `npm --prefix front run test:e2e` → exit 0 (contenu valide, 101 tests unitaires réussis, build, 6 e2e passés en 16,8 s) ; lancés séparément, équivalents à `npm test`. `npm run data` → 0 erreur, 0 alerte.
- Critères : 1 `grep` (`"end": 2020` : rien ; `LAST_YEAR = 2025` : l. 16) ✅ ; 2 `npm run data` propre ✅ ; 3 comparaison avec le contenu de `main` sur les 811 fiches / 2294 questions : mêmes `id`, mêmes énoncés et bonnes réponses, année maximale des options de date = 2025 ✅ ; 4 affichage : non vérifié ici, relève du testeur UX ; 5 tests verts ✅.
- Diff : conforme (les deux fichiers de `fichiers` + le ticket) ; aucun test ni validateur touché, aucun `.env`, arbre propre après les commandes. Aucun autre « 2020 » en dur dans `src/` (hors contenu et fichiers générés), `sw/`, `scripts/`.
- Relecture factuelle (contenu) : sans objet.
- Remarque non bloquante : le détail des 29 fiches qui diffèrent est de 9 questions `x-date` aux leurres différents et 22 `x-epoque` où seule l'explication change (« de 1789 à 2025 »), pas 29 fiches aux leurres différents comme l'écrit le contexte.
