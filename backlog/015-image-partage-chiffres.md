---
id: 015
titre: Image de partage — chiffres alignés dans la note dessinée au canevas
statut: idee
executant: dev-front
ux: oui
contenu: non
taille: S
phase: 1
fichiers: [front/src/lib/partage.js]
---
## Contexte
Remarque du développeur et du testeur sur le ticket 103 (sprint 001, 04/12/2026) : `front/src/lib/partage.js` (l. 68-75) dessine la note en Cormorant Garamond 700 sur un canevas ; la règle CSS `.font-display { font-feature-settings: "lnum" 1 }` ne s'y applique pas, donc la note de l'image partagée s'affiche sans doute encore en chiffres elzéviriens (« I2 / I2 »). Non vérifié (image non générée).

## Spec (à compléter au cadrage)
- Vérifier en générant l'image ; si oui : `ctx.fontVariantNumeric`/`fontKerning` n'existe pas pour `lnum` → pistes : dessiner la note en DM Sans, ou `ctx.font` avec une police dont les chiffres sont alignés, ou `letterSpacing`… à étudier.

## Critères d'acceptation
- [ ] (à écrire au cadrage)

## Notes du développeur

## Notes du testeur
