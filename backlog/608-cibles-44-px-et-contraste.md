---
id: 608
titre: Accessibilité : cibles tactiles à 44 px partout, contraste des cartes de salle
statut: done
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
- [x] Chaque élément du tableau, mesuré à 360 × 640 et à 1440 × 900 (Playwright, `getBoundingClientRect` de l'élément, ou de sa zone élargie `::after` / cercle transparent), fait au moins 44 px de haut, et 44 px de large pour les boutons-icônes et le marqueur de bataille.
- [x] Aucun débordement horizontal à 360 px sur la fiche, le dossier de guerre, Guerres, la frise et la carte (`document.documentElement.scrollWidth <= 360`).
- [x] `fondCarteSalle` existe dans `front/src/lib/color.js` et `CoverCard` l'utilise ; `grep -n "solidBg" front/src/components/revision/RevisionCard.jsx` ne montre plus `solidBg` pour le fond de la couverture.
- [x] Le nouveau test parcourt toutes les civilisations et passe ; les Notes du développeur indiquent combien de salles échouaient avec `solidBg`.
- [x] La couleur des civilisations sur la carte du monde est inchangée (`WorldMap.jsx` non modifié).
- [x] `npm test` vert (96 tests unitaires attendus, 6 e2e), `npm run lint` à 0 erreur.

## Journal de relais
Dernier moteur : claude-sonnet (palier 3) | Heure : 18/12/2026 | En cours : terminé (statut review)
- [x] Étape 1 : `front/src/lib/color.js` — `fondCarteSalle`
- [x] Étape 2 : `front/scripts/test-aventure.mjs` — test de contraste sur toutes les civilisations (vérifier qu'il échoue avec `solidBg`)
- [x] Étape 3 : `front/src/components/revision/RevisionCard.jsx` — couverture sur `fondCarteSalle`
- [x] Étape 4 : `front/src/index.css` — utilitaire de zone élargie (inutile : aucun élément n'en a eu besoin, `index.css` non modifié)
- [x] Étape 5 : `front/src/pages/CivilizationPage.jsx` — onglets, puces, « Voir le territoire dans le temps »
- [x] Étape 6 : `front/src/pages/WarDossierPage.jsx` et `front/src/pages/WarsPage.jsx` — ancres, puces, filtres
- [x] Étape 7 : `front/src/components/timeline/EpochTimeline.jsx`, `EpochSwitcher.jsx`, `CivPreview.jsx` — zoom, filtres, sélecteur, fermer
- [x] Étape 8 : `front/src/pages/MapPage.jsx` — en-tête, puces, commandes, fermer
- [x] Étape 9 : `front/src/components/revision/MiniMap.jsx` — boutons d'année
- [x] Étape 10 : `front/src/components/ui/Breadcrumbs.jsx` — fil d'Ariane
- [x] Étape 11 : `front/src/components/war/WarMap.jsx` — zone de clic des marqueurs de bataille
- [x] Étape 12 : `front/src/layouts/AppShell.jsx` — logo et menu PC
- [x] Étape 13 : Notes du développeur, `npm test`, statut `review`

## Notes du développeur
**Fichiers touchés** : `front/src/lib/color.js`, `front/scripts/test-aventure.mjs`, `RevisionCard.jsx`, `CivilizationPage.jsx`, `WarDossierPage.jsx`, `WarsPage.jsx`, `MapPage.jsx`, `EpochTimeline.jsx`, `EpochSwitcher.jsx`, `CivPreview.jsx`, `MiniMap.jsx`, `Breadcrumbs.jsx`, `WarMap.jsx`, `AppShell.jsx`. `index.css` non modifié (aucune zone élargie CSS n'a été nécessaire ; l'utilitaire `.cible-44` écrit puis retiré car inutilisé).

**Cibles à 44 px, élément par élément** (vraie taille partout sauf deux cas) :
- Vraie taille `h-11` / `w-11` : onglets de la fiche, puces de découvertes, ancres / puces civilisations / puces batailles du dossier de guerre, filtres d'époque de Guerres, zoom de la frise (`btn-icon` par défaut = 44 × 44 ; bouton « Zoom » `w-14 h-11`), filtres continent, sélecteur d'époque, fermer l'aperçu (`w-11 h-11`, titre en `pr-12`), carte (bouton d'en-tête, puces, commandes `w-11 h-11`, fermer du conflit `btn-icon` avec `top-1 right-1`, titre en `pr-10`), boutons d'année de MiniMap, logo `w-11 h-11` (en-tête toujours `h-16`) et menu PC `h-11`.
- « Voir le territoire dans le temps » : `inline-flex items-center min-h-11`, style de lien inchangé.
- Fil d'Ariane : le lien devient `inline-flex items-center min-h-11` ; la pastille visible garde sa taille (span intérieur avec `group-hover`) ; `mb-4` devient `mb-2` pour garder la même hauteur totale de bloc. (Une zone `::after` aurait été coupée par l'`overflow-x-auto` du `nav`.)
- Marqueur de bataille (`WarMap.jsx`) : dessin inchangé ; un cercle transparent reçoit le clic (`role="button"`, `aria-label` conservés) avec un rayon de 22 px écran, recalculé à la taille réelle du SVG (ResizeObserver) ; la carte garde `viewBox` 360 × 240.

**Contraste** : `fondCarteSalle(hex)` (+ `contrasteBlancSur`, `OPACITE_TEXTE_CARTE = 0.85`) dans `color.js` : part de `solidBg` et fonce par pas de 1 % jusqu'à ce que le blanc à 85 % d'opacité (la plus faible utilisée : `opacity-85` de l'élément courant ; la couverture est à 90 / 95 %) atteigne 4,5:1 sur le fond. `CoverCard` et l'élément « courant » du schéma « Avant · après » (même teinte, texte blanc) l'utilisent ; `solidBg` reste pour les pastilles (texte à pleine opacité) ; `WorldMap.jsx` non touché.
**Test** : un seul test sur les 214 salles (couleur issue de `assemble(content)` car elle vient de la lignée). Avec `solidBg` au lieu de `fondCarteSalle`, le test échoue ; mesuré par script : **144 salles sur 214** passaient sous 4,5:1 à 85 % d'opacité avec `solidBg` (ex. hominides-est, sahara-pasteurs, europe-paleo) ; **0** avec `fondCarteSalle`.

**Mesures Playwright** (build, `getBoundingClientRect`, 360 × 640 et 1440 × 900) : fiche (tous onglets), dossier de guerre, Guerres, frise d'une époque, carte, `/fiche/rome` : tous les éléments du tableau mesurent ≥ 44 px (hauteur ; largeur ≥ 44 pour zoom, fermer aperçu, commandes carte, marqueurs de bataille : 44,0 × 44,0 aux deux tailles). Clic à 20 et 21,5 px du centre d'un marqueur : ouvre la bataille ; à 60 px : non. `scrollWidth` = 360 / 360 et 1440 / 1440 sur toutes les pages mesurées. Captures 390 × 844 et 360 × 640, clair et sombre, regardées (fiche, salle, frise, guerre, carte).
**Non mesuré directement** : la croix de fermeture de la fenêtre « conflit » de la carte (classe `btn-icon` = 44 × 44 par construction, pas ouverte dans le script) ; les puces de découvertes (onglet Société) : classe `h-11`, absentes des pages mesurées.

**Hors tableau, laissés tels quels (constat)** : barres de civilisation de la frise (40 px de haut, boutons « Aller à… ») et flèches « La suite » (24 × 24) ; puce « Voir sur la carte » de la page d'époque (`EpochPage.jsx`, 32 px) ; étiquettes d'époque (16 px) sous la ligne de temps de la carte à 1440 ; lien de crédit « historical-basemaps » (14 px) ; boutons « ref-link » en ligne dans le texte (exception « en ligne »). À traiter dans un ticket dédié si souhaité.

**Tests** : `npm run lint` → 0 erreur (21 avertissements déjà présents) ; `npm test` → lint, contenu, validateurs, 96 tests unitaires, build, 6 e2e réussis (≈ 55 s).


### Correction après la 1re revue
- `WarMap.jsx` : le rayon de la zone touchable de chaque bataille de la phase vaut `min(max(6, 22 px à l'écran), moitié de la distance au marqueur actif le plus proche de la même phase)` (fonction `rayonZone`). Un toucher au centre d'un marqueur visible ouvre donc toujours sa propre bataille.
- Deuxième cause trouvée à la vérification : le halo pulsant (`map-pulse`, r = 10) d'un marqueur voisin captait aussi le toucher ; il reçoit maintenant `pointerEvents="none"` (dessin inchangé).
- Écart assumé : le plancher de 6 (dessin visible) ne vaut que pour la partie « 22 px » ; pour les paires quasi confondues (Orléans/Patay, Eylau/Friedland, Essling/Wagram : 1 à 4 px de zone) c'est la moitié de la distance qui l'emporte, sans quoi le centre d'un marqueur appartiendrait à son voisin. Ces paires n'atteignent pas 44 px : les puces « batailles » sous la carte restent l'accès sûr.
- Vérification Playwright (build, 360 × 640, scroll sous l'en-tête fixe) : 5 dossiers, toutes les phases, `elementFromPoint` au centre de chacune des 65 zones de bataille : **0 cas faux** (12 avant la correction du halo). 36 de ces 65 zones mesurent encore 44 × 44 ; les 29 autres sont réduites (de 1 à 42 px) parce qu'un marqueur actif est trop proche. Pas de nouvel e2e (budget).
- `npm test` complet après correction : lint 0 erreur, 96 tests unitaires, build, 6 e2e réussis.

### 2e correction après test UX (M1, accordée exceptionnellement)
- `WarMap.jsx` : `rayon = max(R_MARQUEUR, min(22 px à l'écran, d/2))` : la zone ne descend jamais sous le marqueur dessiné (r = 6). Pour les paires quasi confondues, le disque dessiné au-dessus (dernier dans l'ordre du SVG) l'emporte là où ils se recouvrent, comme avant le ticket. Aucune phrase ajoutée sous la carte.
- Vérification Playwright à 360 × 640, 5 dossiers, toutes les phases, 65 zones de bataille (`elementFromPoint`) :
  - (a) 57 batailles non quasi confondues (voisin le plus proche à 12 unités ou plus) : le centre ouvre sa propre bataille, **0 cas faux**.
  - (b) 8 batailles en paires proches (Crécy/Calais 10,8 ; Orléans/Patay 4,0 ; Eylau/Friedland 3,3 ; Essling/Wagram 1,0) : chacune est touchable quelque part sur son disque dessiné (grille de points sur le disque), y compris Eylau, Orléans et Essling. Le centre d'Orléans, d'Eylau et d'Essling ouvre la bataille voisine (le disque du dessus l'emporte dans la partie recouverte) ; ceux de Crécy et de Calais ouvrent la leur.
  - Comparaison avec `main` (build de `main` copié hors du dépôt, même script) : sur `main`, Crécy, Orléans, Eylau et Essling n'étaient touchables **nulle part** (le halo pulsant du marqueur voisin, dessiné après, captait le toucher) et le centre de 4 autres batailles non confondues (Écluse, Pontvallain, Marne 1918, Bataille de France) n'ouvrait pas la bonne. La branche corrige donc ces cas déjà cassés avant le ticket (halo en `pointerEvents="none"`).
  - (c) 36 zones sur 65 mesurent 44 × 44 px ; les 29 autres sont réduites par un voisin trop proche (les puces « batailles » restent l'accès sûr). Sur `main`, aucune n'atteignait 44 px.
- `npm test` complet après la 2e correction : lint 0 erreur, 96 tests unitaires, build, 6 e2e réussis.

## Notes du testeur
### Verdict du 2026-12-18 : RENVOYÉ
- Tests : `npm test` → lint 0 erreur (21 avertissements existants), 96 tests unitaires (≈ 7 s, budget 15 s respecté), build, 6 e2e réussis. `npm run data` non lancé (ticket sans contenu).
- Critères :
  - Cibles ≥ 44 px (360 × 640 et 1440 × 900, `getBoundingClientRect` sur toutes les pages du tableau) : ✅ pour tous les éléments du tableau (onglets, puces, ancres, filtres, zoom, sélecteur, fermer, carte, MiniMap, fil d'Ariane, logo, menu PC). Reste < 44 px, hors tableau : liens `ref-link` en ligne, barres de civilisation de la frise, flèches « La suite », « Voir sur la carte » (EpochPage), étiquettes d'époque de la carte, crédit historical-basemaps, et les boutons de phase du dossier de guerre (29 × 44 px à 360 px : hauteur conforme, largeur non listée au tableau).
  - Marqueur de bataille ≥ 44 px : ❌ voir correction 1 (la zone de 44 px existe mais fait ouvrir la mauvaise bataille).
  - Aucun débordement à 360 px : ✅ `scrollWidth` = 360 (fiche rome × 3 onglets, dossier de guerre, Guerres, frise, carte, Aventure) ; 1440 = 1440 aussi.
  - `fondCarteSalle` dans `color.js`, utilisé par `CoverCard` et l'élément « courant » : ✅ (`solidBg` ne reste que sur les pastilles l. 161 et 308 de `RevisionCard.jsx`) ; `WorldMap.jsx` non modifié ✅.
  - Test : ✅ un seul test, 214 salles ; remplacé par `solidBg` il échoue (`hominides-est`, `sahara-pasteurs`, `europe-paleo`, … : 144 salles) ; annulé, `git status` propre.
  - `npm test` vert, lint 0 erreur : ✅.
- Diff : conforme (15 fichiers, tous dans la liste ; `index.css` non touché, légitime ; aucun `.env`, aucun test retiré, couleurs en classes de thème).
- Relecture factuelle (contenu) : sans objet (ticket d'interface).
- Corrections demandées :
  1. `front/src/components/war/WarMap.jsx` (cercle transparent, `r={Math.max(10, CIBLE_PX / echelle)}`) — les zones de 22 px se chevauchent : mesuré à 360 px (SVG de 326 px) sur les 5 dossiers, un toucher au centre du marqueur visible ouvre une AUTRE bataille dans 8 phases : Guerre de Cent Ans phase 1 (Écluse et Crécy → Calais), phase 2 (Pontvallain → La Rochelle), phase 5 (Orléans → Patay) ; Napoléoniennes phase 2 (Eylau → Friedland), phase 3 (Essling → Wagram) ; 1re Guerre mondiale phase 3 (Verdun → Somme), phase 5 (Marne 1918 → Amiens) ; 2e Guerre mondiale phase 2 (Bataille de France → Dunkerque). Avant le ticket, les marqueurs de Crécy, Écluse, Pontvallain, Verdun, Marne 1918 et France (16 à 25 px d'écart) se touchaient chacun sur leur propre dessin : c'est une régression. Attendu : limiter le rayon de la zone de chaque marqueur actif à la moitié de la distance au marqueur actif le plus proche (jamais moins que le dessin visible, rayon 6 + trait ≈ 7 unités ; au plus 22 px), pour que le centre de chaque marqueur visible appartienne toujours à sa propre bataille. Les paires quasi confondues (Orléans/Patay 4 unités, Eylau/Friedland 3, Essling/Wagram 1) ne peuvent pas atteindre 44 px chacune : le dire dans les Notes (les puces « batailles » sous la carte restent l'accès sûr). Vérification attendue : script Playwright à 360 px, `document.elementFromPoint` au centre de chaque marqueur visible (cercle `r="6"`) de chaque phase des 5 dossiers renvoie le bouton de la même bataille ; pas de nouveau e2e (budget).
- Remarques non bloquantes : (a) focus clavier et `aria-label` des marqueurs inchangés (`role="button"` sans `tabindex` avant comme après : pas une régression) ; (b) pastille de la liste à `solidBg(civ.color)` avec `opacity` 0,8 à 1 (RevisionCard l. 161) : texte blanc sous 4,5:1 possible pour les teintes limites, hors périmètre de ce ticket, à noter pour un ticket d'accessibilité ; (c) les boutons de phase du dossier de guerre (29 px de large à 360 px) et les éléments « hors tableau » restent à traiter dans un ticket dédié si souhaité.

### Verdict (2e revue) du 2026-12-18 : VALIDÉ avec réserve
- Tests : build propre ; `npm test` relancé par le chef de projet (vert) ; correction relue (seuls `WarMap.jsx` et le ticket changent ; `rayonZone` = min(max(6, 22 px écran), moitié de la distance au marqueur actif voisin le plus proche) ; halo pulsant en `pointerEvents="none"`).
- Critères : marqueur de bataille ✅ au sens de la correction demandée : à 360 px, `elementFromPoint` au centre de chaque marqueur visible, 5 dossiers, 34 phases, 65 zones : 0 cas où la mauvaise bataille s'ouvre (avant : 8 phases fausses). 36 zones sur 65 restent à 44 × 44 ; les autres sont réduites par un voisin (9,8 à 41,6 px ; Orléans/Patay 3,7 px, Eylau/Friedland 3 px, Essling/Wagram 0,9 px de diamètre). Les autres critères sont inchangés depuis la 1re revue (✅).
- Diff : conforme. Relecture factuelle : sans objet.
- Réserve (acceptée, non bloquante) : avant le ticket, dans les 3 paires quasi confondues, la bataille dessinée au-dessus (la 2e : Patay, Friedland, Wagram) se touchait sur tout son disque (12 unités) et la 1re seulement sur un croissant de 1 à 4 unités ; maintenant les deux zones sont minuscules, donc ces 3 batailles sont moins faciles à toucher au doigt sur la carte qu'avant. Un toucher à côté ouvre le pays, jamais une mauvaise bataille ; l'accès sûr reste les puces « batailles » (44 px) sous la carte. À traiter si souhaité : garder un rayon plein au marqueur du dessus et réduire seulement l'autre.

### Verdict (3e revue, point WarMap seul) du 2026-12-18 : VALIDÉ, réserve levée
- Tests : build propre ; `npm test` relancé par le chef de projet (vert). Diff de la 2e correction relu : seul `rayonZone` change (`max(6, min(22 px écran, d/2))`).
- Mesure : 360 × 640, 5 dossiers, 34 phases, 65 zones, `elementFromPoint` au centre et sur une grille de points (pas de 0,5 px) du disque dessiné de chaque marqueur. 62 centres ouvrent leur propre bataille (les 57 batailles isolées et 5 des 8 batailles des paires) ; 3 centres ouvrent la voisine, uniquement dans les paires quasi confondues (Orléans → Patay, Eylau → Friedland, Essling → Wagram), attendu puisque le disque du dessus l'emporte. Aucune bataille sans point propre sur son disque dessiné : Orléans 115 points sur 300, Eylau 88 sur 300 (Eylau s'ouvre de nouveau, contrairement à `main`), Essling 11 sur 300 (croissant d'environ 1 px). 35 zones sur 65 à 44 × 44 (36 annoncées par le développeur ; différence d'un pixel d'arrondi, sans effet).
- Réserve de la 2e revue : levée. Patay, Friedland et Wagram sont de nouveau touchables sur tout leur disque (comme avant le ticket) et plus aucune bataille n'est en dessous de l'état de `main`. Reste, hors périmètre : le croissant d'Essling est très étroit (1 unité d'écart avec Wagram) ; l'accès sûr reste les puces « batailles » de 44 px sous la carte.
