// Sélection pure des vérifications à lancer selon les chemins modifiés (relatifs à la racine du dépôt).
// Ordre de force : complet > e2e > { unit, contenu } > aucun.
// - `complet` l'emporte sur tout (`npm test`).
// - `e2e` (`npm run lint` + `npm run test:e2e`) inclut déjà `content`, `validate` (`data`) et `test-aventure` (`test:unit`) via `prebuild`.
// - `unit` et `contenu` ne s'incluent pas mutuellement (`lint` d'un côté, validateurs de contenu de l'autre) : union sans doublon.
// - Dans le doute (fichier de configuration, service worker, asset public, CI ou chemin inconnu), niveau `complet`.

const COMMANDES_PAR_CATEGORIE = {
  aucun: [],
  contenu: ['npm run data'],
  unit: ['npm run lint', 'npm run test:unit'],
  e2e: ['npm run lint', 'npm run test:e2e'],
  complet: ['npm test'],
}

const DESCRIPTIONS_CATEGORIES = {
  complet: 'configuration, build, service worker, public, CI ou fichier non couvert par une règle ciblée → npm test complet',
  e2e: 'interface, styles ou tests e2e → npm run lint + npm run test:e2e',
  unit: 'logique pure, store ou scripts → npm run lint + npm run test:unit',
  contenu: 'contenu ou fiches de révision → npm run data',
  aucun: 'documentation, backlog ou outillage racine → aucune vérification',
}

const ORDRE_AFFICHAGE = ['complet', 'e2e', 'unit', 'contenu', 'aucun']

const normaliserChemin = (chemin) =>
  String(chemin).trim().replace(/\\/g, '/').replace(/^\.\//, '')

const estDsStore = (chemin) =>
  chemin === '.DS_Store' || chemin.endsWith('/.DS_Store')

/** Nettoie, dédoublonne et trie les sorties de `git diff --name-only` / `git ls-files` en ignorant `.DS_Store`. */
export function filtrerFichiersModifies(sortiesGit = []) {
  const chemins = []
  for (const sortie of sortiesGit) {
    for (const ligne of String(sortie).split('\n')) {
      const chemin = normaliserChemin(ligne)
      if (chemin && !estDsStore(chemin)) chemins.push(chemin)
    }
  }
  return [...new Set(chemins)].sort()
}

/** Analyse les arguments CLI de `test-cible.mjs` (`--dry-run`, `--base <ref>`). Lève une erreur si invalide. */
export function analyserArguments(argv = []) {
  let dryRun = false
  let base = 'main'

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === '--') continue
    if (arg === '--dry-run') {
      dryRun = true
    } else if (arg === '--base') {
      const valeur = argv[i + 1]
      if (!valeur || valeur.startsWith('-')) {
        throw new Error('Option --base : référence git manquante (ex. --base main).')
      }
      base = valeur
      i++
    } else if (arg.startsWith('--base=')) {
      const valeur = arg.slice('--base='.length).trim()
      if (!valeur) {
        throw new Error('Option --base : référence git manquante (ex. --base=main).')
      }
      base = valeur
    } else {
      throw new Error(`Option inconnue : ${arg} (attendu : --dry-run, --base <ref>).`)
    }
  }

  return { dryRun, base }
}

/** Classe un chemin relatif à la racine du dépôt dans sa catégorie de vérification. */
export function classerFichier(chemin) {
  // 1. Documentation, tickets, cadrage agents et outillage racine : aucun impact sur l'application livrée.
  if (
    chemin === '.gitignore' ||
    (!chemin.includes('/') && chemin.endsWith('.md')) ||
    chemin.startsWith('backlog/') ||
    chemin.startsWith('docs/') ||
    chemin.startsWith('.claude/') ||
    chemin.startsWith('.agents/') ||
    chemin.startsWith('scripts/')
  ) {
    return 'aucun'
  }

  // 2. Contenu JSON et fiches de révision : compilation du contenu + validateurs + tests unitaires.
  if (
    chemin.startsWith('front/content/') ||
    chemin.startsWith('front/src/data/revision/')
  ) {
    return 'contenu'
  }

  // 3. Logique pure, store zustand et scripts front : lint + tests unitaires.
  if (
    chemin.startsWith('front/src/lib/') ||
    chemin.startsWith('front/src/store/') ||
    chemin.startsWith('front/scripts/')
  ) {
    return 'unit'
  }

  // 4. Composants, pages, hooks, styles globaux, points d'entrée HTML/React et tests Playwright : lint + e2e.
  if (
    chemin.startsWith('front/src/components/') ||
    chemin.startsWith('front/src/pages/') ||
    chemin.startsWith('front/src/hooks/') ||
    chemin.startsWith('front/tests/e2e/') ||
    chemin === 'front/src/index.css' ||
    chemin === 'front/src/App.jsx' ||
    chemin === 'front/src/main.jsx' ||
    chemin === 'front/index.html'
  ) {
    return 'e2e'
  }

  // 5. Tout autre fichier (package.json, configs Vite/ESLint/Playwright/Tailwind, service worker, public, CI ou inconnu).
  return 'complet'
}

const resumerFichiers = (liste) =>
  liste.length <= 4 ? liste.join(', ') : `${liste.slice(0, 3).join(', ')} (+${liste.length - 3} autres)`

/**
 * Détermine le niveau de vérification, la liste ordonnée des commandes (à lancer depuis `front/`)
 * et les raisons explicatives pour une liste de fichiers modifiés relatifs à la racine du dépôt.
 */
export function choisirVerifications(fichiers = []) {
  if (!Array.isArray(fichiers) || fichiers.length === 0) {
    return { niveau: 'aucun', commandes: [], raisons: [] }
  }

  const uniques = [...new Set(fichiers.map(normaliserChemin).filter(Boolean))]
  if (uniques.length === 0) {
    return { niveau: 'aucun', commandes: [], raisons: [] }
  }

  const groupes = { complet: [], e2e: [], unit: [], contenu: [], aucun: [] }
  for (const chemin of uniques) {
    groupes[classerFichier(chemin)].push(chemin)
  }

  const raisons = ORDRE_AFFICHAGE
    .filter((cat) => groupes[cat].length > 0)
    .map((cat) => `${resumerFichiers(groupes[cat])} : ${DESCRIPTIONS_CATEGORIES[cat]}`)

  if (groupes.complet.length > 0) {
    return { niveau: 'complet', commandes: [...COMMANDES_PAR_CATEGORIE.complet], raisons }
  }

  if (groupes.e2e.length > 0) {
    return { niveau: 'e2e', commandes: [...COMMANDES_PAR_CATEGORIE.e2e], raisons }
  }

  const actives = ['unit', 'contenu'].filter((cat) => groupes[cat].length > 0)
  if (actives.length === 0) {
    return { niveau: 'aucun', commandes: [], raisons }
  }

  const niveau = actives.join('+')
  const commandes = [...new Set(actives.flatMap((cat) => COMMANDES_PAR_CATEGORIE[cat]))]
  return { niveau, commandes, raisons }
}
