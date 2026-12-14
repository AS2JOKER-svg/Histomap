# Sprint 002 — Orchestrateur de relais, fiabilité des tests, premiers outils de qualité (phases 0 et 1)

Ouvert le 14/12/2026. Chef de projet : conversation principale (Opus).

## Méthode : migration vers le relais multi-moteurs (avant les tickets)
Demandée par l'utilisateur (fichier « PROMPT-MIGRATION-RELAIS.md », sans réinitialisation), plan validé point par point. Commit unique sur `main` : **2ab2cd2** `process : migration vers orchestrateur relais v2`.
- Créés : `scripts/relais.sh` (cascade `agy-claude` `claude-opus-5-5-high` → `agy-neon` `gemini-4-neon-high` | `agy-carbon` `gemini-4-carbon-high` → agent Claude Code Sonnet | Opus ; pauses par moteur dans `.relais/etat.json` ; commits `wip(<id>)` limités aux fichiers du ticket ; codes 0 / 10 / 11 / 12), `scripts/statusline-quota.sh` (relève `rate_limits.five_hour` dans `.relais/quota-claude.json`), `.agents/prompts/{dev-moteur,dev-front,redacteur}.md`, `.claude/settings.json` (absent jusque-là alors que `CLAUDE.md` le citait : modèle `opus`, blocage des `.env`, ligne de statut, autorisations du relais).
- Modifiés : `CLAUDE.md` (rôles, développement par relais, règles `agy`, règles de relais, pilotage étendu à `scripts/` racine et `.gitignore`), `GEMINI.md` (bloc « Relais » validé), `.claude/commands/ticket.md` et `sprint.md`, agents `chef-de-projet` et `testeur`, `backlog/README.md` (`complexite`, « Journal de relais »), `backlog/BUDGET.md`, `.gitignore` (`.relais/`).
- Ajouts validés en plus du fichier : `relais.sh` lit `agy usage` avant chaque moteur et saute une réserve sous 20 % ; Neon et Carbon partagent la réserve Gemini (un arrêt pour quota met les deux en pause) ; diff passé à `agy` par `.relais/<id>-diff.patch`.
- Vérifié : `--status`, `--dry-run`, erreurs d'usage ; chemins réels sur un clone jetable avec un faux `agy` (arrêt pour quota → commit `wip` + pause + moteur suivant ; fin → commit `wip` ; fichier hors ticket signalé et non commité ; palier Claude → codes 12 / 11 / 10). Aucun fichier de `front/`, `docs/`, `.github/` ni compte rendu existant touché.
- Découvertes de l'audit : `agy usage` montre une **limite hebdomadaire** par réserve (`BUDGET.md` corrigé) ; réserve Claude/GPT d'Antigravity **à 0 % jusqu'au 19/12/2026** (`agy-claude` sauté d'ici là) ; la ligne de statut ne s'active qu'après rechargement de Claude Code, et l'extension Cursor ne la lance peut-être pas (dans ce cas, `CONFIRM_QUOTA_CLAUDE` à chaque passage au palier 3).

## Tickets
| ordre | id | titre | rôle | complexite | taille | UX | testeur Opus | statut |
|---|---|---|---|---|---|---|---|---|
| 1 | 019 | Relancer le déploiement sans commit (`workflow_dispatch`) | dev-moteur | standard | S | non | non | done (e510a6d) |
| 2 | 020 | Tests ciblés : `npm test` sans doublon, `npm run test:cible` | dev-moteur | haute | M | non | non | done (10d93d6) |
| 3 | 017 | Tests e2e robustes (port libre, délais sous charge) | dev-moteur | standard | S | non | non | done (edf4f97) |
| 4 | 107 | Rapport des biais des questions (`npm run biais`) | dev-moteur | haute | M | non | non | done (115af0c) |
| 5 | 102 | Bienvenue : 2 cartes de la 1re salle, puis 2 questions sur ces cartes | dev-front | haute | M | oui | non | ready |

107 et 102 touchent tous deux `front/scripts/test-aventure.mjs` (endroits différents) : fusion l'un après l'autre.

## Décisions du cadrage
- **Budget** : Claude Pro à 100 % de marge sur la fenêtre de 5 h, 92 % sur la semaine. Antigravity : Gemini 74 % (semaine) / 100 % (5 h) ; Claude/GPT 0 % (semaine, remise le 19/12).
- Palier 3 d'un ticket `standard` sur **Sonnet** (dernier recours seulement), `haute` sur Opus.
- `.claude/settings.json` : blocage des `.env` et `"model": "opus"` ajoutés.
- Scripts du relais écrits par le chef de projet comme du pilotage (commit unique sur `main`).
- 107 : listes de l'historien **validées** (leurres « vide », « restrictif », « fantaisie », « anachronique » ; motifs « pourquoi » ; `signauxBiais(q, { fin })`). Seuils du 108 à trancher plus tard.
- 102 : **option A** (cartes `toumai` et `lucy` de `hominides-est`, puis 2 questions sur ces cartes ; +50 XP, rang, « Passer », fil rouge inchangés). Une petite fonction pure `questionsSurCartes` dans `front/src/lib/epreuve.js`, testée.
- 017 : **pas de `retries`** (masquerait de vrais problèmes) ; port libre choisi au lancement, délais 60 s / 15 s / 120 s.
- Tests : l'utilisateur veut tester juste ce qu'il faut sans perdre en sûreté. Propositions faites (doublon `content` + tests unitaires lancés deux fois dans `npm test` ; `npm run test:cible` selon les fichiers modifiés ; fusion non relancée quand l'arbre fusionné est identique à l'arbre testé ; découpage `node --test` ; hygiène et budgets de la suite) : ticket **020 validé, placé juste après le 019** (rôle dev-moteur, `haute`, M : `npm test` sans doublon + `npm run test:cible`) ; 021 (`node --test` par domaine) créé en `idee`. **Règles 3 et 5 validées** et écrites dans `CLAUDE.md` (« Tests : sûrs sans tout relancer »), `.claude/commands/ticket.md` (fusion sans relance si le code fusionné est identique à la branche testée) et `.claude/agents/testeur.md`.

## Comptes rendus des tickets

### 019 — Relancer le déploiement sans commit (relais : agy-neon)
- Premier passage réel du relais : `agy-claude` sauté (réserve Claude/GPT d'Antigravity à 0 % sur la semaine), **`agy-neon` conforme du premier coup** (1 ligne `workflow_dispatch:` dans `.github/workflows/deploy.yml`, journal coché, `npm test` lancé, notes remplies, statut `review`) ; commit `wip(019): fin agy-neon` fait par `relais.sh`.
- Relancé par le chef de projet : diff (1 ligne), `@action-validator/cli@0.6.0` → 0, `npm test` vert (lint 0 erreur, 76 tests, build, e2e 5/5) ; puis commit `ticket 019`.
- Testeur : `done` sans réserve. `npm test` vert sur la fusion. Fusion : e510a6d.
- À vérifier au prochain push : bouton « Run workflow » dans l'onglet Actions de GitHub.
- Constat : dans `npm test`, les 76 tests unitaires tournent deux fois (`test:unit`, puis `prebuild` → `validate` des e2e) → ticket 020 proposé.

### 020 — Tests ciblés (relais : agy-carbon)
- `agy-claude` sauté (réserve Claude/GPT à 0 %). Premier essai de Carbon coupé au bout de 2 min par le redémarrage de Claude Code (aucun travail perdu, aucune pause) ; relancé : **`agy-carbon` conforme du premier coup** (journal 6/6, notes, `npm test` lancé).
- Fait : `npm test` = `lint` puis `test:e2e` (build → `prebuild` → `data` : contenu, validateurs et tests unitaires **une seule fois**) ; `npm run test:cible` (`front/scripts/test-cible.mjs`, règles pures `front/scripts/lib/test-cible.mjs`) ; tests unitaires 76 → **80**.
- Vérifié par le chef de projet : diff relu ; `npm test` vert (une seule ligne « ✅ Aventure », e2e ≈ 11 s) ; **clone neuf** vert ; `test:cible` : `complet` sur la branche, « rien à vérifier », `aucun` (backlog seul), `lint` + `test:unit` (logique).
- Testeur : `done` sans réserve (clone neuf refait, cas réels sans `--dry-run`, arrêt en code 1 sur erreur). **Première application de la règle 3** : fusion identique à la branche testée (hors `backlog/`, `docs/`) → `npm test` non relancé ; `test:cible` revérifié sur `main` (« rien à vérifier », puis `aucun`). Fusion : 10d93d6.
- Pilotage mis à jour sur `main` : `npm run test:cible` autorisé aux moteurs `agy` (`.agents/agy-settings.json`), cité dans `GEMINI.md`, `.agents/prompts/*`, le prompt de `relais.sh`, les agents `dev-moteur` / `dev-front` ; 80 tests dans `CLAUDE.md`, les agents et `docs/ARCHITECTURE.md`.
- Idée créée : 022 (`unit+contenu` → `lint` + `data` seulement ; `--base` vérifiée).
- Remarque : la ligne de statut n'écrit toujours pas `.relais/quota-claude.json` après le redémarrage (extension Cursor) : le palier Claude demandera confirmation.

### 017 — Tests e2e robustes (relais : agy-neon)
- `agy-claude` sauté (réserve Claude/GPT à 0 %) ; **`agy-neon` conforme du premier coup** : `front/playwright.config.js` choisit un port libre au lancement (`portLibre()`, partagé aux workers par `E2E_PORT`, qui permet aussi de le forcer) ; délais 60 s / 15 s / 120 s ; `retries: 0`, `--strictPort`, `reuseExistingServer: false` gardés.
- Vérifié par le chef de projet puis par le testeur : avec un `vite preview` étranger sur 4173, `npm test` **vert** (80 tests, e2e 5/5) et le serveur étranger intact (`curl` → 200) ; `E2E_PORT=4173` sur port occupé → échec clair en code 1 (Playwright écrit « is already used », le critère disait « already in use » : intention respectée).
- Testeur : `done` sans réserve. Fusion identique à la branche testée (règle 3) : `npm test` non relancé. Fusion : edf4f97.
- Pilotage : « port 4173 libre » retiré de `CLAUDE.md` et de l'agent `testeur`. À retenir pour les critères futurs : formulation de Playwright « is already used ».

### 107 — Rapport des biais des questions (relais : agy-carbon)
- `agy-claude` sauté ; **`agy-carbon` conforme du premier coup** (journal 8/8) : `front/scripts/lib/biais.mjs` (module pur, listes de l'historien validées au cadrage), `front/scripts/rapport-biais.mjs`, scripts `biais` ; tests 80 → **84**.
- Vérifié par le chef de projet : totaux **identiques à la spec** (1 436 / 513 / 372 sur 535 / 27 / 47 = 11 + 14 + 3 + 19 / 55) ; 198 salles avec au moins une question signalée ; mode salle sans écriture ; salle inconnue → code 1 ; `npm test` vert ; tests unitaires ≈ 6 à 11 s (budget 15 s).
- Testeur : `done` sans réserve ; ≈ 35 lignes du rapport relues, signaux justes ; faux positifs = ceux annoncés par la spec + noms propres (`kongo:capitale`, `maurya:fondateur`). Fusion identique à la branche testée (règle 3). Fusion : 115af0c.
- Suites : remarques reportées dans le ticket 108 ; idée **023** créée (alertes du validateur après la passe 108) ; `npm run biais` cité dans `CLAUDE.md` ; compteurs passés à 84 tests ; mention périmée « réseau requis pour les polices » retirée de `CLAUDE.md` (polices hébergées depuis le 006).
