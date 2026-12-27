---
id: 124
titre: « À revoir » — une question disparue du jeu reste comptée et peut ouvrir une séance vide
statut: done
executant: dev-moteur
complexite: standard
ux: non
contenu: non
taille: S
phase: 1
fichiers: [front/src/lib/aventure.js, front/src/store/progress.js, front/src/pages/ARevoirPage.jsx, front/scripts/test-aventure.mjs, front/tests/e2e/parcours.spec.js]
---
## Contexte
Vu pendant le 121 (sprint 007, 26/12/2026) ; ajouté au sprint par l'utilisateur le 27/12/2026. Vérifié dans le code par le chef de projet.
- L'`id` d'une question générée depuis une carte `dates` contient l'année (`carte-chronologie-annee--400`). Retirer ou changer une date fait disparaître cet `id`. Premier cas : `chavin`, −400.
- L'`id` reste dans `quizzes[civId].failed`. `listeARevoir` (`aventure.js`), `aRevoirParSalle` (`profil.js`) et `depart` (`ARevoirPage.jsx`) le comptent, puis `Seance` l'écarte (`pool[id] && …`). S'il est seul, la phase est « questions » avec 0 question : écran vide, il ne reste que « Quitter la séance ».
- `Seance` coupe la liste à 6 (`REVISION.parSeance`) **avant** d'écarter les `id` disparus : ils prennent la place de vraies questions.
- `terminerARevoir` ne retire que les questions réussies : l'`id` disparu reste compté jusqu'à la prochaine épreuve de la salle. Même mécanisme pour `chapters[civId].toReview` (cartes).

## Spec
Le chapitre n'est chargé qu'à l'ouverture de la séance : c'est là qu'on nettoie.
1. `front/src/lib/aventure.js`, section « À revoir » : fonction pure exportée `sansErreursDisparues({ chapters, quizzes }, civId, idsCartes, idsQuestions)` → `{ chapters, quizzes }` où `chapters[civId].toReview` et `quizzes[civId].failed` ne gardent que les `id` connus, dans le même ordre. Aucun autre champ (étoiles, `best`, `attempts`, `asked`, `history`, `current`, dates…) ni aucune autre salle ne change. Rien à retirer → les **mêmes objets** sont rendus. Une liste d'`id` connus vide ou absente veut dire « inconnu » : on ne retire rien de la liste correspondante (jamais tout effacer parce qu'un chapitre manque).
2. `front/src/store/progress.js` : action `oublierErreursDisparues(civId, idsCartes, idsQuestions)` qui applique cette fonction ; pas d'écriture si rien ne change ; ni XP, ni série, ni `aRevoirJour`. La forme de `histomap_progress` ne change pas : pas de nouvelle `VERSION`.
3. `front/src/pages/ARevoirPage.jsx`, `Seance` :
   - écarter les `id` absents (cartes : `chapterCards(refCiv)` ; questions : `questionPool(refCiv)`) **avant** de couper à 6 ;
   - à l'ouverture (dans un effet), appeler `oublierErreursDisparues` avec tous les `id` connus ;
   - s'il ne reste ni carte ni question : `<Navigate to="/profil/a-revoir" replace />`, comme aujourd'hui quand il n'y a rien à revoir. Pas de séance terminée, pas d'XP. Le nettoyage doit avoir lieu dans ce cas aussi.
   - la séance ne change pas pendant qu'on joue (liste figée au début) ; règles des hooks respectées (aucun hook après un retour anticipé).
4. Tests :
   - unitaire (`test-aventure.mjs`, à côté du test « À revoir » due) : un test de `sansErreursDisparues` sur le vrai chapitre `chavin` avec `carte-chronologie-annee--400` et des `id` réels (`reservoirSalle`, niveaux 1 et 2) : seul le disparu part, les autres champs et salles sont intacts, mêmes objets si rien à retirer, listes connues vides → rien retiré ;
   - e2e : **dans le parcours existant** qui passe par `revoirLaCarteAuClavier` (pas de nouveau parcours), une vérification courte : `failed` d'une salle ne contient qu'un `id` inventé → ouvrir `#/aventure/a-revoir/<salle>` mène à `#/profil/a-revoir`, « Rien à revoir pour l’instant. » visible, et `failed` est vide dans `localStorage`. La suite du parcours reste identique.

Hors périmètre : les compteurs (carte du parcours, Profil) avant la première ouverture de la séance, qui ne peuvent pas connaître les questions sans charger le chapitre ; `reprise.js` ; les règles d'XP et de déclenchement de la bulle ; textes et apparence.

## Critères d'acceptation
- [x] Séance dont la seule erreur est un `id` disparu : retour à « À revoir », la salle n'y est plus, aucun XP ni jour de séance compté.
- [x] Séance avec un `id` disparu et de vraies erreurs : seules les vraies sont posées, jusqu'à 6 ; le disparu est retiré du stockage.
- [x] Aucune vraie erreur ni aucun autre champ de la progression n'est perdu ; chapitre absent → rien n'est retiré.
- [x] Le test e2e échoue sans le correctif de `ARevoirPage.jsx` (essai noté) et réussit avec.
- [x] 6 parcours e2e (aucun de plus) ; `npm test` vert ; seuls les fichiers de la liste changent.

## Journal de relais
Dernier moteur : agy-neon | Heure : 09:54 | En cours : terminé
- [x] Étape 1 : `front/src/lib/aventure.js` (fonction pure) et son test unitaire dans `front/scripts/test-aventure.mjs`
- [x] Étape 2 : `front/src/store/progress.js` (action)
- [x] Étape 3 : `front/src/pages/ARevoirPage.jsx`
- [x] Étape 4 : `front/tests/e2e/parcours.spec.js`
- [x] Étape 5 : `npm test`, Notes du développeur, statut `review`

## Notes du développeur
- **Moteur** : `agy-neon` a réalisé les étapes 1 à 5.
- **Fichiers touchés** :
  - `front/src/lib/aventure.js` : ajout de `sansErreursDisparues({ chapters, quizzes }, civId, idsCartes, idsQuestions)` (et helpers internes `ensembleConnu`, `filtrerErreurs`) dans la section « À revoir ». Préserve l'ordre et tous les autres champs/salles, renvoie les mêmes objets si rien ne change, ne retire rien si une liste d'`id` connus est vide ou absente.
  - `front/src/store/progress.js` : ajout de l'action `oublierErreursDisparues(civId, idsCartes, idsQuestions)` sans écriture (ni `set`) si rien ne change, sans XP, sans série, sans `aRevoirJour`, sans changement de `VERSION` (reste `5`).
  - `front/src/pages/ARevoirPage.jsx` : dans `Seance`, filtrage des `id` absents (`chapterCards(refCiv)` et `questionPool(refCiv)`) avant la coupe à `REVISION.parSeance` (6), liste figée via `useState`, nettoyage via `useEffect` appelant `oublierErreursDisparues` avec tous les `id` connus même si la séance est vide, et retour anticipé `<Navigate to="/profil/a-revoir" replace />` après tous les hooks si `vide`.
  - `front/scripts/test-aventure.mjs` : test unitaire de `sansErreursDisparues` sur `HANDWRITTEN.chavin` (`reservoirSalle` niveaux 1 et 2, `carte-chronologie-annee--400` absente).
  - `front/tests/e2e/parcours.spec.js` : ajout de `aRevoirQuestionDisparue` dans le parcours existant qui appelle `revoirLaCarteAuClavier` (sans nouveau parcours : toujours 6 tests e2e).
- **Commandes lancées et résultats exacts** :
  1. `npm run test:cible` (après étape 1) : `eslint` 0 erreur (19 warnings préexistants) ; `test-aventure.mjs` : 100 tests réussis.
  2. `npm run test:cible` (après étapes 2 et 4, **sans** le correctif de `ARevoirPage.jsx`) : `eslint` 0 erreur ; `validate` + 100 tests unitaires OK ; `playwright test` : **1 failed / 5 passed** (`tests/e2e/parcours.spec.js:171` bloqué sur `#/aventure/a-revoir/hominides-est` au lieu de `#/profil/a-revoir` à `aRevoirQuestionDisparue`).
  3. `npm test` (après étape 3, complet depuis la racine) : `eslint .` 0 erreur (19 warnings préexistants, 0 dans les fichiers touchés) ; `validate-content.mjs` + `validate-revision.mjs` OK ; `test-aventure.mjs` : **100 tests réussis** ; `vite build` OK (8,15 s) ; `playwright test` : **6 passed** (30,1 s).
- **Points d'attention / reste à vérifier** :
  - Critère 2 laissé non coché : le cas mixte (« `id` disparu + vraies erreurs, jusqu'à 6 posées, disparu retiré du stockage ») est couvert côté logique pure par le test unitaire et visible dans `ARevoirPage.jsx` (`filter` avant `slice(0, REVISION.parSeance)` + `useEffect`), mais n'a pas été exécuté dans un scénario navigateur dédié (à vérifier par le testeur si souhaité).
  - Vérification `git diff main --stat` laissée à `relais.sh` / Claude Code (opérations git non autorisées dans ce relais).
### Vérifications du chef de projet (27/12/2026)
- Suite complète relancée (mêmes étapes que `npm test`) : code 0, 100 tests unitaires, 6 e2e.
- Séances jouées dans un navigateur sans fenêtre, sur le build, salle `chavin`, `id` disparu réel (`carte-chronologie-annee--400`), 0 erreur de console :
  - disparu seul → `#/profil/a-revoir`, `failed` vide, XP 0, `aRevoirJour` nul, défilement de la page non bloqué ;
  - disparu en tête + 7 vraies → « question 1 / 6 », 6 vraies jouées, le disparu retiré ; la réussie sort, les 6 autres (dont la 7e, non posée) restent ; +20 XP ;
  - carte disparue + 1 vraie carte, question disparue → « carte 1 / 1 », seule la vraie reste ;
  - témoin (2 vraies) → 2 questions, aucun retrait à l'ouverture.
  - `attempts`, `best`, `asked`, `history`, `lastAt` identiques avant et après.

## Notes du testeur

### Verdict du 2026-12-27 : VALIDÉ
- Tests : `BROWSER=none bash verif.sh` (mêmes étapes que `npm test`) → code 0, 43 s : lint 0 erreur / 19 warnings, validateurs 0, 100 tests unitaires réussis, build OK, e2e 6 passed. `npm run data` non requis (aucun contenu modifié).
- Critères :
  - Seul `id` disparu : ✅ (navigateur, ouverture par un tap depuis Profil : liste, salle absente, `failed` et `toReview` vidés, XP 0 → 0, `aRevoirJour` nul, `days` inchangé, défilement non bloqué, retour arrière sans boucle).
  - Disparu + vraies erreurs : ✅ (disparue + 7 cartes, disparue + 7 questions : « carte 1 / 6 » puis « question 1 / 6 », 6 jouées, disparus retirés, la 7e carte et la 7e question restent, +20 XP).
  - Rien de vrai perdu : ✅ (214 salles : 5 872 `id` de questions de `reservoirSalle` / `questionPool` niveaux 1 et 1+2, 3 497 `id` de cartes dont `cover`, `lineage` (91 salles), `recap` : tous reconnus, 0 retrait ; chapitre absent → `questionPool` vide → rien retiré (test unitaire) ; autres champs et salles intacts).
  - e2e sans le correctif : ✅ (copie hors dépôt avec `ARevoirPage.jsx` de `main` : 1 failed / 5 passed, bloqué sur `#/aventure/a-revoir/hominides-est` ; avec le correctif : 6 passed).
  - 6 parcours, suite verte, fichiers de la liste seulement : ✅.
- Diff : conforme (5 fichiers de la liste + le ticket ; aucun `.env` ; aucun test supprimé ni affaibli ; pas de changement de `VERSION`, justifié : forme inchangée). Liste de séance figée, hooks avant le retour anticipé.
- Relecture factuelle (contenu) : sans objet.
- Remarques non bloquantes :
  - `findCivilization` rend un objet neuf à chaque rendu : `byId` / `pool` sont recalculés et l'effet de nettoyage rejoué quand le store change ; sans effet (aucune écriture, liste figée).
  - Cas théorique, non reproduit : un appareil resté sur un ancien contenu qui reçoit par lien de reprise un `id` plus récent le retirerait localement à l'ouverture de la séance (conforme à la spec ; l'appareil d'origine le garde).
