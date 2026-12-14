---
id: 101
titre: Revoir la carte après une erreur (Épreuve, éclairs, À revoir)
statut: idee
executant: dev-front
ux: oui
contenu: non
taille: M
phase: 1
fichiers: [front/src/components/quiz/QuestionView.jsx, front/src/pages/SallePage.jsx, front/src/pages/ARevoirPage.jsx, front/src/components/quiz/CarteSource.jsx]
---
## Contexte
Après une mauvaise réponse, le joueur voit la bonne réponse surlignée et « Se lit sur la carte : <titre> » en texte simple (`front/src/components/quiz/QuestionView.jsx:137-141`) ; seules 178 questions sur 3 672 ont une `explanation`. Le titre vient de `useSources` (`front/src/pages/SallePage.jsx:105-113`), qui ne garde que les titres des cartes. L'occasion d'apprendre, juste après l'erreur, est perdue. Voir `docs/ETAT_DES_LIEUX.md` §5.1. À faire après : 003.
Sprint 002 (rapport UX du 102, point 4) : même manque dans la bienvenue depuis le 102 — une erreur sur Toumaï ou Lucy affiche « Pas tout à fait… » sans retour sur la carte qui vient d'être lue ; la bienvenue (`BienvenuePage.jsx`, étape « questions ») est à inclure dans ce ticket.

## Spec
- Après une réponse **fausse**, sous la correction : un bouton « Revoir la carte » (ou « Revoir les cartes » si la question en a plusieurs) qui ouvre la carte de révision liée (champ `carte`) dans une feuille du bas, rendue avec le composant de carte existant (`RevisionCard`), en lecture seule, avec un bouton « Fermer » ; la question reste à l'écran derrière, le bouton « Question suivante » n'est pas déclenché.
- `useSources` renvoie les cartes elles-mêmes (plus seulement les titres) ; le texte « Se lit sur la carte : … » reste affiché tel quel.
- Même comportement dans les questions éclair (Découvrir, Approfondir), l'Épreuve, la mini-épreuve d'annexe et la séance « À revoir » (`ARevoirPage.jsx`).
- Après une bonne réponse : rien ne change.
- Accessibilité : bouton ≥ 44 px, feuille avec `role="dialog"`, focus placé dans la feuille à l'ouverture et rendu au bouton à la fermeture, touche Échap ferme.
- Hors périmètre : rédiger des explications ; défis et quiz infini (ticket `idee` si utile) ; carte de type `map` (si la carte liée est une carte de territoire, la feuille l'affiche comme dans le paquet).

## Critères d'acceptation
- [ ] Dans une Épreuve, une réponse fausse affiche « Revoir la carte » ; le toucher ouvre la feuille avec le titre et le texte de la carte liée ; « Fermer » revient à la question, la correction toujours visible.
- [ ] Une question liée à deux cartes (`carte: [...]`, ex. `carthage:ordre`) affiche « Revoir les cartes » et montre les deux.
- [ ] Une réponse juste n'affiche pas le bouton.
- [ ] Fonctionne dans les éclairs de Découvrir et dans « À revoir » (vérifié à 390 × 844, clair et sombre, captures dans les notes).
- [ ] `npm test` → vert.

## Notes du développeur

## Notes du testeur
