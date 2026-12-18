---
id: 024
titre: Bienvenue — finitions UX (bouton collant, retour en haut, « Carte 1 sur 2 », focus clavier)
statut: done
executant: dev-front
complexite: standard
ux: oui
contenu: non
taille: S
phase: 1
fichiers: [front/src/pages/BienvenuePage.jsx, front/tests/e2e/parcours.spec.js]
---
## Contexte
Rapport UX du ticket 102 (sprint 002, `docs/audit/ux-2026-12-14-ticket-102.md`), points mineurs :
1. À 360 × 640, la carte Toumaï fait 761 px : le bouton « Suivant » est sous le pli (y = 667) et rien n'invite à défiler ; « Passer » n'est pas collant.
2. À 360 × 640, le défilement n'est pas remis à zéro entre les cartes : la carte Lucy s'affiche le haut coupé.
3. Le joueur ne sait pas qu'il y a 2 cartes ni que des questions suivent.
4. (Préexistant, élargi par le 102) Le focus clavier reste sur `body` après les transitions vers le fil rouge, la carte Toumaï et la récompense : `bouton.current` est lu dans l'effet de `BienvenuePage` (~l. 62-64) pendant l'animation de sortie d'`AnimatePresence mode="wait"`, avant le montage du nouvel écran.

Audit UX complet du 18/12/2026 (`docs/audit/ux-2026-12-18.md`, m1, piste 8) : au fil rouge, quand rien n'est choisi, le bouton plein (le plus visible) dit « Choisir plus tard ».

Lié : idée 606, point m1 (à 360 × 640, le lien « J'ai déjà une progression » de l'étape 0 est sous le pli) : réglé ici par la zone d'action collante de l'étape 0.

Structure (relevée au cadrage du sprint 004) : `BienvenuePage.jsx` (309 lignes) ; conteneur `fixed inset-0 … overflow-y-auto` (~l. 83) = c'est lui qui défile ; étapes 0 bienvenue, 1 fil rouge (~l. 119-139), 2 cartes (`Cartes`, ~l. 192), 3 questions, 4 récompense ; bouton principal `btn-accent h-[52px] w-full … mt-auto`.

## Spec
Textes validés par l'utilisateur au cadrage du sprint 004 (18/12/2026).
1. **Zone d'action collante** aux étapes 0, 1 et 2 : le bouton principal (et, à l'étape 0, le lien « J'ai déjà une progression » ; à l'étape 1, le lien « Choisir plus tard ») reste visible en bas de l'écran, au-dessus de la zone sûre (`env(safe-area-inset-bottom)`), sur un fond `bg-bg` (pas de texte qui passe dessous lisiblement), même quand le contenu dépasse la hauteur de l'écran. Pas de changement aux étapes 3 et 4.
2. **Retour en haut** : à chaque changement de carte (étape 2) et à chaque changement d'étape, le conteneur qui défile revient en haut (instantané).
3. **Compteur et sous-titre** à l'étape 2 : au-dessus de la carte, « Carte 1 sur 2 » puis « Carte 2 sur 2 » (nombre tiré de `cartes.length`), et sous le titre « Tes premières cartes » le sous-titre « Lis ces 2 cartes, puis réponds à 2 questions dessus. » (le premier nombre tiré de `cartes.length` ; le second est le nombre de questions de la bienvenue, à tirer de la donnée existante si elle existe, sinon 2).
4. **Focus clavier** : après chaque transition (étapes 0 → 1 → 2, carte suivante, 2 → 4 via les questions, récompense), le focus est sur le bouton principal du nouvel écran **une fois monté** (effet dans l'écran monté, ou `onExitComplete` / `onAnimationComplete`), avec `preventScroll`. Réduire les animations : même résultat.
5. **Fil rouge** (étape 1) : le bouton plein dit toujours « Continuer ». Il est **désactivé** (grisé, `disabled`) tant qu'aucun fil n'est choisi, et une phrase courte juste au-dessus ou en dessous dit « Choisis un fil rouge pour continuer. ». Sous le bouton, un lien discret « Choisir plus tard » (style du lien « J'ai déjà une progression » : `min-h-[44px]`, `text-muted`, souligné) passe à l'étape 2 sans fil. Tant que rien n'est choisi, le focus va sur le premier fil rouge (le bouton désactivé ne peut pas le recevoir).
6. **e2e** : dans le parcours existant « premier lancement… » de `front/tests/e2e/parcours.spec.js`, ajouter deux vérifications, sans nouveau parcours : `Continuer` est désactivé avant le choix d'un fil, et « Carte 1 sur 2 » est visible sur la carte Toumaï.

Hors périmètre : les 8 fils montrés sur 31 (inchangé), la récompense, le contenu des cartes, le reste de l'idée 606.

## Critères d'acceptation
- [x] À 360 × 640, sur la carte Toumaï, le bouton « Suivant » est visible sans défiler (sa boîte est dans la fenêtre), et la carte reste lisible en défilant au-dessus de lui.
- [x] À 360 × 640, à l'étape 0, « Commencer » et « J'ai déjà une progression » sont visibles sans défiler.
- [x] Après « Suivant », la carte Lucy s'affiche le haut visible (le conteneur a `scrollTop === 0`).
- [x] « Carte 1 sur 2 » puis « Carte 2 sur 2 » s'affichent ; le sous-titre « Lis ces 2 cartes, puis réponds à 2 questions dessus. » est présent.
- [x] Au clavier (Tab / Entrée seulement), après chaque transition, `document.activeElement` est le bouton principal du nouvel écran (ou le premier fil rouge à l'étape 1 sans choix), jamais `body`.
- [x] À l'étape 1 sans choix, « Continuer » est désactivé et « Choisir plus tard » mène à l'étape 2 ; après le choix d'un fil, « Continuer » est actif et mène à l'étape 2.
- [x] « Revoir la présentation » (Profil › Réglages) suit le même parcours, sans erreur de console.
- [x] `npm test` vert (6 e2e, avec les deux vérifications ajoutées), `npm run lint` à 0 erreur.

## Journal de relais
Dernier moteur : claude-sonnet (palier 3) | Heure : 2026-12-18 | En cours : terminé
- [x] Étape 1 : `BienvenuePage.jsx` — zone d'action collante (étapes 0, 1, 2)
- [x] Étape 2 : `BienvenuePage.jsx` — retour en haut (ref du conteneur qui défile)
- [x] Étape 3 : `BienvenuePage.jsx` (`Cartes`) — compteur et sous-titre
- [x] Étape 4 : `BienvenuePage.jsx` — focus après montage
- [x] Étape 5 : `BienvenuePage.jsx` — fil rouge : « Continuer » désactivé, lien « Choisir plus tard »
- [x] Étape 6 : `front/tests/e2e/parcours.spec.js` — deux vérifications ajoutées
- [x] Étape 7 : Notes du développeur, `npm test`, statut `review`

## Notes du développeur
**Fichiers** : `front/src/pages/BienvenuePage.jsx`, `front/tests/e2e/parcours.spec.js`, ce ticket.

**Fait**
1. `ZoneAction` (sticky `bottom-0`, `bg-bg`, `pb-[max(1.5rem,env(safe-area-inset-bottom))]`) : étape 0 (Commencer + « J’ai déjà une progression »), étape 1 (phrase d’aide, Continuer, « Choisir plus tard »), étape 2 (Suivant / À toi de jouer). Le padding bas du conteneur n'est gardé qu'à l'étape 3 ; étapes 3 et 4 inchangées.
2. Retour en haut : contexte `DefileCtx` (ref du dialogue qui défile) + hook `useArrivee(cible, cle)` appelé depuis chaque écran **monté** : `scrollTop = 0` (instantané) puis focus avec `preventScroll`. Cartes : se redéclenche à chaque changement de carte.
3. Étape 2 : « Lis ces 2 cartes, puis réponds à 2 questions dessus. » (nombres tirés de `cartes.length` et du nombre de questions réellement tirées ; le tirage `questions` est remonté dans `BienvenuePage`, sinon 2 tant que le chapitre n'est pas chargé) et « Carte 1 sur 2 » / « Carte 2 sur 2 » (`tabular-nums`, `aria-live="polite"`).
4. Focus : l'ancien effet (lu pendant l'animation de sortie) est supprimé ; chaque écran (`Accueil`, `FilRouge`, `Cartes`, `Questions`, `Recompense`) focalise sa cible une fois monté.
5. Fil rouge : « Continuer » toujours libellé ainsi, `disabled` sans fil (+ `aria-describedby` vers « Choisis un fil rouge pour continuer. ») ; lien « Choisir plus tard » (`min-h-[44px]`, `text-muted`, souligné) vers l'étape 2 sans fil ; focus initial sur le premier fil si rien n'est choisi, sinon sur Continuer.
6. e2e : deux `expect` ajoutés au parcours « premier lancement… » (Continuer désactivé avant le choix ; « Carte 1 sur 2 » visible), rien d'autre.

**Choix UX** : le lien « Choisir plus tard » n'est affiché que tant qu'aucun fil n'est choisi (une fois un fil choisi il n'a plus de sens ; la phrase d'aide disparaît aussi). Étape 3 (hors liste stricte de la spec, mais critère « jamais `body` ») : le focus va sur le titre « Ce que tu viens de lire » (`tabIndex=-1`, sans contour) puis y revient à chaque question suivante, d'où Tab mène à la première réponse. Pas de séparateur visuel au-dessus de la zone collante (fond `bg-bg` seul). Pluriel géré (`pluriel()`).

**Mesures** (Playwright sur le build, `vite preview`, Chrome ; script jetable hors dépôt ; 360×640 et 390×844, clair/sombre, animations normales/réduites : 8 combinaisons, parcours complet au clavier Entrée) :
- 360×640 étape 0 : Commencer y 516→568, « J’ai déjà une progression » 572→616 (fenêtre 640) ; contenu 722 px > 640 donc défilement possible, zone visible.
- 360×640 carte Toumaï : contenu 848 px ; Suivant 564→616, visible sans défiler. Étape 1 : Continuer 516→568 (disabled), Choisir plus tard 572→616.
- `scrollTop` mis à 200 avant « Suivant » : 0 après (carte Lucy). 
- `document.activeElement` : Commencer, 1er fil (« France »), Suivant, « À toi de jouer », titre H1 des questions (et après la question 1), « Entrer dans l’Aventure » ; jamais `body`, y compris en réduisant les animations.
- « Choisir plus tard » → carte 1 sur 2 ; fil choisi → Continuer actif. Parcours « revoir » (onboarding déjà fait) : même chemin, aucune erreur de console (aucune sur les 8 combinaisons).
- Captures consultées : étape 1 sombre et carte Toumaï claire à 360×640 (zone collante lisible).

**Tests** : `npm test` (racine) → exit 0, 48,7 s : lint 0 erreur (21 warnings préexistants, aucun dans `BienvenuePage.jsx`), 96 tests unitaires réussis, build OK, 6 e2e réussis. `npx eslint src/pages/BienvenuePage.jsx` : propre.

**Points d'attention** : « Passer » reste non collant (en haut, selon la spec). Le sous-titre peut tenir sur 2 lignes à 360 px.


## Notes du testeur
### Verdict du 2026-12-18 : VALIDÉ
- Tests : `npm test` (racine) → exit 0 : lint 0 erreur (21 warnings préexistants), 96 tests unitaires réussis, build OK, 6 e2e réussis (22,7 s). Pas de contenu touché, `npm run data` OK au passage.
- Critères (Playwright sur le build via `vite preview`, 360 × 640, clair/sombre x animations normales/réduites = 4 combinaisons, parcours complet Tab/Entrée) :
  - Suivant visible sans défiler sur Toumaï ✅ (y 564-616 pour une fenêtre de 640 ; capture à scrollTop 150 : carte lisible au-dessus du bouton, fond `bg-bg`)
  - Étape 0 : Commencer 516-568 et « J'ai déjà une progression » 572-616 ✅
  - Carte Lucy : `scrollTop` mis à 200 avant « Suivant », 0 après ✅
  - « Carte 1 sur 2 » / « Carte 2 sur 2 » et sous-titre « Lis ces 2 cartes, puis réponds à 2 questions dessus. » présents ✅
  - Focus (jamais `body`, 4 combinaisons) : Commencer → premier fil → Suivant → « À toi de jouer » → titre des questions (et retour au titre après la question 1) → « Entrer dans l'Aventure » ✅
  - Étape 1 : Continuer désactivé sans fil, « Choisir plus tard » mène à la carte 1 sur 2 ; après un fil, Continuer actif (lien et phrase d'aide disparus) ✅
  - « Revoir la présentation » (Profil › Réglages) : mêmes étapes, focus correct, récompense « Tu connais déjà la maison », 0 erreur de console ✅
  - `npm test` vert avec les deux vérifications e2e ajoutées, lint 0 erreur ✅ (diff e2e : 2 `expect` ajoutés, rien retiré ni assoupli)
- Écarts du développeur, jugés acceptables : focus sur le titre à l'étape 3 (Tab mène ensuite à la zone défilante des réponses puis à la réponse A : comportement du `QuestionView`, hors périmètre) ; « Choisir plus tard » et phrase d'aide masqués après un choix ; « Passer » non collant (la spec ne le demande pas).
- Remarque : un fil choisi ne peut pas être désélectionné (re-Entrée sur le fil le garde choisi), donc « Choisir plus tard » ne revient jamais une fois un fil pris ; comportement d'avant le ticket, sans conséquence.
- Diff : conforme (`BienvenuePage.jsx`, `parcours.spec.js`, ticket ; aucun `.env`, aucune donnée générée, pas de nouveau test unitaire, budgets inchangés ; textes tutoyés, classes de thème).
- Relecture factuelle (contenu) : sans objet.
