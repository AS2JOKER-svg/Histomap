---
id: 111
titre: Fin de Découvrir — « Voir sur la carte » et « Voir sur la frise »
statut: done
executant: dev-front
complexite: standard
ux: oui
contenu: non
taille: S
phase: 1
fichiers: [front/src/pages/SallePage.jsx, front/src/lib/revision.js, front/scripts/test-aventure.mjs, front/src/pages/MapPage.jsx, front/src/components/timeline/CivPreview.jsx, front/src/components/map/WorldMap.jsx, front/src/lib/map.js, front/tests/e2e/parcours.spec.js]
---
## Contexte
L'Aventure et l'Atlas sont deux mondes séparés : après une salle, rien n'invite à voir le territoire sur la carte du monde ni la place de la civilisation sur la frise, alors que c'est notre force. Écran de fin : `EtapeFin` (`front/src/pages/SallePage.jsx:291`). Pont léger en attendant la collection (phase 3). À faire après : 101 (même fichier).
Vérifié dans le code :
- `#/carte?annee=<année>&civ=<id>` ouvre la carte à cette année, civilisation sélectionnée (`MapPage.jsx`) ; `#/frise/<époque>?focus=<id>` centre la barre et la fait pulser (`EpochTimeline.jsx`).
- Années où une civilisation a un territoire : `map-presence.json` (`PRESENCE`, `lib/revision.js`). **14 salles n'en ont aucune** (Pount, Phéniciens, Rapa Nui, Singapour…).
- `mapYears(civ, 1)` divise par zéro : ne pas l'utiliser pour une seule année.

## Spec
- Nouvelle fonction pure `anneeCarte(civ)` dans `lib/revision.js` : l'année du milieu de la liste de présence, ou `null` si la liste est vide.
- Fin de Découvrir : deux liens discrets, « Voir sur la carte du monde » et « Voir sur la frise », **après les boutons principaux** (décision du chef de projet après la 1re revue ; d'abord prévus sous « Ce qui s'ouvre »). Sans année de carte : seulement la frise (décision de l'utilisateur, 24/12/2026).
- Les boutons principaux (« Passer l'épreuve », « Salle suivante », « Approfondir ») gardent leur place, leur ordre et leur poids visuel.
- Les liens passent par `faire(...)`, comme les autres boutons, pour ne pas sauter une récompense en attente.
- Retour depuis la carte ou la frise : la carte du parcours, jamais la séance terminée (qui se relancerait).
- Hors périmètre : fin d'Approfondir, résultats d'épreuve et de mini-épreuve, refonte de la carte du monde.
- Correction 2, décision de l'utilisateur du 24/12/2026 : le zoom automatique de la vue `?salle=` est limité à environ ×5 (côtes et voisins reconnaissables) ; le zoom manuel est inchangé.
- Correction 3, décision de l'utilisateur du 24/12/2026 : en quittant la vue de salle (année changée, lecture, paramètre retiré), la carte revient dans les limites du monde, au même zoom.

## Critères d'acceptation
- [x] Fin de Découvrir de Carthage : « Voir sur la carte du monde » ouvre une année où Carthage est colorée et sélectionnée ; « Voir sur la frise » ouvre l'Antiquité centrée sur Carthage.
- [x] Depuis ces deux pages, « retour » du navigateur mène à la carte du parcours.
- [x] Une salle du tronc sans territoire n'affiche que le lien vers la frise.
- [x] Un test parcourt les 214 salles : `anneeCarte` rend une année de `PRESENCE`, ou `null` si la liste est vide.
- [x] Liens d'au moins 44 px ; à 360 × 640 et 390 × 844, boutons principaux inchangés.
- [x] `npm test` vert.

## Journal de relais
Dernier moteur : claude-sonnet (palier 3) | En cours : terminé (élargissement compris)
- [x] Étape 1 : `anneeCarte` dans `lib/revision.js`
- [x] Étape 2 : test sur les 214 salles
- [x] Étape 3 : liens et retour dans `EtapeFin`
- [x] Étape 4 : Notes du développeur, `npm test`, statut `review`

## Élargissement (décision de l'utilisateur du 24/12/2026, option A)
Constats du chef de projet et du développeur : sur téléphone, `&civ=` ouvre l'aperçu (`CivPreview`) qui recouvre toute la carte ; la croix de cet aperçu ne reçoit pas le toucher (défaut présent sur `main` : le surtitre de l'en-tête, avec son opacité, passe au-dessus du bouton) ; `gobekli-tepe`, `iberes`, `songhai`, `kongo` et `al-andalus` ne sont pas colorés à l'année ouverte.
- Le lien « Voir sur la carte du monde » ouvre la carte à l'année choisie, **centrée sur le territoire de la salle, mis en valeur, sans aperçu**. Toucher un territoire ouvre l'aperçu, comme aujourd'hui.
- La carte ouverte ainsi colore le territoire au nom de la salle d'où l'on vient, avec la règle des petites cartes de révision (`linkTerritoryFor`, `lib/map.js`). Sans ce paramètre, la carte du monde est inchangée. `?annee=` et `?civ=` gardent leur sens actuel.
- La croix de `CivPreview` fonctionne au toucher et à la souris, sur la frise et sur la carte, sur téléphone et sur PC.
- Hors périmètre : `build-content.mjs`, les données de territoires, la mise en page de la carte (607).

Critères ajoutés :
- [x] À 390 × 844 et 360 × 640, depuis la fin de Découvrir de Carthage, le territoire coloré et mis en valeur est visible sans aucun geste, sans aperçu par-dessus.
- [x] Les 200 salles avec territoire : au moins un territoire est coloré au nom de la salle à l'année ouverte (contrôle par script ou test, dont les cinq salles citées).
- [x] La croix de l'aperçu ferme l'aperçu au toucher, sur la frise et sur la carte (vérification ajoutée à un parcours e2e existant, qui échoue sans le correctif).
- [x] `#/carte?annee=…`, `#/carte?annee=…&civ=…` et la carte ouverte depuis l'Atlas se comportent comme sur `main`.

Journal de relais (suite) :
- [x] Étape 5 : `lib/map.js` et `MapPage.jsx` / `WorldMap.jsx` (paramètre, centrage, mise en valeur)
- [x] Étape 6 : lien dans `EtapeFin`
- [x] Étape 7 : croix de `CivPreview.jsx` et vérification e2e
- [x] Étape 8 : Notes du développeur, `npm test`, statut `review`

## Notes du développeur

**Fichiers** : `front/src/lib/revision.js` (`anneeCarte`), `front/src/pages/SallePage.jsx` (`EtapeFin`), `front/scripts/test-aventure.mjs` (1 test, 214 salles).

**Choix**
- `anneeCarte` : élément du milieu de la liste de présence (même arrondi que `mapYears` pour sa carte du milieu) ; Carthage → -323.
- Retour : au clic, l'entrée d'historique de la séance est remplacée par `/`, puis la page est ouverte. Le tout passe par `faire(...)`.
- Liens en une ligne (globe / frise), 13 px, soulignés, `text-ink`, 44 px de haut, focus global visible. Ce sont des `button` (comme les autres actions de l'écran, à cause de `faire`).
- Placement : voir « Corrections » plus bas (les liens sont après les boutons principaux).
- Test : `lib/revision.js` dépend de Vite (`import.meta.glob`, JSON), le test le charge donc par `ssrLoadModule` puis referme le serveur (environ 0,5 s). Il vérifie aussi que l'année est une année de `map-years.json`, donc affichée telle quelle par la page Carte.

**Vérifications**
- `npm test` (racine) : code 0 ; lint 0 erreur (21 alertes), 97 tests unitaires réussis, 6 e2e réussis, 35 s.
- Playwright jetable (Chrome, app compilée, 390 × 844 et 360 × 640, clair et sombre, « réduire les animations ») :
  - Carthage : URL `#/carte?annee=-323&civ=carthage`, un tracé sélectionné à la couleur de Carthage ; frise de l'Antiquité centrée sur Carthage (capture 390, clair).
  - Retour du navigateur → `#/`, sans séance relancée : depuis la carte (après fermeture du panneau et changement d'année), depuis la frise avant et après le nettoyage de `?focus=`.
  - Récompense en attente (nouveau rang) : la célébration s'affiche, puis la frise ; retour → `#/`.
  - `union-europeenne` (seule salle de tronc sans territoire) : frise seule.
  - Positions de « Passer l'épreuve », « Salle suivante / Retour à la carte » et « Approfondir » identiques au pixel avec et sans les liens (Carthage, Hominidés d'Afrique de l'Est, Union européenne). « Sans » = liens masqués dans la même page.
  - Aucune erreur de console.
- Non vérifié : vrai téléphone Android (bouton retour matériel), Safari, lecteur d'écran.

(Les trois points d'attention de la première passe sont traités par l'élargissement ci-dessous.)

### Élargissement (étapes 5 à 8)
**Choix**
- Paramètre `?salle=<id>` (distinct de `civ`) ; le lien de fin de Découvrir devient `#/carte?annee=…&salle=…`. Il est ignoré si l'id est inconnu ou si la salle n'a pas de territoire cette année-là : on retombe sur la carte du monde.
- **Changer d'année efface `salle`** (curseur, flèches, lecture) : la carte redevient celle du monde. Toucher un territoire ou la liste le garde : l'aperçu s'ouvre par-dessus, et sa fermeture revient à la vue de la salle.
- Couleur, liste « Sur cette carte » et toucher passent tous par `linkTerritoryFor` ; sans paramètre il donne le même résultat que `linkTerritory`.
- Centrage (après chargement de la carte de l'année) sur le plus grand morceau du territoire, plus les morceaux notables qui tiennent avec lui (`cadreTerritoire`, `lib/map.js`) ; zoom 1 à 14 ; 750 ms, sans animation si « réduire les animations ». La page défile pour amener la carte à l'écran.
- Territoire de la salle dessiné en dernier, contour encre, voisins atténués ; territoire minuscule : repère rond et nom au-dessus. Morceau à cheval sur le 180e méridien (Tonga) : on ne cadre que le côté de son centre. Pour un territoire minuscule au bord du monde (Hawaï, Tonga), la carte peut déborder afin de le centrer.
- Croix de `CivPreview` : `z-10` (le surtitre en `opacity-80` passait au-dessus).

**Trouvé en vérifiant : contour à l'envers dans `world_1492.json`** (« Kalinago (Island Carib) », surface d3 d'environ 4π). Il couvre le monde entier et masque tous les territoires dessinés avant lui : **sur `main`, la carte du monde de 1492 est cassée** (Songhaï et Kongo invisibles). Avec `salle`, ce contour n'est pas dessiné. Sans paramètre, rien n'est changé (critère « comme sur `main` ») : à corriger dans les données, ticket à prévoir. Les mini-cartes de révision en 1492 sont probablement touchées (non vérifié).

**Vérifications**
- `npm test` (racine) : code 0 ; lint 0 erreur (21 alertes), 97 tests unitaires, 6 e2e réussis, 48 s.
- Le test des 214 salles vérifie aussi que chaque salle avec territoire a un territoire à son nom à l'année ouverte (`linkTerritoryFor`). Il ne voit pas le dessin.
- Parcours e2e « Atlas » complété (croix touchée sur la frise et la carte) ; sans le `z-10`, il échoue (`intercepts pointer events`).
- Playwright jetable, app compilée : les 200 salles à 360 × 640, territoire ou repère visible sans geste (200 / 200) ; Carthage depuis la fin de Découvrir à 390 × 844 et 360 × 640, clair et sombre, puis retour → `#/` ; captures de 10 salles extrêmes (minuscules, Mongols, Russie, 5 citées) ; liste, aperçu, changement d'année, id inconnu, `?annee` et `?civ` seuls ; glisser l'en-tête ferme toujours l'aperçu ; croix au toucher (360) et à la souris (1280).
- Non vérifié : vrai téléphone, Safari, lecteur d'écran, pincement après un débordement de carte.

### Corrections (après la 1re revue)
- Décision du chef de projet : une seule copie des liens, toujours après « Passer l'épreuve », « Salle suivante » et « Approfondir », sans requête sur la hauteur ; les deux variantes et `ouvreQuelqueChose` sont supprimés (corrige les demandes 1 et 2 du testeur). Contrepartie : sur une salle à longue liste, il faut défiler pour voir les liens.
- Contrôle Playwright comparé à `main` (compilé à part) : hauteurs de 600 à 900 px par pas de 20, plus 701, 712 et 775, à 360 et 390 px de large ; Carthage, Chine impériale (nouveau monde et 6 annexes), Carthage « Découvrir revu », Union européenne (sans territoire). Aucun bouton visible sur `main` ne sort de l'écran, aucun ne descend ; quand le contenu de `main` dépasse l'écran, les boutons sont au même pixel ; sinon ils peuvent remonter de la hauteur des liens. Aucune erreur de console.
- `npm test` (racine) : code 0 ; lint 0 erreur (21 alertes), 97 tests unitaires, 6 e2e réussis.

### Corrections 2 (après le test UX, point majeur M1)
- `WorldMap.jsx` : `K_SALLE = 5` borne le zoom d'arrivée ; `K_MAX` (14) reste le maximum au doigt et à la molette. ×5 gardé : autour des Républiques maritimes, de Göbekli Tepe, du Portugal et des États pontificaux, on reconnaît mers et péninsules ; la côte du Kongo reste lisible. **Limite** : à Hawaï et Tonga il n'y a que l'océan et les îles voisines ; voir un continent demanderait environ ×1,5, ce qui noierait tous les autres petits territoires.
- Le repère rond apparaît désormais sur plus de petits territoires (Républiques maritimes, États pontificaux ; à 360 px aussi Portugal, Göbekli Tepe, Kongo), nom au-dessus.
- Ajout signalé, même effet : quand la borne de la carte repousserait le territoire hors de la moitié centrale de l'écran (Nouvelle-Zélande, coupée au bord droit avant), la carte déborde pour le centrer, comme déjà pour les territoires minuscules.
- Contrôle Playwright : 200 salles à 360 × 640 et 390 × 844, territoire ou repère visible sans geste (400 / 400) ; captures de 10 salles à 360, 390 et 1440 × 900. Sans `salle`, les bornes de la carte sont celles d'avant.
- `npm test` (racine) : code 0 ; lint 0 erreur (21 alertes), 97 tests unitaires, 6 e2e réussis.

### Corrections 3 (après la 3e revue)
- `WorldMap.jsx` : à la sortie d'une vue de salle, `ramenerDansLeMonde` interrompt le zoom d'arrivée puis ramène la position dans `[[0, 0], [vw, h]]` (`z.constrain`), zoom conservé (remonté à 1 si la sortie tombe en plein vol sous 1), en 300 ms ou instantanément avec « réduire les animations ». Rien ne bouge si elle y est déjà. Sans vue de salle préalable, ce code ne s'exécute pas : la carte sans `?salle=` n'a aucun déplacement ajouté.
- Contrôle Playwright : après changement d'année, position dans les limites et petit déplacement sans saut pour les 200 salles à 360 × 640 et 390 × 844 et les 4 salles débordantes à 1440 × 900 ; pour ces 4 salles à 360 et 390 : paramètre retiré, passage vers Carthage, redimensionnement puis sortie, année changée pendant le zoom d'arrivée, lecture lancée aussitôt. 444 vérifications, 0 échec. Sur le code précédent, les 36 vérifications du sous-ensemble « cas » (4 salles) échouent toutes.
- `npm test` (racine) : code 0 ; lint 0 erreur (21 alertes), 97 tests unitaires, 6 e2e réussis.

## Notes du testeur

### Verdict du 2026-12-24 : RENVOYÉ
- Tests : `npm test` (racine) → vert : lint 0 erreur (21 alertes), 97 tests unitaires, 6 e2e réussis. Sans le `z-10` (copie jetable), le parcours « Atlas » échoue (`intercepts pointer events`) : le test protège bien le défaut.
- Critères :
  - Carthage, carte et frise ✅ (`#/carte?annee=-323&salle=carthage`, puis `#/frise/antiquite?focus=carthage`).
  - Retour → `#/` ✅ (carte, y compris après deux changements d'année, et frise ; « avancer » puis double retour sans erreur ; « Nouveau rang » affiché avant la destination).
  - Tronc sans territoire ✅ (`union-europeenne` : frise seule). Pas de liens en fin d'Approfondir ✅ ; résultat d'annexe ✅ (lu dans le code).
  - Test des 214 salles ✅. Liens 44 px et boutons identiques à `main` au pixel à 390 × 844 et 360 × 640 ✅.
  - Territoire visible sans geste, sans aperçu ✅ (200 / 200 à 360 × 640 et 390 × 844, 0 échec).
  - Croix au toucher et à la souris, frise et carte ✅ (390, 360, 1280).
  - Carte sans `salle` comme sur `main` ✅ (22 étapes comparées à 390 et 1440 : mêmes transformations, seules différences la croix réparée et un bruit de quelques px après 8 « Dézoomer » rapides).
  - Spec « les boutons principaux gardent leur place » ❌ entre 701 et environ 775 px de haut (voir ci-dessous).
- Diff : conforme (fichiers de la liste et le ticket ; aucun `.env`, aucun test affaibli, contenu inchangé).
- Relecture factuelle (contenu) : sans objet.
- Corrections demandées :
  1. `front/src/pages/SallePage.jsx` (`liensAtlas`, seuil 700 / 701 px) : quand « Ce qui s'ouvre » a une liste et que l'écran fait plus de 700 px, les liens poussent les boutons de 52 px. Carthage à 360 × 740 : « Approfondir » passe de y 678–722 (visible sur `main`) à y 730–774, **entièrement hors écran** ; à 360 × 701 et 375 × 712, « Salle suivante » est en plus coupée (bas à 720). Attendu : à toute hauteur entre 640 et 900 px (vérifier 701, 712, 740, 760, 780, 800), aucun bouton principal visible sur `main` ne sort de l'écran ; par exemple seuil relevé vers 800–820 px, à vérifier aussi sur une salle à longue liste (nouveau monde et annexes).
  2. Même endroit : entre 700 et 701 px (hauteur fractionnaire, zoom du navigateur), aucune des deux requêtes CSS ne s'applique et les deux copies des liens s'affichent. Attendu : deux conditions exactement complémentaires.

Remarques non bloquantes
- Test unitaire : environ 0,55 s (fichier complet 7,6 s, budget 15 s tenu). Malgré `hmr: false`, Vite 4 ouvre un WebSocket sur le port 24678 le temps du chargement ; port occupé → message « WebSocket server error: Port is already in use », sans échec (vérifié).
- `CLAUDE.md` annonce 96 tests unitaires, il y en a 97 : à mettre à jour à la fusion.
- Après une vue de salle, changer d'année conserve le zoom (comme pour tout changement d'année) ; sur Hawaï ou Tonga, la carte peut rester débordée jusqu'au prochain geste ou « Vue d'ensemble ».

Défaut hors ticket, confirmé sur `main` (ticket à prévoir) : dans `front/public/map/world_1492.json`, « Kalinago (Island Carib) » a un contour à l'envers (geoArea 12,57). Seul cas parmi les 54 `world_*.json`, seule année touchée : 1492. Il masque tout ce qui est dessiné avant lui, sur la carte du monde sans `salle` et sur les mini-cartes (vu : fiche Songhaï, onglet Carte, carte uniformément vide).
- Salles entièrement masquées (32) : aborigenes-australie, hongrie-medievale, france-capet, serg, angleterre, ecosse, moscovie, khanat-de-crimee, italie-maritime, etats-pontificaux, japon-feodal, champa, dai-viet, ayutthaya, sultanat-de-malacca, sultanat-de-delhi, vijayanagara, kanem-bornou, mamelouks, mali, royaume-du-benin, songhai, kongo, monomotapa, maoris, portugal, france-mod, angleterre-mod, songhai-mod, kongo-mod, oyo, chine-mod.
- Partiellement (3) : horde-d-or, reconquista-royaumes, espagne.
- Dont carte de révision « Où sur la carte ? » avec 1492 : france-capet, serg, angleterre, moscovie, khanat-de-crimee, italie-maritime, reconquista-royaumes, japon-feodal, sultanat-de-malacca, vijayanagara, mali, songhai, kongo, monomotapa, espagne, france-mod, angleterre-mod, songhai-mod, kongo-mod, oyo, chine-mod.

### Verdict du 2026-12-24 (2e revue, commit 6447fcd) : VALIDÉ
- Tests : `npm test` (racine) → vert : lint 0 erreur (21 alertes), 97 tests unitaires, 6 e2e réussis.
- Critères :
  - Aucun bouton principal visible sur `main` ne sort de l'écran ✅ (Carthage, Chine impériale à longue liste, Hominidés ; largeurs 360, 375, 390 ; 19 hauteurs de 600 à 900 dont 701, 712, 740, 775 : 0 problème, aucun bouton plus bas que sur `main`). Carthage à 360 × 740 : « Approfondir » à y 678–722 comme sur `main`.
  - Une seule copie des liens, 44 px ✅ ; tabulation « Passer l'épreuve » → « Salle suivante » → « Approfondir » → carte → frise ✅.
  - Pas de liens en fin d'Approfondir ni au résultat d'annexe (Phéniciens, joué jusqu'au bout) ✅ ; Union européenne : frise seule ✅.
  - Deux destinations puis retour → `#/` ✅ (360 × 740 et 390 × 844), aucune erreur de console.
- Diff : conforme (`SallePage.jsx` seul côté `front/`).
- Relecture factuelle (contenu) : sans objet.
- Corrections demandées : aucune (les deux de la 1re revue sont réglées ; la double copie n'existe plus).

Remarques non bloquantes
- Quand il reste de la place (390 × 844 par exemple), les boutons principaux sont jusqu'à 52 px **plus haut** que sur `main`. C'est l'effet direct du placement décidé ; la formule « boutons principaux inchangés » du critère 5 s'entend désormais « même ordre, même poids, jamais repoussés ».
- Sur les petits écrans (et à 360 × 740 avec une liste), les liens sont sous la ligne de flottaison : il faut défiler pour les voir.
- Les remarques non bloquantes et le défaut `world_1492.json` de la 1re revue restent valables.

### Verdict du 2026-12-24 (3e revue, commit 3ab9ff4) : RENVOYÉ
- Tests : `npm test` (racine) → vert : lint 0 erreur (21 alertes), 97 tests unitaires, 6 e2e réussis.
- Critères :
  - Zoom d'arrivée plafonné à ×5, zoom manuel jusqu'à ×14 ✅.
  - 200 / 200 salles visibles sans geste à 360 × 640 et 390 × 844, aucun petit territoire sans repère (44 et 26 repères) ✅.
  - Déplacement et « Vue d'ensemble » après une vue qui déborde (Hawaï, Tonga, Maoris) ✅ ; redimensionnement identique à un chargement à froid ✅ ; « réduire les animations » ✅ ; aucune erreur de console.
  - Carte sans `salle` en arrivée directe comme sur `main` ✅ (22 étapes à 390 et 1440).
  - Sortie de la vue : rien ne reste débordé ❌.
- Diff : conforme (`WorldMap.jsx` seul côté `front/`).
- Relecture factuelle (contenu) : sans objet.
- Correction demandée :
  1. `front/src/components/map/WorldMap.jsx`, effet de cadrage, branche `if (!vue)` : elle remet les limites mais pas la position. Après un changement d'année ou pendant la lecture, la carte reste hors du monde jusqu'au premier geste, puis saute. Salles touchées (4) : `lapita`, `maoris`, `tui-tonga`, `royaume-hawai`, aux deux tailles. Maoris à 390 × 844 : environ 60 % de la largeur est au-delà du bord ; Tui Tonga à 1600 : l'écran entier est au-delà du bord, plus rien du monde n'est visible hors le triangle et deux îlots. Hawaï à 1440 : la moitié gauche est vide (translate x = 504, puis 0 au premier geste). `main` ne permet jamais cet état. Attendu : à la sortie de la vue, la position courante est ramenée dans `[[0, 0], [vw, h]]` (par exemple `z.constrain()` appliqué à `zoomTransform(svg)`, sans effet quand elle y est déjà), en gardant le zoom ; vérifier les 4 salles après « Carte suivante » et pendant la lecture, et que la carte sans `salle` reste inchangée.

Remarques non bloquantes
- En vue de salle débordante, « Dézoomer » et le glissement permettent de sortir du monde d'une demi-largeur (voulu pour le centrage) ; « Vue d'ensemble » recentre bien.
- La 1re revue signalait déjà ce débordement pour Hawaï et Tonga comme non bloquant ; je le requalifie : mesuré maintenant, il est plus étendu (Maoris, Lapita) et peut vider presque tout l'écran.
- Le défaut `world_1492.json` reste à traiter.

### Verdict du 2026-12-24 (4e revue, commit da08bcf) : VALIDÉ
- Tests : `npm test` (racine) → vert : lint 0 erreur (21 alertes), 97 tests unitaires, 6 e2e réussis.
- Critères :
  - `lapita`, `maoris`, `tui-tonga`, `royaume-hawai` à 360 × 640, 390 × 844 et 1440 × 900, avec et sans « réduire les animations » : après changement d'année, lecture ou retrait du paramètre, carte dans les limites, zoom gardé, premier geste sans saut ✅ (528 contrôles, 0 échec).
  - Année changée pendant l'animation d'arrivée (30, 200, 500 ms), salle → salle, redimensionnement puis sortie, retour du navigateur ✅.
  - Position choisie par le joueur dans les limites : inchangée au changement d'année ✅.
  - Carte sans `salle` comme sur `main` ✅ (22 étapes à 390 et 1440 ; seules différences : la croix réparée, et « dézoom minimal » après 8 clics en rafale, bruit d'animation : rejoué avec attentes, transformations identiques).
  - 200 / 200 salles visibles à l'arrivée à 360 × 640 et 390 × 844, repères présents, zoom ≤ ×5 ✅.
- Diff : conforme (`WorldMap.jsx` seul côté `front/`).
- Relecture factuelle (contenu) : sans objet.
- Corrections demandées : aucune (celle de la 3e revue est réglée).

Remarques non bloquantes
- Les remarques des revues précédentes restent valables (liens sous la ligne de flottaison sur petit écran ; débordement possible à la main en vue de salle ; défaut `world_1492.json` à traiter ; `CLAUDE.md` annonce 96 tests au lieu de 97).
