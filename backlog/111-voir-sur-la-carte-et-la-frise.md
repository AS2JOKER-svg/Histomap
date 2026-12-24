---
id: 111
titre: Fin de Découvrir — « Voir sur la carte » et « Voir sur la frise »
statut: en-cours
executant: dev-front
complexite: standard
ux: oui
contenu: non
taille: S
phase: 1
fichiers: [front/src/pages/SallePage.jsx, front/src/lib/revision.js, front/scripts/test-aventure.mjs]
---
## Contexte
L'Aventure et l'Atlas sont deux mondes séparés : après une salle, rien n'invite à voir le territoire sur la carte du monde ni la place de la civilisation sur la frise, alors que c'est notre force. Écran de fin : `EtapeFin` (`front/src/pages/SallePage.jsx:291`). Pont léger en attendant la collection (phase 3). À faire après : 101 (même fichier).
Vérifié dans le code :
- `#/carte?annee=<année>&civ=<id>` ouvre la carte à cette année, civilisation sélectionnée (`MapPage.jsx`) ; `#/frise/<époque>?focus=<id>` centre la barre et la fait pulser (`EpochTimeline.jsx`).
- Années où une civilisation a un territoire : `map-presence.json` (`PRESENCE`, `lib/revision.js`). **14 salles n'en ont aucune** (Pount, Phéniciens, Rapa Nui, Singapour…).
- `mapYears(civ, 1)` divise par zéro : ne pas l'utiliser pour une seule année.

## Spec
- Nouvelle fonction pure `anneeCarte(civ)` dans `lib/revision.js` : l'année du milieu de la liste de présence, ou `null` si la liste est vide.
- Fin de Découvrir, sous « Ce qui s'ouvre » : deux liens discrets, « Voir sur la carte du monde » et « Voir sur la frise ». Sans année de carte : seulement la frise (décision de l'utilisateur, 24/12/2026).
- Les boutons principaux (« Passer l'épreuve », « Salle suivante », « Approfondir ») gardent leur place, leur ordre et leur poids visuel.
- Les liens passent par `faire(...)`, comme les autres boutons, pour ne pas sauter une récompense en attente.
- Retour depuis la carte ou la frise : la carte du parcours, jamais la séance terminée (qui se relancerait).
- Hors périmètre : fin d'Approfondir, résultats d'épreuve et de mini-épreuve, refonte de la carte du monde.

## Critères d'acceptation
- [ ] Fin de Découvrir de Carthage : « Voir sur la carte du monde » ouvre une année où Carthage est colorée et sélectionnée ; « Voir sur la frise » ouvre l'Antiquité centrée sur Carthage.
- [ ] Depuis ces deux pages, « retour » du navigateur mène à la carte du parcours.
- [ ] Une salle du tronc sans territoire n'affiche que le lien vers la frise.
- [ ] Un test parcourt les 214 salles : `anneeCarte` rend une année de `PRESENCE`, ou `null` si la liste est vide.
- [ ] Liens d'au moins 44 px ; à 360 × 640 et 390 × 844, boutons principaux inchangés.
- [ ] `npm test` vert.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `anneeCarte` dans `lib/revision.js`
- [ ] Étape 2 : test sur les 214 salles
- [ ] Étape 3 : liens et retour dans `EtapeFin`
- [ ] Étape 4 : Notes du développeur, `npm test`, statut `review`

## Notes du développeur

## Notes du testeur
