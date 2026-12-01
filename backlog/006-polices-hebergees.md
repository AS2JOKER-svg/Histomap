---
id: 006
titre: Héberger les polices dans l'app (plus d'appel à Google Fonts)
statut: idee
executant: dev-front
ux: oui
contenu: non
taille: S
phase: 0
fichiers: [à préciser au cadrage]
---
## Contexte
Remarque du testeur sur le ticket 002 (sprint 000, 01/12/2026) : les polices sont chargées depuis Google Fonts, donc sans réseau les tests e2e échouent sur des erreurs de console, et la PWA hors ligne dépend du cache. Déjà prévu en phase 6 (« polices hébergées dans l'app ») ; à avancer si la suite e2e doit tourner hors ligne ou en CI (ticket 005). Bonus : aucune requête vers Google (principe « ni pistage »).

## Spec (à compléter au cadrage)
- Fichiers de police (licence OFL) dans le dépôt, `@font-face` locales, suppression des liens Google Fonts, précache par le service worker.
- Vérifier : rendu identique, `npm test` vert réseau coupé.

## Critères d'acceptation
- [ ] (à écrire au cadrage)

## Notes du développeur

## Notes du testeur
