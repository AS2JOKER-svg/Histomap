---
id: 111
titre: Fin de Découvrir — « Voir sur la carte » et « Voir sur la frise »
statut: review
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
- [x] Fin de Découvrir de Carthage : « Voir sur la carte du monde » ouvre une année où Carthage est colorée et sélectionnée ; « Voir sur la frise » ouvre l'Antiquité centrée sur Carthage.
- [x] Depuis ces deux pages, « retour » du navigateur mène à la carte du parcours.
- [x] Une salle du tronc sans territoire n'affiche que le lien vers la frise.
- [x] Un test parcourt les 214 salles : `anneeCarte` rend une année de `PRESENCE`, ou `null` si la liste est vide.
- [x] Liens d'au moins 44 px ; à 360 × 640 et 390 × 844, boutons principaux inchangés.
- [x] `npm test` vert.

## Journal de relais
Dernier moteur : claude-sonnet (palier 3) | En cours : terminé
- [x] Étape 1 : `anneeCarte` dans `lib/revision.js`
- [x] Étape 2 : test sur les 214 salles
- [x] Étape 3 : liens et retour dans `EtapeFin`
- [x] Étape 4 : Notes du développeur, `npm test`, statut `review`

## Notes du développeur

**Fichiers** : `front/src/lib/revision.js` (`anneeCarte`), `front/src/pages/SallePage.jsx` (`EtapeFin`), `front/scripts/test-aventure.mjs` (1 test, 214 salles).

**Choix**
- `anneeCarte` : élément du milieu de la liste de présence (même arrondi que `mapYears` pour sa carte du milieu) ; Carthage → -323.
- Retour : au clic, l'entrée d'historique de la séance est remplacée par `/`, puis la page est ouverte. Le tout passe par `faire(...)`.
- Liens en une ligne (globe / frise), 13 px, soulignés, `text-ink`, 44 px de haut, focus global visible. Ce sont des `button` (comme les autres actions de l'écran, à cause de `faire`).
- **Écart de placement à relire** : sur écran de 700 px de haut ou moins ET quand « Ce qui s'ouvre » a une liste, les liens sont sous les boutons principaux (il faut défiler pour les voir). Sous la liste, ils poussaient « Passer l'épreuve » hors de l'écran à 360 × 640 sur la toute première salle (y 564 → 660). Partout ailleurs ils sont sous « Ce qui s'ouvre ». Rendu en double, masqué en CSS (`display:none`) : un seul exemplaire visible et focusable, ordre de lecture = ordre à l'écran.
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

**Points d'attention (hors périmètre, non corrigés)**
- La présence sur la carte est calculée sur les noms de territoires, sans tenir compte de la fiche qui gagne le territoire : `gobekli-tepe` (tronc), `iberes`, `songhai` et `kongo` ne sont colorés à **aucune** de leurs années, et `al-andalus` ne l'est pas en 1200 (année du milieu). Pour ces 5 salles, le lien ouvre la carte avec le panneau de la civilisation mais sans son territoire. Correction dans `front/scripts/build-content.mjs` : ticket à prévoir.
- Sur téléphone, la carte s'ouvre avec le panneau de la civilisation par-dessus : le territoire se voit après l'avoir fermé.
- `CivPreview` : la croix « Fermer l'aperçu » est recouverte par l'en-tête du panneau (le clic ne l'atteint pas, à 390 et 360 px) ; toucher hors du panneau le ferme. Composant non modifié par ce ticket.

## Notes du testeur
