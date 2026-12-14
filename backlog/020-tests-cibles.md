---
id: 020
titre: Tests ciblés — `npm test` sans doublon et `npm run test:cible` selon les fichiers modifiés
statut: ready
executant: dev-moteur
complexite: haute
ux: non
contenu: non
taille: M
phase: 0
fichiers: [front/package.json, package.json, front/scripts/lib/test-cible.mjs, front/scripts/test-cible.mjs, front/scripts/test-aventure.mjs]
---
## Contexte
Demande de l'utilisateur (cadrage du sprint 002, 14/12/2026) : garder des tests sûrs sans tout relancer à chaque fois (dans un autre projet suivant la même méthode, la suite a atteint 392 tests). Aujourd'hui (`front/package.json`, vérifié le 14/12/2026) :
- `"test": "npm run lint && npm run test:unit && npm run test:e2e"` ; `"pretest:unit": "npm run content"` (ajouté par le ticket 018 : sur un clone neuf, `src/data/` n'existe pas avant `content`) ; `"test:unit": "node scripts/test-aventure.mjs"` ; `"test:e2e": "npm run build && playwright test"` ; `"prebuild": "npm run data"` ; `"data": "npm run content && npm run validate"` ; `"validate": "node scripts/validate-content.mjs && node scripts/validate-revision.mjs && node scripts/test-aventure.mjs"`.
- Conséquence : dans `npm test`, le contenu est compilé **deux fois** (`pretest:unit`, puis `prebuild`) et les 76 tests unitaires tournent **deux fois** (`test:unit`, puis `validate`) : la sortie de `npm test` contient deux lignes « ✅ Aventure : 76 tests réussis » (constaté au ticket 019).
- Racine (`package.json`) : `"test": "npm --prefix front test"`, et des relais `npm --prefix front run …` pour `data`, `validate`, `build`, `lint`.
- CI (`.github/workflows/deploy.yml:43-46`) : `npm test` avec `PW_CHROMIUM: '1'`. Elle doit rester complète.
- Tests unitaires : `front/scripts/test-aventure.mjs` (1 194 lignes, à lire par plages) : fonction locale `test(nom, fn)` (l. 49), `assert` de `node:assert/strict`, dernière ligne `console.log(\`✅ Aventure : ${n} tests réussis …\`)`. Les nouveaux tests se mettent juste avant cette ligne, l'import avec les autres en tête.

## Spec
### 1. `npm test` sans doublon
- `front/package.json` : `"test": "npm run lint && npm run test:e2e"`. `test:e2e` → `build` → `prebuild` → `data` → `content` (une fois) + `validate` (validateurs + 76 tests unitaires, une fois) → `vite build` → `playwright test`. Ainsi chaque étape tourne **une seule fois**, et l'ordre lint → contenu → validateurs → tests unitaires → build → e2e est gardé (un test unitaire rouge arrête tout avant le build).
- Garder `test:unit` et `pretest:unit` tels quels (commande seule, utilisée par `test:cible` et par les développeurs).
- Ajouter en tête de la section concernée un commentaire n'est pas possible en JSON : documenter l'enchaînement dans les Notes du développeur (le chef de projet mettra `CLAUDE.md` à jour après la fusion).

### 2. `npm run test:cible`
- `front/scripts/lib/test-cible.mjs` : fonction **pure** `choisirVerifications(fichiers)` → `{ niveau, commandes, raisons }`, où `fichiers` = chemins relatifs à la racine du dépôt. Règles (la plus forte l'emporte, union sinon) :
  | fichiers modifiés | vérification |
  |---|---|
  | `backlog/**`, `docs/**`, `*.md` à la racine, `.claude/**`, `.agents/**`, `scripts/**` (racine : outils du relais), `.gitignore` | aucune (`niveau: 'aucun'`) |
  | `front/content/**`, `front/src/data/revision/**` | `npm run data` (contenu + validateurs + tests unitaires) |
  | `front/src/lib/**`, `front/src/store/**`, `front/scripts/**` | `npm run lint` + `npm run test:unit` |
  | `front/src/components/**`, `front/src/pages/**`, `front/src/hooks/**` (s'il existe), `front/src/index.css`, `front/src/App.jsx`, `front/src/main.jsx`, `front/index.html`, `front/tests/e2e/**` | `npm run lint` + `npm run test:e2e` (qui inclut contenu, validateurs, tests unitaires, build) |
  | tout autre fichier (dont `front/package.json`, `front/package-lock.json`, `package.json`, `front/vite.config.js`, `front/playwright.config.js`, `front/eslint.config.js`, `front/sw/**`, `front/public/**`, `front/tailwind.config.js`, `.github/**`) **ou fichier inconnu** | `npm test` complet (`niveau: 'complet'`) |
  Dans le doute, toujours le niveau le plus complet. `raisons` = une ligne par fichier ou groupe expliquant le choix. Liste vide → `aucun`.
- `front/scripts/test-cible.mjs` (exécutable par `node`) : rassemble les fichiers modifiés par rapport à `main` — `git diff --name-only main...HEAD` + `git diff --name-only` + `git diff --name-only --cached` + `git ls-files --others --exclude-standard` (sans doublon, `.DS_Store` ignoré), lancés depuis la racine du dépôt (`git rev-parse --show-toplevel`) ; affiche les fichiers, le niveau, les raisons et les commandes ; lance les commandes dans l'ordre (depuis `front/`, sortie transmise), s'arrête au premier échec avec son code de sortie ; `--dry-run` affiche sans lancer ; un argument `--base <ref>` remplace `main`. Sur `main` sans modification : « rien à vérifier », code 0.
- Scripts : `front/package.json` `"test:cible": "node scripts/test-cible.mjs"` ; `package.json` (racine) `"test:cible": "npm --prefix front run test:cible"` (les arguments passent avec `--`).
- `npm test` reste **la** vérification de référence : `test:cible` sert pendant le développement et pour des vérifications intermédiaires, jamais à la place du `npm test` de la revue, de la fusion ni de la CI.

### 3. Tests
Dans `front/scripts/test-aventure.mjs`, avant la ligne finale, au moins ces cas sur `choisirVerifications` :
- `[]` → `aucun` ; `['backlog/020-x.md', 'docs/VISION.md', 'CLAUDE.md', 'scripts/relais.sh']` → `aucun` ;
- `['front/content/civs/rome.json']` → `npm run data` seulement ;
- `['front/src/lib/epreuve.js']` → lint + `test:unit` ;
- `['front/src/pages/BienvenuePage.jsx']` → lint + `test:e2e` ;
- `['front/src/lib/xp.js', 'front/content/civs/rome.json']` → union (lint, `test:unit`, `data`) sans doublon ;
- `['front/package.json']`, `['front/vite.config.js']`, `['front/sw/sw.js']`, `['un/fichier/inconnu.txt']` → `complet` ;
- `['front/src/lib/xp.js', 'front/package.json']` → `complet` (le plus fort l'emporte).

### Hors périmètre
- Découper `test-aventure.mjs` en fichiers `node --test` par domaine (ticket 021, `idee`).
- Mettre à jour `CLAUDE.md`, `.agents/agy-settings.json` (autoriser `npm run test:cible` aux moteurs `agy`), `GEMINI.md`, `.claude/commands/ticket.md` : fait par le chef de projet sur `main` après la fusion.
- `.github/workflows/deploy.yml` (la CI garde `npm test` complet).

## Critères d'acceptation
- [ ] `npm test` (racine) → vert ; sa sortie contient **une seule** ligne « ✅ Aventure : » (`npm test 2>&1 | grep -c "✅ Aventure"` → `1`) et une seule ligne « ✅ Contenu valide ».
- [ ] **Clone neuf** (leçon du ticket 018) : `git clone <dépôt> /tmp/x && cd /tmp/x && npm --prefix front ci && npm test` → vert (relancé par Claude Code / le testeur : commandes interdites aux moteurs `agy`).
- [ ] `npm --prefix front run test:unit` → 76 tests existants + les nouveaux, tous verts (nombre avant / après dans les notes).
- [ ] Sur la branche du ticket, `npm run test:cible -- --dry-run` → niveau `complet` (le ticket touche `front/package.json`), raisons affichées, rien lancé, code 0.
- [ ] Sur `main` propre : `npm run test:cible` → « rien à vérifier », code 0. Avec seulement un fichier `backlog/` modifié (non commité) : niveau `aucun`. (Relancé par Claude Code.)
- [ ] `front/scripts/lib/test-cible.mjs` : aucun import de `node:child_process` ni de `node:fs` (fonction pure) — `grep -c "child_process\|node:fs" front/scripts/lib/test-cible.mjs` → `0`.
- [ ] `npm run lint` → 0 erreur.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `front/package.json` — `"test"` sans doublon (`npm run lint && npm run test:e2e`)
- [ ] Étape 2 : `front/scripts/lib/test-cible.mjs` — fonction pure `choisirVerifications(fichiers)` et ses règles (commentées)
- [ ] Étape 3 : `front/scripts/test-aventure.mjs` — import en tête et tests du § 3 avant la ligne finale ; `npm --prefix front run test:unit` vert (nombre avant / après)
- [ ] Étape 4 : `front/scripts/test-cible.mjs` — collecte des fichiers modifiés (git), affichage, `--dry-run`, `--base`, exécution des commandes et code de sortie
- [ ] Étape 5 : `front/package.json` et `package.json` — scripts `test:cible`
- [ ] Étape 6 : Notes du développeur (enchaînement de `npm test` expliqué, commandes à relancer par Claude Code : clone neuf, `test:cible` sur `main`), `npm test`, statut `review`

## Notes du développeur

## Notes du testeur
