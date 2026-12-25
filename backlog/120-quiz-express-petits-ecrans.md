---
id: 120
titre: Quiz express sur petit téléphone — question suivante cachée sous l'en-tête, bouton masqué
statut: idee
executant: dev-front
complexite: standard
ux: oui
contenu: non
taille: S
phase: 1
fichiers: []
---
## Contexte
Remarques du ticket 112 (sprint 006, 25/12/2026 ; Notes du testeur et `docs/audit/ux-2026-12-25-ticket-112.md`) :
- **Majeur, présent avant le 112** : à 360 × 640, après « Question suivante », « Question 2 / 3 » et l'énoncé peuvent être entièrement cachés sous l'en-tête (`scrollIntoView` de `front/src/components/quiz/ExpressQuiz.jsx`). Ce défilement `smooth` ignore aussi « réduire les animations ».
- Mineur, lié au 112 : à 360 × 640, bonne réponse en A, « Question suivante » est caché par le bouton collé « Voir sur la frise » dans 14 cas sur 15 (375 × 667 : à moitié visible au mieux dans 12 cas sur 15). Piste : ne plus coller « Voir sur la frise » (`EntityPage.jsx`) pendant une partie ; un toucher à côté fait quitter le quiz.
- Mineur : en paysage 667 × 375, question d'ordre ratée, le bouton reste 34 px trop bas.
- L'outil de mesure existe déjà dans `QuestionView.jsx` (`fenetreLibre`) : le réutiliser.
## Spec (à compléter au cadrage)
## Critères d'acceptation
## Notes du développeur
## Notes du testeur
