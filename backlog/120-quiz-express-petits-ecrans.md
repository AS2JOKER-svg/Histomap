---
id: 120
titre: Quiz express sur petit téléphone — question suivante cachée sous l'en-tête, bouton masqué
statut: done
executant: dev-front
complexite: standard
ux: oui
contenu: non
taille: S
phase: 1
fichiers: [front/src/components/quiz/ExpressQuiz.jsx, front/src/components/quiz/QuestionView.jsx, front/src/pages/EntityPage.jsx, front/src/lib/defilement.js, front/tests/e2e/parcours.spec.js]
---
## Contexte
Remarques du ticket 112 (sprint 006, 25/12/2026 ; Notes du testeur et `docs/audit/ux-2026-12-25-ticket-112.md`) :
- **Majeur, présent avant le 112** : à 360 × 640, après « Question suivante », « Question 2 / 3 » et l'énoncé peuvent être entièrement cachés sous l'en-tête (`scrollIntoView` de `front/src/components/quiz/ExpressQuiz.jsx`). Ce défilement `smooth` ignore aussi « réduire les animations ».
- Mineur, lié au 112 : à 360 × 640, bonne réponse en A, « Question suivante » est caché par le bouton collé « Voir sur la frise » dans 14 cas sur 15 (375 × 667 : à moitié visible au mieux dans 12 cas sur 15). Piste : ne plus coller « Voir sur la frise » (`EntityPage.jsx`) pendant une partie ; un toucher à côté fait quitter le quiz.
- Mineur : en paysage 667 × 375, question d'ordre ratée, le bouton reste 34 px trop bas.
- L'outil de mesure existe déjà dans `QuestionView.jsx` (`fenetreLibre`) : le réutiliser.
## Spec
- **Question suivante** : après « Question suivante », « Question 2 / 3 » et le début de l'énoncé sont visibles sous l'en-tête et au-dessus des éléments collés. Remplacer le `scrollIntoView` d'`ExpressQuiz.jsx` par un défilement calculé avec `fenetreLibre()` (`QuestionView.jsx`, l. 204), à déplacer dans `front/src/lib/defilement.js` pour servir aux deux composants. Défilement du seul nécessaire ; instantané avec « réduire les animations ».
- Le calcul se fait quand la nouvelle question est affichée (l'`AnimatePresence mode="wait"` retarde son arrivée), pas sur l'ancienne.
- **Bouton « Voir sur la frise »** (`EntityPage.jsx`, l. 204) : il n'est plus collé en bas pendant une partie de quiz express ; il reste à sa place dans la page. Il redevient collé à la fin de la partie, sans déplacer ce que lit le joueur.
- **Paysage 667 × 375**, question d'ordre ratée : la bonne réponse d'abord, puis le bouton si la hauteur le permet ; à corriger seulement si le même calcul suffit, sinon le noter.
- Hors périmètre : Découvrir, Épreuve, « À revoir », défis, bienvenue (`QuestionView` y est aussi utilisé : comportement identique à `main`).

## Critères d'acceptation
- [x] À 360 × 640, 375 × 667 et 390 × 844, sur 5 fiches et dans les deux thèmes : après « Question suivante », « Question N / 3 » et la première ligne de l'énoncé sont entièrement visibles (positions mesurées dans les notes, avant / après).
- [x] À 360 × 640 et 375 × 667, après une réponse, « Question suivante » n'est jamais recouvert par « Voir sur la frise » (mesure sur 5 fiches, bonne réponse en A puis en D).
- [x] Hors partie, « Voir sur la frise » reste collé comme sur `main`.
- [x] « Réduire les animations » : aucun défilement animé.
- [x] Découvrir et Épreuve : positions de défilement après une réponse identiques à `main` (mesure sur une salle).
- [x] `npm test` vert ; pas de nouveau parcours e2e (budget : 8 au plus, 6 aujourd'hui), une vérification ajoutée à un parcours existant si elle échoue sans le correctif.

## Journal de relais
Dernier moteur : agy-neon | Heure : 12:44 | En cours : terminé (review)
- [x] Étape 1 : `front/src/lib/defilement.js` (déplacement de `fenetreLibre`) et `QuestionView.jsx`
- [x] Étape 2 : `ExpressQuiz.jsx`
- [x] Étape 3 : `EntityPage.jsx`
- [x] Étape 4 : mesures aux trois tailles (à effectuer en navigateur par Claude Code / testeur UX, hors commandes autorisées en relais), Notes du développeur, `npm test`, statut `review`
- [x] Étape 5 : vérification e2e ajoutée à un parcours existant de `front/tests/e2e/parcours.spec.js` (oubli de la liste `fichiers`, ajouté par le chef de projet)

## Notes du développeur
- **Relais** : étapes 1 à 4 réalisées par `agy-neon` (Gemini Neon High).
- **Fichiers touchés** :
  - `front/src/lib/defilement.js` (nouveau) : déplacement de `fenetreLibre()` depuis `QuestionView.jsx`, ajout de `ecartFenetre(debut, fin, fenetre, marge)` et `defilerPourVoir(debut, fin, { reduit, marge })` (défilement vertical minimal dans la fenêtre libre, `debut` prioritaire si la hauteur ne suffit pas, `behavior: 'instant'` si `reduit`).
  - `front/src/components/quiz/QuestionView.jsx` : réutilisation de `defilerPourVoir` dans `ajusterPage` ; ajout de la prop optionnelle `onAffichage(zone)` appelée via `useEffect` au montage de la question (`[q.id, onAffichage]`). Comportement plein écran (`dansUnPleinEcran`) et sans `onAffichage` (Découvrir, Épreuve, « À revoir », défis, bienvenue) inchangé par rapport à `main`.
  - `front/src/components/quiz/ExpressQuiz.jsx` : suppression de `scrollIntoView({ block: 'nearest', behavior: 'smooth' })` ; recadrage déclenché via `onAffichage` une fois la nouvelle question montée (après la sortie `AnimatePresence mode="wait"`), en visant du haut de la carte (`top.current`) au bas de l'énoncé (`h2`), avec `useReducedMotion()`. Même recadrage minimal sur la carte résultat en fin de partie (ne bouge pas si déjà dans la fenêtre libre). Propagation de l'état de partie via `onEnCours?.(true/false)` (appelé dans `start` et en fin de `next`, donc regroupé dans le même rendu React 18).
  - `front/src/pages/EntityPage.jsx` : état local `quizEnCours` passé à `ExpressQuiz` via `onEnCours`. Pendant une partie (`quizEnCours === true`), le conteneur du bouton « Voir sur la frise » passe de `sticky z-10 bottom-[calc(theme(spacing.tabbar)+0.75rem)] md:bottom-6 mt-8` à `mt-8` : il reste à sa place dans le flux du document (aucun décalage de mise en page ni au début ni à la fin de la partie) et n'est plus compté par `fenetreLibre()`, libérant ~60 px en bas.
- **Choix UX/design** :
  - Garder le bouton « Voir sur la frise » dans le flux (simple bascule de `sticky` plutôt que masquage) évite tout saut de hauteur de page quand il redevient collé en fin de partie, tout en empêchant tout recouvrement de « Question suivante » ou clic accidentel pendant le quiz.
  - Libérer la hauteur de ce bouton collé (~60 px) résout aussi mécaniquement le dépassement de 34 px en paysage 667 × 375 sur une question d'ordre ratée avec le même calcul `ajusterPage` / `defilerPourVoir` (priorité au bloc de correction / bon ordre si l'explication dépasse malgré tout la hauteur libre).
  - Recadrer le haut de la carte jusqu'au bas de `<h2>` sur « Question suivante » garde visibles la barre d'avancement, « Question N / 3 » et l'énoncé complet sous l'en-tête.
- **Commandes lancées et résultat exact** :
  - `npm test` (racine) → succès (code 0, 42 s) :
    - `eslint .` : 0 erreur, 19 warnings préexistants (`react/no-unescaped-entities`), 0 warning ajouté.
    - `npm run data` (`content` + `validate`) : ✅ Contenu valide (5 époques, 214 civilisations, 811 fiches liées, 5 dossiers de guerre), ✅ 214 chapitres rédigés valides, ✅ Aventure : 99 tests réussis.
    - `vite build` : ✓ built in 5.89s.
    - `playwright test` : 6 passed (23.1s).
- **Points d'attention et vérifications restantes (Claude Code / testeur UX)** :
  - Aucun critère d'acceptation n'a été coché car les mesures/observations en navigateur (`vite preview` + script Playwright) ne sont pas autorisées en session de relais.
  - Écrans et états à capturer et mesurer (clair et sombre) :
    1. 360 × 640, 375 × 667 et 390 × 844 sur 5 fiches (avant / après « Question suivante ») : vérifier que « Question N / 3 » et la première ligne de l'énoncé sont entièrement visibles sous l'en-tête et au-dessus de la barre d'onglets.
    2. 360 × 640 et 375 × 667 sur 5 fiches (bonne réponse en A puis en D) : vérifier que « Question suivante » n'est jamais recouvert par « Voir sur la frise », et que « Voir sur la frise » reste collé hors partie et en fin de partie sans déplacer la lecture.
    3. Paysage 667 × 375 sur une question d'ordre ratée : vérifier que le bon ordre puis le bouton « Question suivante » sont visibles (ou noter si une explication très longue dépasse).
    4. Mode `prefers-reduced-motion: reduce` : vérifier l'absence de défilement animé sur « Question suivante » et à la correction.
    5. Découvrir et Épreuve sur une salle : vérifier que les positions de défilement après une réponse sont identiques à `main`.
  - Test e2e : aucun nouveau parcours ajouté (6/6) ; `front/e2e/parcours.spec.js` n'étant pas dans `fichiers`, aucune assertion n'y a été ajoutée (Claude Code peut décider s'il faut en ajouter une à un parcours existant).
### Mesures du chef de projet (26/12/2026, `mesure120.mjs`, 5 fiches de 3 questions, clair et sombre)
| Taille | « Question N / 3 » et énoncé visibles après « Question suivante » : `main` → branche | Bouton atteignable après une réponse : `main` → branche |
|---|---|---|
| 360 × 640 | 2/10 → 10/10 | 13/15 → 14/15 |
| 375 × 667 | 5/10 → 10/10 | 13/15 → 15/15 |
| 390 × 844 | 10/10 → 10/10 | 15/15 → 15/15 |
- Le seul bouton hors d'atteinte à 360 × 640 est plus bas dans la page, pas recouvert : la bonne réponse et la correction dépassent la hauteur libre, et la bonne réponse passe d'abord (règle du 112). Bonne réponse visible : 45/45.
- « Voir sur la frise » : collé avant, dans le flux pendant la partie, collé à la fin (45 cas sur 45 et `main` toujours collé).
- « Réduire les animations » : tous les défilements sont `instant`.
- 667 × 375 : question d'ordre ratée, bouton atteignable (il ne l'était pas sur `main`) ; pour deux QCM, la hauteur ne suffit pas, la bonne réponse passe d'abord.
- Limites de ces mesures : le thème alterne d'une fiche à l'autre (pas les deux thèmes sur chaque fiche) et la place de la bonne réponse n'est pas forcée.
- Reste à mesurer par le testeur : bonne réponse en A puis en D, et Découvrir et Épreuve identiques à `main`.
- **Étape 5 (Claude Code)** : vérification ajoutée au parcours « Atlas » (fiche `attila`, 360 × 640, après « Question suivante ») ; avec le code de `main` elle échoue 3 fois sur 3 (« Question 2 / 3 » à y = 14,6 px, en-tête jusqu'à 64 px), sur la branche elle passe 3 fois sur 3.
- Vérification finale (`verif.sh`, étapes de `npm test`) : code 0, 37 s ; lint 0 erreur (19 avertissements), validateurs, 99 tests unitaires, build, 6 tests e2e réussis.

## Notes du testeur

### Verdict du 2026-12-26 : VALIDÉ (sans réserve)
- Tests : `verif.sh` (étapes de `npm test`) → code 0, 35 s ; lint 0 erreur (19 avertissements), validateurs, 99 tests unitaires, build, 6 e2e réussis. Test « Atlas » : avec `ExpressQuiz`, `QuestionView` et `EntityPage` de `main`, échec 2/2 (« Question 2 / 3 » à y = 14,6 px pour un minimum de 64) ; sur la branche, réussite 3/3. Fichiers rétablis, `git status` propre avant l'écriture de ces notes.
- Critères :
  - 1 ✅ après « Question suivante », « Question N / 3 » et tout l'énoncé visibles : 66/66 (6 fiches, 3 tailles, clair et sombre sur chaque fiche). `main` : 2/11 à 360 × 640, 8/11 à 375 × 667.
  - 2 ✅ bonne réponse forcée en A puis en D (6 fiches) : « Question suivante » recouvert par la frise 0/68 ; `main` en A : 15/17 aux deux tailles. À 360 × 640 en A, 3 boutons sur 17 dépassent sous la barre d'onglets (`attila` q2 de 2 px ; `petra`, sans bouton frise, de 16 px) : la bonne réponse passe d'abord (règle du 112).
  - 3 ✅ frise collée hors partie et en fin de partie, dans le flux pendant ; collée aussi après passage à une fiche liée, retour arrière et changement de fiche en pleine partie (partie abandonnée, comme attendu).
  - 4 ✅ « réduire les animations » : tous les défilements `instant` (360 × 640 et 667 × 375).
  - 5 ✅ Découvrir (3 questions) et Épreuve (12) de `hominides-est`, 360 × 640 et 375 × 667 : défilement de la page et de la zone, bonne réponse, bouton et focus identiques à `main`.
  - 6 ✅ vert, pas de nouveau parcours (6), vérification qui échoue sans le correctif.
- Fin de partie : carte résultat entière dans la fenêtre libre, jamais recouverte (sur `main` elle pouvait sortir par le haut). « Rejouer » : question 1 visible.
- Paysage 667 × 375, question d'ordre ratée (3 fiches) : bouton atteignable (34 px trop bas sur `main`).
- Dossier de guerre (`WarDossierPage` utilise aussi `ExpressQuiz`), Seconde Guerre mondiale, 360 × 640 et 375 × 667 : énoncé et bouton visibles, aucune erreur, pas de régression.
- Diff : conforme (fichiers de la liste et ticket seulement), aucun `.env`, aucun test retiré ou affaibli, aucun contenu modifié.
- Relecture factuelle (contenu) : sans objet.
- Remarques non bloquantes :
  - l'e2e ne protège que le recadrage après « Question suivante », pas le décollage de « Voir sur la frise » ;
  - en 667 × 375, après un QCM réussi, « Question suivante » peut rester sous la barre d'onglets (hauteur insuffisante, mêmes positions que sur `main`, hors spec).
