# Sprint 000 — Fondations (phase 0)

Ouvert le 01/12/2026. Chef de projet : conversation principale (Opus).

## Tickets
| id | titre | exécutant | taille | UX | testeur Opus | statut |
|---|---|---|---|---|---|---|
| 001 | Lint ESLint (`npm run lint`) | dev-moteur | M | non | non | done (fusionné 7df0943) |
| 002 | Test de bout en bout Playwright (5 parcours) | dev-moteur | M | non | non | ready |
| 003 | `npm test` unique, aussi depuis la racine | dev-moteur | S | non | non | ready |
| 004 | Inventaire du code mort (rapport) | dev-moteur | M | non | non | ready |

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

## Bilan
