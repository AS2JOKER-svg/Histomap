# Architecture — HistoMap

> Statut : état actuel vérifié le 01/12/2026 ; cible à compléter au fil des phases.

## État actuel

### Vue d'ensemble
Application **100 % statique** (aucun serveur, aucune API, aucun compte), installable (PWA) et hors ligne, publiée sur GitHub Pages à chaque push sur `main` (`.github/workflows/deploy.yml` : `npm ci`, `npm run data`, build). Sur le Play Store : app Android construite avec Capacitor à partir du même code (décidé par l'utilisateur le 17/12/2026, remplace la TWA ; à faire en phase 6).

```
front/content/ (JSON, source)  ──build-content.mjs──►  front/src/data/ (généré, ignoré par git)
front/src/data/revision/<id>.js (chapitres, source)  ──build-revision-index.mjs──►  index.js, revision-meta.json
                                    │
                validate-content.mjs, validate-revision.mjs, test-aventure.mjs (npm run data / validate / test)
                                    │
                       Vite build ──► front/dist/ (+ sw.js assemblé, licences.txt)
```

### Front (`front/src/`)
- React 18 + Vite 4, Tailwind 3 (couleurs = variables CSS dans `index.css`), framer-motion, zustand, react-router-dom 6 en HashRouter, d3-geo + topojson (cartes).
- `pages/` (une page par écran), `components/` (`ui/`, `fiche/`, `aventure/`, `revision/`, `quiz/`, `timeline/`, `map/`, `war/`, `profil/`, `defi/`), `layouts/AppShell.jsx`.
- `lib/` : logique pure et testée (règles de l'Aventure, XP, progression, épreuves, questions générées depuis les cartes, carte du parcours, profil, rappels, défis, lien de reprise `reprise.js` avec ses listes en ajout seul `ordreReprise.js`, hasard reproductible) + accès aux données (`data.js` : index léger, détail chargé à la demande).
- `store/` : `progress.js` (clé `histomap_progress`, version 5, migrations v1 → v5), `ui.js`, `app.js`, `audio.js`, `preferences.js`.
- Service worker : `front/sw/sw.js` (cache, synchronisation périodique des rappels, clic sur notification), complété au build par `scripts/lib/service-worker.mjs`.
- Données lourdes chargées à la demande : un fichier par chapitre et par fiche ; cartes historiques (`public/map/world_<année>.json`, GPL-3.0).

### Outillage
- `npm run data` : compile + valide (0 erreur, 0 alerte exigé), lance aussi les 96 tests de l'Aventure (`scripts/test-aventure.mjs`).
- **`npm test`** (racine ou `front/`, sprint 000 ; sans doublon depuis le ticket 020) : `lint` (ESLint 9, `front/eslint.config.js`) → `test:e2e` = `build` (dont `prebuild` → `data` : contenu, validateurs et 95 tests, une seule fois) puis Playwright ( `front/playwright.config.js`, 6 parcours dans `front/tests/e2e/`, téléphone 390 × 844 (le 6e ouvre ensuite le lien de reprise sur un PC 1440 px), 0 erreur de console exigée). Environ 40 s.
- **`npm run test:cible`** (ticket 020) : `front/scripts/test-cible.mjs`, règles pures dans `front/scripts/lib/test-cible.mjs` (`choisirVerifications`) : d'après les fichiers modifiés par rapport à `main`, rien (backlog, docs, pilotage), `data` (contenu), `lint` + `test:unit` (logique), `lint` + `test:e2e` (interface), `npm test` (configuration ou fichier inconnu). Pendant le travail seulement.
- Limites connues : les e2e ont besoin du réseau (polices Google, ticket 006) ; le déploiement GitHub ne lance pas encore le lint (ticket 005).

### Textes
Tous les textes de l'interface sont écrits en dur en français dans les 96 fichiers `.jsx` ; le contenu est en français dans `front/content/` et `front/src/data/revision/`. Aucun outil de traduction.

## Cible (à préciser phase par phase)
- **Phase 0** : `npm test` = lint + unitaires + e2e (Playwright, app compilée), lancé avant chaque fusion.
- **Phase 2** : moteur de questions extensible (un type de question = un module pur : génération, correction, score partiel ; un composant d'affichage) ; nouvelles données (positions des capitales, drapeaux SVG, couches de carte).
- **Phase 3** : collection (état local, migration de `histomap_progress`) ; carte vivante (couches, animation, suivi d'une civilisation).
- **Phase 5** : textes d'interface dans des dictionnaires par langue ; contenu par langue avec repli sur le français ; validateurs par langue ; glossaire des noms propres ; langue choisie dans Réglages.
- **Phase 6** : application Android avec **Capacitor** (décidé par l'utilisateur le 17/12/2026 ; remplace la décision 25 du 16/11/2026, « on reste PWA/TWA »), le site restant la version PC et navigateur : un seul code, deux emballages. Paiement unique et publicité récompensée par des extensions Capacitor. Comparaison, conséquences pour le code (adresse publique des liens partagés, `base`, service worker, stockage) et étapes : `docs/audit/play-store.md`.
