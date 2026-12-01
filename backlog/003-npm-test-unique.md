---
id: 003
titre: npm test unique (lint + unitaires + e2e), aussi depuis la racine
statut: ready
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
- [ ] Depuis la racine, `npm test` enchaîne lint, unitaires (73 tests) et e2e (5 tests) et se termine avec le code 0.
- [ ] Une erreur de lint volontaire arrête `npm test` avant les tests unitaires (code de sortie ≠ 0) ; retirée, tout repasse.
- [ ] `npm run data` lance toujours les 73 tests unitaires et se termine avec 0 erreur, 0 alerte.
- [ ] Durée totale de `npm test` notée dans les Notes du développeur.

## Notes du développeur

## Notes du testeur
