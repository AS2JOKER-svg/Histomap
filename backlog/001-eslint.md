---
id: 001
titre: Lint du code avec ESLint (npm run lint)
statut: ready
executant: dev-moteur
ux: non
contenu: non
taille: M
phase: 0
fichiers: [front/eslint.config.js, front/package.json, front/package-lock.json]
---
## Contexte
Aucun lint aujourd'hui (`front/package.json` : pas d'ESLint dans `devDependencies`, voir `docs/ETAT_DES_LIEUX.md` §2 et §5.11). Le `npm test` unique de la méthode KBS (ticket 003) commence par le lint.

## Spec
- Ajouter ESLint 9 (configuration « flat » `front/eslint.config.js`) avec `@eslint/js` (recommended), `eslint-plugin-react` (règles recommandées, React 18, JSX runtime automatique), `eslint-plugin-react-hooks` (`rules-of-hooks` en erreur, `exhaustive-deps` en avertissement), globals navigateur pour `src/` et `sw/`, globals Node pour `scripts/` et `*.config.js`.
- Ignorer : `dist/`, `src/data/` généré (mais **pas** `src/data/revision/*.js`, qui est de la source), `public/map/`, `maquettes/`, `reports/`, `node_modules/`.
- Script `"lint": "eslint ."` dans `front/package.json`.
- **Aucun fichier de l'application n'est modifié** dans ce ticket. Si le lint signale des erreurs sur le code existant : les règles purement stylistiques passent en `warn` ; les erreurs qui révèlent un vrai bogue (variable non définie, hook conditionnel, import cassé…) sont listées dans les Notes du développeur (fichier:ligne, règle) et deviennent des tickets `idee` ; la règle concernée reste en `error` mais le fichier est ignoré **nommément** avec un commentaire `// TODO ticket <id>` dans la config, pour que `npm run lint` passe.
- Hors périmètre : Prettier, formatage du code, corrections de code.

## Critères d'acceptation
- [ ] `npm --prefix front run lint` se termine avec le code 0 (0 erreur) ; le nombre d'avertissements est noté dans les Notes du développeur.
- [ ] `git diff main --name-only` ne contient que les 3 fichiers listés (et le ticket).
- [ ] Une erreur volontaire (`const x = y` avec `y` non défini, ajoutée temporairement dans `front/src/lib/random.js`) fait échouer `npm --prefix front run lint` ; retirée, le lint repasse.
- [ ] `npm --prefix front test` → 73 tests verts ; `npm run build` → 0 erreur, 0 alerte.

## Notes du développeur

## Notes du testeur
