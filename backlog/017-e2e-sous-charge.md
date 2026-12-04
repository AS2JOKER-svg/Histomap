---
id: 017
titre: Tests e2e robustes — délais sous charge et port 4173 occupé
statut: idee
executant: dev-moteur
ux: non
contenu: non
taille: S
phase: 0
fichiers: [front/playwright.config.js]
---
## Contexte
Sprint 001 (04/12/2026) : plusieurs `npm test` rouges sans lien avec les tickets. (1) « Port 4173 is already in use » quand un `vite preview` précédent (ou d'un autre projet, KBS/Connect) tourne encore ; (2) e2e qui dépassent 30 s quand la machine est chargée (charge 25 à 43 : émulateur Android, Chrome), sur des écrans non touchés. Un rouge relancé devient vert : le signal de `npm test` perd de sa valeur.

## Spec (à compléter au cadrage)
- Pistes : `reuseExistingServer: false` + port libre choisi au lancement, ou message clair si 4173 est pris ; `timeout` / `expect.timeout` adaptés ; `retries: 1` en local seulement ? (à décider : un retry peut masquer un vrai problème).

## Critères d'acceptation
- [ ] (à écrire au cadrage)

## Notes du développeur

## Notes du testeur
