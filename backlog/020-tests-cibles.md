---
id: 020
titre: Tests ciblés — `npm test` sans doublon et `npm run test:cible` selon les fichiers modifiés
statut: done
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
- [x] `npm test` (racine) → vert ; sa sortie contient **une seule** ligne « ✅ Aventure : » (`npm test 2>&1 | grep -c "✅ Aventure"` → `1`) et une seule ligne « ✅ Contenu valide ».
- [x] **Clone neuf** (leçon du ticket 018) : `git clone <dépôt> /tmp/x && cd /tmp/x && npm --prefix front ci && npm test` → vert (relancé par Claude Code / le testeur : commandes interdites aux moteurs `agy`).
- [x] `npm --prefix front run test:unit` → 76 tests existants + les nouveaux, tous verts (nombre avant / après dans les notes).
- [x] Sur la branche du ticket, `npm run test:cible -- --dry-run` → niveau `complet` (le ticket touche `front/package.json`), raisons affichées, rien lancé, code 0.
- [x] Sur `main` propre : `npm run test:cible` → « rien à vérifier », code 0. Avec seulement un fichier `backlog/` modifié (non commité) : niveau `aucun`. (Relancé par Claude Code.)
- [x] `front/scripts/lib/test-cible.mjs` : aucun import de `node:child_process` ni de `node:fs` (fonction pure) — `grep -c "child_process\|node:fs" front/scripts/lib/test-cible.mjs` → `0`.
- [x] `npm run lint` → 0 erreur.

## Journal de relais
Dernier moteur : agy-carbon | Heure : 14:38 | En cours : terminé (6/6)
- [x] Étape 1 : `front/package.json` — `"test"` sans doublon (`npm run lint && npm run test:e2e`)
- [x] Étape 2 : `front/scripts/lib/test-cible.mjs` — fonction pure `choisirVerifications(fichiers)` et ses règles (commentées)
- [x] Étape 3 : `front/scripts/test-aventure.mjs` — import en tête et tests du § 3 avant la ligne finale ; `npm --prefix front run test:unit` vert (nombre avant / après)
- [x] Étape 4 : `front/scripts/test-cible.mjs` — collecte des fichiers modifiés (git), affichage, `--dry-run`, `--base`, exécution des commandes et code de sortie
- [x] Étape 5 : `front/package.json` et `package.json` — scripts `test:cible`
- [x] Étape 6 : Notes du développeur (enchaînement de `npm test` expliqué, commandes à relancer par Claude Code : clone neuf, `test:cible` sur `main`), `npm test`, statut `review`

## Notes du développeur
- **Relais** : étapes 1 à 6 réalisées intégralement par `agy-carbon` (`gemini-4-carbon-high`).
- **Fichiers touchés** :
  - `front/package.json` : `"test": "npm run lint && npm run test:e2e"` (suppression du doublon `npm run test:unit`) et ajout de `"test:cible": "node scripts/test-cible.mjs"`. `test:unit` et `pretest:unit` sont conservés intacts pour l'exécution isolée et `test:cible`.
  - `package.json` : ajout du relais `"test:cible": "npm --prefix front run test:cible --"`.
  - `front/scripts/lib/test-cible.mjs` (nouveau, 100 % pur, aucun import) : `choisirVerifications(fichiers)`, `classerFichier(chemin)`, `filtrerFichiersModifies(sortiesGit)` et `analyserArguments(argv)`.
  - `front/scripts/test-cible.mjs` (nouveau) : détection de la racine git (`git rev-parse --show-toplevel`), collecte sans doublon des fichiers modifiés par rapport à `main` (ou `--base <ref>`) via les 4 commandes git (`diff main...HEAD`, `diff`, `diff --cached`, `ls-files --others --exclude-standard`, avec `-c core.quotepath=false` et `.DS_Store` ignoré), affichage des fichiers / niveau / raisons / commandes, mode `--dry-run`, sortie « rien à vérifier » (code 0) si vide ou niveau `aucun`, et exécution séquentielle depuis `front/` avec arrêt au premier échec en propageant son code de sortie.
  - `front/scripts/test-aventure.mjs` : ajout de 4 blocs `test(...)` couvrant tous les cas du § 3, l'ordre de force (`complet > e2e > { unit, contenu } > aucun`), l'union sans doublon `unit + contenu`, la pureté du module `lib/test-cible.mjs`, le filtrage `.DS_Store`/doublons et l'analyse des options CLI.
- **Enchaînement de `npm test` (sans doublon)** :
  `npm test` (racine) → `npm --prefix front test` → `npm run lint` (`eslint .`) puis `npm run test:e2e` → `npm run build` → `prebuild` (`npm run data` = `npm run content` une seule fois + `npm run validate` [`validate-content.mjs`, `validate-revision.mjs`, `test-aventure.mjs`] une seule fois) → `vite build` → `playwright test`. Chaque étape tourne exactement une fois dans l'ordre `lint → contenu → validateurs → tests unitaires → build → e2e`, et tout échec unitaire ou de validation bloque avant `vite build` (y compris sur un clone neuf où `src/data/` est généré par `prebuild` → `data` → `content`).
- **Tests unitaires avant / après** : **76 avant → 80 après** (+4 tests, tous verts).
- **Commandes lancées par `agy-carbon` et résultats exacts** :
  - `npm run data` → code 0 (`✅ Contenu valide`, `✅ Chapitres rédigés valides`, tests unitaires verts).
  - `npm run lint` → code 0 (`0 errors, 21 warnings`, aucun avertissement sur les fichiers du ticket).
  - `npm test` → code 0 en 38s (`lint` 0 erreur → `content` 1 seule fois → `validate` 1 seule fois : `✅ Contenu valide` + `✅ Chapitres rédigés valides` + `✅ Aventure : 80 tests réussis` → `vite build` en 8.68s → Playwright `5 passed (11.8s)`).
- **Points d'attention et vérifications à relancer par Claude Code / le testeur** (commandes hors liste blanche `.agents/agy-settings.json` pour `agy`) :
  - Le script racine `"test:cible": "npm --prefix front run test:cible --"` comporte le `--` final (comme `relier`, `questions-cartes` et `territoires` dans `package.json`) afin que `npm run test:cible -- --dry-run` et `--base <ref>` transmettent leurs options à `node scripts/test-cible.mjs` sans que le `npm` interne n'intercepte `--dry-run` comme option propre à npm.
  - À relancer par Claude Code :
    1. `npm test 2>&1 | grep -c "✅ Aventure"` → `1` et `npm test 2>&1 | grep -c "✅ Contenu valide"` → `1`
    2. `npm --prefix front run test:unit` → `✅ Aventure : 80 tests réussis`
    3. `npm run test:cible -- --dry-run` (sur `ticket/020`) → niveau `complet`, raisons affichées, aucune commande lancée, code 0
    4. Sur `main` propre : `npm run test:cible` → « rien à vérifier », code 0 ; avec un fichier `backlog/` modifié non commité → niveau `aucun`, code 0
    5. Clone neuf : `git clone <dépôt> /tmp/x && cd /tmp/x && npm --prefix front ci && npm test` → vert
    6. `grep -c "child_process\|node:fs" front/scripts/lib/test-cible.mjs` → `0`

- **Vérifications relancées par Claude Code (chef de projet, 14/12/2026)** :
  - relecture du diff complet (`git diff main`, 6 fichiers) : `lib/test-cible.mjs` pur (aucun `child_process` ni `node:fs`), règles conformes au tableau de la spec ; 4 nouveaux tests couvrant tous les cas du § 3 et plus.
  - `npm test` (racine) → code 0 ; une seule ligne « ✅ Aventure : 80 tests réussis » et une seule « ✅ Contenu valide » ; lint 0 erreur (21 avertissements préexistants), build, e2e 5 passed.
  - **clone neuf** de `ticket/020` (sans `src/data/` généré) : `npm --prefix front ci` → 0, `npm test` → 0 (lint, contenu, 80 tests, build, e2e 5 passed).
  - `npm run test:cible -- --dry-run` sur `ticket/020` → 6 fichiers, niveau `complet`, 3 raisons, « aucune commande lancée », code 0.
  - « rien à vérifier » : `test:cible` n'existe pas encore sur `main` ; vérifié sur le clone avec `--base HEAD` (même situation : aucun fichier modifié) → « Aucun fichier modifié par rapport à HEAD : rien à vérifier. », code 0 ; avec seulement `backlog/README.md` modifié → niveau `aucun`, « rien à vérifier », code 0 ; avec `front/src/lib/xp.js` → `npm run lint` + `npm run test:unit`. À refaire sur `main` après la fusion.
  - Remarque : niveau `unit` + `contenu` → `test:unit` puis `data` : le contenu y est compilé deux fois (`pretest:unit`, puis `data`) ; sans gravité (cas rare, quelques secondes).

## Notes du testeur

### Verdict du 2026-12-14 : VALIDÉ
- Tests : `npm test` (racine, branche ticket/020) → code 0 en ≈ 41 s : lint 0 erreur (21 avertissements préexistants), contenu compilé une fois, `✅ Contenu valide` ×1, `✅ Chapitres rédigés valides` ×1, `✅ Aventure : 80 tests réussis` ×1, build 8,19 s, e2e `5 passed`. Clone neuf refait par le testeur (`git clone -b ticket/020`, `npm --prefix front ci` → 0, `npm test` → 0, 1 seule ligne « ✅ Aventure », e2e 5 passed).
- Critères : `npm test` vert, un seul « ✅ Aventure » et un seul « ✅ Contenu valide » ✅ (grep -c → 1 et 1) ; clone neuf ✅ ; tests unitaires 76 → 80 verts ✅ ; `test:cible -- --dry-run` sur la branche → niveau `complet`, 3 raisons, « aucune commande lancée », code 0 ✅ ; « rien à vérifier » code 0 (`--base HEAD`, aucune modif ; `test:cible` n'existe pas encore sur `main`, à refaire sur `main` après fusion) et `backlog/README.md` modifié → niveau `aucun`, code 0 (fichier restauré) ✅ ; cas réel sans `--dry-run` : `front/src/lib/xp.js` modifié → lint puis `test:unit` lancés, 80 tests verts, code 0 ; même fichier avec erreur de syntaxe → code 1 (arrêt au premier échec) ✅ ; option inconnue → code 1 ✅ ; `grep -c "child_process\|node:fs"` sur `lib/test-cible.mjs` → 0 ✅ ; lint 0 erreur ✅.
- Diff : conforme (6 fichiers, tous dans la liste `fichiers` + le ticket ; aucun `.env`, aucun test supprimé/affaibli/skip : seule la ligne finale de `test-aventure.mjs` change, pour mentionner « tests ciblés ») ; `test:unit` et `pretest:unit` conservés ; règles de `lib/test-cible.mjs` conformes au tableau de la spec ; `front/GUIDE_EDITION.md` (md hors racine) → `complet` par prudence, cohérent avec « dans le doute, le plus complet ».
- Tests ajoutés (règles « Tests : sûrs sans tout relancer ») : 4 tests, tous les cas du § 3 plus l'ordre de force, l'union sans doublon, le filtrage git et les options CLI ; chacun protège une règle écrite de la spec, aucun doublon avec un test existant, parcours par liste de fichiers plutôt qu'un test par cas. Budgets : `npm test` ≈ 41 s (≤ 90 s), tests unitaires de l'ordre de la seconde (≤ 15 s), e2e 5 parcours (≤ 8) : respectés.
- Relecture factuelle (contenu) : sans objet (ticket non contenu).
- Remarques non bloquantes : (1) niveau `unit+contenu` → `test:unit` (via `pretest:unit`) puis `data` : le contenu est compilé deux fois, quelques secondes, déjà noté par le chef de projet ; (2) `test:cible` ne vérifie pas que `--base` existe avant de lancer git : l'erreur git est affichée proprement (code 1), sans gravité.
