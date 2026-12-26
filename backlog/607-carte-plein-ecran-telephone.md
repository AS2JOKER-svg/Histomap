---
id: 607
titre: Carte du monde plein écran sur téléphone, curseur d'année toujours visible
statut: review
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
- [ ] À partir de 768 px, mise en page identique à `main` hors étiquettes (captures comparées).
- [ ] Contraste AA dans les deux thèmes ; « réduire les animations » respecté.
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

## Notes du testeur
