/**
 * Tests de bout en bout (ticket 002, mis à jour ticket 017) : `npm run test:e2e` (dans front/), sur l'app COMPILÉE.
 * - `npm run test:e2e` construit l'app (`npm run build`) puis lance les tests ; le serveur ci-dessous sert
 *   front/dist/ avec `vite preview` sur un port libre choisi à chaque lancement (`E2E_PORT` pour le forcer).
 * - Délais allongés pour une machine chargée (ticket 017 : 60 s par test, 15 s par assertion, 120 s pour le serveur) ;
 *   pas de nouvel essai (`retries: 0`) pour ne pas masquer les vrais problèmes.
 * - Navigateur, par défaut : Google Chrome installé sur la machine (`channel: 'chrome'`), rien à télécharger.
 * - `PW_CHROMIUM=1 npm run test:e2e` : le Chromium fourni par Playwright à la place (utilisé par le déploiement
 *   GitHub, `.github/workflows/deploy.yml` ; en local, à installer une fois avec `npx playwright install chromium`).
 * - Téléphone 390 × 844 (tactile, mobile), en français. Un seul projet ; chaque test part d'un contexte neuf,
 *   donc d'un localStorage vide (nouveau joueur).
 */
import { createServer } from 'node:net'
import { defineConfig } from '@playwright/test'

function portLibre() {
  return new Promise((resolve, reject) => {
    const serveur = createServer()
    serveur.on('error', reject)
    serveur.listen(0, () => {
      const adresse = serveur.address()
      if (!adresse || typeof adresse === 'string') {
        serveur.close(() => reject(new Error('Impossible de déterminer un port libre')))
        return
      }
      const { port } = adresse
      serveur.close((err) => (err ? reject(err) : resolve(port)))
    })
  })
}

// Le processus principal choisit un port libre et l'écrit dans process.env.E2E_PORT
// pour que chaque worker Playwright (qui réévalue ce fichier) réutilise le même port.
const PORT = Number(process.env.E2E_PORT) || (await portLibre())
process.env.E2E_PORT = String(PORT)

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: true,
  retries: 0,
  reporter: [['list']],
  timeout: 60_000,
  expect: { timeout: 15_000 },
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
    timeout: 120_000,
  },
})
