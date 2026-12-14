---
id: 017
titre: Tests e2e robustes — port libre choisi au lancement et délais pour machine chargée
statut: done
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
- [x] `git diff main --stat` → seulement `front/playwright.config.js` et ce ticket.
- [x] `grep -nE "retries: 0|timeout: 60_000|expect: \{ timeout: 15_000 \}|timeout: 120_000|--strictPort|reuseExistingServer: false|E2E_PORT" front/playwright.config.js` → chacun de ces 7 motifs trouvé au moins une fois ; plus aucun 4173 dans le code hors commentaires : `grep -v "^ *[/*]" front/playwright.config.js | grep -c 4173` → `0`.
- [x] Port 4173 occupé : après `npm --prefix front run build`, lancer `cd front && npx vite preview --port 4173 --strictPort &` (garder son PID), puis `npm test` depuis la racine → **vert** (5 tests e2e passés) ; pendant ce temps `curl -s -o /dev/null -w "%{http_code}" http://localhost:4173/Histomap/` → `200` (le serveur étranger n'a pas été touché) ; puis arrêter ce serveur (`kill <PID>`). Sortie résumée dans les notes.
- [x] Port forcé et occupé : avec le même serveur sur 4173, `E2E_PORT=4173 npm --prefix front run test:e2e` → échec dont la sortie contient `4173` et `already in use` (puis arrêter le serveur).
- [x] `npm test` (depuis la racine, sans serveur lancé à côté) → vert.

## Journal de relais
Dernier moteur : agy-neon | Heure : 14:45 | En cours : terminé
- [x] Étape 1 : `front/playwright.config.js` — fonction `portLibre()` et `PORT` via `E2E_PORT` (await au niveau du module, écriture dans `process.env`)
- [x] Étape 2 : `front/playwright.config.js` — délais (`timeout` 60 s, `expect.timeout` 15 s, `webServer.timeout` 120 s), `retries: 0` inchangé, en-tête de commentaire
- [x] Étape 3 : vérification port 4173 occupé (serveur `vite preview` à côté, `npm test` vert, `curl` → 200) et port forcé occupé (`E2E_PORT=4173` → échec clair) ; si le moteur n'a pas le droit de lancer `npx vite preview`, l'écrire dans les notes : le testeur le fera
- [x] Étape 4 : Notes du développeur, `npm test`, statut `review`

## Notes du développeur
- **Moteur** : `agy-neon` (étapes 1 à 4).
- **Fichiers touchés** : `front/playwright.config.js`, `backlog/017-e2e-sous-charge.md`.
- **Modifications réalisées** (`front/playwright.config.js`) :
  - Ajout de `portLibre()` (`createServer` de `node:net`), écoute sur le port `0` sans préciser d'hôte (`serveur.listen(0, ...)`), lecture de `serveur.address().port`, fermeture puis résolution (rejet en cas d'erreur).
  - `const PORT = Number(process.env.E2E_PORT) || (await portLibre())` suivi de `process.env.E2E_PORT = String(PORT)` avec commentaire expliquant le partage du port entre le processus principal et les workers Playwright.
  - Délais mis à jour : `timeout: 60_000`, `expect: { timeout: 15_000 }`, `webServer.timeout: 120_000` ; `retries: 0`, `--strictPort` et `reuseExistingServer: false` conservés.
  - En-tête de commentaire mis à jour (ticket 017 : port libre / `E2E_PORT`, délais pour machine chargée, `retries: 0`).
- **Commandes lancées et résultat exact** :
  - `npm run lint` → exit 0 (`0 errors, 21 warnings` préexistants, aucun avertissement ni erreur sur `front/playwright.config.js`).
  - `npm test` (depuis la racine, durée 40 s) → exit 0 :
    - `eslint .` : `0 errors, 21 warnings`.
    - `validate-content.mjs` : `5 époques, 214 civilisations, 811 fiches liées, 5 dossier(s) de guerre` valides.
    - `validate-revision.mjs` : `214 chapitres, 2978 cartes, 3672 questions` valides.
    - `test-aventure.mjs` : `80 tests réussis`.
    - `vite build` : `built in 7.88s`.
    - `playwright test` : `Running 5 tests using 4 workers` → `5 passed (15.6s)`.
- **Vérifications par lecture** : les 7 motifs du critère 2 (`retries: 0`, `timeout: 60_000`, `expect: { timeout: 15_000 }`, `timeout: 120_000`, `--strictPort`, `reuseExistingServer: false`, `E2E_PORT`) sont présents dans `front/playwright.config.js` et le nombre `4173` n'apparaît plus nulle part dans le fichier.
- **Vérifications à lancer par Claude Code / le testeur** (commandes non autorisées en mode relais) :
  - Critère 1 : `git diff main --stat` (vérifier que seuls `front/playwright.config.js` et ce ticket sont modifiés).
  - Critère 2 : les deux commandes `grep` sur `front/playwright.config.js`.
  - Critère 3 : lancer `npx vite preview --port 4173 --strictPort` en parallèle, lancer `npm test` (vert) et `curl` sur `http://localhost:4173/Histomap/` (`200`), puis arrêter ce serveur.
  - Critère 4 : avec le serveur sur 4173 actif, lancer `E2E_PORT=4173 npm --prefix front run test:e2e` et vérifier l'échec contenant `4173` et `already in use`.
- **Écarts / points d'attention** : aucun écart à la spec.

- **Vérifications relancées par Claude Code (chef de projet, 14/12/2026)** :
  - diff relu : `portLibre()` (`node:net`, port 0), `PORT = Number(process.env.E2E_PORT) || await portLibre()` puis `process.env.E2E_PORT` pour les workers ; délais 60 s / 15 s / 120 s ; `retries: 0`, `--strictPort`, `reuseExistingServer: false` gardés ; `git diff main --stat` → `front/playwright.config.js` et le ticket seulement.
  - critère 2 : les 7 motifs trouvés ; `4173` hors commentaires → `0`.
  - critère 3 : `vite preview --port 4173 --strictPort` lancé à côté (PID 42434, prêt), puis `npm test` (racine) → **code 0** (80 tests, e2e `5 passed (11.6s)`) ; `curl` sur `http://localhost:4173/Histomap/` → `200` (serveur étranger intact) ; serveur arrêté, port 4173 libéré.
  - critère 4 : `E2E_PORT=4173 npm --prefix front run test:e2e` avec le même serveur → **code 1**, message « Error: http://localhost:4173/Histomap/ is already used, make sure that nothing is running on the port/url… ». Le critère citait « already in use » (formulation de Vite) : Playwright écrit « is already used » ; le sens attendu (échec clair qui nomme 4173) est respecté.

## Notes du testeur
### Verdict du 2026-12-14 : VALIDÉ
- Tests : `npm test` (racine, sans serveur à côté) → code 0, lint 0 erreur, 80 tests unitaires, build, e2e `5 passed (14.4s)`, ≈ 39 s au total (budgets respectés : e2e ≤ 8 parcours, `npm test` ≤ 90 s). `npm run data` non lancé : ticket sans contenu (`npm test` valide déjà le contenu).
- Critères :
  - Diff limité à `front/playwright.config.js` + ticket ✅ (`git diff main --stat` : 2 fichiers)
  - 7 motifs `grep` ✅ (tous trouvés) ; `grep -v "^ *[/*]" … | grep -c 4173` → 0 ✅
  - Port 4173 occupé (`vite preview --port 4173 --strictPort` lancé à côté, PID 43718/43733) ✅ : `npm test` → code 0, `5 passed (17.9s)` ; `curl` → 200 ; serveur arrêté par PID, port libéré (`lsof` vide)
  - Port forcé occupé ✅ : `E2E_PORT=4173 npm --prefix front run test:e2e` → code 1, « Error: http://localhost:4173/Histomap/ is already used, make sure that nothing is running on the port/url… » ; l'intention (échec clair qui nomme 4173) est respectée, seule la formulation diffère de « already in use » (message de Playwright et non de Vite) ; `curl` → 200 ensuite (serveur étranger intact)
  - `npm test` sans serveur à côté ✅ (voir ci-dessus)
- Diff : conforme. `portLibre()` (port 0 sans hôte, rejet sur erreur), `PORT` via `E2E_PORT` réécrit dans `process.env` pour les workers, délais 60 s / 15 s / 120 s, `retries: 0`, `--strictPort`, `reuseExistingServer: false` conservés, en-tête mis à jour. Aucun test ajouté, supprimé ni affaibli ; aucun `.env`.
- Relecture factuelle (contenu) : sans objet (ticket non contenu).
- Remarques non bloquantes : (1) le critère 4 citait « already in use » alors que Playwright écrit « is already used » (à corriger dans la formulation de futurs critères) ; (2) `CLAUDE.md` dit encore « port 4173 libre », à mettre à jour par le chef de projet sur `main` (hors périmètre du ticket).
- Corrections demandées : aucune.
