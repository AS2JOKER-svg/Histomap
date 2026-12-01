---
id: 001
titre: Lint du code avec ESLint (npm run lint)
statut: done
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
- [x] `npm --prefix front run lint` se termine avec le code 0 (0 erreur) ; le nombre d'avertissements est noté dans les Notes du développeur.
- [x] `git diff main --name-only` ne contient que les 3 fichiers listés (et le ticket).
- [x] Une erreur volontaire (`const x = y` avec `y` non défini, ajoutée temporairement dans `front/src/lib/random.js`) fait échouer `npm --prefix front run lint` ; retirée, le lint repasse.
- [x] `npm --prefix front test` → 73 tests verts ; `npm run build` → 0 erreur, 0 alerte.

## Notes du développeur
**Fichiers touchés** : `front/eslint.config.js` (nouveau), `front/package.json` (script `lint` + 5 `devDependencies`), `front/package-lock.json`, ce ticket. Aucun fichier de l'application modifié.

**Versions installées** (`npm --prefix front install -D`) : `eslint` 9.39.5, `@eslint/js` 9.39.5, `eslint-plugin-react` 7.37.5, `eslint-plugin-react-hooks` 7.1.1, `globals` 17.15.0 (ESLint 10 existe mais n'est pas dans la spec et `eslint-plugin-react` ne le supporte pas encore).

**Configuration** (`front/eslint.config.js`) :
- `@eslint/js` recommended partout ; `src/**/*.{js,jsx}` : globals navigateur, `eslint-plugin-react` recommended + `jsx-runtime` (React 18.2), `react-hooks/rules-of-hooks` en `error`, `react-hooks/exhaustive-deps` en `warn` (seulement ces deux règles : le préréglage v7 ajoute les règles du React Compiler, hors spec).
- `sw/**/*.js` : script classique, globals service worker + `__PRECACHE__` + les noms exportés de `src/lib/rappels.js` (lus dans le fichier par la config, donc toujours à jour), puisque le build les y recopie.
- `scripts/**/*.{js,mjs}` et `*.config.js` : globals Node.
- Ignorés : `dist/`, `node_modules/`, `public/map/`, `maquettes/`, `reports/`, tout `src/data/` sauf `src/data/revision/*.js` (`src/data/revision/index.js`, généré, reste ignoré). Vérifié par `eslint -f json` : 344 fichiers lintés, dont les 214 chapitres, `index.js` exclu.

**Règles ajustées et pourquoi** :
- `react/no-unescaped-entities` → `warn` (stylistique : apostrophe dans le texte JSX, s'affiche correctement) : **21 avertissements**, les seuls du lint.
- `react/prop-types` → `off` (**écart à la spec**, qui demandait `warn` pour le stylistique) : le projet ne déclare aucun PropTypes (paquet absent, pas de TypeScript) ; la règle produisait 1 274 messages qui noieraient les avertissements utiles (`exhaustive-deps`). À repasser en `warn` si le chef de projet préfère la lettre de la spec.
- `no-unused-vars` : `error` avec `ignoreRestSiblings: true` : 1 erreur, `scripts/test-aventure.mjs:928` `({ joursJoues: _, ...r }) => r`, idiome pour omettre une clé (pas un bogue).
- `no-irregular-whitespace` : `error` avec `skipRegExps: true` (en plus du `skipStrings` par défaut) : 1 erreur, `src/lib/questionsCartes.js:159`, espace insécable voulu dans la classe `[\s\u00a0]` d'une expression régulière (redondant car `\s` couvre déjà l'insécable, mais pas un bogue).

**Vrais bogues détectés : aucun.** Aucune erreur `no-undef`, aucun hook conditionnel, aucun import cassé ; donc aucun fichier ignoré nommément et aucun ticket `idee` à créer.

**Commandes et résultats** :
- `npm --prefix front run lint` → code 0, « ✖ 21 problems (0 errors, 21 warnings) », environ 3 s (`time` : real 3,01 s).
- Erreur volontaire `const x = y` ajoutée à la fin de `front/src/lib/random.js` → code 1, `34:11 'y' is not defined (no-undef)` et `34:7 'x' … never used (no-unused-vars)` ; fichier restauré (copie de sauvegarde), `git status` ne le montre plus, lint repassé à code 0.
- Sondes par `--stdin` (sans créer de fichier) : hook conditionnel → `react-hooks/rules-of-hooks` en erreur ; dépendance manquante → `exhaustive-deps` en avertissement ; nom inconnu dans `sw/sw.js` → `no-undef`.
- `npm --prefix front test` → « ✅ Aventure : 73 tests réussis ».
- `npm run build` → code 0 ; « ✅ Contenu valide », « ✅ Chapitres rédigés valides », 73 tests ; 0 erreur, 0 alerte de contenu.
- `git diff main --name-only` → `backlog/001-eslint.md`, `front/package-lock.json`, `front/package.json` (+ `front/eslint.config.js`, nouveau).

**Points d'attention** :
- Le build affiche toujours l'avertissement Vite « Some chunks are larger than 500 kBs » (`dist/assets/search-*.js`, 930 kB, index de recherche) : antérieur au ticket (ESLint n'entre pas dans le bundle).
- `npm audit` : 17 vulnérabilités (7 modérées, 10 hautes), **identique à `main`** (vérifié sur le `package-lock.json` de `main`) ; aucune ne vient d'ESLint ou de ses plugins (vite, esbuild, mapshaper, react-router…). Sujet pour un ticket à part si souhaité.

## Notes du testeur

### Verdict du 2026-12-01 : VALIDÉ
- Tests : `npm --prefix front run lint` → code 0, « 21 problems (0 errors, 21 warnings) » (tous `react/no-unescaped-entities`) ; `npm --prefix front test` → « 73 tests réussis » ; `npm run build` → code 0, contenu et chapitres valides, 0 erreur, 0 alerte de contenu (seul l'avertissement Vite sur la taille de `search-*.js`, antérieur au ticket).
- Critères : lint code 0 et avertissements notés ✅ (21, notés dans les notes du développeur) ; diff limité aux 3 fichiers listés + ticket ✅ (`git diff main...ticket/001 --name-only` : ticket, `eslint.config.js`, `package.json`, `package-lock.json`) ; erreur volontaire ✅ (`const x = y` dans `front/src/lib/random.js` → code 1, `no-undef` sur `y` et `no-unused-vars` sur `x` ; `git checkout -- front/src/lib/random.js`, `git status` et `git diff --stat` vides, lint repasse à 0) ; 73 tests et build ✅.
- Diff : conforme (aucun fichier de l'application touché, aucun `.env`, aucun test modifié, aucune règle `skip`/`only`). Config relue : ignorés conformes à la spec (`dist/`, `src/data/` sauf `revision/*.js` et hors `index.js` généré, `public/map/`, `maquettes/`, `reports/`, `node_modules/`) ; `rules-of-hooks` en erreur, `exhaustive-deps` en avertissement ; globals navigateur / service worker / Node comme demandé. Script `"lint": "eslint ."` présent.
- Relecture factuelle (contenu) : sans objet (ticket d'outillage).
- Écarts jugés acceptables, sans renvoi :
  1. `react/prop-types` en `off` plutôt que `warn` : le projet n'utilise pas PropTypes (ni paquet, ni TypeScript), 1 274 messages noieraient les avertissements utiles ; cela va dans le sens de l'intention (lint utile). La règle ne cache aucun bogue réel. Réserve mineure : si on adopte plus tard PropTypes ou TypeScript, la réactiver.
  2. `no-unused-vars` avec `ignoreRestSiblings` et `no-irregular-whitespace` avec `skipRegExps` : les deux règles restent en `error` et attrapent toujours leur cas courant (confirmé par l'erreur volontaire). Idiome de déstructuration et espace insécable voulu dans une regex ; aucun vrai bogue masqué.
- Corrections demandées : aucune.
