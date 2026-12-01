---
id: 111
titre: Fin de Découvrir — « Voir sur la carte » et « Voir sur la frise »
statut: idee
executant: dev-front
ux: oui
contenu: non
taille: S
phase: 1
fichiers: [front/src/pages/SallePage.jsx]
---
## Contexte
L'Aventure et l'Atlas sont deux mondes séparés : après une salle, rien n'invite à voir le territoire sur la carte du monde ni la place de la civilisation sur la frise, alors que c'est notre force unique. L'écran de fin de Découvrir est `EtapeFin` (`front/src/pages/SallePage.jsx:291`, section « Ce qui s'ouvre » ligne 334). Pont léger en attendant la collection (phase 3).

## Spec
- Dans la fin de Découvrir (et de la séance d'annexe), sous « Ce qui s'ouvre » : deux liens discrets, « Voir sur la carte du monde » (`#/carte?annee=<une année de map-presence de la civilisation, la plus proche de son apogée ou de son milieu>`) et « Voir sur la frise » (`#/frise/<époque>/<civ>` ou la frise de l'époque centrée sur elle si ce lien existe).
- Les boutons principaux (« Passer l'épreuve », « Salle suivante ») gardent leur place et leur poids visuel.
- Retour Android / bouton retour depuis la carte ou la frise : revient sur la carte du parcours (pas dans la séance terminée).
- Hors périmètre : refonte de la carte du monde.

## Critères d'acceptation
- [ ] Fin de Découvrir de Carthage : « Voir sur la carte du monde » ouvre la carte à une année où Carthage est colorée ; « Voir sur la frise » ouvre la frise de l'Antiquité avec Carthage visible (captures 390 × 844 dans les notes).
- [ ] Hiérarchie inchangée pour les deux boutons principaux (capture avant / après).
- [ ] `npm test` → vert.

## Notes du développeur

## Notes du testeur
