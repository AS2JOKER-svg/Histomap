---
id: 112
titre: Correction d'une question — finitions après le 101 (quiz express, énoncé, titres longs)
statut: en-cours
executant: dev-front
complexite: standard
ux: oui
contenu: non
taille: S
phase: 1
fichiers: [front/src/components/quiz/QuestionView.jsx, front/src/components/quiz/CarteSource.jsx, front/tests/e2e/parcours.spec.js]
---
## Contexte
Remarques non bloquantes du ticket 101 (sprint 005, 24/12/2026 ; Notes du testeur et `docs/audit/ux-2026-12-24-ticket-101.md`) :
- **Quiz express** (défaut présent avant le 101) : à 360 px de large, la page se déroule jusqu'à « Question suivante » et la bonne réponse peut sortir par le haut. La zone des réponses n'y défile pas : il faudrait déplacer la page.
- n1 : à 360 × 640, bonne réponse en D sur deux lignes avec une longue explication : l'énoncé sort par le haut (on peut remonter).
- Titres de carte longs sur le bouton : 12 sur 2 978 seraient coupés par « … » à 360 px (le nom accessible reste entier).
- Feuille « Revoir la carte » : la poignée suggère un glissé qui ne ferme pas ; contenu coupé net au-dessus de « Fermer » (un fondu l'indiquerait mieux).
- Énoncés : guillemet « « » seul en fin de ligne, coupure « a- / t-elle » (voir 016).
- Tests e2e : `repondre()` cherche « Valider l’ordre » avec une apostrophe typographique, le bouton a une apostrophe droite ; un parcours qui tomberait sur une question d'ordre échouerait.
## Spec
- **Quiz express** (fiches) : après la réponse, « Question suivante » prend le focus (`autoFocus`, `QuestionView.jsx`), ce qui déroule la page et peut faire sortir la bonne réponse par le haut. Prendre le focus sans défiler, puis ne faire défiler la page que du nécessaire : bonne réponse et bouton tous deux visibles quand la hauteur le permet, sinon la bonne réponse d'abord. « Réduire les animations » respecté.
- Les autres écrans (Découvrir, Épreuve, « À revoir », bienvenue) gardent exactement leur comportement du 101 : la page n'y bouge pas.
- **Feuille « Revoir la carte »** : retirer la poignée (elle suggère un glissé qui n'existe pas) et ajouter un léger fondu au-dessus de « Fermer » quand il reste du contenu à lire.
- **Test e2e** : `repondre()` cherche « Valider l’ordre » (apostrophe typographique), le bouton a une apostrophe droite. Accepter les deux dans le test.
- Hors périmètre : espaces et tirets insécables (016), énoncé qui sort par le haut à 360 × 640 (accepté au 101), autres feuilles du bas.

## Critères d'acceptation
- [ ] Quiz express à 360 × 640 et 390 × 844, réponse fausse, bonne réponse en A puis en D : bonne réponse et « Question suivante » visibles si la hauteur le permet (mesures dans les notes).
- [ ] Découvrir et « À revoir » : `window.scrollY` inchangé après une réponse.
- [ ] Le focus est toujours sur « Question suivante » après la réponse (Entrée passe à la suite).
- [ ] Feuille : plus de poignée ; fondu présent seulement s'il reste du contenu, dans les deux thèmes.
- [ ] `npm test` vert ; aucun parcours e2e ajouté.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `QuestionView.jsx` : focus sans défilement, page ajustée
- [ ] Étape 2 : `CarteSource.jsx` : poignée et fondu
- [ ] Étape 3 : `parcours.spec.js` : apostrophe
- [ ] Étape 4 : mesures à l'écran, Notes du développeur, `npm test`, statut `review`

## Notes du développeur
## Notes du testeur
