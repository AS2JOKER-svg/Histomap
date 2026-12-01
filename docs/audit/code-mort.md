# Inventaire du code mort (ticket 004, 01/12/2026)

Rapport seulement : rien n'a été supprimé ni modifié dans le code. Branche `ticket/004`, état du dépôt après la fusion du ticket 003 (`a0ead2b`).

## 0. En bref

| Catégorie | Examinés | Supprimer | À décider | Garder |
|---|---|---|---|---|
| Fichiers de `front/src/` jamais importés | 1 360 fichiers (104 de code + 1 256 de `src/data/`) | 0 | 0 | 1 (`src/data/revision/index.js`, lu par les scripts) |
| Exports jamais utilisés (`knip`) | 71 signalés | 6 | 21 | 44 |
| État du store écrit ou déclaré, jamais lu (hors outils) | 21 actions + 11 champs de `progress.js` | 3 | 1 groupe (`last`, `lastFiche`, `startedAt`, `days`) | le reste |
| Branche de repli héritée (hors outils) | `lib/revision.js` | 0 | 1 (chapitres générés `autoCards`) | — |
| Scripts de `front/scripts/` sans appel | 14 scripts + 8 modules `lib/` | 0 | 1 (`scripts/lib/json.mjs`) | 21 |
| Classes CSS de `src/index.css` sans usage | 39 classes | 2 (`.confetti`, `.hm-reflet`, avec leurs `@keyframes`) | 0 | 37 |
| Dépendances de `front/package.json` | 9 + 13 (dev) | 0 | 0 | 22 ; plus 1 dépendance **non déclarée** (`d3-transition`) à ajouter |

**Conclusion** : le gros du ménage des V1 à V3 est déjà fait (pages Accueil, Réviser, Mondes, Quiz, Chapitre ; `cosmetiques.js`, `Onboarding.jsx`, `WelcomeModal.jsx`, etc. ont été supprimés par les sprints précédents, voir `git log --diff-filter=D -- front/src`). Le générateur de questions depuis la fiche complète a été retiré de `front/src/lib/quiz.js` au sprint 29 (296 → 43 lignes, commit `e176b98`) : `quiz.js` est **vivant** (`questionPool`, importé par 6 pages), seul son réexport `isCorrect` est mort. Il reste une dizaine de restes, tous petits, et deux questions de fond (champs sauvegardés jamais relus, chapitres générés automatiquement).

## 1. Méthode et outils

- Node v24.14.1, npm 11.11.0 (machine locale ; la CI tourne en Node 20).
- **knip 6.49.0** et **depcheck 1.4.7**, lancés par `npx --yes` **sans les ajouter au projet** (décision du cadrage du sprint 000) et **sans fichier de configuration** : knip a détecté seul ses greffons `ESLint`, `Node.js`, `Playwright`, `PostCSS`, `Tailwind` et `Vite` (`npx knip --debug`). `git status --short` avant et après chaque lancement : seul `backlog/004-inventaire-code-mort.md` modifié ; aucun fichier de config ni cache créé dans le dépôt.
- Commandes (dans `front/`) :
  - `npx --yes knip@6.49.0 --no-progress --no-exit-code` (mode par défaut : un export est « utilisé » s'il sert à l'app, aux scripts **ou** aux tests) ;
  - `npx --yes knip@6.49.0 --no-progress --no-exit-code --production` (seulement ce qui part dans l'app : révèle les exports qui ne servent qu'aux tests, aux scripts ou au service worker) ;
  - `npx --yes knip@6.49.0 --no-progress --no-exit-code --include duplicates,enumMembers,nsExports,nsTypes,types,binaries,unresolved` → aucune sortie ;
  - `npx --yes depcheck@1.4.7 .`
- **Recoupement indépendant** des fichiers atteints : petit script Node (annexe A) qui part de `src/main.jsx` et suit imports statiques, `import()` et `import.meta.glob` (chapitres de `src/data/revision/`, fiches de `src/data/civs/`, `entities/`, `dossiers/`).
- **Faux positifs vérifiés à la main** : imports dynamiques (`lazy(() => import('./pages/…'))` dans `App.jsx`, `import.meta.glob` dans `lib/chapters.js`, `lib/data.js`, `lib/entities.js`, `lib/dossiers.js`, `import('../data/search.json')` dans `lib/search.js`) ; fichiers lus par `readFileSync` (`sw/sw.js` et `src/lib/rappels.js` par `vite.config.js`, `src/lib/rappels.js` par `eslint.config.js`, `node_modules/world-atlas/land-110m.json` par `scripts/build-map.mjs`) ; `rappels.js` recopié dans le service worker ; binaire `mapshaper` lancé par `npx` ; greffons PostCSS déclarés par leur nom ; classes CSS construites par gabarit (`badge-${type}`) ou par `@apply` ; outillage des tickets 001 à 003 (ESLint, Playwright).
- Chaque élément « supprimer » a un `grep` sur `front/` cité ci-dessous (exclusions : `node_modules/`, `dist/` ; parfois `src/data/`, qui ne contient que du JSON généré et les chapitres rédigés, sans import ni code appelant).
- Le code mort **interne** à un fichier (fonction ou variable déclarée et jamais utilisée) est déjà interdit par ESLint (`no-unused-vars`, ticket 001) : `npm run lint` donne 0 erreur (21 avertissements, tous `react/no-unescaped-entities`), il n'y en a donc pas.

## 2. Fichiers de `front/src/` jamais importés

**Aucun.** Le script de l'annexe A, depuis `src/main.jsx` :

```
$ node reach.mjs .          (dans front/)
fichiers src : 1360 atteints : 1359
non atteints :
  src/data/revision/index.js
```

knip est d'accord : en mode `--production`, ses 26 « fichiers inutilisés » sont tous hors de `src/` (les 22 scripts et modules de `scripts/`, `sw/sw.js`, 3 fichiers de `maquettes/`), voir § 6 et § 9.

| Chemin | Preuve | Risque si supprimé | Recommandation |
|---|---|---|---|
| `src/data/revision/index.js` | Généré par `scripts/build-revision-index.mjs` ; en-tête : « ce fichier sert au validateur (scripts/validate-revision.mjs) » ; `scripts/validate-revision.mjs:13: import { HANDWRITTEN as REGISTERED } from '../src/data/revision/index.js'`. Exclu du chargement par `lib/chapters.js:11` (`'!../data/revision/index.js'`). | Validateur cassé | **Garder** (fichier généré, ignoré par git) |

## 3. Exports jamais utilisés

knip signale 40 exports en mode par défaut et 61 en mode `--production` : 71 distincts, vérifiés un par un par `grep -rnw <nom>` sur `front/`. Trois cas.

### 3.1 Code mort : le symbole ne sert nulle part (6) → **supprimer**

```
$ grep -rnw --exclude-dir=node_modules --exclude-dir=dist front/ -e ETAPES
front/src/lib/aventure.js:27:export const ETAPES = ['decouvrir', 'approfondir', 'epreuve']

$ grep -rnw --exclude-dir=node_modules --exclude-dir=dist front/ -e ambianceActuelle
front/src/lib/musique.js:391:export const ambianceActuelle = () => demandee

$ grep -rnw --exclude-dir=node_modules --exclude-dir=dist front/ -e isHandwritten
front/src/lib/revision.js:37:export function isHandwritten(civId) {

$ grep -rnw --exclude-dir=node_modules --exclude-dir=dist front/ -e streakOf
front/src/store/progress.js:343:export function streakOf(days) {

$ grep -rnw --exclude-dir=node_modules --exclude-dir=dist front/ -e timeAgo
front/src/store/progress.js:366:export function timeAgo(ts) {

$ grep -rn --exclude-dir=node_modules --exclude-dir=dist "isCorrect" front/
front/src/components/quiz/QuestionView.jsx:3:import { isCorrect } from '../../lib/questions'
front/src/components/quiz/QuestionView.jsx:29:  const correct = done && isCorrect(q, response)
front/src/components/quiz/QuestionView.jsx:37:    const ok = isCorrect(q, r)
front/src/lib/questions.js:25:export function isCorrect(q, response) {
front/src/lib/quiz.js:28:export { isCorrect, prepareQuestion } from './questions'
```

(Ces `grep` couvrent tout `front/`, y compris `src/data/`, `maquettes/`, `scripts/`, `tests/` et `sw/`.)

| Chemin | Ce que c'est | Risque | Recommandation |
|---|---|---|---|
| `front/src/lib/aventure.js:27` `ETAPES` | Liste des 3 étapes d'une salle, jamais lue | Nul | Supprimer (1 ligne) |
| `front/src/lib/musique.js:391` `ambianceActuelle` | Accesseur de l'ambiance demandée, jamais appelé (`demandee` reste utilisée lignes 354-388) | Nul | Supprimer (1 ligne) |
| `front/src/lib/revision.js:37-39` `isHandwritten` | « La civilisation a-t-elle un chapitre rédigé ? », jamais appelé (`chapterMeta`, qu'il utilise, reste appelé ligne 69 : pas d'import orphelin) | Nul | Supprimer (3 lignes) |
| `front/src/store/progress.js:342-356` `streakOf` | Série de jours de l'ancienne V1-V2 ; la série vient aujourd'hui de `aventure.serie` (`lib/progression.js`) | Nul | Supprimer (≈ 15 lignes) |
| `front/src/store/progress.js:365-376` `timeAgo` | « il y a 3 jours » de l'ancienne carte « Reprendre » (Accueil supprimé) | Nul | Supprimer (≈ 12 lignes) |
| `front/src/lib/quiz.js:28` réexport `isCorrect` | Les composants importent `isCorrect` depuis `lib/questions` ; `prepareQuestion`, réexporté sur la même ligne, **est** utilisé via `quiz.js` (4 pages) | Nul si on ne retire que `isCorrect` | Supprimer `isCorrect` de la ligne, **garder** `prepareQuestion` |

### 3.2 Export superflu : le symbole sert, mais seulement dans son propre fichier (34)

Retirer le mot `export` ne retire aucun octet du build (le code reste utilisé) : intérêt seulement de lisibilité (frontière publique d'un module). Preuve : pour chacun, `grep -rlw --exclude-dir=data <nom> src scripts sw tests *.config.js` (dans `front/`) ne trouve que le fichier qui le définit, sauf deux homonymes sans rapport : `rel` (attributs JSX `rel="noreferrer"` de 5 composants, variable locale de `scripts/lib/express.mjs:335`) et `PART_REDIGEE` (constante locale distincte de `src/lib/defi.js:15`, qui n'importe rien d'`epreuve.js`). Les lignes d'usage internes sont indiquées ci-dessous.

| Export | Fichier:ligne de l'export | Usages internes (lignes) | Recommandation |
|---|---|---|---|
| `rel` | `scripts/lib/content.mjs:37` | 47, 53 | Garder (outillage, non livré) |
| `dateRange` | `scripts/lib/dossiers.mjs:23` | 128, 144, 146, 163, 164 | Garder (outillage) |
| `phaseStates` | `scripts/lib/dossiers.mjs:49` | 212 | Garder (outillage) |
| `EXPRESS_LENGTH` | `scripts/lib/express.mjs:15` | 204 | Garder (règle documentée : 3 questions) |
| `THEMES` | `scripts/lib/parcours.mjs:23` | 75 | Garder (outillage) |
| `COURT_MAX` | `scripts/lib/parcours.mjs:24` | 140, 146 | Garder (outillage) |
| `texteCarte`, `carteDeContenu`, `analyser`, `valeurCarte` | `scripts/lib/rapprochement.mjs:51, 65, 119, 168` | 90 ; 90 ; 176, 188 ; 178 | Garder (API décrite en tête du module) |
| `PICTOS` | `src/components/aventure/Pictos.jsx:6` | 36 | À décider |
| `LIEN_CHOIX_FIL`, `aCelebrer`, `default` (composant `Celebrations`) | `src/components/celebration/Celebrations.jsx:12, 19, 38` | 181 ; 39, 168 ; 176 (`<Celebrations` dans `useApresCelebrations`) | À décider |
| `sourceTitle` | `src/components/fiche/blocks.jsx:142` | 154 | À décider |
| `BAR_FONT` | `src/components/timeline/layout.js:7` | 13 | À décider |
| `NAV`, `isNavActive` | `src/layouts/AppShell.jsx:13, 21` | 62, 88, 128 ; 63, 88, 129 | À décider |
| `lignesNom` | `src/lib/carteParcours.js:44` | 49 | À décider |
| `readableOn` | `src/lib/color.js:44` | 60, 64 | À décider |
| `loadDossier` | `src/lib/dossiers.js:22` | 45 | À décider |
| `loadEntity`, `entityYear` | `src/lib/entities.js:23, 62` | 49 ; 70 | À décider |
| `PART_REDIGEE` | `src/lib/epreuve.js:38` | 63 | Garder (constante du barème, `docs/REGLES_DU_JEU.md`) |
| `PATTERNS` | `src/lib/haptics.js:25` | 62, 71 | À décider |
| `AMBIANCES`, `ambianceDe`, `definirAmbiance` | `src/lib/musique.js:34, 61, 386` | 245 ; 396 ; 396 | À décider |
| `ecartJours` | `src/lib/progression.js:59` | 110, 141, 406, 408 | À décider |
| `RUNTIME_CACHE` | `src/lib/pwa.js:66` | 72, 79 (commentaire : « même nom que dans sw/sw.js ») | Garder (documente le lien avec le service worker) |
| `PREFIXE`, `pasAnnees` | `src/lib/questionsCartes.js:35, 44` | 103, 136, 169, 208 ; 73, 77 | À décider |
| `NIVEAU_MAX` | `src/lib/xp.js:46` | 79, 80, 112, 116 | Garder (constante des règles : niveau 50) |
| `partagerLien` | `src/pages/DefiPage.jsx:47` | 91 | À décider (fonction utilitaire exportée depuis une page) |

Remarque hors périmètre : `PART_REDIGEE` vaut `0.7` (part) dans `lib/epreuve.js:38` et `7` (nombre) dans `lib/defi.js:15` ; même nom, deux sens. À signaler au `game-designer` si l'on touche au barème, pas du code mort.

Bilan : 10 exports d'outillage + 3 constantes documentées (`PART_REDIGEE`, `NIVEAU_MAX`, `RUNTIME_CACHE`) → **garder** ; 21 exports de `src/` → **à décider**. Avis : ne retirer ces `export` que si l'on décide de surveiller les exports morts dans `npm test` (sinon le gain est nul et ils réapparaîtront) ; à faire alors en un seul ticket S.

### 3.3 Exports utilisés seulement par les tests, les scripts ou le service worker (31) → **garder**

Signalés par knip en `--production` uniquement : ils ne servent pas aux écrans, mais ils sont la surface testée de la logique pure (`scripts/test-aventure.mjs`), les fonctions partagées avec la compilation du contenu, ou les fonctions recopiées dans le service worker. Ce ne sont **pas** du code mort.

| Fichier | Exports | Utilisés par |
|---|---|---|
| `src/lib/rappels.js` | `NUIT`, `MAX_PAR_JOUR`, `SERIE_MIN`, `jourLocal`, `ajouterJours`, `derniereChance`, `texteRappel`, `texteSerie`, `choisirRappel`, `noterEnvoi`, `lireRappels` | `sw/sw.js` (recopie au build par `scripts/lib/service-worker.mjs`, qui exige la forme `export function/const`) et `scripts/test-aventure.mjs` ; `MAX_PAR_JOUR` et `SERIE_MIN` ne servent que dans le fichier mais deviennent des globales du service worker : **ne pas toucher** (règle du fichier) |
| `src/lib/links.js` | `ID`, `stripLinks`, `linkSyntaxErrors`, `resolveLinks` | `scripts/validate-content.mjs`, `scripts/build-content.mjs`, `scripts/lib/express.mjs` |
| `src/lib/xp.js` | `seuilNiveau`, `RANGS`, `rang`, `RECOMPENSES` | `scripts/test-aventure.mjs:30` |
| `src/lib/carteParcours.js` | `grilleIlot`, `pointRoute`, `rectangles` | `scripts/test-aventure.mjs:40` (contrôle de non-chevauchement de la carte) |
| `src/lib/questionsCartes.js` | `sansDate`, `masquerNom`, `campVainqueur` | `scripts/test-aventure.mjs` |
| `src/lib/progression.js` | `gagnerXp`, `enregistrerActivite` | `scripts/test-aventure.mjs` |
| `src/lib/aventure.js` | `chemin` | `scripts/test-aventure.mjs:12` |
| `src/lib/epreuve.js` | `cartesVues` | `scripts/test-aventure.mjs` |
| `src/lib/eclairs.js` | `estVue` | `scripts/rapport-eclairs.mjs`, `scripts/rapport-questions-cartes.mjs`, `scripts/test-aventure.mjs` |
| `src/lib/ecransSalle.js` | `dureeSeance` | `scripts/test-aventure.mjs` |

## 4. État du store écrit ou déclaré, jamais lu (non détecté par les outils)

knip ne voit pas les membres d'un objet zustand. Vérification à la main des 21 actions et 11 champs de `front/src/store/progress.js` (et des 4 petits stores : rien de mort, `waitingWorker` est lu par `applyUpdate` dans `store/app.js:27`).

**Supprimer (3)** :

```
$ grep -rnw --exclude-dir=node_modules --exclude-dir=dist --exclude-dir=data front/ -e reset
front/maquettes/assets/maquette.css:172:.key-points { list-style: none; margin: 0; padding: 0; counter-reset: k; display: grid; gap: 10px; }
front/src/components/map/WorldMap.jsx:20: * ref → { zoomBy(f), reset(), focusCiv(civId) }
front/src/components/map/WorldMap.jsx:102:    reset() {
front/src/pages/MapPage.jsx:218:            <MapButton label="Vue d'ensemble" onClick={() => mapRef.current?.reset()}><Icon name="globe" siz
front/src/store/progress.js:295:      reset() {

$ grep -rn --exclude-dir=node_modules --exclude-dir=dist "previousVisitAt\|PREVIOUS_VISIT_AT" front/
front/src/store/progress.js:41:const PREVIOUS_VISIT_AT = load('histomap_progress', null)?.state?.last?.at ?? null
front/src/store/progress.js:47:  previousVisitAt: PREVIOUS_VISIT_AT,
front/src/store/progress.js:296:        set({ ...initial(), previousVisitAt: null, startedAt: Date.now() })

$ grep -rnE "s\.evenements|getState\(\)\.evenements|useProgress\(\)" front/src front/tests front/scripts
(aucune sortie)
$ grep -n "evenements" front/src/store/progress.js
53:  evenements: [], // derniers événements de l'Aventure (xp, découverte, étoiles, niveau, rang…), non sauvegardés
65:        const { av, evenements } = fn(get().aventure)
66:        set({ aventure: av, evenements })
67:        return evenements
243:       * Clôture le quiz en cours et renvoie { score, correct, total, evenements } (score : note sur 20).
268:        const evenements = PARCOURS_AVENTURE.monde.has(civId) ? get().terminerEpreuve(civId, correct, total, justes) : []
269:        return { score, correct, total, evenements }
```

| Chemin | Ce que c'est | Risque | Recommandation |
|---|---|---|---|
| `front/src/store/progress.js:295-297` action `reset()` | Remise à zéro de la progression, appelée par aucun écran ni test (les `reset` de `WorldMap.jsx` / `MapPage.jsx` sont ceux de la carte, sans rapport) | Nul | Supprimer |
| `front/src/store/progress.js:41` `PREVIOUS_VISIT_AT` et `:47` champ `previousVisitAt` | Date de la visite précédente pour l'ancien « Bon retour » (Accueil supprimé) ; jamais lu ; **non sauvegardé** (absent de `partialize`, lignes 304-314) | Nul ; la forme de `histomap_progress` ne change pas | Supprimer, **avec** l'import `load` de la ligne 23, qui deviendrait inutilisé (seul usage : ligne 41) |
| `front/src/store/progress.js:53` champ `evenements` (et `evenements` dans le `set` de la ligne 66) | Copie dans le store des derniers événements de l'Aventure ; **jamais lue** : les pages utilisent la valeur **renvoyée** par `avancer` / `finishQuiz` (`SallePage.jsx:617` lit `result.evenements`, objet local) ; non sauvegardé (absent de `partialize`) | Faible : seul effet, un `set` en moins (pas de rendu en plus, aucun sélecteur ne lit ce champ) | Supprimer le champ et sa mise à jour ; **garder** le `return evenements` de `avancer` |

**À décider (1 groupe)** : champs **sauvegardés** dans `histomap_progress` mais jamais relus.

```
$ grep -rnE --exclude-dir=node_modules --exclude-dir=dist --exclude-dir=data "\.last\b|lastFiche|startedAt" front/src front/scripts front/tests
front/src/store/progress.js:11: *   lastFiche { path, title, subtitle, color, at }         dernière fiche lue
front/src/store/progress.js:17: *   startedAt                                              première visite
front/src/store/progress.js:41:const PREVIOUS_VISIT_AT = load('histomap_progress', null)?.state?.last?.at ?? null
front/src/store/progress.js:46:  lastFiche: null,
front/src/store/progress.js:54:  startedAt: Date.now(),
front/src/store/progress.js:138:        set(entry.kind === 'fiche' ? { last, lastFiche: last } : { last })
front/src/store/progress.js:296:        set({ ...initial(), previousVisitAt: null, startedAt: Date.now() })
front/src/store/progress.js:306:        last: s.last,
front/src/store/progress.js:307:        lastFiche: s.lastFiche,
front/src/store/progress.js:313:        startedAt: s.startedAt,
```

| Chemin | Ce que c'est | Risque | Recommandation |
|---|---|---|---|
| `last`, `lastFiche` (`progress.js:45-46`, action `setLast` ligne 136, appelée par `MapPage.jsx:39`, `EpochPage.jsx:46`, `CivilizationPage.jsx:63`) et `startedAt` (`:54`) | « Dernier endroit utile », « dernière fiche lue » et « première visite » : écrits à chaque visite d'une frise, d'une fiche ou de la carte, et sauvegardés, mais **plus aucun écran ne les lit** depuis la suppression de l'Accueil et de sa carte « Reprendre » (seul lecteur restant : `PREVIOUS_VISIT_AT`, mort lui aussi). La migration (`migrate`, `migrerV2`) ne s'en sert pas. | Moyen : c'est la forme de la sauvegarde (principe 4 : `VERSION` 6 + migration + test si on les retire) ; nul si on les garde | **À décider** (produit) : soit les réutiliser (ex. « Reprendre où tu en étais » dans l'Atlas), soit les retirer avec `VERSION` 6, une migration qui les efface et un test de migration, et retirer `setLast` des 3 pages |
| `days` (`progress.js:48`, écrit par `touchDay` lignes 289-293, appelée 10 fois dans le store ; `MAX_DAYS` ligne 29) | Jours d'activité (60 au plus) : sauvegardés chaque jour, mais **lus seulement par les migrations** des anciennes sauvegardes (`migrerV2`, `progression.js:404`, pour v1-v2 ; `migrerV4`, `progress.js:327`, pour v4). La série et les jours joués viennent aujourd'hui de `aventure.serie` et `aventure.joursJoues`. Son seul autre lecteur, `streakOf`, est mort (§ 3.1). | Moyen, comme ci-dessus ; une sauvegarde v1 à v4 contient déjà ses `days` : les migrations continueraient de les lire même si l'app cessait de les écrire | **À décider**, dans la même décision que `last` / `lastFiche` / `startedAt` |

```
$ grep -rnw "days" front/src front/scripts front/tests   (hors src/data, extrait)
src/lib/progression.js:334:export function migrerV4(av, days = []) {
src/lib/progression.js:404:  const jours = [...new Set(ancien.days ?? [])].sort()
src/store/progress.js:48:  days: [],
src/store/progress.js:291:        const days = get().days
src/store/progress.js:292:        if (days[days.length - 1] !== d) set({ days: [...days, d].slice(-MAX_DAYS) })
src/store/progress.js:308:        days: s.days,
src/store/progress.js:327:        if (version < 5) state.aventure = prog.migrerV4(state.aventure, state.days)
src/store/progress.js:343:export function streakOf(days) {
scripts/test-aventure.mjs:414:    days: [J(7), J(8), J(9), J(10)],
```

(Lignes omises de l'extrait : les commentaires `progression.js:332` et `progress.js:12`, le corps de `streakOf` et la variable locale `days` de `timeAgo`, lignes 344-375.)

## 5. Branche de repli héritée (non détectée par les outils)

| Chemin | Ce que c'est | Preuve | Risque | Recommandation |
|---|---|---|---|---|
| `front/src/lib/revision.js:80-180` (`autoCards`, `autoRecap`, `chunks`, `part`, `hasMap`) et les branches `!hand` de `chapterCards` (l. 29-33) et `chapterSize` (l. 71) | Chapitre **généré automatiquement** depuis la fiche quand une civilisation n'a pas de chapitre rédigé (époque où les chapitres manquaient) | 214 fiches dans `front/content/civs/`, 214 chapitres rédigés dans `front/src/data/revision/` (`ls … \| wc -l`) : la branche ne s'exécute pour aucune civilisation aujourd'hui. Mais **aucun validateur n'exige** un chapitre par civilisation : `scripts/validate-revision.mjs:47` ne parcourt que les chapitres existants. | Moyen : une nouvelle fiche sans chapitre afficherait une salle vide ou cassée | **À décider** : soit garder le repli, soit ajouter d'abord au validateur la règle « chaque civilisation du parcours a un chapitre » puis supprimer ≈ 100 lignes. `mapYears` (l. 188), lui, est utilisé par `CivilizationPage.jsx:7` : à garder dans tous les cas |

## 6. Scripts de `front/scripts/`

Chaque script et module cherché par son nom dans `front/package.json`, `package.json` (racine), `front/scripts/`, `front/vite.config.js`, `front/eslint.config.js`, `front/playwright.config.js`, `.github/workflows/`, `front/src/`, `front/sw/`, `front/tests/`.

| Script | Appelé par | Recommandation |
|---|---|---|
| `build-content.mjs`, `build-revision-index.mjs` | `npm run content` (donc `data`, `dev`, `build`, `coverage`, et la CI `deploy.yml` via `npm run data` / `npm run build`) | Garder |
| `validate-content.mjs`, `validate-revision.mjs`, `test-aventure.mjs` | `npm run validate` (donc `data`, `prebuild`, CI) ; `test-aventure.mjs` aussi par `npm run test:unit` | Garder |
| `coverage-report.mjs`, `check-links.mjs`, `rapport-eclairs.mjs`, `relier-questions.mjs`, `rapport-questions-cartes.mjs`, `simuler-joueur.mjs`, `find-territories.mjs`, `territoires-zone.mjs` | `npm run coverage`, `links`, `eclairs`, `relier`, `questions-cartes`, `simulation`, `territoires`, `zone` (outils de contenu, `front/GUIDE_EDITION.md`) | Garder |
| `build-map.mjs` | `npm run map` (rare : régénère `public/map/` et `src/data/map-years.json`, voir `docs/HISTORIQUE.md:45`) | Garder |
| `lib/content.mjs`, `lib/dossiers.mjs`, `lib/express.mjs`, `lib/parcours.mjs`, `lib/questions-cartes.mjs`, `lib/rapprochement.mjs` | Importés par les scripts ci-dessus (et `test-aventure.mjs`) | Garder |
| `lib/service-worker.mjs` | `vite.config.js:6` (build) et `scripts/test-aventure.mjs:44` | Garder |
| **`lib/json.mjs`** | **Personne** (voir ci-dessous) | **À décider** |

```
$ grep -rn --exclude-dir=node_modules --exclude-dir=dist "lib/json\|json\.mjs" front/
(aucune sortie)
```

`scripts/lib/json.mjs` (39 lignes, sprint 9, commit `35450fc`) écrit du JSON « lisible » au format des fichiers de `front/content/` (petits objets sur une ligne). Plus aucun script ne réécrit `content/` ; seul `docs/HISTORIQUE.md:43` le mentionne. Risque de suppression : faible, mais c'est le formateur de référence de `content/`, utile si le pipeline de traduction (phase 5) ou une conversion réécrit des fiches. **À décider** : supprimer, ou le garder en le réservant à ce pipeline.

knip `--production` signale aussi `sw/sw.js` : faux positif (lu par `readFileSync('sw/sw.js')` dans `vite.config.js`, modèle de `dist/sw.js`). Garder.

## 7. Classes CSS de `src/index.css`

39 classes déclarées. Usages comptés dans `front/src/**/*.{js,jsx}` et `front/index.html` (hors `src/data/`), en reconnaissant les classes construites par gabarit et les `@apply` (annexe B).

**Supprimer (2)** :

```
$ grep -rn --exclude-dir=node_modules --exclude-dir=dist "confetti" front/
front/src/index.css:211:@keyframes confetti-fall {
front/src/index.css:215:.confetti {
front/src/index.css:217:  animation: confetti-fall 2s cubic-bezier(.2,.6,.4,1) forwards;

$ grep -rn --exclude-dir=node_modules --exclude-dir=dist "hm-reflet" front/
front/src/index.css:250:@keyframes hm-reflet { 0%, 55% { transform: translateX(-180%) rotate(25deg); } 100% { transform: translateX(260%) rotate(25deg); } }
front/src/index.css:251:.hm-reflet { animation: hm-reflet 3.2s ease-in-out infinite; }
```

Aucune construction dynamique possible : `grep -rn "confetti\|reflet" front/src front/index.html` (hors `src/data/`) ne trouve que `index.css` (plus le mot « reflet » dans le commentaire de la ligne 239), et aucun gabarit `` `hm-${…}` `` n'existe (`grep -rnE 'hm-\$\{' front/src` : aucune sortie).

| Chemin | Ce que c'est | Risque | Recommandation |
|---|---|---|---|
| `front/src/index.css:210-218` `.confetti` + `@keyframes confetti-fall` | Confettis du quiz validé (V1, sprint 6) ; plus aucun composant ne s'en sert (les célébrations utilisent `.hm-particule`) | Nul ; **livré** aujourd'hui dans `dist/assets/index-*.css` (hors `@layer`, Tailwind ne le purge pas) | Supprimer (lignes 210-218, commentaire compris) |
| `front/src/index.css:250-251` `.hm-reflet` + `@keyframes hm-reflet` | Reflet des célébrations V3 (sprint 22), retiré au sprint 31 | Nul ; livré dans le CSS du build | Supprimer ; retirer « reflet » du commentaire de la ligne 239 |

**Garder (37)**, dont les cas qu'un outil prendrait pour du code mort :
- `.badge-personne`, `.badge-evenement`, `.badge-decouverte`, `.badge-civ` : 0 usage littéral, mais construites par `` `badge badge-${type}` `` (`RefSheet.jsx:83`, `EntityPage.jsx:85` et `:189`, `SearchPage.jsx:176` ; types `personne`, `evenement`, `decouverte` de `lib/entities.js:14-18`, et `civ`, `guerre` de `scripts/build-content.mjs:184-239`). Le commentaire de `index.css:226` l'explique.
- `.btn` : 0 usage dans les composants, mais base des 4 variantes par `@apply btn` (`index.css:136-139`).
- Les 32 autres ont au moins un usage littéral (ex. `.carte-trace` `CarteParcours.jsx:74`, `.epoch-ribbon-tip` `EpochRibbon.jsx:61`, `.pb-safe` `AppShell.jsx:125`, `.map-range` `TimeSlider.jsx:54`).
- Variables CSS (`--m-*`, `--carte-*`, `--c-*`) : toutes utilisées (certaines par gabarit, ex. `` `var(--m-${theme}-acc)` `` dans `SalleSheet.jsx` et `CarteParcours.jsx`).

## 8. Dépendances de `front/package.json`

| Paquet | Usage (preuve) | Signalé par | Recommandation |
|---|---|---|---|
| `d3-geo` | `src/components/map/WorldMap.jsx:2`, `war/WarMap.jsx:3` | — | Garder |
| `d3-selection`, `d3-zoom` | `WorldMap.jsx:3`, `:4` | — | Garder |
| `framer-motion` | `src/main.jsx:4` et composants | — | Garder |
| `react`, `react-dom`, `react-router-dom`, `zustand` | 49 fichiers importent `react` ; `main.jsx:2-3`, `store/*.js` | — | Garder |
| `topojson-client` | `src/lib/map.js:11`, `scripts/territoires-zone.mjs:5` | — | Garder |
| `@eslint/js`, `eslint`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `globals` | `eslint.config.js:12-15`, `npm run lint` | — | Garder |
| `@playwright/test` | `playwright.config.js:10`, `tests/e2e/parcours.spec.js:7` | — | Garder |
| `@vitejs/plugin-react`, `vite` | `vite.config.js:1-2` | — | Garder |
| `tailwindcss`, `autoprefixer`, `postcss` | `postcss.config.js:3-4` (greffons déclarés par leur nom, chargés par Vite) ; `tailwind.config.js` ; `postcss` est requis par Vite et par les deux greffons | depcheck (faux positif) | Garder |
| `mapshaper` | `scripts/build-map.mjs:42-45` : `execFileSync('npx', ['mapshaper', …])` | depcheck (faux positif) | Garder |
| `world-atlas` | `scripts/build-map.mjs:64` : `copyFileSync(join(ROOT, 'node_modules', 'world-atlas', 'land-110m.json'), …)` (terres émergées, domaine public) | knip et depcheck (faux positif : lu par chemin, pas importé) | Garder |

**Dépendance utilisée mais non déclarée** (knip et depcheck) :

```
$ grep -rn "d3-transition" front/src
front/src/components/map/WorldMap.jsx:5:import 'd3-transition' // active selection.transition() pour les zooms animés
$ npm ls d3-transition        (dans front/)
histomap-front@1.0.0 /Users/…/Histomap/front
└─┬ d3-zoom@3.0.0
  └── d3-transition@3.0.1
```

`d3-transition` n'est installé que parce que `d3-zoom` en dépend (`"d3-transition": "2 - 3"`). Si une future version de `d3-zoom` changeait cela, les zooms animés de la carte casseraient. **Recommandation** : la déclarer dans `dependencies` (`^3.0.1`, la version déjà installée : `package-lock.json` ne change presque pas).

depcheck signale aussi `@emotion/is-prop-valid` « manquant » dans `./dist/assets/vendor-*.js` : faux positif (fichier compilé ; dépendance optionnelle de `framer-motion`).

## 9. Hors périmètre, pour mémoire

- `front/maquettes/assets/maquette.css`, `maquette.js` : signalés par knip, mais chargés par les maquettes HTML (`<link rel="stylesheet" href="assets/maquette.css">`, ex. `maquettes/index.html:7` et `:105`). `front/maquettes/outils/generer-cartes.mjs` : outil manuel (« Usage : node maquettes/outils/generer-cartes.mjs »). Archive de design, hors `src/` : garder.
- `front/public/` (icônes, cartes historiques GPL) n'a pas été audité ici.

## 10. Tickets de nettoyage proposés (le chef de projet les crée)

| # | Titre | Fichiers | Taille | Risque | Exécutant |
|---|---|---|---|---|---|
| A | Supprimer le code mort de la logique et du store | `front/src/lib/aventure.js` (`ETAPES`), `front/src/lib/musique.js` (`ambianceActuelle`), `front/src/lib/revision.js` (`isHandwritten`), `front/src/lib/quiz.js` (réexport `isCorrect` seulement), `front/src/store/progress.js` (`streakOf`, `timeAgo`, action `reset`, `PREVIOUS_VISIT_AT`, `previousVisitAt` et l'import `load`, champ `evenements` du store) | S | Faible : aucune forme de sauvegarde touchée (`previousVisitAt` et `evenements` ne sont pas dans `partialize`) | `dev-moteur` |
| B | Supprimer le CSS mort | `front/src/index.css` (`.confetti` + `@keyframes confetti-fall`, `.hm-reflet` + `@keyframes hm-reflet`, commentaires associés) | S | Faible | `dev-front` (pas de testeur UX nécessaire : aucun rendu ne change) |
| C | Déclarer `d3-transition` dans les dépendances | `front/package.json`, `front/package-lock.json` | S | Faible | `dev-moteur` |
| D | *(décision produit d'abord)* Champs sauvegardés jamais relus : `last`, `lastFiche`, `startedAt`, `days` | Si on les retire : `front/src/store/progress.js` (`VERSION` 6, migration, `partialize`, `setLast`, `touchDay`, `MAX_DAYS` ; les migrations v1-v4 lisent toujours `days` dans l'ancienne sauvegarde), `front/src/pages/MapPage.jsx`, `EpochPage.jsx`, `CivilizationPage.jsx`, `front/scripts/test-aventure.mjs` (test de migration) | M | Moyen (sauvegarde des joueurs) | `dev-moteur` |
| E | *(à décider)* Chapitres générés automatiquement : règle de validation puis suppression du repli | `front/scripts/validate-revision.mjs` (ou `validate-content.mjs`) : « chaque civilisation du parcours a un chapitre rédigé » ; puis `front/src/lib/revision.js` (`autoCards`, `autoRecap`, `chunks`, `part`, `hasMap`, branches `!hand`) | M | Moyen (salle sans chapitre si la règle manque) | `dev-moteur` |
| F | *(à décider)* `scripts/lib/json.mjs` : supprimer, ou le documenter comme formateur de `content/` pour le pipeline de traduction | `front/scripts/lib/json.mjs` | S | Faible | `dev-moteur` |
| G | *(optionnel, à décider)* Retirer les 21 `export` superflus de `src/` (§ 3.2) et surveiller les exports morts dans `npm test` | Les fichiers du § 3.2 ; ajouter `knip` au projet serait une nouvelle dépendance de développement : décision de l'utilisateur | S | Faible | `dev-moteur` |

A, B et C sont indépendants et peuvent passer dans le même sprint ; A et B pourraient être regroupés si le chef de projet préfère un seul ticket (deux exécutants différents aujourd'hui).

## Annexe A — script d'atteignabilité (hors dépôt, `node reach.mjs .` dans `front/`)

```js
// Atteignabilité des fichiers de front/src depuis src/main.jsx (imports statiques, import(), import.meta.glob)
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs'
import { join, dirname, resolve, relative } from 'node:path'
const root = resolve(process.argv[2])
const src = join(root, 'src')
const exts = ['', '.js', '.jsx', '.mjs', '.json', '/index.js', '/index.jsx']
const res = (from, spec) => {
  if (!spec.startsWith('.')) return null
  const base = resolve(dirname(from), spec)
  for (const e of exts) { const p = base + e; if (existsSync(p) && statSync(p).isFile()) return p }
  console.error('NON RÉSOLU', relative(root, from), spec); return null
}
const globFiles = (from, pat) => {
  const neg = pat.startsWith('!'); const p = neg ? pat.slice(1) : pat
  const full = resolve(dirname(from), p); const dir = dirname(full)
  const rx = new RegExp('^' + full.slice(dir.length + 1).replace(/\./g, '\\.').replace(/\*/g, '[^/]*') + '$')
  return { neg, files: existsSync(dir) ? readdirSync(dir).filter((f) => rx.test(f)).map((f) => join(dir, f)) : [] }
}
const seen = new Set(); const todo = [join(src, 'main.jsx')]
while (todo.length) {
  const f = todo.pop(); if (seen.has(f)) continue; seen.add(f)
  if (f.endsWith('.json')) continue
  const code = readFileSync(f, 'utf-8')
  const specs = [...code.matchAll(/(?:import|export)\s[^'"`;]*?from\s*['"]([^'"]+)['"]/g), ...code.matchAll(/import\s*['"]([^'"]+)['"]/g), ...code.matchAll(/import\(\s*['"]([^'"]+)['"]\s*\)/g)].map((m) => m[1])
  for (const s of specs) { const r = res(f, s); if (r) todo.push(r) }
  for (const m of code.matchAll(/import\.meta\.glob\(\s*(\[[^\]]*\]|'[^']*')/g)) {
    const pats = [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]); let set = new Set()
    for (const p of pats) { const g = globFiles(f, p); g.files.forEach((x) => g.neg ? set.delete(x) : set.add(x)) }
    set.forEach((x) => todo.push(x))
  }
  if (/import\(\s*`/.test(code)) console.error('IMPORT DYNAMIQUE GABARIT', relative(root, f))
}
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p] })
const all = walk(src)
console.log('fichiers src :', all.length, 'atteints :', [...seen].filter((f) => f.startsWith(src)).length)
console.log('non atteints :'); all.filter((f) => !seen.has(f)).forEach((f) => console.log('  ' + relative(root, f)))
```

Aucun « NON RÉSOLU » ni « IMPORT DYNAMIQUE GABARIT » à l'exécution.

## Annexe B — comptage des classes CSS (hors dépôt, `node css.mjs "$PWD"` dans `front/`)

Extrait les sélecteurs de classe de `src/index.css` (commentaires retirés), puis compte les lignes de `src/**/*.{js,jsx}` (hors `src/data/`) et de `index.html` où la classe apparaît comme mot entier (tirets compris), et les `@apply` qui l'utilisent. Résultat : 0 usage pour `badge-civ`, `badge-decouverte`, `badge-evenement`, `badge-personne` (construites par gabarit, § 7), `btn` (4 `@apply`), `confetti` et `hm-reflet` ; au moins 1 usage pour les 32 autres.
