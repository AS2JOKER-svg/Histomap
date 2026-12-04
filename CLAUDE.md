# HistoMap (futur Musaeum) — Instructions pour Claude Code

HistoMap (KnightBorn Studio) : l'histoire du monde en français (bientôt en 5 langues), salle après salle, sous forme de jeu mobile qui fait vraiment apprendre. Public : 13 ans et plus. Nom de sortie envisagé : **Musaeum** (à confirmer, phase 5).

- Front : React 18, Vite 4, Tailwind 3 (couleurs = variables CSS, thèmes clair et « Musée de nuit »), framer-motion, zustand (état + persistance `localStorage`), react-router-dom 6 en **HashRouter** (`#/…`), d3-geo + topojson pour les cartes. Tout le code est dans `front/` ; serveur de dev sur http://localhost:5173/Histomap/.
- Back : **aucun**. Application 100 % statique, installable (PWA), hors ligne. Pas de serveur, pas de compte (décision du 01/12/2026, revue plus tard).
- Services externes visés : Google Play (TWA sur knightborn-studio.fr), Play Billing (paiement unique) et publicité récompensée (phase 6, non branchées). Rien d'autre.
- Hébergement : GitHub Pages (`.github/workflows/deploy.yml` : **chaque push sur `main` met le site en ligne**, testeurs compris).

Docs de référence (lire seulement ce dont le ticket a besoin) : `docs/VISION.md`, `docs/ARCHITECTURE.md`, `docs/FEUILLE_DE_ROUTE.md`, `front/GUIDE_EDITION.md` (**bible éditoriale**, tenue par l'agent `historien`, modifiée uniquement avec l'utilisateur), `docs/REGLES_DU_JEU.md` (**bible des règles du jeu**, tenue par l'agent `game-designer`, modifiée uniquement avec l'utilisateur), `docs/ETAT_DES_LIEUX.md` (audit initial par sections ; §8 = décisions et contraintes), `docs/HISTORIQUE.md` (sprints 0 à 35, par `grep`), `backlog/README.md`, `backlog/BUDGET.md`. Audits ciblés dans `docs/audit/`.

## Principes non négociables

1. **Exactitude historique d'abord** : faits consensuels, dates prudentes (« vers », « selon la tradition »), ton neutre sur les sujets sensibles, aucun chiffre ni nom inventé, aucun anachronisme. Tout contenu est rédigé, puis relu dans une passe factuelle séparée. Vaut aussi pour les traductions.
2. **Aucun texte copié** de Wikipédia ni d'une source CC BY-SA (app commerciale fermée) : on reformule. Images : domaine public ou dessins maison (SVG) uniquement, **jamais d'image générée par IA**.
3. **On ne pose une question que sur ce qu'on a montré** (carte lue, couche de carte vue, élément de frise vu) ; une seule bonne réponse possible.
4. **La progression du joueur n'est jamais perdue** : toute forme nouvelle de `histomap_progress` = `VERSION` + migration testée ; les `id` de cartes, de questions et de fiches ne sont jamais renommés ; les anciens liens (`#/frise/…`, `#/carte`, `#/reviser/…`) restent valides.
5. **Mobile d'abord et accessible** : contraste AA dans les deux thèmes, boutons ≥ 44 px, `aria-label` sur les boutons-icônes, « réduire les animations » respecté, joueur **tutoyé** partout.
6. **Ni pistage ni compte** : aucune donnée personnelle collectée. La publicité prévue (phase 6) sera **non personnalisée** et ne bloquera jamais la progression d'un joueur qui ne paie pas au-delà de ce que fixe `docs/REGLES_DU_JEU.md`.

## Commandes

```bash
npm --prefix front ci                # installation (ou : cd front && npm ci)
npm run dev                          # compile le contenu puis lance le serveur (depuis la racine ou front/)
npm run data                         # compile le contenu + valide (À LANCER APRÈS TOUTE MODIF DE CONTENU : 0 erreur, 0 alerte)
npm run build                        # compile, valide, construit front/dist/ (+ service worker)
npm run preview                      # sert le build (tester le hors-ligne ici)
npm test                             # LA vérification : lint + 76 tests unitaires + build + 5 tests e2e (≈ 40 s, port 4173 libre, réseau requis pour les polices)
npm run lint                         # ESLint seul (0 erreur exigée)
npm --prefix front run test:unit     # tests unitaires de l'Aventure seuls (76 aujourd’hui)
npm --prefix front run test:e2e      # build + Playwright (Chrome du Mac ; PW_CHROMIUM=1 pour le Chromium de Playwright)
```

Outils de contenu (dans `front/`) : `npm run coverage`, `links` (réseau), `eclairs`, `relier`, `questions-cartes [-- <civ>]`, `simulation`, `territoires -- <mot>`, `zone -- <année> <o> <s> <e> <n>` (détail dans `front/GUIDE_EDITION.md`).

`npm test` (depuis la racine ou `front/`) est la vérification de référence de tout ticket (sprint 000). Ne jamais inventer un résultat de test : s'il n'a pas tourné, le dire.

## Où sont les choses (résumé ; détail : `docs/ARCHITECTURE.md`, `front/GUIDE_EDITION.md` § 2)

- **`front/content/` = source de tout le contenu** (JSON, un fichier par unité) : `epochs.json` (plan), `civs/<id>.json` (214 fiches), `people/`, `events/`, `discoveries/` (811 fiches liées), `wars/<id>.json` (5 dossiers), `parcours.json` (Aventure : troncs, branches, ancres, noms courts, fils rouges), `lineages.json`, `regions.json`, `conflicts.json`, `ignore-territories.json`.
- **`front/src/data/revision/<id>.js`** : un chapitre par civilisation (cartes de révision + questions rédigées, champ `carte` obligatoire). `index.js` et `revision-meta.json` sont générés.
- **Généré, jamais édité** : `front/src/data/` (sauf `revision/<id>.js` et `map-years.json`), par `front/scripts/build-content.mjs`. Validateurs : `scripts/validate-content.mjs`, `scripts/validate-revision.mjs`, tests `scripts/test-aventure.mjs`.
- **Logique pure et testée** : `front/src/lib/` (`aventure.js`, `xp.js`, `progression.js`, `epreuve.js`, `questionsCartes.js`, `eclairs.js`, `carteParcours.js`, `ecransSalle.js`, `profil.js`, `rappels.js` (recopié dans le service worker, donc sans import), `defi.js`, `random.js`…). État : `front/src/store/` (`progress.js`, clé `histomap_progress` v5). `localStorage` : toujours via `src/lib/storage.js`.
- Écrans : `front/src/pages/` ; composants : `front/src/components/` ; thème : `front/src/index.css` ; service worker : `front/sw/sw.js` ; cartes historiques : `front/public/map/` (GPL-3.0 : garder LICENSE et NOTICE.md).
- Couleurs : classes de thème uniquement (`text-ink`, `bg-surface`, `bg-accentbtn`, `text-gold`…), jamais `bg-white` ni `text-gray-500` ; couleur d'une civilisation : `civTextStyle` / `solidBg` (`src/lib/color.js`).

## Conventions de code

- Code existant en **français** (fonctions, variables, clés : `terminerEpreuve`, `etoiles`) : on garde, pas de migration. Le neuf suit le fichier qu'il touche.
- Textes affichés : en français aujourd'hui ; dès la phase 5 (traduction), tout nouveau texte affiché passe par les dictionnaires. Ne jamais tester un libellé affiché dans la logique.
- Cœur pur et testable dans `src/lib/` (pas d'effet de bord, hasard injecté via `random.js`) ; logique hors des composants ; un composant par fichier.
- Données métier (barème, seuils, contenu) dans les fichiers de données ou les constantes documentées par `docs/REGLES_DU_JEU.md`, jamais inventées dans un ticket.
- Toute donnée venant de l'extérieur (fichier de contenu, lien de défi, sauvegarde) est validée avant d'entrer dans la logique (validateurs de `scripts/`, `migrate()` du store).

## Démarrer une conversation : « je lance le sprint X »

**Une conversation = un sprint**, gardée ensuite (l'utilisateur peut y revenir pour comprendre ce qui a été fait). Quand l'utilisateur écrit « je lance le sprint X » (ou `/sprint X`), tu deviens le **chef de projet du sprint X** : suis `.claude/commands/sprint.md` à la lettre (reprise, cadrage avec questions, validation, exécution par groupes de tickets, bilan). Le compte rendu de chaque sprint est dans `backlog/sprints/sprint-<NNN>.md`. Le chef de projet tourne sur Opus (modèle par défaut du projet dans `.claude/settings.json`).

## Règles de travail

- Toute tâche passe par un ticket dans `backlog/`. **Pas de code ni de contenu sans ticket `ready`.**
- **Ne jamais lire ni afficher un `.env` ou `.env.*`** (bloqué dans `.claude/settings.json`). Le projet n'a aujourd'hui aucune variable d'environnement.
- Une branche `ticket/<id>` par ticket, un ticket à la fois dans le dossier de travail (jamais en parallèle) ; le ticket passe en `review` seulement quand `npm test` est vert. Ticket de contenu : `npm run data` à 0 erreur et 0 alerte en plus.
- Le testeur relit **tous** les tickets, quelle que soit la taille ou l'exécutant (S et `agy` compris). Ticket de contenu (`redacteur`, `agy` sur du contenu, traduction) : le testeur est lancé **sur Opus** (`model: opus`) et fait la relecture factuelle séparée. Le testeur UX passe en plus sur tout ticket qui touche l'interface.
- **Une seule boucle de correction** : si le testeur renvoie un ticket deux fois, le chef de projet s'arrête et explique à l'utilisateur.

## Git, commits et fusion

- **Commit à la fin de chaque génération de code ou de contenu**, sur `ticket/<id>` uniquement, **jamais sur `main`**. Message : `ticket NNN : titre`, suivi de la ligne d'attribution du système. Avant de commiter : `git branch --show-current` doit afficher `ticket/<id>`. Jamais `git add -A` : seulement les fichiers du ticket.
- Sur `main`, le chef de projet ne commite que le pilotage : `backlog/` (statuts, specs, comptes rendus de sprint, budget), `CLAUDE.md`, `GEMINI.md`, `.claude/`, `.agents/`, `docs/` hors `docs/REGLES_DU_JEU.md`.
- **Fusion automatique** (accord donné par l'utilisateur à la validation du sprint) : seulement si le verdict du testeur est `done` **sans réserve** (tous les critères cochés, tests relancés, aucun doute exprimé) et que le testeur UX ne signale rien de bloquant ou majeur causé par le ticket. Procédure : `git merge --no-ff --no-commit ticket/<id>`, `npm test` sur le résultat (après `npm --prefix front ci` si `front/package-lock.json` a changé), commit si vert, `git merge --abort` et arrêt si rouge. Au moindre doute : pas de fusion, on demande.
- **Jamais de `git push`** sans confirmation explicite de l'utilisateur (un push sur `main` met le site en ligne) ; il vérifie lui-même les branches dans Git.

## Qualité d'abord, puis économie de tokens

**Priorité absolue : un travail solide, pas un travail rapide.** Le propriétaire préfère prendre plus de temps et dépenser plus de tokens plutôt que d'obtenir un résultat bâclé. En cas de doute entre économiser et bien faire, bien faire l'emporte : lire ce qu'il faut, vérifier dans le code, relancer les tests, relire son diff.
- Le chef de projet orchestre et délègue : le code est écrit par `dev-moteur` / `dev-front`, le contenu par `redacteur` (contexte vierge à chaque ticket), ce qui garde la conversation de sprint légère. Comptes rendus courts.
- Ne jamais lire en entier un fichier de plus de 300 lignes sans nécessité : `grep`, puis lecture par plages. Fichiers énormes connus (liste complète dans `docs/ETAT_DES_LIEUX.md` §8) : `front/scripts/test-aventure.mjs` (1 100 lignes), `front/src/pages/SallePage.jsx` (750), `front/src/pages/CivilizationPage.jsx` (630), `front/GUIDE_EDITION.md` (410), `front/src/lib/progression.js` (420) ; les fichiers de `front/content/` et `front/src/data/revision/` se lisent par `grep` ou par script.
- Lancer les tests avec une sortie réduite (échecs et résumé), mais **toujours les lancer** : ne jamais sauter une vérification pour économiser.
- Abonnement Claude Pro (limites par 5 h et par semaine) : au-delà de 80 % de la semaine consommés, le chef de projet le signale et propose de reporter les tickets lourds.
- `haiku` n'écrit jamais de code ni de contenu (au plus : lancer des commandes, ranger).

## Rôles et exécutants

| Rôle | Modèle | Ce qu'il fait |
|---|---|---|
| Chef de projet du sprint | Opus (conversation principale) | Cadrage et questions, specs, orchestration des agents, vérifications, fusion, comptes rendus. Ne code pas, n'écrit pas de contenu |
| `chef-de-projet` (agent) | Opus | Assistant du chef de projet : rédige et vérifie les specs dans le code, garde la conversation légère |
| `dev-moteur` | Opus | Logique pure (`src/lib/`), état et migrations (`src/store/`), scripts de compilation, validateurs et générateurs (`scripts/`), service worker, outillage (lint, tests, build), pipeline de traduction |
| `dev-front` | Opus | Expert front + UX/UI + design : composants, écrans, styles, cartes et frises interactives, accessibilité |
| `redacteur` | Opus | Contenu historique : fiches (`content/`), chapitres et questions (`src/data/revision/`), dossiers de guerre, traductions relues. Ne touche jamais au code |
| `agy` | Gemini 4 `carbon` / `neon` / `hydrogen` (modèle et repli dans le ticket) | Tickets à spec exacte : code testé, nettoyages mécaniques, traductions par lots, questions ou données répétitives, conversions. Jamais pour explorer ni décider |
| `testeur` | Sonnet (Opus pour un ticket de contenu) | Revue de tous les tickets : relance tout, vérifie chaque critère, verdict ; relecture factuelle séparée des tickets de contenu |
| `testeur-ux` | Sonnet | Après le testeur, pour les tickets qui touchent l'interface (6 captures) ; audit complet à la demande (12 captures) |
| `historien` | Opus | À la demande : `front/GUIDE_EDITION.md` (règles éditoriales, ton, sources, types de cartes et de questions côté contenu). Ne valide jamais seul |
| `game-designer` | Opus | À la demande : `docs/REGLES_DU_JEU.md` (barème, étoiles, rythme, nouveaux modes, équilibre gratuit / Premium / pub). Ne valide jamais seul |
| `inline` | L'utilisateur | Retouches gratuites à la main : fichier, zone, instruction à taper |

Champ `executant` d'un ticket : `dev-moteur`, `dev-front`, `redacteur`, `agy` (avec le modèle dans le ticket) ou `inline`.

Modèle le plus puissant (ex. Fable) : uniquement pour une décision d'architecture majeure, **en prévenant l'utilisateur avant**.

Règles `agy` (forfait Antigravity **Pro** depuis le 04/12/2026 : crédits remis à zéro **toutes les 5 h** ; à utiliser largement pour épargner le quota Claude) :
- Modèles (`agy models`) : **Carbon** (`gemini-4-carbon-high`, le plus gros) pour ce qui demande du raisonnement : code avec tests, questions, traductions ; **Neon** (`gemini-4-neon-high`) pour le travail mécanique à spec exacte (nettoyages, petites modifications listées) ; **Hydrogen** (`gemini-4-hydrogen-medium`) pour les conversions et les données en volume. Repli possible : `claude-opus-5-5-high` / `claude-sonnet-5-5-high` via Antigravity (crédits Antigravity, pas Claude Pro), puis l'agent Claude du ticket.
- Toute taille (S comprise) si le ticket est peu ambigu, avec une spec exacte et la liste des fichiers. Crédits de la fenêtre de 5 h épuisés : attendre la remise ou passer au repli du ticket.
- L'utilisateur a autorisé le lancement d'`agy` sans redemander ; la validation du ticket `agy` au cadrage du sprint reste nécessaire.
- Lancement avec `--settings .agents/agy-settings.json` : il autorise `agy` à lancer les commandes de test, lint, données et build (rien d'autre). Pas de `--dangerously-skip-permissions`. Pas de `timeout` (absent sur macOS) : utiliser `--print-timeout`.
- **`agy` ne fait aucune opération git.** Le chef de projet crée la branche, relit le diff, relance les tests, commite et passe le ticket en `review`.
- Contenu produit par `agy` (traduction, questions) : toujours relu par le testeur sur Opus, comme un ticket de contenu.
- Si `agy` échoue : modèle de repli du ticket, ou ligne à coller dans Antigravity pour l'utilisateur.

## Agents et commandes

- Agents (`.claude/agents/`) : `chef-de-projet`, `dev-moteur`, `dev-front`, `redacteur`, `testeur`, `testeur-ux`, `historien`, `game-designer`.
- Commandes : `/sprint <NNN>` (piloter un sprint, déclenchée aussi par « je lance le sprint X »), `/ticket <id>` (un ticket de bout en bout), `/review [id]` (revue seule, hors cycle automatique).
- `agy` est dans `~/.local/bin/agy`.
