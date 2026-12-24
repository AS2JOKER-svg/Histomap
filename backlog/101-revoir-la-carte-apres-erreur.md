---
id: 101
titre: Revoir la carte après une erreur (éclairs, À revoir, bienvenue, résultat d'épreuve)
statut: done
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

### Correction 2, décision de l'utilisateur du 24/12/2026, option A (audit UX : M1, m1, m3)
Remplace, sur ces points, la spec ci-dessus.
- Après une réponse, juste ou fausse, la bonne option (QCM, carte, vrai / faux, y compris question déjà répondue) est entièrement visible dans la zone des réponses : la zone seule défile, au plus court, sans prendre le focus ; instantané avec « réduire les animations » ; rien ne bouge si elle n'est pas rognée. Question d'ordre : rien.
- Réponse fausse avec cartes : la ligne « Se lit sur la carte » et le bouton fusionnent. Une carte : « Revoir la carte : <titre> » (deux lignes au plus, nom accessible entier). Plusieurs : « Revoir les N cartes ». Réponse juste ou sans cartes : la ligne reste.
- Résultat : « Revoir la carte » ou « Revoir les N cartes » ; écran d'échec, le bouton « Revoir les cartes » devient « Relire toute la salle ».
- Hors périmètre : poignée et fondu de la feuille, coupures des énoncés.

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

### Correction (24/12/2026, renvoi du testeur)
- Cause : `ChapterGate` pose les écrans de salle, de résultat et « À revoir » sur `body`, hors de `#root`. Mon contrôle ne regardait que `#root` : il ne pouvait pas voir la fuite, et la mention « aucun Tab vers l'application » ci-dessus était fausse pour ces écrans.
- `CarteSource.jsx` : `isoler()` rend inertes tous les enfants de `body` sauf la feuille, y compris ceux ajoutés pendant l'ouverture (`MutationObserver`), puis retire seulement les `inert` qu'il a posés, à la fermeture et au démontage, avant de rendre le focus au bouton. Remplace l'`inert` sur `#root` décrit plus haut.
- `parcours.spec.js` : 8 Tab puis 8 Maj+Tab feuille ouverte, le focus reste dans la feuille ou sur `body` (barre du navigateur). Sans le correctif : échec (« Tab reste dans la feuille ») ; avec : réussi 4 fois de suite.
- À l'écran (Playwright jetable, app compilée, 390 × 844 et 360 × 640) : bienvenue, Découvrir (question d'étape et éclair), Approfondir (éclair), résultat d'épreuve, « À revoir » : aucune sortie de focus, Entrée après tabulation sans effet derrière, Échap rend le focus au bouton, aucun `inert` restant. `inert` déjà présent conservé ; nœud ajouté isolé puis libéré ; retour du navigateur feuille ouverte : rien d'inerte.
- `npm test` (racine) : code de sortie 0 : lint 0 erreur (21 avertissements), 96 tests unitaires, build, 6 tests e2e réussis.

### Correction 2 (24/12/2026, audit UX)
- `QuestionView.jsx` : un `ResizeObserver` sur la zone ramène la bonne option (`data-etat="right"`) une fois le bloc posé, par `scrollBy` sur la zone seule (`scrollIntoView` aurait aussi déplacé la page). Ligne et bouton fusionnés.
- `CarteSource.jsx` : libellé avec le titre ou le nombre ; le titre de la feuille reprend « Revoir les N cartes » (répond aussi à m2).
- `SallePage.jsx` : « Relire toute la salle ».
- `parcours.spec.js` : écran de 360 × 520, la bonne réponse (C) doit être entièrement dans la fenêtre. Sans le défilement : échec (visible à 17 %) ; avec : 4 réussites de suite. La hauteur est volontairement basse : à 600 px, la fusion suffisait déjà pour cette question courte.
- À l'écran (app compilée, clair et sombre, 360 × 640, 360 × 670, 390 × 844) : bonnes réponses en C et D, justes et fausses, longues explications (QCM et vrai / faux), ordre à 5 cartes, bienvenue, Découvrir, résultat, défi, entraînement, quiz express, titre de 54 caractères. La bonne option est dans la zone partout ; focus sur le bouton suivant. « Réduire les animations » : défilement `instant`. Reprise (dernière question de l'épreuve, rechargement) : visible.
- Limite, non causée par le ticket : quiz express à 360 px de large, la page se déroule jusqu'à « Question suivante » (`autoFocus`) et la bonne réponse peut sortir de la fenêtre par le haut. La zone n'y défile pas et la correction y est celle de `main` : laissé tel quel (la spec interdit de déplacer la page).
- Non vus : question de type carte, résultat avec une erreur à plusieurs cartes (même composant que « À revoir »), résultat d'annexe, vrai téléphone, lecteur d'écran.
- `npm test` (racine) : code de sortie 0 (lint 0 erreur, 96 tests unitaires, build, 6 tests e2e réussis).

## Notes du testeur

### Verdict du 2026-12-24 : RENVOYÉ
- Tests : `npm test` (racine) → code 0 ; lint 0 erreur (21 avertissements), 96 tests unitaires réussis, build OK, 6 tests e2e réussis (34,7 s). Pas de contenu modifié. Vérifications à l'écran : Playwright jetable (Chrome) sur l'app compilée, 390 × 844 et 360 × 640, clair et sombre.
- Critères :
  - Éclair ratée, feuille (titre et texte), « Fermer » revient à la même question ✅ (Découvrir, question d'étape, Approfondir)
  - Deux cartes ou plus : « Revoir les cartes » les montre ✅ (4 et 5 cartes)
  - Réponse juste : pas de bouton ✅
  - Épreuve et mini-épreuve d'annexe : aucun bouton pendant, y compris après rechargement ; au résultat (réussi et raté), un bouton par erreur, bonne carte ✅
  - « À revoir » et bienvenue : bouton présent, feuille au-dessus ✅
  - Clavier : Entrée sur le bouton ouvre, Entrée sur « Fermer » et Échap ferment ✅ ; mais « la question ne change pas » ❌ : feuille ouverte, Tab atteint l'écran derrière et Entrée l'actionne (correction 1)
  - Boutons ≥ 44 px (44 et 48), lisible aux deux tailles et thèmes, aucune carte écrasée (territoire, guerre, dates, schéma, personnage, chiffre) ✅
  - `npm test` vert ✅
- Spec, accessibilité (`aria-modal`, raccourcis suspendus, « Entrée sur le bouton ou sur Fermer ne déclenche jamais Question suivante ») : ❌ voir correction 1.
- Diff : conforme (6 fichiers du champ `fichiers`, `CarteSource.jsx` nouveau, plus le ticket) ; aucun `.env`, aucun test retiré ou affaibli.
- Relecture factuelle (contenu) : sans objet.
- Corrections demandées :
  1. `front/src/components/quiz/CarteSource.jsx` (effet de `Feuille`, `inert` sur `#root`) — les écrans de salle, de résultat et « À revoir » ne sont pas dans `#root` : `ChapterGate.jsx:59` les rend par portail sur `document.body`. `inert` ne les couvre donc pas (seule la bienvenue est protégée). Reproduit, feuille ouverte : dans « À revoir », Tab × 5 depuis « Fermer » donne le focus à « Question suivante », Entrée passe à la question 2 ; Tab × 2 donne « Quitter la séance », Entrée quitte la séance ; dans Découvrir (question d'étape), Tab × 5 puis Entrée saute la question et revient aux cartes. Attendu : tant que la feuille est ouverte, le focus ne peut pas sortir d'elle, sur tous les écrans (par exemple `inert` sur tous les enfants de `body` sauf le portail de la feuille, en rétablissant l'état d'avant à la fermeture et au démontage, ou un piège à focus dans la feuille).
  2. `front/tests/e2e/parcours.spec.js` (`revoirLaCarteAuClavier`) — ajouter, sans nouveau parcours, la vérification que Tab répété (au moins 6 fois) feuille ouverte ne fait jamais sortir le focus du dialogue ; elle doit échouer sans le correctif 1.
- Vérifié et conforme (à ne pas casser) : Entrée hors bouton et sur « Question suivante » avance d'une seule question (À revoir, épreuve, entraînement, défi, quiz express) ; double Entrée : une seule question ; retour du navigateur feuille ouverte (À revoir, bienvenue, changement d'étape) : `inert` retiré, app utilisable ; voile, Échap, Espace sur « Fermer » ferment et rendent le focus ; mouvement réduit : pas de translation.
- Correction annexe d'`ARevoirPage.jsx` : confirmée. Sur `origin/main`, `?? []` dans le sélecteur donne un écran vide (erreur React #185) dès qu'un des deux champs manque : cartes marquées « à revoir » sans épreuve passée (reproduit par le parcours réel dans Découvrir) ou questions ratées sans chapitre. Le cas avec les deux champs présents fonctionne. `origin/main` (a2426be) contient ce code : le site en ligne est donc concerné (sous réserve que le dernier déploiement ait abouti, non vérifié). Disparu sur la branche.
- Remarques non bloquantes :
  - Écran d'échec : « Revoir les cartes » (bouton existant, retour à Découvrir) côtoie les « Revoir la carte » des erreurs ; libellé à faire juger par le testeur UX.
  - Aucune question ne cite de carte « dirigeants » : ce type n'apparaît jamais dans la feuille (non testable).

### Verdict du 2026-12-24 (2e revue, commit 9456c77) : VALIDÉ
- Tests : `npm test` (racine) → code 0 ; lint 0 erreur (21 avertissements), 96 tests unitaires réussis, build OK, 6 tests e2e réussis ; 35,6 s au total.
- Correction 1 (focus gardé dans la feuille) ✅ : dans « À revoir », Découvrir (question d'étape), Approfondir, résultat d'épreuve et bienvenue, à 390 × 844 et 360 × 640, 14 Tab puis 14 Maj+Tab sans aucune sortie (`body` mis à part) ; Tab × 1 à 7 puis Entrée : l'écran derrière ne change jamais.
- Correction 2 (test e2e) ✅ : avec `CarteSource.jsx` de 9c3698e, échec « Tab reste dans la feuille » (1 échec, 5 réussis), fichier rétabli ensuite ; avec le correctif, 8 passages sur 8.
- Aucun `inert` restant après « Fermer », Échap, voile (focus rendu au bouton) ni après retour du navigateur feuille ouverte ; application utilisable.
- « Vérifié et conforme » du premier verdict : toujours vrai (Entrée sur les cinq écrans, double Entrée, mouvement réduit, aucun bouton pendant épreuve et mini-épreuve même après rechargement, un bouton par erreur au résultat, cartes non écrasées).
- Critères : les huit cochés sont vérifiés.
- Diff de la correction : conforme (`CarteSource.jsx`, `parcours.spec.js`, ticket) ; aucun test retiré ou affaibli, aucun nouveau parcours.
- Relecture factuelle (contenu) : sans objet.
- Limites : vérifié avec Chrome seulement (ni Safari, ni lecteur d'écran, ni vrai téléphone).
- Remarques non bloquantes : celles du premier verdict restent (libellé « Revoir les cartes » sur l'écran d'échec, à juger par le testeur UX ; aucune question ne cite de carte « dirigeants »).

### Verdict du 2026-12-24 (3e revue, commit 2fde4d5, correction 2) : VALIDÉ
- Tests : `npm test` (racine) → code 0 ; lint 0 erreur (21 avertissements), 96 tests unitaires réussis, build OK, 6 tests e2e réussis ; 51,6 s au total.
- M1, bonne réponse visible ✅ : 192 erreurs dans « À revoir » à 360 × 640 et 360 × 670 (bonne option en A, B, C et D, 38 avec explication), toutes entièrement visibles, 2 lignes au plus sur le bouton, focus sur « Question suivante », page immobile ; zone déplacée 59 fois seulement quand l'option aurait été rognée, immobile les 133 autres ; défilement libre ensuite (y compris après ouverture et fermeture de la feuille). Aussi vrai en bienvenue, Découvrir, Approfondir, épreuve et mini-épreuve d'annexe, et à la reprise après rechargement d'une question déjà répondue.
- Libellés ✅ : « Revoir la carte : <titre> » (nom accessible entier), « Revoir les N cartes » (2 et 5, la feuille en montre autant) ; ligne « Se lit sur la carte » inchangée après une bonne réponse et pendant une épreuve ; aucun bouton pendant une épreuve.
- m1 ✅ : « Relire toute la salle » mène à `…/decouvrir` ; « Revoir les cartes » d'Approfondir (`SalleSheet.jsx`) inchangé.
- Points non vus par le développeur : résultat d'annexe avec une erreur à plusieurs cartes vérifié (360 × 640 et 390 × 844) ; question de type carte : aucune n'existe dans les réserves de questions des salles (les « map » des chapitres sont des cartes, pas des questions), non testable.
- Non-régression : quiz express et défi identiques à `origin/main` (mêmes positions, 360 × 640 et 390 × 844 ; au quiz express, même nombre de bonnes réponses hors écran que sur main) ; entraînement : tirage non reproductible d'une version à l'autre, bonne réponse visible 6 fois sur 6 sur la branche.
- Focus et `inert` ✅ (360 × 640) : aucune sortie de focus, aucun `inert` restant après « Fermer », Échap, voile.
- Test e2e ✅ : sans le défilement, échec (`toBeInViewport`, ratio 0,17 ; 1 échec, 5 réussis), fichier rétabli ensuite ; avec, 8 passages sur 8 ; rien de retiré ni d'affaibli, aucun nouveau parcours.
- Diff : conforme (4 fichiers du champ `fichiers`, plus le ticket). Relecture factuelle : sans objet.
- Limites : Chrome seulement (ni Safari, ni lecteur d'écran, ni vrai téléphone).
- Remarque non bloquante : à 360 px, 12 titres de cartes sur 2 978 dépasseraient deux lignes et sont coupés par « … » à l'écran (le nom accessible reste entier, conforme à la spec).
