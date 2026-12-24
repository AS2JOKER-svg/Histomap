---
id: 113
titre: Carte du monde de 1492 masquée par un contour à l'envers
statut: en-cours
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
- [ ] Carte du monde de 1492 : France, Angleterre, Mali, Songhaï, Kongo et Japon visibles, à 390 × 844 et 1440 × 900, clair et sombre.
- [ ] Mini-carte de 1492 lisible sur la fiche Songhaï (onglet Carte) et sur une carte de révision.
- [ ] Un test parcourt les 54 `world_*.json` : aucun territoire ne dépasse un hémisphère ; il échoue avec l'ancien fichier.
- [ ] `world_1492.json` : même nombre de territoires et d'arcs, mêmes noms, une seule référence d'arc modifiée ; les 53 autres fichiers inchangés.
- [ ] `?salle=songhai` et `?salle=kongo` : toujours visibles sans geste, sans le filtre.
- [ ] Service worker : avec l'ancienne carte de 1492 et une autre carte en cache, l'activation retire la première et garde la seconde (test, ou preuve dans le navigateur).
- [ ] Quitter la carte pendant le zoom d'arrivée : aucune erreur en console (reproduit avant, absent après).
- [ ] `NOTICE.md` à jour. `npm test` vert.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `scripts/lib/contours.mjs`
- [ ] Étape 2 : test sur les 54 cartes (rouge avec l'ancien fichier)
- [ ] Étape 3 : `world_1492.json`
- [ ] Étape 4 : `build-map.mjs` et `NOTICE.md`
- [ ] Étape 5 : `WorldMap.jsx` : retrait du filtre, animation interrompue au démontage
- [ ] Étape 6 : `sw/sw.js` (carte corrigée retirée du cache)
- [ ] Étape 7 : Notes du développeur, `npm test`, statut `review`

## Notes du développeur

## Notes du testeur
