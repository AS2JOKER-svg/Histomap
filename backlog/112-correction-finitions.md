---
id: 112
titre: Correction d'une question — finitions après le 101 (quiz express, énoncé, titres longs)
statut: done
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
- [x] Quiz express à 360 × 640 et 390 × 844, réponse fausse, bonne réponse en A puis en D : bonne réponse et « Question suivante » visibles si la hauteur le permet (mesures dans les notes).
- [x] Découvrir et « À revoir » : `window.scrollY` inchangé après une réponse.
- [x] Le focus est toujours sur « Question suivante » après la réponse (Entrée passe à la suite).
- [x] Feuille : plus de poignée ; fondu présent seulement s'il reste du contenu, dans les deux thèmes.
- [x] `npm test` vert ; aucun parcours e2e ajouté.

## Journal de relais
Dernier moteur : agent Claude Code dev-front | En cours : terminé
- [x] Étape 1 : `QuestionView.jsx` : focus sans défilement, page ajustée
- [x] Étape 2 : `CarteSource.jsx` : poignée et fondu
- [x] Étape 3 : `parcours.spec.js` : apostrophe
- [x] Étape 4 : mesures à l'écran, Notes du développeur, `npm test`, statut `review`

## Notes du développeur
Fichiers : `QuestionView.jsx`, `CarteSource.jsx`, `parcours.spec.js`, ce ticket.

Choix :
- `autoFocus` remplacé par un « ref » sur le bouton, au même moment. Écran fixe (Découvrir, Épreuve, « À revoir », bienvenue, quiz infini, défis) : `focus()` simple, comme avant. Page qui défile (quiz express des fiches et des guerres) : `focus({ preventScroll: true })` puis défilement du seul nécessaire.
- La place libre tient compte de l'en-tête, de la barre d'onglets et du bouton collé « Voir sur la frise » (éléments `.sticky` / `.fixed`, rien en dur). Défilement instantané avec « réduire les animations ».
- « Remettre dans l'ordre » : c'est le bloc « Bon ordre » qui doit rester visible.
- La logique de défilement reste dans le composant (elle lit le DOM, et `src/lib/` n'est pas dans `fichiers`).
- Feuille : poignée retirée (titre un peu descendu), fondu de 32 px tant qu'il reste du contenu (défilement et `ResizeObserver`).

Mesures, quiz express, réponse fausse (px ; zone libre 65-512 à 360 x 640, 65-716 à 390 x 844 ; deux positions de départ, quiz en haut / dernière réponse en bas ; fiches à explication longue et courte) :

| Cas | Avant : bonne / bouton | Après : bonne / bouton |
|---|---|---|
| 360, A, longue | -203 à -134 (hors écran) / 272-320 | 73-142 / 548-596 (caché : il faut 523 px, 447 libres) |
| 360, A, courte | -112 à -52 (hors écran) / 272-320 | 73-133 / 457-505 |
| 360, D, longue | -7 à 53 (masquée) / 272-320 | 177-237 / 456-504 |
| 360, D, courte | 107-167 / 272-320 | 291-351 / 456-504 |
| 390, A, longue | -101 à -32 (départ en bas) / 374-422 | 185-254 / 660-708 |
| 390, A, courte | 397-457 / 772-820 (caché, départ en bas) | 219-345 (selon départ) / 594-708 |
| 390, D, longue | 428-488 / 707-755 (caché, départ en haut) | 381-441 / 660-708 |
| 390, D, courte | 607-667 / 772-820 (caché, départ en bas) | 429-555 (selon départ) / 594-708 |

- Question d'ordre à 360 x 640 : avant, bloc de correction à 27-338 (« Bon ordre » sous l'en-tête) ; après, 211-522, bouton 456-504.
- Découvrir, « À revoir », bienvenue à 360 x 520, 360 x 640, 390 x 844 : `scrollY` = 0 et défilements internes identiques avant / après (mesurés sur les deux builds).
- Focus sur « Question suivante » / « Voir mon résultat » dans tous les cas ; Entrée passe à la suite.
- Feuille à 360 x 640 et 360 x 520 : fondu présent (reste 35 et 141 px), absent en bas, revient en haut ; à 390 x 844 et 390 x 1400 : rien à lire, pas de fondu. Clair et sombre.

Tests : `npm test` (racine) code 0 : lint 0 erreur (21 alertes), contenu et chapitres valides, 98 tests unitaires, build, 6 e2e réussis. `verif.sh` : code 0 aussi. Aucun parcours ajouté.

Points d'attention :
- 360 x 640 avec explication longue : la bonne réponse est montrée d'abord, le bouton reste sous « Voir sur la frise » ; au toucher il faut descendre un peu (conforme à la spec).
- Après « Question suivante », à 360 de large, le haut de l'énoncé suivant peut passer sous l'en-tête (7 px et -7 px mesurés) : valeurs identiques avant ce ticket, cela vient du `scrollIntoView` de `ExpressQuiz.jsx` (hors `fichiers`).

## Notes du testeur

### Verdict du 2026-12-25 : VALIDÉ
- Tests : `verif.sh` (mêmes étapes que `npm test`) → code 0 en 26 s : lint 0 erreur (21 alertes), contenu et chapitres valides, 98 tests unitaires réussis, build, 6 e2e réussis. `npm run data` sans objet (aucun contenu modifié).
- Critères :
  - Quiz express ✅ 4 fiches + 5 dossiers de guerre, deux positions de départ, 360 × 640 (avec et sans « réduire les animations »), 390 × 844, 1280 × 720, 667 × 375 : 150 réponses par taille (QCM, vrai/faux, ordre). Aucune bonne réponse hors de la zone libre à 360, 390 et 1280 ; sur main, 118 mesures KO à 360 et 64 à 390. Voir la remarque 1 pour 667 × 375.
  - Découvrir, « À revoir » ✅ `scrollY` = 0 ; mêmes défilements internes et mêmes positions (bonne réponse, bouton) que la build de main. Idem pour Épreuve, mini-épreuve, quiz infini, défi, défi à deux et bienvenue, à 360 × 520, 360 × 640, 390 × 844, 1280 × 720 et en mouvement réduit : résultats identiques à main, et le bouton a partout un ancêtre `fixed`.
  - Focus ✅ sur « Question suivante » / « Voir mon résultat » dans toutes les mesures ; Entrée passe à la suite. Le ref est stable (`useReducedMotion` ne s'abonne pas aux changements) : focus et défilement une seule fois par réponse.
  - Feuille ✅ plus de poignée ; fondu présent seulement s'il reste du contenu (en haut, en bas, après redimensionnement), clair et sombre, 5 tailles ; focus sur « Fermer », Échap ferme et rend le focus à « Revoir la carte ».
  - `npm test` vert, aucun parcours ajouté ✅ La nouvelle recherche accepte les deux apostrophes (l'ancienne ne trouvait que la typographique) ; test non affaibli.
- Diff : conforme (les 3 fichiers de `fichiers` + le ticket) ; aucun `.env`, aucun test retiré ou désactivé.
- Relecture factuelle (contenu) : sans objet.
- Remarques non bloquantes :
  1. 667 × 375 (paysage, hors critères), question d'ordre ratée : la page montre le haut du bloc de correction, le bouton reste 34 px sous la zone libre alors que « Bon ordre » + bouton y tiendraient.
  2. Après « Question suivante » à 360 × 640, le haut de l'énoncé peut passer sous l'en-tête (jusqu'à -72 px) : mêmes valeurs sur main, vient du `scrollIntoView` de `ExpressQuiz.jsx`.
