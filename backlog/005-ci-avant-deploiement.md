---
id: 005
titre: Vérifier le code avant chaque mise en ligne (npm test dans le déploiement GitHub)
statut: ready
executant: dev-moteur
ux: non
contenu: non
taille: S
phase: 0
fichiers: [.github/workflows/deploy.yml, front/playwright.config.js, front/tests/e2e/parcours.spec.js]
---
## Contexte
Demandé par l'utilisateur au cadrage du sprint 000 (01/12/2026) : chaque push sur `main` met le site en ligne, sans lint ni test de bout en bout. À faire après : 006 (sans lui, les e2e en CI dépendent de Google Fonts ; avec lui, chaque test e2e échoue sur toute requête externe).

État vérifié le 04/12/2026 (commit b64d7c6), `.github/workflows/deploy.yml` (52 lignes, un seul job `deploy`, `ubuntu-latest`, Node 20, `cache: 'npm'` sur `front/package-lock.json`) :
- l. 3-5 : `on: push: branches: 'main'` (chaîne et non liste : GitHub l'accepte, mais `npx --yes @action-validator/cli@0.6.0 .github/workflows/deploy.yml` le refuse aujourd'hui, code de sortie 1 ; avec `branches: [main]` il passe, vérifié) ;
- l. 33-35 `npm ci`, l. 37-39 `npm run data`, l. 41-43 `npm run build` (tous dans `front/`), puis l. 45-52 envoi de `front/dist` et déploiement.
- `front/package.json` : `test` = `npm run lint && npm run test:unit && npm run test:e2e` ; `test:e2e` = `npm run build && playwright test` ; `prebuild` = `npm run data`. Donc `npm test` produit `front/dist/` (le même build que l'étape actuelle) en plus de tout vérifier.
- `front/playwright.config.js` : `PW_CHROMIUM=1` → Chromium de Playwright (sinon `channel: 'chrome'`) ; `@playwright/test` 1.65.2 installé ; `forbidOnly: true`, `retries: 0`. En-tête périmé (l. 3 : « Construire l'app avant : `npm run build` » alors que `test:e2e` le fait ; l. 5-6 : « future CI ») ; même phrase périmée dans `front/tests/e2e/parcours.spec.js:2-3` (« Lancer : `npm run test:e2e` après `npm run build` »).

## Spec
**Décidé au cadrage du sprint 001 (04/12/2026) : tous les tests en CI.** `npm test` complet (lint + tests unitaires + build + e2e) avant le déploiement ; une erreur bloque la mise en ligne. Coût : ≈ 1 à 2 min de plus par déploiement (installation de Chromium).
1. `.github/workflows/deploy.yml` :
   - l. 5 : `branches: 'main'` → `branches: [main]` ;
   - remplacer les deux étapes « Génération et validation des données » (`npm run data`) et « Compilation du site React (Build) » (`npm run build`) par, dans cet ordre, toutes deux avec `working-directory: front` :
     - `- name: Installation de Chromium (tests de bout en bout)` / `run: npx playwright install --with-deps chromium` ;
     - `- name: Vérification complète (lint, tests unitaires, build, tests de bout en bout)` / `run: npm test` / `env:` `PW_CHROMIUM: '1'`.
   - Ne rien changer d'autre (déclencheur, permissions, `concurrency`, Node 20, envoi de `front/dist`, déploiement).
2. `front/playwright.config.js`, en-tête (l. 1-9) : l. 3 → « - `npm run test:e2e` construit l'app (`npm run build`) puis lance les tests ; le serveur ci-dessous sert front/dist/ avec `vite preview`. » ; l. 5-6 → « - `PW_CHROMIUM=1 npm run test:e2e` : le Chromium fourni par Playwright à la place (utilisé par le déploiement GitHub, `.github/workflows/deploy.yml` ; en local, à installer une fois avec `npx playwright install chromium`). » Aucun changement de configuration.
3. `front/tests/e2e/parcours.spec.js:2-3` : « Lancer : `npm run test:e2e` après `npm run build` (voir playwright.config.js). » → « Lancer : `npm run test:e2e` (construit l'app puis lance les tests, voir playwright.config.js). » Rien d'autre dans ce fichier.

Alternative écartée au cadrage (« lint seul ») : garder les étapes actuelles et insérer, juste après « Installation des dépendances », `- name: Lint` / `run: npm run lint` / `working-directory: front` (les tests unitaires tournent déjà via `npm run data`). Points 2 et 3 inchangés.

Hors périmètre : protection de branche GitHub, tests sur les branches `ticket/*`, cache des navigateurs Playwright, envoi des traces Playwright en cas d'échec, version de Node (20 en CI, 24 en local : à revoir si un jour un outil l'exige).

**Limite de la vérification** : le vrai passage du workflow ne sera vu qu'au prochain push sur `main` (décidé par l'utilisateur). En local, on vérifie la syntaxe et le schéma, et on rejoue la même commande que la CI.

## Critères d'acceptation
- [ ] `npx --yes @action-validator/cli@0.6.0 .github/workflows/deploy.yml; echo $?` → `0` (il renvoie 1 sur `main` aujourd'hui).
- [ ] `node -e "const y=require('./front/node_modules/js-yaml');const d=y.load(require('fs').readFileSync('.github/workflows/deploy.yml','utf8'));console.log(d.jobs.deploy.steps.map(s=>s.run||s.uses).join(' | '))"` (depuis la racine) → `actions/checkout@v4 | actions/setup-node@v4 | npm ci | npx playwright install --with-deps chromium | npm test | actions/upload-pages-artifact@v3 | actions/deploy-pages@v4`.
- [ ] `git diff main -- .github/workflows/deploy.yml` ne touche que la ligne `branches` et les deux étapes remplacées (diff collé dans les notes).
- [ ] `PW_CHROMIUM=1 npm test` (la commande de la CI, depuis `front/`, après `npx playwright install chromium`) → vert, et `npm test` (Chrome du Mac) → vert.
- [ ] `grep -n "Construire l'app avant\|future CI" front/playwright.config.js` et `grep -n "après \`npm run build\`" front/tests/e2e/parcours.spec.js` → aucun résultat.
- [ ] Notes : rappel que le passage réel du workflow sera à vérifier dans l'onglet Actions de GitHub au prochain push (« Vérification complète » verte avant « Déploiement »).

## Notes du développeur

## Notes du testeur
