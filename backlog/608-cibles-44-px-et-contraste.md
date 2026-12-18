---
id: 608
titre: Accessibilité : cibles tactiles à 44 px partout, contraste des cartes de salle
statut: ready
executant: dev-front
complexite: standard
ux: oui
contenu: non
taille: M
phase: 1
fichiers: [front/src/index.css, front/src/lib/color.js, front/src/pages/CivilizationPage.jsx, front/src/pages/WarDossierPage.jsx, front/src/pages/WarsPage.jsx, front/src/pages/MapPage.jsx, front/src/components/timeline/EpochTimeline.jsx, front/src/components/timeline/EpochSwitcher.jsx, front/src/components/timeline/CivPreview.jsx, front/src/components/revision/MiniMap.jsx, front/src/components/revision/RevisionCard.jsx, front/src/components/ui/Breadcrumbs.jsx, front/src/components/war/WarMap.jsx, front/src/layouts/AppShell.jsx, front/scripts/test-aventure.mjs]
---
## Contexte
Audit UX complet du 18/12/2026 (`docs/audit/ux-2026-12-18.md`, M4, m8, piste 4). Principe 5 de `CLAUDE.md` (boutons ≥ 44 px) non respecté sur des commandes de navigation. Relevé dans le code au cadrage du sprint 004 (18/12/2026) :

| Élément | Où | Aujourd'hui |
|---|---|---|
| Onglets de la fiche (Résumé, Histoire…) | `pages/CivilizationPage.jsx` ~l. 123 | `h-10` |
| Puces de découvertes de la fiche | `pages/CivilizationPage.jsx` ~l. 522 | `chip h-9` |
| « Voir le territoire dans le temps » | `pages/CivilizationPage.jsx` ~l. 180 | lien texte, 20 px |
| Ancres du dossier de guerre (L'essentiel, Batailles…) | `pages/WarDossierPage.jsx` ~l. 103 | `chip h-9` |
| Puces civilisations et batailles du dossier | `pages/WarDossierPage.jsx` ~l. 158 et ~l. 280 | `chip h-10` |
| Filtres d'époque de Guerres | `pages/WarsPage.jsx` ~l. 171 | `chip h-9` |
| Zoom de la frise (−, %, +) | `components/timeline/EpochTimeline.jsx` ~l. 168-178 | `w-9 h-9` |
| Filtres continent de la frise | `components/timeline/EpochTimeline.jsx` ~l. 410 | `h-9` |
| Sélecteur d'époque | `components/timeline/EpochSwitcher.jsx` ~l. 25 | `h-10` |
| Fermer l'aperçu de civilisation | `components/timeline/CivPreview.jsx` ~l. 82 | `w-10 h-10` |
| Carte : bouton d'en-tête, puces civilisations, commandes (zoom, vue d'ensemble, conflits), fermer | `pages/MapPage.jsx` ~l. 170, 277, 316, 345 | `h-10`, `w-10 h-10`, `w-9 h-9` |
| Boutons d'année des cartes de salle (800 / 900 / 1000) | `components/revision/MiniMap.jsx` ~l. 110 | `h-9` |
| Fil d'Ariane des fiches | `components/ui/Breadcrumbs.jsx` | `px-2 py-1`, 28 px |
| Logo (lien vers l'Aventure) et menu PC | `layouts/AppShell.jsx` ~l. 48-67 | `w-9 h-9`, `h-9` |
| Marqueur de bataille | `components/war/WarMap.jsx` | 11 × 11 px |

Contraste (m8) : le fond de la couverture des cartes de salle (`CoverCard` de `components/revision/RevisionCard.jsx`) est `solidBg(civ.color)`, réglé à 4,5 : 1 pile avec le blanc (`readableOn(hex, '#ffffff')`). Mais plusieurs textes posés dessus sont **en opacité réduite** (`opacity-90`, `opacity-95`, et `opacity-85` ~l. 290) : leur contraste réel tombe sous 4,5 : 1 pour les teintes limites (Scandinavie : 4,52 : 1 mesuré en début de dégradé). Décision de l'utilisateur au cadrage : **on fonce un peu la teinte de la carte de salle seulement**, jamais la couleur de la civilisation sur la carte du monde.

## Spec
1. **Cibles à 44 px** : chaque élément du tableau offre une zone touchable d'au moins 44 × 44 px (hauteur ≥ 44 px ; largeur ≥ 44 px pour les boutons-icônes).
   - De préférence, la vraie taille : `h-11` / `min-h-11` / `w-11` (les puces et les onglets gardent leur style, un peu plus hauts).
   - Seulement là où la vraie taille casserait la mise en page (fil d'Ariane, marqueur de bataille, éventuellement le logo) : une zone élargie invisible. Utilitaire CSS unique dans `index.css` (par exemple `.cible-44` : `position: relative` et `::after` centré de 44 × 44 px au moins), ou, dans le SVG de `WarMap.jsx`, un cercle transparent de rayon suffisant (22 px à l'écran) qui reçoit le clic, sans changer le dessin du marqueur.
   - « Voir le territoire dans le temps » devient un bouton de 44 px de haut (`inline-flex items-center min-h-11`), sans changer son style de lien.
   - Le menu PC (`AppShell.jsx`) : liens à 44 px (`h-11`) ; l'en-tête garde `h-16`.
2. **Contraste de la carte de salle** : nouvelle fonction exportée dans `lib/color.js`, par exemple `fondCarteSalle(hex)`, qui fonce la teinte jusqu'à ce que le texte blanc **à l'opacité la plus faible utilisée sur la carte** atteigne 4,5 : 1 (calcul : blanc mélangé au fond selon l'opacité, puis contraste avec le fond). `CoverCard` (et l'élément « courant » en `text-white` ~l. 285-290 s'il est posé sur la même teinte) l'utilise à la place de `solidBg`. `solidBg` et la couleur sur la carte du monde ne changent pas.
3. **Test** dans `front/scripts/test-aventure.mjs` : un seul test qui parcourt **toutes les civilisations** du contenu (les 214) et vérifie que le texte blanc à l'opacité la plus faible de la carte de salle a un contraste ≥ 4,5 : 1 sur `fondCarteSalle(couleur)`. Il échoue avec l'ancien fond (`solidBg`) pour au moins une salle : le noter dans les Notes du développeur (preuve que le test protège la règle).

Hors périmètre : liens dans le corps du texte (21-24 px : exception « en ligne » des règles WCAG), nœuds de l'Aventure (déjà conformes), refonte visuelle (phase 4), barre du bas (déjà ≥ 44 px), nouveau parcours e2e (budget de 8 : pas d'ajout).

## Critères d'acceptation
- [ ] Chaque élément du tableau, mesuré à 360 × 640 et à 1440 × 900 (Playwright, `getBoundingClientRect` de l'élément, ou de sa zone élargie `::after` / cercle transparent), fait au moins 44 px de haut, et 44 px de large pour les boutons-icônes et le marqueur de bataille.
- [ ] Aucun débordement horizontal à 360 px sur la fiche, le dossier de guerre, Guerres, la frise et la carte (`document.documentElement.scrollWidth <= 360`).
- [ ] `fondCarteSalle` existe dans `front/src/lib/color.js` et `CoverCard` l'utilise ; `grep -n "solidBg" front/src/components/revision/RevisionCard.jsx` ne montre plus `solidBg` pour le fond de la couverture.
- [ ] Le nouveau test parcourt toutes les civilisations et passe ; les Notes du développeur indiquent combien de salles échouaient avec `solidBg`.
- [ ] La couleur des civilisations sur la carte du monde est inchangée (`WorldMap.jsx` non modifié).
- [ ] `npm test` vert (96 tests unitaires attendus, 6 e2e), `npm run lint` à 0 erreur.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `front/src/lib/color.js` — `fondCarteSalle`
- [ ] Étape 2 : `front/scripts/test-aventure.mjs` — test de contraste sur toutes les civilisations (vérifier qu'il échoue avec `solidBg`)
- [ ] Étape 3 : `front/src/components/revision/RevisionCard.jsx` — couverture sur `fondCarteSalle`
- [ ] Étape 4 : `front/src/index.css` — utilitaire de zone élargie (si nécessaire)
- [ ] Étape 5 : `front/src/pages/CivilizationPage.jsx` — onglets, puces, « Voir le territoire dans le temps »
- [ ] Étape 6 : `front/src/pages/WarDossierPage.jsx` et `front/src/pages/WarsPage.jsx` — ancres, puces, filtres
- [ ] Étape 7 : `front/src/components/timeline/EpochTimeline.jsx`, `EpochSwitcher.jsx`, `CivPreview.jsx` — zoom, filtres, sélecteur, fermer
- [ ] Étape 8 : `front/src/pages/MapPage.jsx` — en-tête, puces, commandes, fermer
- [ ] Étape 9 : `front/src/components/revision/MiniMap.jsx` — boutons d'année
- [ ] Étape 10 : `front/src/components/ui/Breadcrumbs.jsx` — fil d'Ariane
- [ ] Étape 11 : `front/src/components/war/WarMap.jsx` — zone de clic des marqueurs de bataille
- [ ] Étape 12 : `front/src/layouts/AppShell.jsx` — logo et menu PC
- [ ] Étape 13 : Notes du développeur, `npm test`, statut `review`

## Notes du développeur

## Notes du testeur
