---
id: 607
titre: Carte du monde plein écran sur téléphone, curseur d'année toujours visible
statut: en-cours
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
- [ ] À 360 × 640, 390 × 844 et 412 × 915, dès l'arrivée sur `#/carte` : curseur, lecture et flèches entièrement visibles au-dessus de la barre d'onglets, sans défiler ; `document.documentElement.scrollHeight` ≤ hauteur de la fenêtre + 1.
- [ ] Hauteur de la carte à 390 × 844 : au moins 480 px ; à 360 × 640 : au moins 290 px (mesures dans les notes).
- [ ] À 667 × 375 : carte d'au moins 200 px, curseur visible à tout moment.
- [ ] Glisser sur la carte ne fait jamais défiler la page en portrait.
- [ ] Tiroir : toutes les civilisations de la carte, légende, lien vers la frise, crédit ; Tab reste dans le tiroir ; Échap ferme et rend le focus au bouton.
- [ ] `#/carte?annee=1279`, `?annee=-323&civ=carthage`, `?annee=…&salle=…` (Mongols, Tonga) fonctionnent comme sur `main`.
- [ ] Aucun chevauchement entre deux noms affichés à 390 × 844 et 1440 × 900, zoom 1 et zoom 3, pour −323, 117, 800, 1279, 1492 et 1914 (script de mesure cité) ; en 1279, « Saint-Empire romain germanique » n'est pas sous une pastille.
- [ ] Test unitaire de `etiquettes.js` : aucune paire gardée ne se chevauche, priorités respectées, cas de la pastille.
- [ ] « Revoir la carte » (`CarteSource.jsx`) : parcours e2e existant vert, focus inchangé.
- [ ] À partir de 768 px, mise en page identique à `main` hors étiquettes (captures comparées).
- [ ] Contraste AA dans les deux thèmes ; « réduire les animations » respecté.
- [ ] `npm test` vert ; pas de nouveau parcours e2e, une vérification du curseur visible ajoutée au parcours « Atlas ».

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `front/src/lib/isoler.js` et `CarteSource.jsx`
- [ ] Étape 2 : `front/src/lib/etiquettes.js` et son test
- [ ] Étape 3 : étiquettes dans `WorldMap.jsx`
- [ ] Étape 4 : `LegendeSheet.jsx`
- [ ] Étape 5 : mise en page téléphone dans `MapPage.jsx` (et `AtlasSwitch.jsx`, `index.css` si besoin)
- [ ] Étape 6 : `TimeSlider.jsx`, zone tactile de 44 px
- [ ] Étape 7 : paysage, conflit, message court, vue depuis une salle
- [ ] Étape 8 : parcours e2e « Atlas », mesures, Notes du développeur, `npm test`, statut `review`

## Notes du développeur
## Notes du testeur
