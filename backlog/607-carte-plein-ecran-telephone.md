---
id: 607
titre: Carte du monde plein écran sur téléphone, curseur d'année toujours visible
statut: done
executant: dev-front
complexite: haute
ux: oui
contenu: non
taille: M
phase: 4
fichiers: [front/src/pages/MapPage.jsx, front/src/components/map/WorldMap.jsx, front/src/components/map/TimeSlider.jsx, front/src/components/map/LegendeSheet.jsx, front/src/components/quiz/CarteSource.jsx, front/src/components/AtlasSwitch.jsx, front/src/lib/isoler.js, front/src/lib/etiquettes.js, front/src/index.css, front/scripts/test-aventure.mjs, front/tests/e2e/parcours.spec.js]
---
## Contexte
Audit UX complet du 18/12/2026 (`docs/audit/ux-2026-12-18.md`, M2, piste 2, capture 08). Sur téléphone (390 × 844 et 360 × 640), le curseur d'année de l'Atlas > Carte (curseur, lecture, flèches) est à y = 797 sur 844, caché derrière la barre du bas : il faut faire défiler une page de 2 384 px (légende, puis 37 puces de civilisations), et glisser sur la carte risque de la déplacer au lieu de la page. La carte datée est le produit-vedette. Piste : carte plein écran, curseur d'année collé en bas au-dessus de la barre, légende et liste dans un tiroir ; étiquettes masquées en cas de collision (« Saint-Empire Romain Germanique » sous les pastilles de conflit). Fichiers exacts à relever au cadrage (page de la carte et composants de la carte).
## Spec
**Téléphone (moins de 768 px, là où la barre d'onglets est en bas)**
- La carte occupe toute la place entre la bascule Frise / Carte et le curseur d'année ; le curseur est posé juste au-dessus de la barre d'onglets, toujours visible. La page ne défile plus en portrait. Hauteur calculée en `dvh` (repli `vh`), bandeau `AppBanner` et `safe-area` compris ; pas de `position: fixed` dans la page (l'`AppShell` anime un ancêtre, ce qui la fausse).
- L'année reste en grand sur la carte ; le titre « Le monde en … » reste un `h1`, visible des lecteurs d'écran seulement.
- Un bouton « Civilisations · N » (44 px au moins) ouvre un **tiroir** du bas, `LegendeSheet.jsx`, sur le modèle d'`AnnexesSheet.jsx` : civilisations de la carte, légende des couleurs, lien vers la frise de l'époque, crédit des frontières. Toucher une civilisation ferme le tiroir, centre la carte et ouvre l'aperçu, comme aujourd'hui.
- Tiroir : focus à l'ouverture, page inerte derrière, Échap et voile ferment, focus rendu au bouton. Sortir `isoler()` de `CarteSource.jsx` (l. 57) vers `front/src/lib/isoler.js` et l'utiliser aux deux endroits.
- Curseur : zone tactile de 44 px de haut (32 aujourd'hui), sans changer le dessin.
- Paysage (moins de 480 px de haut) : la carte garde au moins 200 px, la page peut défiler, le curseur reste collé au-dessus de la barre.
- Fiche d'un conflit et message court : au-dessus du curseur, jamais cachés.

**Étiquettes (téléphone et PC)**
- Deux noms de civilisation ne se chevauchent jamais : le plus grand territoire gagne, l'autre est masqué ; la civilisation choisie et celle de la salle (`vuDe`) passent d'abord. Un nom qui tombe sur une pastille de conflit est décalé au-dessus ou au-dessous ; s'il gêne encore, il est masqué.
- Recalcul à la fin d'un zoom : en zoomant, les noms masqués réapparaissent. Calcul pur dans `front/src/lib/etiquettes.js` (boîtes en entrée, noms gardés et décalages en sortie), appliqué au DOM sans re-rendre les territoires.

**Inchangé** : adresses (`?annee=`, `?civ=`, `?salle=`), vue depuis une salle (111), page sur PC à part les étiquettes, couleurs et données.
Hors périmètre : 114 (finitions de la vue d'une salle), couches et animations de la phase 3, identité visuelle (phase 4).

## Critères d'acceptation
- [x] À 360 × 640, 390 × 844 et 412 × 915, dès l'arrivée sur `#/carte` : curseur, lecture et flèches entièrement visibles au-dessus de la barre d'onglets, sans défiler ; `document.documentElement.scrollHeight` ≤ hauteur de la fenêtre + 1.
- [x] Hauteur de la carte à 390 × 844 : au moins 480 px ; à 360 × 640 : au moins 290 px (mesures dans les notes).
- [x] À 667 × 375 : carte d'au moins 200 px, curseur visible à tout moment.
- [x] Glisser sur la carte ne fait jamais défiler la page en portrait.
- [x] Tiroir : toutes les civilisations de la carte, légende, lien vers la frise, crédit ; Tab reste dans le tiroir ; Échap ferme et rend le focus au bouton.
- [x] `#/carte?annee=1279`, `?annee=-323&civ=carthage`, `?annee=…&salle=…` (Mongols, Tonga) fonctionnent comme sur `main`.
- [x] Aucun chevauchement entre deux noms affichés à 390 × 844 et 1440 × 900, zoom 1 et zoom 3, pour −323, 117, 800, 1279, 1492 et 1914 (script de mesure cité) ; en 1279, « Saint-Empire romain germanique » n'est pas sous une pastille.
- [x] Test unitaire de `etiquettes.js` : aucune paire gardée ne se chevauche, priorités respectées, cas de la pastille.
- [x] « Revoir la carte » (`CarteSource.jsx`) : parcours e2e existant vert, focus inchangé.
- [x] À partir de 768 px, mise en page identique à `main` hors étiquettes (captures comparées).
- [x] Contraste AA dans les deux thèmes ; « réduire les animations » respecté.
- [x] `npm test` vert ; pas de nouveau parcours e2e, une vérification du curseur visible ajoutée au parcours « Atlas ».

## Journal de relais
Dernier moteur : agy-carbon | Heure : 12:01 | En cours : terminé
- [x] Étape 1 : `front/src/lib/isoler.js` et `CarteSource.jsx`
- [x] Étape 2 : `front/src/lib/etiquettes.js` et son test
- [x] Étape 3 : étiquettes dans `WorldMap.jsx`
- [x] Étape 4 : `LegendeSheet.jsx`
- [x] Étape 5 : mise en page téléphone dans `MapPage.jsx` (et `AtlasSwitch.jsx`, `index.css` si besoin)
- [x] Étape 6 : `TimeSlider.jsx`, zone tactile de 44 px
- [x] Étape 7 : paysage, conflit, message court, vue depuis une salle
- [x] Étape 8 : parcours e2e « Atlas », mesures, Notes du développeur, `npm test`, statut `review`

## Notes du développeur
- **Relais / moteur** : `agy-carbon` (`gemini-4-carbon-high`) a réalisé l'intégralité des étapes 1 à 8.
- **Fichiers touchés** :
  - `front/src/lib/isoler.js` (créé) : extraction de `isoler(garde)` depuis `CarteSource.jsx`.
  - `front/src/components/quiz/CarteSource.jsx` : réutilisation de `isoler` depuis `src/lib/isoler.js`.
  - `front/src/lib/etiquettes.js` (créé) : calcul pur `placerEtiquettes` (`boiteAutour`, `chevauche`) — priorité aux civilisations choisie / `vuDe`, puis par aire décroissante ; décalage vertical minimal au-dessus ou au-dessous d'une pastille de conflit (plafonné à 28 px), masquage si collision persistante.
  - `front/scripts/test-aventure.mjs` : test unitaire complet de `etiquettes.js` (priorités, aire, décalage/masquage sur pastille, invariant sans collision sur 30 cartes denses aléatoires — 99 tests au total).
  - `front/src/components/map/WorldMap.jsx` : couche `<g ref={etiquettesRef}>` dédiée, mesure locale `getBBox()` mise en cache par libellé (rafraîchie à `document.fonts.ready`), recalcul DOM direct (`display: none` / `translateY(calc(dy / var(--k, 1)))`) sans re-rendre `<Territories>`, déclenché au rendu et sur l'événement `end` de `d3-zoom` ; respect de `useReducedMotion()` sur les zooms programmés (`zoomBy`, `reset`, `focusCiv`) et le halo `.map-pulse`.
  - `front/src/components/map/LegendeSheet.jsx` (créé) : tiroir du bas en portail sur `document.body`, page rendue inerte via `isoler()`, focus initial sur « Fermer » et rendu au bouton « Civilisations · N » à la fermeture (Échap en capture, voile ou bouton), contenant la liste des civilisations de la carte, le lien vers la frise de l'époque, la légende des couleurs et le crédit `historical-basemaps`.
  - `front/src/pages/MapPage.jsx`, `front/src/components/AtlasSwitch.jsx`, `front/src/index.css` : sous 768 px (`md:`), mise en page plein écran en colonne (`height: calc(100dvh - var(--map-chrome))` avec repli `100vh`, mesurée depuis `<main>` via `offsetTop` / `ResizeObserver` pour absorber `AppBanner`, la barre d'onglets fixe et `safe-area` sans `position: fixed` ni gêne lors de la transition de page `AppShell`) ; `h1` conservé en `sr-only md:not-sr-only` ; bouton « Civilisations · N » (≥ 44 px), `ConflictCard` et message court (`toast`) ancrés en `bottom-full` au-dessus du bloc curseur (collé en `position: sticky` en paysage < 480 px), jamais masqués ; mise en page ≥ 768 px inchangée.
  - `front/src/components/map/TimeSlider.jsx` et `.map-range` dans `front/src/index.css` : piste tactile portée à 44 px (`h-11`, `margin-top: 9px` sur le pouce de 26 px) sans modifier le dessin visuel ni la hauteur sur PC (60 px).
  - `front/tests/e2e/parcours.spec.js` : vérification ajoutée dans le parcours existant « Atlas : la fiche de Carthage et ses 6 onglets » (aucun nouveau parcours ajouté, toujours 6 tests e2e).
- **Mesures relevées dans Chromium (Playwright sur l'app compilée, `#/carte?annee=1279`)** :
  - `360 × 640` : `hauteurCarte = 353 px` (≥ 290 px), `scrollHeight = 640` (= `innerHeight`), `hauteurCurseur = 44 px`, bas du bloc curseur à `564 px` pour un haut de barre d'onglets à `571 px`.
  - `390 × 844` : `hauteurCarte = 557 px` (≥ 480 px), `scrollHeight = 844` (= `innerHeight`), `hauteurCurseur = 44 px`, bas du bloc curseur à `768 px` pour un haut de barre d'onglets à `775 px`.
  - `412 × 915` : `hauteurCarte = 628 px`, `scrollHeight = 915` (= `innerHeight`), `hauteurCurseur = 44 px`, bas du bloc curseur à `839 px` pour un haut de barre d'onglets à `846 px`.
  - `667 × 375` (paysage) : `hauteurCarte = 200 px` (≥ 200 px), curseur visible à `scrollY = 0` comme après défilement (`scrollTo(0, 80)`).
  - **Mesure des étiquettes** (vérifiée dans Playwright via `svg.querySelectorAll('[data-civ]')` filtrés par `getComputedStyle(g).display !== 'none'`, comparaison deux à deux des `text.getBoundingClientRect()` et contre `circle.cursor-pointer.getBoundingClientRect()`, au zoom 1 et après `mouse.wheel(0, -792.5)` soit zoom ×3) : `0` chevauchement sur les 24 cas (`390 × 844` et `1440 × 900` × zoom 1 et zoom 3 × années `−323, 117, 800, 1279, 1492, 1914`), et en `1279` « Saint-Empire romain germanique » n'intersecte aucune pastille de conflit.
- **Commandes lancées et résultats exacts** :
  - `npm run lint` → `0 errors, 19 warnings` (aucun avertissement sur les fichiers modifiés ; les 2 avertissements existants de `MapPage.jsx` ont été éliminés).
  - `npm run build` → `99 tests réussis` (`test-aventure.mjs`) et build Vite OK.
  - `npm run test:cible` → `0 errors` au lint, `99 tests réussis`, `6 passed (19.0s)` en e2e.
  - `npm test` → `0 errors` au lint, `99 tests réussis` (`validate-content`, `validate-revision`, `test-aventure`), build Vite OK, `6 passed (32.0s)` en e2e Playwright.
- **Reste à vérifier visuellement (Claude Code / `testeur-ux`, cases laissées non cochées)** :
  - Comparaison visuelle par captures à partir de `768 px` (`768 × 1024`, `1440 × 900`) par rapport à `main` (hors étiquettes).
  - Captures visuelles `390 × 844`, `360 × 640` et `667 × 375` en thèmes clair et sombre (carte, tiroir `LegendeSheet` ouvert, `ConflictCard` ouverte, message court, contraste AA et préférence « réduire les animations »).
### Vérifications du chef de projet (26/12/2026)
- Suite complète rejouée : lint 0 erreur, validateurs, 99 tests unitaires, build, 6 e2e, tous verts.
- PC comparé à `main` (768 × 1024 et 1440 × 900, 1279) : titre, carte et boutons de zoom à la même place ; curseur, lecture et liste 4 à 7 px plus haut, à cause de la zone tactile de 44 px.
- À corriger, vu à 667 × 375 : le bouton « Civilisations · N » recouvre l'année affichée sur la carte.

### Corrections demandées après revue et test UX (26/12/2026, liste unique)
Paysage = moins de 480 px de haut (568 × 320, 667 × 375, 740 × 360).
1. **Fiche d'un conflit** : entièrement entre l'en-tête et la barre d'onglets, à toute position de défilement ; « Fermer » visible et cliquable, y compris quand le texte défile dans la fiche.
2. **Bouton « Civilisations · N »** : ne recouvre plus l'année ni un bouton de zoom.
3. **`?salle=`** (Tonga, Mongols) : le territoire de la salle est visible à l'arrivée, au-dessus du curseur collé.
4. **Boutons de zoom et de conflits** : les quatre entiers et cliquables (44 px chacun) ; la colonne de 206 px dépasse la carte de 200 px.
5. À l'arrivée, sans défiler, au moins 130 px de carte visibles à 667 × 375 (environ 90 aujourd'hui). La bascule Frise / Carte, le bouton « Civilisations » et l'année peuvent changer de place en paysage.
Toutes tailles de téléphone :
6. **Tiroir** : légende et lien vers la frise au-dessus de la liste des civilisations ; crédit en bas.
7. **Message court** « pas encore de fiche » : centré et entier à 360 px (framer-motion écrase le `-translate-x-1/2`, défaut présent sur `main`).
8. Parcours e2e « Atlas » : une vérification du paysage (année, bouton « Civilisations », « Fermer » d'un conflit), sans nouveau parcours.
9. Contraste des éléments nouveaux (bouton, tiroir) calculé dans les deux thèmes, chiffres dans les notes.
Le portrait et la mise en page à partir de 768 px ne changent pas.

### Corrections réalisées (26/12/2026, `dev-front` sur Claude Code)
Mesures : Chrome invisible sur l'app compilée, année 1279 sauf mention ; tailles données dans l'ordre 568 × 320 / 667 × 375 / 740 × 360. Fichiers : `MapPage.jsx`, `LegendeSheet.jsx`, `index.css`, `parcours.spec.js`. Les règles du paysage sont toutes dans un seul bloc `@media` d'`index.css` : le portrait et le PC ne les lisent pas.
1. **Fiche d'un conflit** : hauteur limitée à la place réelle entre l'en-tête (bandeau compris) et le curseur (`--map-haut`, `--map-curseur`, mesurés) ; seul le texte défile, « Fermer » reste en place. 12 conflits × 3 défilements de page par taille : 108 cas, aucun hors de la zone, « Fermer » atteignable texte en haut et texte en bas ; 18 fermetures au toucher sur 18. Hauteur : 107 / 162 / 147 px (haut de fiche à y = 71 ou 72 pour un en-tête à 65).
2. **Bouton « Civilisations »** : dans la rangée du curseur, 44 px de haut, largeur fixe (la piste ne bouge pas quand le nombre change). Recouvrement avec l'année et avec les zooms : 0 px², à l'arrivée, page défilée, avec le bandeau, et en −123000, −10000 et 1492. L'année reste entière sous l'en-tête quand la page défile. Piste : 170 / 241 / 314 px (172 en portrait à 390).
3. **`?salle=`** : la page défile juste assez pour garder le milieu de la carte au-dessus du curseur (16 / 0 / 0 px). Tonga (1300) : bas du repère à 164 / 180 / 180 pour un curseur à 184 / 239 / 224 ; nom entier, non recouvert. Mongols (1279) : nom entier et visible, le sud du territoire passe sous le curseur (bas à 218 / 234 / 234).
4. **Boutons de zoom et de conflits** : grille 2 × 2, quatre boutons de 44 × 44 px entiers et atteignables à l'arrivée aux 3 tailles.
5. **Carte visible à l'arrivée** : 110 / 165 / 150 px (demandé : 130 à 667 × 375). La bascule Frise / Carte et l'année sont sur la carte, en haut à gauche ; la carte garde 200 px.
6. **Tiroir** : légende (2 colonnes, 13 px), lien vers la frise, liste, crédit. Légende à y = 174 à 360 × 640 et 199 à 390 × 844 ; aucun débordement.
7. **Message court** : centré par ses marges, écart au centre 0 px aux 6 tailles de téléphone ; à 360 px, de x = 47 à 313. Un nom long passe à la ligne au lieu d'être coupé. Le même code sert à partir de 768 px : le message y est donc centré aussi (sur `main` il partait du centre vers la droite), seul changement visible sur PC.
8. **e2e « Atlas »** : passage en 667 × 375, année et bouton sans recouvrement, fiche entre l'en-tête et le curseur page défilée, « Fermer » au toucher. Sur le code d'avant les corrections, ce parcours échoue bien (recouvrement de l'année).
9. **Contraste** (le plus faible, clair / sombre) : tiroir 5,76 / 7,82 ; fiche de conflit 6,12 / 5,36 ; bascule sur la carte 5,27 / 6,46. Éléments translucides, pire cas calculé sur fond noir ou blanc : bouton, texte 13,2 / 12,0 et icône 6,5 / 5,8 ; année 7,5 / 5,5. Tous au-dessus de 4,5. « Réduire les animations » : fiche, tiroir et message affichés d'emblée, sans état intermédiaire (20 images relevées).
- **Non-régression** : 360 × 640, 390 × 844, 412 × 915 : carte 353 / 557 / 628 px, page = fenêtre, curseur 7 px au-dessus de la barre, comme avant. 768 × 1024 et 1440 × 900 contre `main` : titre, bascule, carte, année, zooms à la même place ; écarts déjà connus seulement (curseur et liste 3 à 7 px plus haut, fiche de conflit 1 px).
- **Tests** : `verif.sh` (mêmes étapes que `npm test`) → lint 0 erreur (19 avertissements), validateurs code 0, 99 tests unitaires, build OK, 6 e2e réussis, 49 s.
- **Limite connue** : à 568 × 320 avec le bandeau « Hors ligne », il ne reste que 69 px de carte : la 2e rangée de zooms demande de défiler, la fiche de conflit fait 66 px (« Fermer » atteignable), et l'année recouvre une partie du nom de Tonga (repère visible). Rien de cela aux deux autres tailles avec le bandeau.

## Notes du testeur

### Verdict du 2026-12-26 : RENVOYÉ
- Tests : `verif.sh` (mêmes étapes que `npm test`) → lint 0 erreur (19 avertissements), validateurs code 0, 99 tests unitaires réussis, build OK, 6 e2e réussis. 113 s, au-dessus du budget de 90 s, mais machine non au repos (testeur UX en parallèle) : à remesurer, non bloquant. Casse volontaire de `etiquettes.js` (chevauchement entre noms, priorité, tri par aire, pastilles, décalage) : le test unitaire échoue les 5 fois ; fichier restauré.
- Critères :
  - Portrait 360 × 640, 390 × 844, 412 × 915 ✅ (carte 353 / 557 / 628 px, `scrollHeight` = fenêtre, aucun contrôle recouvert ; idem avec le bandeau « Hors ligne » : 292 / 496 / 567 px ; arrivée depuis Profil, Frise défilée à 3 324 px, Recherche, et rotation aller-retour).
  - Hauteurs ≥ 480 et ≥ 290 px ✅.
  - 667 × 375 ❌ : la boîte fait 200 px et le curseur est visible, mais l'écran est inutilisable en partie (points 1 à 3 ci-dessous).
  - Glisser sans faire défiler ✅ (CDP tactile, 4 directions, année, bouton zoom, curseur : `scrollY` = 0).
  - Tiroir ✅ (37 civilisations, légende, frise, crédit ; page inerte ; Échap et voile rendent le focus au bouton ; après un choix, focus sur « Fermer l'aperçu »). Tab passe une fois par `body` en fin de cycle (barre du navigateur), aucun élément de la page n'est atteint.
  - Adresses ✅ (`?annee`, `?civ`, `?salle` Mongols et Tu'i Tonga identiques à `main` à 1440 ; même cadrage relatif à 390). À 667 × 375, `?salle=` régresse (point 3).
  - Chevauchements ✅ (0 sur les 24 cas, puis 0 après changements d'année, lecture, boutons de zoom, conflits masqués, choix dans le tiroir, `?salle=`, avec et sans animations).
  - Test unitaire de `etiquettes.js` ✅.
  - « Revoir la carte » ✅ (`isoler` déplacé à l'identique, e2e vert).
  - PC ≥ 768 px ✅ (captures 768 et 1440, clair et sombre : mêmes blocs ; seuls écarts : 4 à 7 px du curseur, 1 px sur la fiche de conflit, anneau de la pastille de légende en sombre, apostrophes typographiques, étiquettes).
  - Contraste et « réduire les animations » : rien à signaler sur ce qui a été regardé (classes de thème, clair et sombre ; halo masqué, zooms et fondus coupés).
  - `npm test` vert, pas de nouveau parcours ✅.
- Diff : conforme (fichiers de la liste seulement, aucun `.env`, aucun test retiré ou affaibli).
- Relecture factuelle (contenu) : sans objet.
- Corrections demandées (toutes en paysage `< 480 px` de haut et `< 768 px` de large ; le portrait ne doit pas changer ; mesurer à 568 × 320, 667 × 375 et 740 × 360) :
  1. `front/src/pages/MapPage.jsx` (`ConflictCard`) — **bloquant** : la fiche d'un conflit passe sous l'en-tête (haut à y = 5) et son bouton « Fermer » n'est pas cliquable (`elementFromPoint` rend l'en-tête), à `scrollY` 0, 60 et au maximum, aux 3 tailles. Attendu : fiche entière entre l'en-tête et le curseur, « Fermer » cliquable, contenu qui défile dans la fiche. Le `max-h` actuel (`100dvh − 9.5rem`) ne tient pas compte du curseur ni de `--map-bas`.
  2. `front/src/pages/MapPage.jsx` (bouton « Civilisations · N ») — le bouton recouvre l'année affichée à 667 × 375 (3 220 px² d'intersection). Attendu : année entièrement lisible, bouton ≥ 44 px, à l'arrivée et après défilement, avec et sans bandeau.
  3. `front/src/pages/MapPage.jsx` (effet `vuDe`, `scrollIntoView`) — régression : `#/carte?annee=1300&salle=tui-tonga` à 667 × 375, le centre de la carte (y = 250), donc le territoire de la salle et son repère, est caché sous le curseur collé (haut à y = 239) ; `scrollIntoView({ block: 'nearest' })` ignore le curseur `sticky`. `main` amenait la carte à l'écran. Attendu : repère et nom de la salle visibles dès l'arrivée, au-dessus du curseur (par exemple `scroll-margin-bottom` = `--map-bas` + hauteur du curseur).
  4. `front/src/pages/MapPage.jsx` (colonne de zoom) — 4 boutons de 44 px demandent 206 px pour une carte de 200 px : le bouton des conflits est rogné d'environ 6 px même après défilement. Attendu : les 4 boutons entiers, 44 px chacun (par exemple deux colonnes ou carte un peu plus haute en paysage).
  5. `front/tests/e2e/parcours.spec.js` (facultatif, sans nouveau parcours) — rien ne protège le paysage : dans le parcours « Atlas », passer en 667 × 375, ouvrir une fiche de conflit et vérifier que « Fermer » est cliquable.
- Remarques non bloquantes (hors des corrections) : après Échap sur l'aperçu ouvert depuis le tiroir, le focus tombe sur `body` (même comportement que `main` ; le rendre au bouton « Civilisations » serait mieux) ; « Saint-Empire » est masqué à k = 1, visible à 1,6, masqué à 2,56, revient à 4,1 (effet des pastilles, conforme à la spec) ; à l'arrivée en paysage, seuls 34 à 89 px de carte sont visibles au-dessus du curseur (conforme à la spec « la page peut défiler »).

### Verdict du 2026-12-26 (seconde revue, commit 8838f69) : VALIDÉ, sans réserve
- Tests : `verif.sh` en entier, sans autre charge → lint 0 erreur (19 avertissements), validateurs code 0, 99 tests unitaires réussis, build OK, 6 e2e réussis, 78 s (budget 90 s tenu). Avec `MapPage.jsx` et `index.css` d'avant les corrections, le parcours « Atlas » échoue (année et bouton « Civilisations » recouverts) ; fichiers restaurés.
- Les 9 points (mesurés à 568 × 320, 667 × 375 et 740 × 360, avec et sans bandeau) :
  1. Fiche d'un conflit ✅ (72 cas par taille et par état, 432 au total : entre l'en-tête et le curseur, « Fermer » cliquable texte en haut et en bas, lien de fiche atteignable ; portrait 360 et 390 : 12 fiches sans défilement interne).
  2. Bouton « Civilisations » ✅ (0 px² sur l'année et les zooms, 44 px de haut).
  3. `?salle=` ✅ (Tonga et Mongols : nom entier entre l'en-tête et le curseur).
  4. Zooms ✅ (4 boutons de 44 px, aucun recouvert à l'arrivée, sauf la limite ci-dessous).
  5. Carte visible à l'arrivée à 667 × 375 ✅ (165 px, 124 px avec bandeau).
  6. Tiroir ✅ (légende, frise, liste, crédit).
  7. Message court ✅ (écart au centre 0 px de 320 à 740 px ; à 360 : x = 47 à 313).
  8. e2e « Atlas » ✅ (vérification du paysage, toujours 6 parcours).
  9. Contraste ✅ (recalculé, plus faible valeur clair / sombre : bouton et année 14,8 / 13,8 ; bascule 5,27 / 6,46 ; fiche 6,12 / 5,36 ; tiroir 5,76 / 7,82).
- Critères d'origine : tous tenus, y compris 667 × 375, PC et contraste (les deux cases non cochées plus haut sont vérifiées).
- Non-régression : portrait 353 / 557 / 628 px, page = fenêtre, aucun contrôle recouvert, avec et sans bandeau, rotation aller-retour ✅ ; focus (tiroir, Échap, choix d'une civilisation) ✅ ; étiquettes : code inchangé, aucun chevauchement aux contrôles faits ✅ ; 768 et 1440 contre `main` : mêmes positions, écarts déjà connus (curseur et liste 3 à 7 px, fiche 1 px).
- Diff : conforme (`MapPage.jsx`, `LegendeSheet.jsx`, `index.css`, `parcours.spec.js`, tous dans la liste).
- Relecture factuelle (contenu) : sans objet.
- Limite connue, jugée acceptable (cas extrême, hors critères) : à 568 × 320 avec le bandeau « Hors ligne », 69 px de carte à l'arrivée ; « Vue d'ensemble » et « conflits » ne montrent que 11 px tant qu'on n'a pas un peu défilé (ensuite entiers) ; « Fermer » d'un conflit reste cliquable.
- À signaler : le message court est désormais centré aussi à partir de 768 px (correction du défaut de `main`, seul changement de comportement sur PC hors étiquettes).
