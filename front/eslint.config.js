/**
 * Lint du code (ticket 001) : `npm run lint` (ESLint 9, configuration « flat »).
 * - src/ : code de l'application (navigateur, React 18, JSX runtime automatique).
 * - sw/sw.js : modèle du service worker (script classique, sans modules) ; vite.config.js y remplace __PRECACHE__
 *   et y recopie src/lib/rappels.js (scripts/lib/service-worker.mjs) : ces noms sont donc déclarés ici comme globales.
 * - scripts/ et *.config.js : outils Node.
 * - tests/ : tests de bout en bout Playwright (ticket 002), exécutés par Node (le code passé à page.evaluate,
 *   lui, tourne dans la page : ses globales du navigateur, non déclarées ici, se lisent par `globalThis`).
 * Contenu généré (src/data/ hors chapitres de révision), build, cartes GPL, maquettes et rapports : ignorés.
 */
import { readFileSync } from 'node:fs'
import js from '@eslint/js'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import globals from 'globals'

/** Noms exportés par src/lib/rappels.js, recopiés tels quels dans le service worker au build. */
const nomsRappels = Object.fromEntries(
  [...readFileSync(new URL('./src/lib/rappels.js', import.meta.url), 'utf-8')
    .matchAll(/^export\s+(?:async\s+)?(?:function|const|let|class)\s+([A-Za-z_$][\w$]*)/gm)]
    .map(([, nom]) => [nom, 'readonly'])
)

export default [
  {
    ignores: [
      'dist/',
      'node_modules/',
      'public/map/',
      'maquettes/',
      'reports/',
      // src/data/ est généré (scripts/build-content.mjs), sauf les chapitres src/data/revision/<id>.js, qui sont de la source.
      'src/data/*',
      '!src/data/revision/',
      'src/data/revision/*',
      '!src/data/revision/*.js',
      'src/data/revision/index.js', // généré (scripts/build-revision-index.mjs)
    ],
  },

  js.configs.recommended,
  {
    rules: {
      // Omettre une clé par déstructuration (`({ cle: _, ...reste }) => reste`) est un idiome, pas une variable oubliée.
      'no-unused-vars': ['error', { ignoreRestSiblings: true }],
      // Les espaces insécables de la typographie française sont voulus dans les textes, y compris dans les
      // expressions régulières qui les reconnaissent (src/lib/questionsCartes.js) ; ailleurs dans le code : erreur.
      'no-irregular-whitespace': ['error', { skipStrings: true, skipRegExps: true }],
    },
  },

  // Application (navigateur, React)
  {
    files: ['src/**/*.{js,jsx}'],
    ...react.configs.flat.recommended,
    languageOptions: {
      ...react.configs.flat.recommended.languageOptions,
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser },
    },
    settings: { react: { version: '18.2' } },
    rules: {
      ...react.configs.flat.recommended.rules,
      // Le projet ne déclare pas de PropTypes (paquet prop-types absent, pas de TypeScript) : la règle signalerait
      // chaque prop de chaque composant (1 274 messages) et noierait les avertissements utiles.
      'react/prop-types': 'off',
      // Stylistique : une apostrophe dans le texte JSX s'affiche correctement.
      'react/no-unescaped-entities': 'warn',
    },
  },
  {
    files: ['src/**/*.{js,jsx}'],
    ...react.configs.flat['jsx-runtime'],
  },
  {
    files: ['src/**/*.{js,jsx}'],
    plugins: { 'react-hooks': reactHooks },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
    },
  },

  // Service worker (script classique)
  {
    files: ['sw/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'script',
      globals: { ...globals.serviceworker, ...nomsRappels, __PRECACHE__: 'readonly' },
    },
  },

  // Outils Node : scripts de contenu, fichiers de configuration (dont playwright.config.js) et tests Playwright
  {
    files: ['scripts/**/*.{js,mjs}', '*.config.js', 'tests/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.node },
    },
  },
]
