---
id: 101
titre: Revoir la carte après une erreur (éclairs, À revoir, bienvenue, résultat d'épreuve)
statut: en-cours
executant: dev-front
complexite: standard
ux: oui
contenu: non
taille: M
phase: 1
fichiers: [front/src/components/quiz/QuestionView.jsx, front/src/components/quiz/CarteSource.jsx, front/src/pages/SallePage.jsx, front/src/pages/ARevoirPage.jsx, front/src/pages/BienvenuePage.jsx, front/tests/e2e/parcours.spec.js]
---
## Contexte
Après une mauvaise réponse, le joueur voit la bonne réponse surlignée et « Se lit sur la carte : <titre> » en texte simple (`QuestionView.jsx`, bloc « Correction ») ; seules 178 questions sur 3 672 ont une `explanation`. Le titre vient de `useSources` (`SallePage.jsx:105`), qui ne garde que les titres des cartes. L'occasion d'apprendre, juste après l'erreur, est perdue (`docs/ETAT_DES_LIEUX.md` §5.1).
- `ARevoirPage.jsx` et `BienvenuePage.jsx` (composant `Serie`) appellent `QuestionView` sans `source` : aucune indication de carte aujourd'hui. Rapport UX du 102, point 4 : même manque dans la bienvenue.
- **Piège vérifié** : `QuestionView` écoute `keydown` sur `window` et passe à la question suivante sur Entrée. Sans précaution, Entrée sur « Revoir la carte » ou sur « Fermer » ferait avancer la question.
- Ces écrans sont des plein écran `fixed z-50` (`z-[60]` pour la bienvenue) : la feuille doit passer au-dessus.
- Modèle de feuille du bas à suivre (focus, Échap, rendu du focus) : `front/src/components/aventure/SalleSheet.jsx`.

## Spec
Décision de l'utilisateur (cadrage du sprint 005, 24/12/2026, option A) : **pendant** une épreuve ou une mini-épreuve, pas de bouton (une carte porte souvent la réponse d'une autre question de la même épreuve, ce qui fausserait les étoiles) ; les cartes se revoient à l'écran de **résultat**.
- Nouveau composant `CarteSource.jsx` : bouton « Revoir la carte » (« Revoir les cartes » si plusieurs) et feuille du bas qui affiche la ou les cartes liées (champ `carte`) avec `RevisionCard`, en lecture seule, et un bouton « Fermer ».
- `QuestionView` reçoit une prop facultative `cartes` (tableau de cartes de révision) : après une réponse **fausse**, le bouton s'affiche sous « Se lit sur la carte : … ». Après une bonne réponse, ou sans `cartes` : rien ne change.
- Feuille ouverte : les raccourcis clavier de `QuestionView` sont suspendus ; Entrée sur le bouton ou sur « Fermer » ne déclenche jamais « Question suivante ».
- Branché dans : questions éclair (Découvrir, Approfondir, question du milieu), séance « À revoir », bienvenue. Dans ces deux derniers, la ligne « Se lit sur la carte : … » apparaît aussi.
- Résultat d'épreuve et de mini-épreuve : dans « Revoir mes erreurs » (`Erreurs`, `SallePage.jsx`), un bouton « Revoir la carte » par question ratée. Pendant l'épreuve, l'écran reste celui d'aujourd'hui.
- Accessibilité : boutons d'au moins 44 px, `role="dialog"`, `aria-modal`, nom accessible ; focus dans la feuille à l'ouverture, rendu au bouton à la fermeture ; Échap ferme ; « réduire les animations » respecté.
- Hors périmètre : rédiger des explications ; défis, quiz infini, quiz express ; barème et étoiles.

## Critères d'acceptation
- [ ] Question éclair ratée : « Revoir la carte » ouvre la feuille avec le titre et le texte de la carte liée ; « Fermer » revient à la même question, correction toujours visible.
- [ ] Question ratée liée à deux cartes : « Revoir les cartes » montre les deux.
- [ ] Réponse juste : pas de bouton.
- [ ] Pendant une épreuve, une erreur n'affiche pas le bouton ; au résultat, chaque question ratée de « Revoir mes erreurs » l'affiche et il ouvre la bonne carte.
- [ ] « À revoir » et bienvenue : bouton présent après une erreur, feuille au-dessus de l'écran.
- [ ] Clavier : Entrée sur le bouton ouvre la feuille, Entrée sur « Fermer » et Échap la ferment, la question ne change pas (vérification ajoutée à un parcours e2e existant, sans nouveau parcours).
- [ ] Boutons d'au moins 44 px ; lisible à 390 × 844 et 360 × 640, en clair et en sombre.
- [ ] `npm test` vert.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `CarteSource.jsx` (bouton et feuille)
- [ ] Étape 2 : `QuestionView.jsx` (prop `cartes`, raccourcis suspendus)
- [ ] Étape 3 : `SallePage.jsx`, questions éclair (`useSources` rend aussi les cartes)
- [ ] Étape 4 : `SallePage.jsx`, `Erreurs` au résultat
- [ ] Étape 5 : `ARevoirPage.jsx`
- [ ] Étape 6 : `BienvenuePage.jsx` (`Serie`)
- [ ] Étape 7 : vérification clavier dans `parcours.spec.js`
- [ ] Étape 8 : Notes du développeur, `npm test`, statut `review`

## Notes du développeur

## Notes du testeur
