---
id: 101
titre: Revoir la carte après une erreur (éclairs, À revoir, bienvenue, résultat d'épreuve)
statut: review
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
- [x] Question éclair ratée : « Revoir la carte » ouvre la feuille avec le titre et le texte de la carte liée ; « Fermer » revient à la même question, correction toujours visible.
- [x] Question ratée liée à deux cartes : « Revoir les cartes » montre les deux.
- [x] Réponse juste : pas de bouton.
- [x] Pendant une épreuve, une erreur n'affiche pas le bouton ; au résultat, chaque question ratée de « Revoir mes erreurs » l'affiche et il ouvre la bonne carte.
- [x] « À revoir » et bienvenue : bouton présent après une erreur, feuille au-dessus de l'écran.
- [x] Clavier : Entrée sur le bouton ouvre la feuille, Entrée sur « Fermer » et Échap la ferment, la question ne change pas (vérification ajoutée à un parcours e2e existant, sans nouveau parcours).
- [x] Boutons d'au moins 44 px ; lisible à 390 × 844 et 360 × 640, en clair et en sombre.
- [x] `npm test` vert.

## Journal de relais
Dernier moteur : agent dev-front (palier 3, Claude Code) | Heure : 24/12/2026 | En cours : terminé
- [x] Étape 1 : `CarteSource.jsx` (bouton et feuille)
- [x] Étape 2 : `QuestionView.jsx` (prop `cartes`, raccourcis suspendus)
- [x] Étape 3 : `SallePage.jsx`, questions éclair (`useSources` rend aussi les cartes)
- [x] Étape 4 : `SallePage.jsx`, `Erreurs` au résultat
- [x] Étape 5 : `ARevoirPage.jsx`
- [x] Étape 6 : `BienvenuePage.jsx` (`Serie`)
- [x] Étape 7 : vérification clavier dans `parcours.spec.js`
- [x] Étape 8 : Notes du développeur, `npm test`, statut `review`

## Notes du développeur
Fichiers : `CarteSource.jsx` (nouveau), `QuestionView.jsx`, `SallePage.jsx`, `ARevoirPage.jsx`, `BienvenuePage.jsx`, `tests/e2e/parcours.spec.js`.

Choix :
- `CarteSource.jsx` porte le bouton, la feuille et `sourcesDe(cartes)` (question → titres et cartes), partagé par les trois écrans.
- Feuille en portail sur `body` (`z-[70]`), `#root` rendu `inert` tant qu'elle est ouverte : Tab et les touchers n'atteignent plus l'écran derrière. Les touches sont retenues en capture, donc aucun raccourci ne réagit.
- Entrée sur un bouton, un lien ou un `summary` n'active plus que lui (avant : la question avançait en même temps).
- Un seul « Fermer », en bas, à portée du pouce ; le voile et Échap ferment aussi. Pas d'animation de sortie, pour rendre tout de suite la main et le focus.
- Cartes à leur hauteur naturelle, une seule zone qui défile (focalisable) : pas de défilement dans le défilement, et deux à cinq cartes s'empilent. `h-full` dans `RevisionCard` suit alors le contenu, comme dans la bienvenue.
- Couverture, lignée et bilan n'ont pas de titre : jamais des sources (aucune question ne les cite), donc `epoch` et `deck` sont inutiles.
- Résultat « nuit » : bouton à liseré or (texte 10:1 environ sur le fond encre) ; `aria-describedby` relie chaque bouton à sa question.

Corrigé au passage, dans un fichier du ticket : `ARevoirPage.jsx` affichait un écran vide (`Maximum update depth exceeded`) pour une salle qui avait des cartes « à revoir » mais aucune épreuve (`?? []` dans un sélecteur zustand 5). Reproduit avant correction, disparu après.

Vérifications :
- `npm test` (racine) : code de sortie 0 ; lint 0 erreur (21 avertissements), 96 tests unitaires, build, 6 tests e2e réussis.
- Le parcours e2e « une salle » échoue bien (ligne 125) quand on retire la garde sur Entrée dans `QuestionView`.
- Playwright jetable sur l'app compilée, 390 × 844 et 360 × 640, clair et sombre : bienvenue, question éclair (question d'étape), « À revoir » (deux cartes, dont une carte géographique), épreuve (aucun bouton pendant ; résultat réussi et résultat raté). Feuille au-dessus, `#root` inerte, aucun Tab vers l'application, boutons d'au moins 44 px.

Points d'attention :
- Non vus à l'écran : résultat d'une annexe (même composant `Erreurs`, variante claire), Approfondir, « réduire les animations » (assuré par `MotionConfig reducedMotion="user"`), lecteur d'écran, vrai téléphone.
- Écran d'échec du tronc : le bouton existant « Revoir les cartes » (retour à Découvrir) porte le même libellé que le nouveau bouton des questions à plusieurs cartes. À juger par le testeur UX.
- À 360 × 640, la correction est plus haute d'environ 55 px : les réponses défilent davantage au-dessus.
- Hors ticket : `repondre()` (e2e) cherche « Valider l’ordre » avec une apostrophe typographique alors que le bouton a une apostrophe droite ; sans effet aujourd'hui.

## Notes du testeur
