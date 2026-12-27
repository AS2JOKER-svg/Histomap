---
id: 124
titre: « À revoir » — une question disparue du jeu reste comptée et peut ouvrir une séance vide
statut: en-cours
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
- [ ] Séance dont la seule erreur est un `id` disparu : retour à « À revoir », la salle n'y est plus, aucun XP ni jour de séance compté.
- [ ] Séance avec un `id` disparu et de vraies erreurs : seules les vraies sont posées, jusqu'à 6 ; le disparu est retiré du stockage.
- [ ] Aucune vraie erreur ni aucun autre champ de la progression n'est perdu ; chapitre absent → rien n'est retiré.
- [ ] Le test e2e échoue sans le correctif de `ARevoirPage.jsx` (essai noté) et réussit avec.
- [ ] 6 parcours e2e (aucun de plus) ; `npm test` vert ; seuls les fichiers de la liste changent.

## Journal de relais
Dernier moteur : — | Heure : — | En cours : —
- [ ] Étape 1 : `front/src/lib/aventure.js` (fonction pure) et son test unitaire dans `front/scripts/test-aventure.mjs`
- [ ] Étape 2 : `front/src/store/progress.js` (action)
- [ ] Étape 3 : `front/src/pages/ARevoirPage.jsx`
- [ ] Étape 4 : `front/tests/e2e/parcours.spec.js`
- [ ] Étape 5 : `npm test`, Notes du développeur, statut `review`

## Notes du développeur
## Notes du testeur
