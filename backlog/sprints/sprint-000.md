# Sprint 000 — Fondations (phase 0)

Ouvert le 01/12/2026. Chef de projet : conversation principale (Opus).

## Tickets
| id | titre | exécutant | taille | UX | testeur Opus | statut |
|---|---|---|---|---|---|---|
| 001 | Lint ESLint (`npm run lint`) | dev-moteur | M | non | non | done (fusionné 7df0943) |
| 002 | Test de bout en bout Playwright (5 parcours) | dev-moteur | M | non | non | done (fusionné 4241474) |
| 003 | `npm test` unique, aussi depuis la racine | dev-moteur | S | non | non | done (fusionné 48fcadb) |
| 004 | Inventaire du code mort (rapport) | dev-moteur | M | non | non | done (fusionné 655964b) |

Ordre imposé par les dépendances : 001 → 002 → 003 → 004.

## Décisions du cadrage
- Budget : quota Antigravity et marge Claude Pro non communiqués ; aucun ticket `agy` dans ce sprint (aucun ticket éligible).
- 003 : `test:e2e` recompile l'app à chaque `npm test` (1 à 2 min acceptées).
- 002 : Chrome installé sur le Mac par défaut ; Chromium de Playwright avec `PW_CHROMIUM=1`.
- 004 : `knip` / `depcheck` via `npx`, sans les ajouter au projet.
- Nouveau ticket `idee` 005 : vérification (lint, éventuellement e2e) dans le workflow de déploiement avant la mise en ligne.
- Validation de l'utilisateur : lancement des 4 tickets d'affilée, fusion automatique si `done` sans réserve.

## Comptes rendus des tickets

### 001 — Lint ESLint (dev-moteur)
- ESLint 9.39 (config « flat » `front/eslint.config.js`) + `@eslint/js`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `globals` ; script `npm run lint` ; 344 fichiers lintés (chapitres de révision compris), aucun fichier de l'app modifié.
- Lint → 0 erreur, 21 avertissements (`react/no-unescaped-entities`) ; 73 tests unitaires verts ; build 0 erreur, 0 alerte (relancés par le chef de projet sur la fusion).
- Écarts acceptés par le testeur : `react/prop-types` en `off` (projet sans PropTypes, 1 274 messages) ; `ignoreRestSiblings` et `skipRegExps` (règles toujours en `error`).
- Aucun vrai bogue détecté. Testeur : `done` sans réserve. Fusion : 7df0943.

### 002 — Tests de bout en bout Playwright (dev-moteur)
- `front/playwright.config.js` (Chrome du Mac, `PW_CHROMIUM=1` pour le Chromium de Playwright, 390 × 844, fr-FR, `vite preview` sur 4173) et `front/tests/e2e/parcours.spec.js` (5 parcours, fixture stricte « 0 erreur de console / 0 `pageerror` ») ; script `test:e2e` ; `tests/` couvert par le lint (`front/eslint.config.js` ajouté au périmètre).
- Écarts acceptés : un nouveau joueur est redirigé vers `#/bienvenue` (tests 2 et 5 touchent « Passer ») ; « Jouer » est un lien ; barre de progression vérifiée par son titre « carte N / M » ; nom accessible « Lancer la lecture des phases ».
- Relancé par le chef de projet sur la fusion : lint 0 erreur, 73 tests unitaires, build OK, e2e 5/5 en 10,7 s.
- Testeur : `done` sans réserve (mutations « Carthago » et `#/reviserX` vérifiées). Fusion : 4241474.
- Idée créée : 006 (polices hébergées dans l'app : les e2e dépendent du réseau à cause de Google Fonts).

### 003 — `npm test` unique (dev-moteur)
- `front/package.json` : `test` = `lint` → `test:unit` → `test:e2e` (`npm run build && playwright test`) ; `validate` inchangé. Racine : `npm test` et `npm run lint`.
- Relancé par le chef de projet sur la fusion : `npm test` depuis la racine → code 0 (lint 0 erreur, 73 tests, build, e2e 5/5). Durée ≈ 36 s.
- Remarque acceptée : les 73 tests unitaires tournent deux fois (via `prebuild` → `data` → `validate`) ; quelques secondes.
- Testeur : `done` sans réserve. Fusion : 48fcadb.
- Pilotage mis à jour sur `main` : `CLAUDE.md`, `GEMINI.md`, agents `dev-moteur`, `dev-front`, `testeur`, commande `ticket`, `docs/ARCHITECTURE.md` (`npm test` = la vérification de référence). En-tête de `playwright.config.js` à corriger : ajouté au ticket 005.

### 004 — Inventaire du code mort (dev-moteur)
- Rapport `docs/audit/code-mort.md` (knip 6.49 et depcheck 1.4.7 via `npx`, sans rien ajouter au projet ; chaque résultat vérifié à la main, plus un script d'atteignabilité hors dépôt qui suit `import()` et `import.meta.glob`).
- Résultats : 0 fichier de `src/` jamais importé (sur 1 360) ; 6 exports morts + 3 éléments du store à supprimer ; 4 champs sauvegardés jamais relus (à décider : `VERSION` 6 + migration) ; repli `autoCards` inutile ; 1 script sans appel ; 2 classes CSS mortes ; 0 dépendance inutile, mais `d3-transition` utilisée sans être déclarée.
- Testeur : contre-vérification par `grep` de chaque élément « à supprimer », aucun faux positif ; `done` sans réserve. Relancé par le chef de projet sur la fusion : `npm test` vert. Fusion : 655964b.
- Idées créées : 007 (code mort logique et store), 008 (CSS mort), 009 (déclarer `d3-transition`), 010 (champs sauvegardés non relus, décision produit), 011 (règle « chapitre rédigé » puis retrait du repli), 012 (`json.mjs`), 013 (exports superflus, `knip` dans `npm test` ?).

## Bilan
- **4 tickets sur 4 fusionnés**, tous `done` sans réserve au premier passage (aucune boucle de correction). Aucun ticket `agy` : rien au journal de `BUDGET.md`.
- Fusions sur `main` : 7df0943 (001), 4241474 (002), 48fcadb (003), 655964b (004). Poussé sur `main` le 04/12/2026 à la demande de l'utilisateur (68a65c3..8a62ecf) ; déploiement GitHub Pages déclenché.
- **Acquis** : `npm test` depuis la racine = lint (0 erreur, 21 avertissements d'apostrophes) → 73 tests unitaires → build → 5 parcours e2e (Chrome, téléphone 390 × 844, 0 erreur de console) ; environ 36 s. C'est désormais la vérification de référence (`CLAUDE.md`, agents, `ticket.md`, `GEMINI.md`, `docs/ARCHITECTURE.md` mis à jour).
- Idées créées : 005 (lint, et e2e ?, dans le déploiement GitHub + en-tête de `playwright.config.js`), 006 (polices hébergées : les e2e dépendent du réseau), 007 à 013 (nettoyage issu de l'inventaire).
- Remarque sans ticket : `PART_REDIGEE` vaut `7` (un nombre de questions) dans `defi.js` et `0.7` (une proportion) dans `epreuve.js` ; même nom, sens différents. Ce n'est pas un bogue ; à renommer à l'occasion.
- Décisions prises en route : aucune nouvelle décision produit.
