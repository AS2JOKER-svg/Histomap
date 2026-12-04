---
id: 005
titre: Vérifier le code avant chaque mise en ligne (npm test dans le déploiement GitHub)
statut: done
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
- [x] `npx --yes @action-validator/cli@0.6.0 .github/workflows/deploy.yml; echo $?` → `0` (il renvoie 1 sur `main` aujourd'hui).
- [x] `node -e "const y=require('./front/node_modules/js-yaml');const d=y.load(require('fs').readFileSync('.github/workflows/deploy.yml','utf8'));console.log(d.jobs.deploy.steps.map(s=>s.run||s.uses).join(' | '))"` (depuis la racine) → `actions/checkout@v4 | actions/setup-node@v4 | npm ci | npx playwright install --with-deps chromium | npm test | actions/upload-pages-artifact@v3 | actions/deploy-pages@v4`.
- [x] `git diff main -- .github/workflows/deploy.yml` ne touche que la ligne `branches` et les deux étapes remplacées (diff collé dans les notes).
- [x] `PW_CHROMIUM=1 npm test` (la commande de la CI, depuis `front/`, après `npx playwright install chromium`) → vert, et `npm test` (Chrome du Mac) → vert.
- [x] `grep -n "Construire l'app avant\|future CI" front/playwright.config.js` et `grep -n "après \`npm run build\`" front/tests/e2e/parcours.spec.js` → aucun résultat.
- [x] Notes : rappel que le passage réel du workflow sera à vérifier dans l'onglet Actions de GitHub au prochain push (« Vérification complète » verte avant « Déploiement »).

## Notes du développeur
**Fichiers touchés** : `.github/workflows/deploy.yml`, `front/playwright.config.js` (en-tête seulement), `front/tests/e2e/parcours.spec.js` (l. 2-4, commentaire seulement), ce ticket.

**Commandes lancées (depuis la racine sauf mention) et résultats exacts**
- `npx --yes @action-validator/cli@0.6.0 .github/workflows/deploy.yml; echo $?` → aucune sortie, `0`.
- `node -e "…js-yaml…"` → `actions/checkout@v4 | actions/setup-node@v4 | npm ci | npx playwright install --with-deps chromium | npm test | actions/upload-pages-artifact@v3 | actions/deploy-pages@v4`.
- `npx playwright install chromium` (dans `front/`, sans `--with-deps`, inutile sur macOS) → code 0 ; présents dans `~/Library/Caches/ms-playwright` : `chromium-1255`, `chromium_headless_shell-1255`.
- `PW_CHROMIUM=1 npm test` (dans `front/`, même commande que la CI) → code 0 ; lint 0 erreur (21 avertissements, tous préexistants, aucun dans les fichiers du ticket) ; « Aventure : 73 tests réussis » ; build OK ; `5 passed (16.2s)` sur le projet `[chromium]`.
- `npm test` (racine, Chrome du Mac) → code 0 ; lint 0 erreur (mêmes 21 avertissements) ; 73 tests réussis ; build OK ; `5 passed (18.6s)`.
- `grep -n "Construire l'app avant\|future CI" front/playwright.config.js` et `grep -n "après \`npm run build\`" front/tests/e2e/parcours.spec.js` → aucun résultat.

**Diff du workflow** (`git diff main -- .github/workflows/deploy.yml`) :
```diff
@@ -2,7 +2,7 @@ name: Deploy to GitHub Pages
 on:
   push:
-    branches: 'main'
+    branches: [main]
@@ -34,13 +34,15 @@ jobs:
         run: npm ci
         working-directory: front
 
-      - name: Génération et validation des données
-        run: npm run data
+      - name: Installation de Chromium (tests de bout en bout)
+        run: npx playwright install --with-deps chromium
         working-directory: front
 
-      - name: Compilation du site React (Build)
-        run: npm run build
+      - name: Vérification complète (lint, tests unitaires, build, tests de bout en bout)
+        run: npm test
         working-directory: front
+        env:
+          PW_CHROMIUM: '1'
```
Rien d'autre (déclencheur, permissions, `concurrency`, Node 20, envoi de `front/dist`, déploiement inchangés).

**Écarts à la spec** : aucun sur le fond. Les deux phrases d'en-tête imposées par la spec ont été coupées sur deux lignes de commentaire (`*   …`) pour garder la largeur des lignes voisines (≈ 118 caractères) ; le texte est mot pour mot celui de la spec.

**Points d'attention**
- **Passage réel du workflow à vérifier dans l'onglet Actions de GitHub au prochain push sur `main`** : l'étape « Vérification complète (lint, tests unitaires, build, tests de bout en bout) » doit être verte avant « Déploiement sur GitHub Pages ». En local, seuls la syntaxe, le schéma et la même commande ont été vérifiés (Chromium de Playwright sur macOS, pas Ubuntu).
- Polices hébergées depuis le ticket 006 : les e2e refusent toute requête externe, donc la CI ne dépend d'aucun service tiers ; rien à changer aux en-têtes pour cela.
- `npm test` lance `npm run data` (et donc les 73 tests unitaires) une deuxième fois via `prebuild` : comportement existant, sans effet sur le résultat, quelques secondes de plus.
- Les avertissements ESLint ne bloquent pas (`eslint .` sans `--max-warnings`) : seule une erreur bloque la mise en ligne, conforme à la spec.
- Un échec e2e en CI laisse ses traces (`trace: 'retain-on-failure'`) dans le runner sans les publier (hors périmètre).

## Notes du testeur

### Verdict du 2026-12-04 : VALIDÉ
- Tests : `npm test` (racine, Chrome du Mac) → code 0 : lint 0 erreur (21 avertissements préexistants), 73 tests réussis, build OK, `5 passed (19.5s)`. `PW_CHROMIUM=1 npm test` (front/, commande de la CI) → code 0 : lint 0 erreur, 73 tests, build OK, `5 passed (17.3s)`. `front/dist/index.html` présent ensuite.
- Critères :
  - action-validator 0.6.0 → code 0 ✅
  - js-yaml : `actions/checkout@v4 | actions/setup-node@v4 | npm ci | npx playwright install --with-deps chromium | npm test | actions/upload-pages-artifact@v3 | actions/deploy-pages@v4` ✅ (identique à la spec)
  - diff du workflow : seulement `branches: [main]` et les deux étapes remplacées ✅
  - `PW_CHROMIUM=1 npm test` et `npm test` verts ✅ (voir ci-dessus)
  - grep des phrases périmées (playwright.config.js, parcours.spec.js) → aucun résultat ✅
  - rappel du passage réel à vérifier dans l'onglet Actions (notes du développeur) ✅
- Couverture de l'ancien workflow (lecture) : `npm test` = lint + test:unit + test:e2e ; `test:e2e` = `npm run build && playwright test` ; `build` a `prebuild` = `npm run data` (= `content` + `validate` : validate-content, validate-revision, 73 tests) ; les logs montrent bien la compilation, la validation puis `vite build`. Donc `npm run data` et `npm run build` de avant sont toujours exécutés (data deux fois, sans effet). `front/dist` est produit avant l'étape d'envoi (`path: front/dist`, étapes en ordre et sans `continue-on-error`, donc une erreur bloque l'envoi et le déploiement).
- Réseau : aucune référence à fonts.googleapis/gstatic dans index.html, src, public, sw, vite et playwright config ; polices via @fontsource (006). Seules dépendances réseau en CI : npm ci, installation de Chromium, actions GitHub.
- Diff : conforme (4 fichiers : workflow, en-tête de playwright.config.js, commentaire de parcours.spec.js, ticket). Aucun .env, aucun test modifié ni désactivé.
- Relecture factuelle (contenu) : sans objet (ticket non contenu).
- Réserve non bloquante : le vrai passage sur Ubuntu/GitHub Actions (Chromium `--with-deps`) n'est vérifiable qu'au prochain push sur `main` ; contrôler « Vérification complète » verte avant « Déploiement ».
- Corrections demandées : aucune.
