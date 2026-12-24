---
id: 113
titre: Carte du monde de 1492 masquée par un contour à l'envers
statut: done
executant: dev-moteur
complexite: standard
ux: oui
contenu: non
taille: S
phase: 1
fichiers: [front/public/map/world_1492.json, front/public/map/NOTICE.md, front/scripts/build-map.mjs, front/scripts/lib/contours.mjs, front/scripts/test-aventure.mjs, front/src/components/map/WorldMap.jsx, front/sw/sw.js]
---
## Contexte
Trouvé pendant le ticket 111 (sprint 005, 24/12/2026), confirmé sur `main` par le testeur. Dans `front/public/map/world_1492.json`, « Kalinago (Island Carib) » est un contour à l'envers (surface d3 d'environ 4π) : il couvre le monde entier et masque tout ce qui est dessiné avant lui. Seul cas parmi les 54 `world_*.json`.
- Carte du monde de 1492 : 32 salles entièrement masquées, 3 en partie (liste dans les Notes du testeur du 111). Mini-cartes : 21 salles proposent 1492 dans « Où sur la carte ? » ; la fiche Songhaï est uniformément vide.
- Vérifié : le contour est un triangle, un seul arc (n° 1606), utilisé par ce seul territoire. L'inverser revient à écrire l'arc `-1607` (soit `~1606`) au lieu de `1606`.
- `front/scripts/build-map.mjs` régénère ces fichiers (réseau) et réécrit `NOTICE.md` : sans correction dans le script, une régénération ramènerait le défaut.
- Le 111 écarte ce contour dans la vue `?salle=` (`WorldMap.jsx`) : contournement à retirer. À faire après : 111.

- **Cache** : `front/sw/sw.js` sert les cartes « cache d'abord » depuis `histomap-runtime-v1`, jamais vidé : un joueur qui a déjà ouvert 1492 garderait la carte cassée après la mise à jour.

## Spec
- Fonction pure `redresserContours(topo)` dans `front/scripts/lib/contours.mjs` : tout polygone dont la surface d3 dépasse un hémisphère est inversé (dans les références d'arcs, sans toucher aux points ni aux arcs partagés). Rend la liste des noms redressés.
- `build-map.mjs` l'applique à chaque carte écrite, et `NOTICE.md` (texte produit par le script et fichier actuel) mentionne cette modification des données (licence GPL-3.0).
- `world_1492.json` corrigé avec cette fonction, sans lancer `npm run map` : le diff ne porte que sur la référence de cet arc, mise en forme du fichier conservée.
- `WorldMap.jsx` : retrait du filtre `geoArea` de la vue `?salle=`, devenu inutile.
- `sw.js` : à l'activation de la nouvelle version, retirer du cache des cartes la seule `world_1492.json` (liste nommée de cartes corrigées) ; les autres cartes déjà enregistrées restent disponibles hors ligne, les données des rappels ne sont pas touchées.
- `WorldMap.jsx`, reste du 111 (2e passage UX) : quitter la page pendant le zoom d'arrivée (750 ms) lève en console `Cannot read properties of null (reading 'setAttribute')` ; interrompre l'animation au démontage.
- Hors périmètre : tracé et nom des territoires, autres années, Venise en 1279.

## Critères d'acceptation
- [x] Carte du monde de 1492 : France, Angleterre, Mali, Songhaï, Kongo et Japon visibles, à 390 × 844 et 1440 × 900, clair et sombre.
- [x] Mini-carte de 1492 lisible sur la fiche Songhaï (onglet Carte) et sur une carte de révision.
- [x] Un test parcourt les 54 `world_*.json` : aucun territoire ne dépasse un hémisphère ; il échoue avec l'ancien fichier.
- [x] `world_1492.json` : même nombre de territoires et d'arcs, mêmes noms, une seule référence d'arc modifiée ; les 53 autres fichiers inchangés.
- [x] `?salle=songhai` et `?salle=kongo` : toujours visibles sans geste, sans le filtre.
- [x] Service worker : avec l'ancienne carte de 1492 et une autre carte en cache, l'activation retire la première et garde la seconde (test, ou preuve dans le navigateur).
- [x] Quitter la carte pendant le zoom d'arrivée : aucune erreur en console (reproduit avant, absent après).
- [x] `NOTICE.md` à jour. `npm test` vert.

## Journal de relais
Dernier moteur : claude-code (dev-moteur) | Heure : 2026-12-24 | En cours : terminé
- [x] Étape 1 : `scripts/lib/contours.mjs`
- [x] Étape 2 : test sur les 54 cartes (rouge avec l'ancien fichier)
- [x] Étape 3 : `world_1492.json`
- [x] Étape 4 : `build-map.mjs` et `NOTICE.md`
- [x] Étape 5 : `WorldMap.jsx` : retrait du filtre, animation interrompue au démontage
- [x] Étape 6 : `sw/sw.js` (carte corrigée retirée du cache)
- [x] Étape 7 : Notes du développeur, `npm test`, statut `review`

## Notes du développeur

Développé par Claude Code (palier 3, rôle `dev-moteur`).

**Fichiers**
- `front/scripts/lib/contours.mjs` (nouveau) : `redresserContours(topo)`. Polygone par polygone (Polygon et MultiPolygon, géométries vides ignorées) : au-delà d'un hémisphère, chaque anneau reprend son sens (extérieur petit, trou grand) ; inverser = arcs dans l'ordre inverse et complémentés. Modifie sur place les seules références d'arcs, rend les noms redressés.
- `front/public/map/world_1492.json` : corrigé avec cette fonction (`npm run map` non lancé). Seule différence : `1606` → `-1607`.
- `front/scripts/build-map.mjs` : appel après l'écriture de chaque carte, réécriture seulement si un contour change (`JSON.stringify` redonne les 54 fichiers actuels à l'octet près). `NOTICE.md` : modèle et fichier identiques (vérifié en évaluant le modèle).
- `front/scripts/test-aventure.mjs` : un test sur les 54 cartes (`geoArea` de chaque territoire, indépendant de la fonction).
- `front/src/components/map/WorldMap.jsx` : filtre `geoArea` et import retirés ; `svg.interrupt()` au nettoyage de l'effet du zoom.
- `front/sw/sw.js` : `CARTES_CORRIGEES` retirées de `histomap-runtime-v1` à l'activation.

**Choix au-delà de la spec** : le retrait du cache n'a lieu qu'une fois par appareil, grâce à un cache témoin vide `histomap-cartes-corrigees-1`. Sans lui, chaque mise à jour de l'app retirerait de nouveau 1492 du cache hors ligne. Pour une prochaine carte corrigée : l'ajouter à la liste et passer le témoin à `-2`.

**Vérifications**
- Test rouge avec l'ancien fichier (`world_1492.json : Kalinago (Island Carib)`), vert après.
- Analyse des 54 cartes avant correction : 11 883 polygones, 12 051 anneaux dont 168 trous ; une seule anomalie (Kalinago). 846 territoires, 3 434 arcs, noms et arcs inchangés.
- Essais jetables de la fonction (polygone à deux arcs avec trou : tout inversé, extérieur seul inversé, multipolygone, géométrie vide) : surface rétablie, second passage sans effet.
- Kalinago après correction : environ 0,1 km², à la Barbade (59,7° O, 13,3° N).
- Carte du monde (390 × 844 et 1440 × 900, clair et sombre) : France, Angleterre, Mali, Songhaï, Congo (nom anglais du fond pour le Kongo) et Japon, points échantillonnés dans chaque tracé, aucun recouvert par un territoire dessiné après ; captures regardées. À 390, le Japon est hors de la vue de départ (centrée sur 35° E) : visible en faisant glisser la carte.
- Mini-carte : fiche Songhaï (onglet Carte) et carte « L'empire à la mort de Sonni Ali » de Découvrir : territoire visible.
- `?salle=songhai` et `?salle=kongo` : visibles sans geste, aux deux tailles et thèmes.
- Console : `Cannot read properties of null (reading 'setAttribute')` reproduite avant (départ à 200 et 450 ms du zoom d'arrivée, et après le bouton « + ») ; aucune erreur après.
- Service worker (Chrome, ancien `sw.js` de `main` et ancienne carte, puis build de la branche) : avant, cache = 1500, 1530, 1492 (`1606`) ; après activation, 1500 et 1530 seulement ; 1492 rouverte : `-1607` ; à la version suivante, elle reste.
- `npm test` (racine) : code 0, `Aventure : 98 tests réussis`, build OK, e2e `6 passed (22.1s)`.

**Points d'attention**
- `build-map.mjs` n'a pas été exécuté (réseau) : l'appel est relu et passé au lint seulement.
- Les cartes passent par le cache HTTP du navigateur (GitHub Pages : 10 min). Un joueur qui aurait téléchargé 1492 pour la première fois dans les 10 minutes précédant la mise à jour pourrait, en théorie, la remettre en cache cassée. Non traité (hors spec).

## Notes du testeur

### Verdict du 2026-12-24 : VALIDÉ
- Tests : `npm test` (racine) → code 0 ; lint 0 erreur, 21 avertissements ; `Aventure : 98 tests réussis` ; build OK ; e2e `6 passed (38.2s)` ; 72,5 s en tout (machine chargée, charge 19). `test-aventure.mjs` seul : 7,1 à 7,7 s (budget 15 s tenu) ; le nouveau test coûte environ 55 ms. `npm run data` non relancé à part (aucun contenu modifié ; il passe dans le build).
- Critères :
  - Carte 1492 ✅ (captures 390 et 1440, clair et sombre ; au toucher, les fiches s'ouvrent : Mali, Songhaï, France, Angleterre, Japon, Kongo `civ=kongo-mod` ; à 390 le Japon apparaît en faisant glisser).
  - Mini-cartes ✅ (fiche Songhaï, onglet Carte ; carte de révision « L'empire à la mort de Sonni Ali », clair et sombre).
  - Test sur les 54 cartes ✅ (ancien fichier remis puis annulé : rouge, `world_1492.json : Kalinago (Island Carib)`).
  - Données ✅ (seul `1606` → `-1607` ; 846 territoires, 3 434 arcs, noms identiques ; seuls `world_1492.json` et `NOTICE.md` changent dans `public/map/` ; Kalinago : 0,12 km², à la Barbade).
  - `?salle=songhai` et `?salle=kongo` ✅ (visibles sans geste, 2 tailles × 2 thèmes).
  - Service worker ✅ (Chrome, build de `main` puis de la branche, même origine : 1492 retirée, 1500, 1530, 1600 et une base IndexedDB témoin gardées, hors ligne utilisable, 1492 rouverte en `-1607` et gardée à la version suivante ; première installation sans erreur).
  - Zoom interrompu ✅ (erreur `setAttribute` reproduite avec le build de `main`, 0 erreur sur la branche : départs à 50, 200, 450 ms, « + », vue d'ensemble, retour ; redimensionnement pendant l'animation sans erreur ; Maoris et Tonga reviennent dans les limites).
  - NOTICE et `npm test` ✅ (modèle de `build-map.mjs` évalué : identique au fichier).
- `redresserContours` : ancien fichier → `[Kalinago]` puis `[]` ; MultiPolygon à un morceau inversé, trou avec extérieur inversé, anneau à arcs partagés : redressés, arcs intacts, second passage sans effet. Les 168 trous des 54 cartes sont bien orientés. `build-map.mjs` non exécuté (réseau) : appel relu.
- Diff : conforme (7 fichiers de la liste et le ticket ; aucun `.env` ; aucun test retiré ni affaibli).
- Relecture factuelle (contenu) : sans objet.
- Remarques non bloquantes (aucune correction demandée) :
  - Panne simulée du nettoyage : l'activation aboutit, mais `clients.claim` est sauté. À la première installation, la page n'est pas contrôlée avant la navigation suivante ; en mise à jour, la nouvelle version prend la main mais l'ancienne 1492 reste. Risque très faible (il faudrait une panne du stockage) ; un `.catch()` avant `claim` le supprimerait.
  - `redresserContours` ne corrige pas un trou seul à l'envers (conforme à la spec, aucun cas dans les données).
  - Cache HTTP de 10 min : cas théorique déjà signalé par le développeur.
  - `CLAUDE.md` annonce 96 tests unitaires ; il y en a 98.
