/**
 * Tests de bout en bout (ticket 002) : `npm run test:e2e` (dans front/), sur l'app COMPILÉE.
 * - `npm run test:e2e` construit l'app (`npm run build`) puis lance les tests ; le serveur ci-dessous sert
 *   front/dist/ avec `vite preview`.
 * - Navigateur, par défaut : Google Chrome installé sur la machine (`channel: 'chrome'`), rien à télécharger.
 * - `PW_CHROMIUM=1 npm run test:e2e` : le Chromium fourni par Playwright à la place (utilisé par le déploiement
 *   GitHub, `.github/workflows/deploy.yml` ; en local, à installer une fois avec `npx playwright install chromium`).
 * - Téléphone 390 × 844 (tactile, mobile), en français. Un seul projet ; chaque test part d'un contexte neuf,
 *   donc d'un localStorage vide (nouveau joueur).
 */
import { defineConfig } from '@playwright/test'

const PORT = 4173

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: true,
  retries: 0,
  reporter: [['list']],
  timeout: 30_000,
  expect: { timeout: 10_000 },
  use: {
    baseURL: `http://localhost:${PORT}/Histomap/`,
    locale: 'fr-FR',
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 3,
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: process.env.PW_CHROMIUM === '1' ? {} : { channel: 'chrome' },
    },
  ],
  webServer: {
    command: `npx vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}/Histomap/`,
    reuseExistingServer: false,
    timeout: 60_000,
  },
})
