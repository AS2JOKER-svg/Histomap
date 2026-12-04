# Sprint 001 — Fin des fondations, premières corrections joueur (phases 0 et 1)

Ouvert le 04/12/2026. Chef de projet : conversation principale (Opus).

## Tickets
| ordre | id | titre | exécutant | taille | UX | testeur Opus | statut |
|---|---|---|---|---|---|---|---|
| 1 | 006 | Polices hébergées dans l'app (plus d'appel à Google Fonts) | dev-front | M | oui | non | ready |
| 2 | 005 | Vérifier le code avant chaque mise en ligne (`npm test` dans le déploiement) | dev-moteur | S | non | non | ready |
| 3 | 009 | Déclarer `d3-transition` | agy `gemini-4-neon-high` (repli dev-moteur) | S | non | non | ready |
| 4 | 008 | Supprimer le CSS mort | agy `gemini-4-neon-high` (repli dev-front) | S | non | non | ready |
| 5 | 007 | Supprimer le code mort de la logique et du store | agy `gemini-4-neon-high` (repli dev-moteur) | S | non | non | ready |
| 6 | 103 | Grands chiffres lisibles | dev-front | S | oui | non | ready |
| 7 | 106 | Épreuve sans doublon | dev-moteur | M | non | non | ready |

Dépendances : 006 → 005 (la CI tourne avec les polices locales) ; 103 après 006.

## Décisions du cadrage
- **Budget** : Claude Pro à 100 % de marge sur la semaine. **Antigravity passé au forfait Pro** (crédits remis toutes les 5 h ; modèles Carbon, Neon, Hydrogen) : l'utilisateur veut qu'on s'en serve largement. Nouvelles règles `agy` écrites dans `CLAUDE.md`, `backlog/BUDGET.md`, `.claude/commands/sprint.md`, `.claude/agents/chef-de-projet.md` : Carbon pour le raisonnement (code testé, questions, traductions), Neon pour le mécanique, Hydrogen pour les conversions ; toute taille si la spec est exacte ; repli Claude Opus / Sonnet via Antigravity, puis l'agent Claude.
- 005 : **`npm test` complet en CI** (e2e compris, Chromium de Playwright) avant chaque mise en ligne.
- 006 : version complète par les paquets `@fontsource` (tous les jeux de caractères, ≈ 730 ko de plus en cache) ; taille passée de S à M.
- 106 : les questions `carte-<c>-annee` (batailles, sans année dans l'id) suivent aussi la règle anti-doublon, avec l'année lue sur la carte.
- 107 reporté : l'historien propose d'abord les listes « leurres suspects » et « pourquoi », à valider par l'utilisateur ; 107 visé au sprint 002 sur `agy` Carbon.
- 108 : candidat `agy` passé de `hydrogen-xhigh` à `carbon-high`.
- Validation de l'utilisateur : « lance tout » (7 tickets d'affilée), fusion automatique si `done` sans réserve.

## Comptes rendus des tickets

### 006 — Polices hébergées (dev-front)
- `@fontsource/cormorant-garamond` et `@fontsource/dm-sans` 5.3.0 (OFL) importés dans `main.jsx` (7 graisses) ; lien Google retiré d'`index.html`, branche `isFont` retirée de `sw.js`, textes d'`AProposPage.jsx` et `partage.js` mis à jour ; les e2e échouent désormais sur toute requête externe (contre-épreuve : lien Google remis → 5 échecs).
- 46 fichiers de police dans le précache, licence OFL dans `licences.txt` ; captures avant / après identiques ; vietnamien affiché hors ligne.
- `npm test` relancé par le chef de projet sur la branche puis sur la fusion (après `npm ci`) : lint 0 erreur, 73 tests, build, e2e 5/5.
- Testeur : `done` sans réserve. Testeur UX : OK (rapport `docs/audit/ux-2026-12-04-ticket-006.md`).
- Fusion : dc4560b. Idée créée : 014 (hors ligne avec `vite preview` : `Vary: Origin`, préexistant).

### 005 — Vérification avant mise en ligne (dev-moteur)
- `.github/workflows/deploy.yml` : `branches: [main]` ; étapes `npm run data` et `npm run build` remplacées par l'installation de Chromium puis `npm test` (`PW_CHROMIUM=1`) : lint, 73 tests, build (contenu + validation via `prebuild`), e2e ; un échec bloque le déploiement. En-têtes de `playwright.config.js` et `parcours.spec.js` corrigés.
- action-validator 0 ; `PW_CHROMIUM=1 npm test` vert en local ; `npm test` relancé par le chef de projet sur la branche et sur la fusion : vert (e2e 5/5).
- Testeur : `done` ; seule remarque, déjà écrite dans la spec : le passage réel sur GitHub Actions se vérifie au prochain push (« Vérification complète » verte avant « Déploiement »).
- Fusion : eab7fb4.

### 009 — Déclarer `d3-transition` (agy `gemini-4-neon-high`)
- `agy` a ajouté `"d3-transition": "^3.0.1"` dans `front/package.json` (conforme), puis s'est arrêté : une commande hors de `.agents/agy-settings.json` a été refusée en mode sans surveillance, sans notes. Le chef de projet a lancé `npm install` (lock : +1 ligne), les vérifications et rempli les notes.
- `npm test` relancé sur la branche et sur la fusion (après `npm ci`) : vert (e2e 5/5). Testeur : `done` sans réserve. Fusion : 31483f7.
- Leçon `agy` : lui dire explicitement de ne lancer **que** les commandes autorisées (`npm test`, `npm run lint|data|build`) ; les `grep` de vérification sont relancés par le chef de projet.

### 008 — CSS mort (agy `gemini-4-neon-high`)
- `agy` (avec la consigne « seulement les commandes autorisées ») a supprimé `.confetti` / `@keyframes confetti-fall` et `.hm-reflet` / `@keyframes hm-reflet` de `front/src/index.css` (+1 / −13, conforme à la spec), lancé `npm test` (vert) et rempli ses notes. Critères `grep` relancés par le chef de projet.
- `npm test` relancé sur la branche et sur la fusion : vert (e2e 5/5). Testeur : `done` sans réserve. Fusion : 406e4ce.

### 007 — Code mort de la logique et du store (agy `gemini-4-neon-high`)
- `agy` a supprimé `ETAPES`, `ambianceActuelle`, `isHandwritten`, le réexport `isCorrect`, et dans `progress.js` : `streakOf`, `timeAgo`, `reset`, `PREVIOUS_VISIT_AT` / `previousVisitAt` (+ import `load`), le champ `evenements` (−48 lignes, conforme). Sauvegarde `histomap_progress` inchangée (`VERSION` 5, `partialize`, `migrate`, `merge` intacts).
- Critères relancés par le chef de projet (le critère 4 compte un commentaire préexistant en plus, sans conséquence) ; `npm test` vert sur la branche et sur la fusion. Testeur : `done` sans réserve. Fusion : 5052f39.

### 103 — Grands chiffres lisibles (dev-front)
- `front/src/index.css` : `.font-display { font-feature-settings: "lnum" 1; }` (et non `lining-nums`, effacé par `tabular-nums`) ; `lnum` vérifié présent dans les fichiers Fontsource. « 12 / 12 », « 1279 », « +50 », le 5 du rang : chiffres alignés ; aucun autre changement visuel (captures avant / après / différences).
- `npm test` relancé sur la branche et sur la fusion : vert. Testeur : `done` sans réserve. Testeur UX : OK (`docs/audit/ux-2026-12-04-ticket-103.md`).
- Fusion : 7623461. Idées créées : 015 (note de l'image de partage au canevas), 016 (espaces insécables avant « % » etc. ; « Environ 40 % » se coupe dans `hominides-est`). Hors ticket, déjà prévu en phase 3 : étiquettes de la carte 1279 qui se chevauchent.

### 106 — Épreuve sans doublon (dev-moteur)
- `front/src/lib/epreuve.js` : fonctions pures `faitDate`, `citeAnnee`, `incompatibles` ; `composerEpreuve` passe une question incompatible avec celles déjà choisies et prend la suivante du même groupe. Questions `carte-<c>-annee` (batailles) couvertes, année = bonne réponse. Aucune valeur de jeu touchée ; tirages identiques à `main` quand il n'y a pas de conflit (9 476 / 12 840 épreuves identiques, les 3 364 autres contenaient toutes une paire incompatible).
- Mesures 214 salles × 30 : doublons datés **18,9 % → 0 %** (11 % annoncé : détection plus large), deux questions d'ordre **9,7 % → 0 %**, longueur moyenne 8,953 inchangée, part rédigée 69,3 % → 69,6 %. Tests unitaires 73 → **76** (test « allemagne 1938 » rouge sur `main`, vert sur la branche).
- Interrompu par la limite de 5 h de Claude Pro (≈ 15 h), repris à 16 h avec le même agent. Rouges intermédiaires sans lien avec le ticket : port 4173 occupé, puis e2e > 30 s sous forte charge machine (émulateur Android) → idée 017.
- Testeur : `done` sans réserve (contre-vérifications : ancien code, reproductibilité, faux positifs de `citeAnnee` négligeables ; au rattrapage, deux ratées sur le même fait → une seule revient, conforme). `npm test` vert sur la fusion. Fusion : ee3b265.

## Bilan
- **7 tickets sur 7 fusionnés**, tous `done` sans réserve au premier passage, aucune boucle de correction : 006 (dc4560b), 005 (eab7fb4), 009, 008, 007, 103, 106 (ee3b265).
- **Pour le joueur** : polices dans l'app (aucune requête vers Google, hors ligne complet) ; chiffres lisibles dans les titres (« 12 / 12 », « 1279 ») ; plus de question qui donne la réponse d'une autre dans l'Épreuve, au plus un « Remets dans l'ordre ».
- **Pour le projet** : chaque push sur `main` lance désormais `npm test` complet (lint, 76 tests, build, e2e Chromium) avant la mise en ligne — **à contrôler au premier push** dans l'onglet Actions de GitHub (« Vérification complète » verte avant « Déploiement »). Code et CSS morts supprimés, `d3-transition` déclarée.
- **`agy` (forfait Pro, Neon)** : 3 tickets (009, 008, 007). Premier essai : arrêt sur une commande non autorisée ; avec la liste explicite des commandes permises, 2 tickets conformes du premier coup. Consigne ajoutée à `.claude/commands/ticket.md`. Crédits consommés : à relever par l'utilisateur (`BUDGET.md`).
- **Historien** : listes « leurres suspects » et « pourquoi » pour 107 proposées et reportées dans le ticket, à valider au sprint 002.
- **Idées créées** : 014 (hors ligne avec `vite preview` : `Vary: Origin`), 015 (note de l'image de partage en chiffres elzéviriens ?), 016 (espaces insécables avant « % »…), 017 (e2e robustes sous charge / port 4173).
- **Pilotage mis à jour** : règles `agy` (forfait Pro : Carbon / Neon / Hydrogen) dans `CLAUDE.md`, `BUDGET.md`, `sprint.md`, `chef-de-projet.md`, `ticket.md` ; 76 tests unitaires dans `CLAUDE.md`, `ARCHITECTURE.md` et les agents ; `FEUILLE_DE_ROUTE.md`.
- Décisions prises en route : aucune nouvelle décision produit.

## Après le bilan
- Poussé sur `main` le 04/12/2026 à la demande de l'utilisateur (8a62ecf..2b42b6a). Run GitHub Actions 47365004882 : **« Vérification complète » en échec, déploiement sauté** (le site reste sur la version précédente : le garde-fou du 005 a joué). Cause reproduite dans un clone neuf : `test:unit` lit le contenu généré (`src/data/`, ignoré par git), jamais compilé avant lui dans `npm test` (en local il existait déjà ; l'ancienne CI lançait `npm run data` d'abord). Manqué par le 005 et son testeur, qui n'ont vérifié que sur un dossier déjà compilé. Correctif d'une ligne vérifié dans le clone (`"pretest:unit": "npm run content"`) → ticket 018, à valider.
- Leçon : un ticket qui touche la CI se vérifie dans un clone neuf (`git clone` + `npm ci` + la commande de la CI).

### 018 — `npm test` sur un clone neuf (agy `gemini-4-neon-high`)
- Validé par l'utilisateur après la CI rouge (« lance le 018 et push »). `agy` : `"pretest:unit": "npm run content"` dans `front/package.json` (1 ligne, conforme du premier coup, `npm test` lancé, notes remplies).
- Clone neuf vérifié par le chef de projet (e2e 3/5 sous charge ≈ 26, puis 5/5 relancés) et par le testeur (5/5 du premier coup) ; `npm test` vert sur la branche et sur la fusion. Testeur : `done` sans réserve. Fusion : eef995c.
- Push de 018 (2b42b6a..a50d758), run 47368155652 : « Vérification complète » **verte** sur GitHub (le correctif fonctionne) ; « Déploiement sur GitHub Pages » en échec côté GitHub (« No artifacts named "github-pages" were found… re-run the deployment at a later time ») alors que l'artéfact (4,5 Mo) était bien envoyé. Le « Re-run failed jobs » de l'utilisateur échoue à son tour (« Multiple artifacts named "github-pages"… count is 2 » : un re-run garde l'artéfact du premier essai). Il faut un run neuf (nouveau push).
- Leçon : si le déploiement Pages échoue avec un artéfact présent, ne pas faire « Re-run » ; pousser un commit (ou ajouter un déclencheur `workflow_dispatch`, ticket à prévoir) pour un run neuf.
- Push 8f21fed (accord de l'utilisateur), run 47371205797 : **toutes les étapes vertes**, « Vérification complète » puis « Déploiement sur GitHub Pages » : le site est en ligne avec le sprint 001 complet. Idée créée : 019 (déclencheur `workflow_dispatch`).
