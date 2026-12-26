---
id: 028
titre: Les serveurs de test n'ouvrent plus d'onglet dans le navigateur
statut: done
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
- [x] `resolveConfig` de Vite (script d'une ligne cité dans les notes) : `preview.open` vaut `false`, `server.open` vaut `true`.
- [x] `npm test` lancé sans `BROWSER=none` : vert, et aucun onglet ouvert (vérifié avec des commandes `osascript` et `open` factices placées en tête du `PATH`, qui notent leurs appels et rendent 0 sans rien ouvrir : 0 appel ; le même essai sur `main`, avec les mêmes commandes factices, en note au moins 1). Sur macOS, Vite passe par `osascript` avant `open`.
- [x] Seul `front/vite.config.js` change (hors ticket).

## Journal de relais
Dernier moteur : agy-neon | Heure : 12:36 | En cours : terminé
- [x] Étape 1 : `front/vite.config.js`
- [x] Étape 2 : Notes du développeur, `npm test`, statut `review`

## Notes du développeur
- **Moteur** : `agy-neon` (étapes 1 et 2).
- **Fichiers touchés** : `front/vite.config.js` (ajout de `preview: { open: false }` avec un commentaire court ; `server.open: true` conservé inchangé).
- **Commandes lancées et résultat exact** :
  - `npm test` (depuis la racine, sans `BROWSER=none`) : code 0 (43 s) — `eslint .` : 0 erreur, 19 warnings préexistants hors `vite.config.js` ; `npm run data` : contenu valide (5 époques, 214 civilisations, 811 fiches liées, 5 dossiers de guerre), chapitres rédigés valides (214 chapitres, 2978 cartes, 3723 questions + 2106 générées), 99 tests unitaires Aventure réussis ; build Vite OK (6,55 s) ; Playwright : `6 passed (23.5s)`.
- **Vérifications restantes (à effectuer par Claude Code / le testeur, commandes non autorisées en relais)** :
  - Critère `resolveConfig` (script d'une ligne depuis la racine) :
    `(cd front && node -e "import('vite').then(m => m.resolveConfig({ configFile: 'vite.config.js' }, 'serve')).then(c => console.log({ previewOpen: c.preview.open, serverOpen: c.server.open }))")`
    Attendu : `{ previewOpen: false, serverOpen: true }`.
  - Critère `npm test` sans `BROWSER=none` + commandes factices `osascript` et `open` en tête du `PATH` : vérifier 0 appel sur `ticket/028` et au moins 1 appel avec le même essai sur `main`.
  - Double vérification `git diff main --stat` (seul `front/vite.config.js` modifié hors ticket).
- **Écarts / points d'attention** : aucun écart à la spec.
### Vérifications du chef de projet (26/12/2026)
- `resolveConfig` : `preview.open` false, `server.open` true.
- Commandes `osascript` et `open` factices en tête du `PATH`, sans `BROWSER` : `vite preview` avec la configuration de `main` → 1 appel (`osascript openChrome.applescript http://localhost:4841/Histomap/`) ; suite complète sur la branche, 6 e2e compris → 0 appel, tout vert (31 s).

## Notes du testeur

### Verdict du 2026-12-26 : VALIDÉ
- Tests : `verif-sans-browser.sh` (mêmes étapes que `npm test`), `BROWSER` non défini, `osascript` et `open` factices en tête du `PATH` → code 0 en 28 s : lint 0 erreur (19 warnings), validateurs code 0, 99 tests unitaires réussis, build OK (5,96 s), e2e `6 passed (17.4s)` ; 0 appel. `npm run data` non lancé à part (aucun contenu changé ; contenu compilé et validé par le script).
- Critères :
  - `resolveConfig` ✅ (`{ previewOpen: false, serverOpen: true }`)
  - Suite complète sans `BROWSER=none`, aucun onglet ✅ (0 appel sur la branche ; témoin `vite preview` avec la configuration de `main` : 1 appel `osascript openChrome.applescript` ; même `vite preview` sur la branche : 0 appel ; `reuseExistingServer: false`, les e2e ont donc bien lancé leur serveur)
  - Seul `front/vite.config.js` change hors ticket ✅ (`git diff main...ticket/028 --stat`, 4 lignes ajoutées)
  - Spec, `npm run dev` ouvre toujours le site ✅ (serveur de dev lancé avec les commandes factices : 1 appel)
- Diff : conforme (aucun `.env`, aucun secret, aucun test touché).
- Relecture factuelle (contenu) : sans objet.
