---
id: 003
titre: npm test unique (lint + unitaires + e2e), aussi depuis la racine
statut: done
executant: dev-moteur
ux: non
contenu: non
taille: S
phase: 0
fichiers: [front/package.json, package.json]
---
## Contexte
Toute la méthode KBS (revue, fusion automatique) s'appuie sur `npm test`. Aujourd'hui `front/package.json` → `"test": "node scripts/test-aventure.mjs"` (unitaires seulement) et le `package.json` racine n'a pas de `test`. À faire après : 001, 002.

## Spec
- `front/package.json` : `"test:unit": "node scripts/test-aventure.mjs"` ; `"test:e2e"` construit l'app puis lance Playwright (`npm run build && playwright test`, en gardant le script existant du ticket 002 cohérent) ; `"test": "npm run lint && npm run test:unit && npm run test:e2e"`. Le script `validate` continue d'appeler `scripts/test-aventure.mjs` (ne pas le casser : `npm run data` doit toujours lancer les tests unitaires).
- `package.json` racine : `"test": "npm --prefix front test"`, `"lint": "npm --prefix front run lint"`.
- Hors périmètre : CI GitHub Actions (ticket `idee` à créer si utile), mise à jour de `CLAUDE.md` (pilotage : le chef de projet la fera sur `main`).

**Décision du cadrage (sprint 000, 01/12/2026)** : `test:e2e` recompile l'app à chaque fois (`npm run build && playwright test`) ; durée de 1 à 2 min acceptée par l'utilisateur. La CI du déploiement fait l'objet du ticket 005 (`idee`).

## Critères d'acceptation
- [x] Depuis la racine, `npm test` enchaîne lint, unitaires (73 tests) et e2e (5 tests) et se termine avec le code 0.
- [x] Une erreur de lint volontaire arrête `npm test` avant les tests unitaires (code de sortie ≠ 0) ; retirée, tout repasse.
- [x] `npm run data` lance toujours les 73 tests unitaires et se termine avec 0 erreur, 0 alerte.
- [x] Durée totale de `npm test` notée dans les Notes du développeur.

## Notes du développeur
**Fichiers touchés** : `front/package.json` (`test` = `npm run lint && npm run test:unit && npm run test:e2e` ; nouveau `test:unit` = `node scripts/test-aventure.mjs` ; `test:e2e` = `npm run build && playwright test`), `package.json` racine (`lint` = `npm --prefix front run lint`, `test` = `npm --prefix front test`). `validate` inchangé.

**Commandes lancées (depuis la racine)** :
- `npm test` → code 0, **36 s** (2e passage : 37 s) sur cette machine. Enchaîne : lint (0 erreur, 21 avertissements déjà présents depuis le ticket 001), `test:unit` (« 73 tests réussis »), puis `test:e2e` : build (prebuild → data → validate, contenu et chapitres valides, 73 tests de nouveau) puis Playwright « 5 passed (12.7s) ».
- Erreur de lint volontaire (fichier temporaire `front/src/lib/zz-lint-volontaire.js` : variable inutilisée + identifiant non défini) → `npm test` code 1, « 23 problems (2 errors, 21 warnings) », `test:unit` jamais lancé. Fichier supprimé, `git status` propre hors fichiers du ticket, `npm test` repasse (code 0).
- `npm run data` → code 0, contenu valide, chapitres valides, 73 tests réussis, aucune alerte.
- `npm run lint` → code 0 (0 erreur, 21 avertissements).

**Points d'attention** :
- Doublon assumé : dans `npm test`, les 73 tests unitaires tournent deux fois (une fois dans `test:unit`, une fois via `prebuild` → `data` → `validate` du build de `test:e2e`). Coût : quelques secondes ; gardé tel quel pour ne pas toucher à `validate` (`npm run data` doit toujours lancer les tests) et parce que `test:unit` en tête échoue vite avant le build.
- Le port 4173 doit être libre pendant `test:e2e` (`reuseExistingServer: false` dans `front/playwright.config.js`) : fermer un éventuel `npm run preview` avant `npm test`.
- Le commentaire d'en-tête de `front/playwright.config.js` dit encore « Construire l'app avant : `npm run build` » : c'est désormais fait par `test:e2e` lui-même. Fichier hors périmètre, non modifié ; à retoucher plus tard si on le souhaite (`npx playwright test` seul, sans build, reste possible).
- `CLAUDE.md` (« `npm test` existera après les tickets 001 à 003 », « 73 aujourd'hui » pour `npm --prefix front test`) : à mettre à jour par le chef de projet sur `main` (hors périmètre).

## Notes du testeur

### Verdict du 2026-12-01 : VALIDÉ
- Tests : `npm test` (racine) -> code 0, 36,4 s ; enchaînement observé : lint (0 erreur, 21 avertissements) -> test:unit « 73 tests réussis » -> test:e2e (build : prebuild -> data -> validate, contenu et chapitres valides, 73 tests de nouveau -> vite build -> Playwright « 5 passed (12.0s) »). `npm run lint` -> code 0. `npm run data` -> code 0, contenu valide, chapitres valides, 73 tests réussis, aucune alerte.
- Critères : `npm test` enchaîne lint, 73 unitaires, 5 e2e, code 0 ✅ (sortie relue) / erreur de lint volontaire (`const x = y` ajouté à `front/src/lib/random.js`) : `npm test` code 1, « 23 problems (2 errors, 21 warnings) », `test:unit` jamais lancé ✅ ; ligne retirée par `git checkout -- front/src/lib/random.js`, `git status` propre ✅ / `npm run data` lance les 73 tests, 0 erreur, 0 alerte ✅ / durée notée dans les Notes du développeur (36 s, concordante avec les 36,4 s mesurées) ✅
- Diff : conforme (`front/package.json`, `package.json`, le ticket ; aucun `.env`, aucun test touché ; `validate` inchangé ; `test:e2e` = `npm run build && playwright test` comme décidé au cadrage).
- Relecture factuelle (contenu) : sans objet (ticket d'outillage).
- Réserves : aucune.
- Remarques non bloquantes :
  1. Doublon des 73 tests unitaires dans `npm test` (`test:unit` puis `validate` via le build) : acceptable. La spec impose que `validate` continue d'appeler `test-aventure.mjs` et que `test:e2e` recompile (`npm run build &&`), donc le doublon découle directement de la spec ; coût de quelques secondes ; `test:unit` en tête fait échouer vite avant le build.
  2. En-tête de `front/playwright.config.js` : dit encore « Construire l'app avant : `npm run build` », désormais fait par `test:e2e` (hors périmètre, à retoucher plus tard).
  3. Port 4173 libre exigé pendant `test:e2e` (`reuseExistingServer: false`).
  4. `CLAUDE.md` à mettre à jour par le chef de projet sur `main` (`npm test` existe, « 73 aujourd'hui »).
