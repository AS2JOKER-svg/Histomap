---
id: 028
titre: Les serveurs de test n'ouvrent plus d'onglet dans le navigateur
statut: en-cours
executant: dev-moteur
complexite: standard
ux: non
contenu: non
taille: S
phase: 0
fichiers: [front/vite.config.js]
---
## Contexte
Signalé par l'utilisateur le 26/12/2026 (sprint 007) : des pages HistoMap s'ouvrent sans arrêt dans son Chrome pendant les tests. Cause : `server.open: true` dans `front/vite.config.js` (l. 90). Vite reprend cette valeur pour `vite preview` (`open: preview?.open ?? server.open`), que lancent les tests e2e (`front/playwright.config.js`) et les mesures. Ticket ajouté au sprint avec son accord.

## Spec
- Ajouter `preview: { open: false }` à la configuration, avec un commentaire court qui dit pourquoi.
- `npm run dev` continue d'ouvrir le site (`server.open` inchangé).
- Conséquence voulue : `npm run preview` n'ouvre plus d'onglet, l'adresse s'affiche dans le terminal.
- Hors périmètre : ports, build, Playwright.

## Critères d'acceptation
- [ ] `resolveConfig` de Vite (script d'une ligne cité dans les notes) : `preview.open` vaut `false`, `server.open` vaut `true`.
- [ ] `npm test` lancé sans `BROWSER=none` : vert, et aucun onglet ouvert (vérifié avec des commandes `osascript` et `open` factices placées en tête du `PATH`, qui notent leurs appels et rendent 0 sans rien ouvrir : 0 appel ; le même essai sur `main`, avec les mêmes commandes factices, en note au moins 1). Sur macOS, Vite passe par `osascript` avant `open`.
- [ ] Seul `front/vite.config.js` change (hors ticket).

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `front/vite.config.js`
- [ ] Étape 2 : Notes du développeur, `npm test`, statut `review`

## Notes du développeur
## Notes du testeur
