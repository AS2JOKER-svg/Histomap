---
id: 120
titre: Quiz express sur petit téléphone — question suivante cachée sous l'en-tête, bouton masqué
statut: en-cours
executant: dev-front
complexite: standard
ux: oui
contenu: non
taille: S
phase: 1
fichiers: [front/src/components/quiz/ExpressQuiz.jsx, front/src/components/quiz/QuestionView.jsx, front/src/pages/EntityPage.jsx, front/src/lib/defilement.js]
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
- [ ] À 360 × 640, 375 × 667 et 390 × 844, sur 5 fiches et dans les deux thèmes : après « Question suivante », « Question N / 3 » et la première ligne de l'énoncé sont entièrement visibles (positions mesurées dans les notes, avant / après).
- [ ] À 360 × 640 et 375 × 667, après une réponse, « Question suivante » n'est jamais recouvert par « Voir sur la frise » (mesure sur 5 fiches, bonne réponse en A puis en D).
- [ ] Hors partie, « Voir sur la frise » reste collé comme sur `main`.
- [ ] « Réduire les animations » : aucun défilement animé.
- [ ] Découvrir et Épreuve : positions de défilement après une réponse identiques à `main` (mesure sur une salle).
- [ ] `npm test` vert ; pas de nouveau parcours e2e (budget : 8 au plus, 6 aujourd'hui), une vérification ajoutée à un parcours existant si elle échoue sans le correctif.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `front/src/lib/defilement.js` (déplacement de `fenetreLibre`) et `QuestionView.jsx`
- [ ] Étape 2 : `ExpressQuiz.jsx`
- [ ] Étape 3 : `EntityPage.jsx`
- [ ] Étape 4 : mesures aux trois tailles, Notes du développeur, `npm test`, statut `review`

## Notes du développeur
## Notes du testeur
