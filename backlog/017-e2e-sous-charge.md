---
id: 017
titre: Tests e2e robustes — port libre choisi au lancement et délais pour machine chargée
statut: ready
executant: dev-moteur
complexite: standard
ux: non
contenu: non
taille: S
phase: 0
fichiers: [front/playwright.config.js]
---
## Contexte
Sprint 001 (04/12/2026) : plusieurs `npm test` rouges sans lien avec les tickets. (1) « Port 4173 is already in use » quand un `vite preview` précédent (ou d'un autre projet, KBS/Connect) tourne encore ; (2) e2e qui dépassent 30 s quand la machine est chargée (charge 25 à 43 : émulateur Android, Chrome), sur des écrans non touchés. Un rouge relancé devient vert : le signal de `npm test` perd de sa valeur.

Vérifié le 14/12/2026 (commit e299141) :
- `front/playwright.config.js` (45 lignes) : l. 13 `const PORT = 4173` ; l. 19 `retries: 0` ; l. 21 `timeout: 30_000` ; l. 22 `expect: { timeout: 10_000 }` ; l. 39-44 `webServer` = `npx vite preview --port ${PORT} --strictPort`, `url` sur le même port, `reuseExistingServer: false`, `timeout: 60_000` ; l. 24 `baseURL` construit sur `PORT`. En-tête de commentaire l. 1-10.
- `front/package.json` : `"test:e2e": "npm run build && playwright test"` ; `"test": "npm run lint && npm run test:unit && npm run test:e2e"`. Aucun autre fichier ne cite le port : `front/tests/e2e/parcours.spec.js` n'utilise que des chemins relatifs (`page.goto('#/…')`, donc `baseURL`).
- `.github/workflows/deploy.yml` : `npm test` dans `front/` avec `PW_CHROMIUM: '1'` ; aucun port fixé côté CI. Rien à y changer.
- Playwright 1.65.2 (`front/node_modules/.bin/playwright --version`). Essai du 14/12/2026 sur une config jetable : un `await` au niveau du module dans le fichier de config **fonctionne** ; la config est réévaluée dans **chaque processus de test** (worker), qui hérite des variables d'environnement posées par le processus principal. D'où la méthode ci-dessous : le principal choisit le port et l'écrit dans `process.env`, les workers relisent la même valeur (vérifié : 2 workers, même port).

## Spec
Tout se passe dans `front/playwright.config.js` :
1. **Port libre choisi au lancement** :
   - fonction locale `portLibre()` (import `createServer` de `node:net`) : ouvre un serveur sur le port `0` **sans préciser d'hôte** (`server.listen(0, …)`, donc IPv4 et IPv6), lit `server.address().port`, ferme le serveur et résout la promesse avec ce port ; rejette en cas d'erreur ;
   - `const PORT = Number(process.env.E2E_PORT) || (await portLibre())`, puis `process.env.E2E_PORT = String(PORT)` (pour que les workers reprennent le même port ; commentaire qui l'explique) ;
   - `baseURL`, `webServer.command` et `webServer.url` utilisent `PORT` comme aujourd'hui ; `--strictPort` et `reuseExistingServer: false` **restent** (on ne teste jamais le serveur d'un autre projet) ;
   - forcer un port reste possible : `E2E_PORT=4173 npm run test:e2e`. Si ce port est pris, `vite preview --strictPort` échoue avec son message (« Port 4173 is already in use ») : c'est le message clair attendu, rien à ajouter.
2. **Délais pour machine chargée** : `timeout: 60_000` (au lieu de 30 s), `expect: { timeout: 15_000 }` (au lieu de 10 s), `webServer.timeout: 120_000` (au lieu de 60 s).
3. **`retries: 0` reste** (décision du 14/12/2026 : un nouvel essai masquerait les vrais problèmes).
4. En-tête de commentaire (l. 1-10) mis à jour : port libre choisi à chaque lancement (variable `E2E_PORT` pour le forcer), délais allongés pour une machine chargée (ticket 017), pas de nouvel essai.
- Hors périmètre : `retries` ; le nombre de workers ; les délais écrits dans `front/tests/e2e/parcours.spec.js` (l. 50-51, `toPass({ timeout: 10_000 })`) et tout le fichier de tests ; `front/package.json` ; `.github/workflows/deploy.yml` ; la doc de `CLAUDE.md` (« port 4173 libre », mise à jour par le chef de projet sur `main`).

## Critères d'acceptation
- [ ] `git diff main --stat` → seulement `front/playwright.config.js` et ce ticket.
- [ ] `grep -nE "retries: 0|timeout: 60_000|expect: \{ timeout: 15_000 \}|timeout: 120_000|--strictPort|reuseExistingServer: false|E2E_PORT" front/playwright.config.js` → chacun de ces 7 motifs trouvé au moins une fois ; plus aucun 4173 dans le code hors commentaires : `grep -v "^ *[/*]" front/playwright.config.js | grep -c 4173` → `0`.
- [ ] Port 4173 occupé : après `npm --prefix front run build`, lancer `cd front && npx vite preview --port 4173 --strictPort &` (garder son PID), puis `npm test` depuis la racine → **vert** (5 tests e2e passés) ; pendant ce temps `curl -s -o /dev/null -w "%{http_code}" http://localhost:4173/Histomap/` → `200` (le serveur étranger n'a pas été touché) ; puis arrêter ce serveur (`kill <PID>`). Sortie résumée dans les notes.
- [ ] Port forcé et occupé : avec le même serveur sur 4173, `E2E_PORT=4173 npm --prefix front run test:e2e` → échec dont la sortie contient `4173` et `already in use` (puis arrêter le serveur).
- [ ] `npm test` (depuis la racine, sans serveur lancé à côté) → vert.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `front/playwright.config.js` — fonction `portLibre()` et `PORT` via `E2E_PORT` (await au niveau du module, écriture dans `process.env`)
- [ ] Étape 2 : `front/playwright.config.js` — délais (`timeout` 60 s, `expect.timeout` 15 s, `webServer.timeout` 120 s), `retries: 0` inchangé, en-tête de commentaire
- [ ] Étape 3 : vérification port 4173 occupé (serveur `vite preview` à côté, `npm test` vert, `curl` → 200) et port forcé occupé (`E2E_PORT=4173` → échec clair) ; si le moteur n'a pas le droit de lancer `npx vite preview`, l'écrire dans les notes : le testeur le fera
- [ ] Étape 4 : Notes du développeur, `npm test`, statut `review`

## Notes du développeur

## Notes du testeur
