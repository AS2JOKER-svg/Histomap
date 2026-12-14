/**
 * Parcours principaux de HistoMap, de bout en bout sur l'app compilée (ticket 002). Lancer : `npm run test:e2e`
 * (construit l'app puis lance les tests, voir playwright.config.js). Chaque test part d'un contexte neuf
 * (localStorage vide) et vérifie qu'aucune erreur de console ni exception de page n'a eu lieu.
 * Sélecteurs par rôle et nom accessible, sans data-testid (l'app n'est pas modifiée pour les tests).
 */
import { test as base, expect } from '@playwright/test'

/** Erreurs de console et exceptions de page, relevées pendant tout le test puis vérifiées à la fin. */
const test = base.extend({
  erreurs: [
    async ({ page }, use) => {
      const erreurs = []
      page.on('console', (msg) => {
        if (msg.type() === 'error') erreurs.push(`console : ${msg.text()}`)
      })
      page.on('pageerror', (err) => erreurs.push(`pageerror : ${err.message}`))
      // Aucune requête ne doit quitter l'app (polices comprises) : tout est servi par le serveur local.
      page.on('request', (req) => {
        const url = new URL(req.url())
        if ((url.protocol === 'http:' || url.protocol === 'https:') && url.hostname !== 'localhost') erreurs.push(`requête externe : ${req.url()}`)
      })
      await use(erreurs)
      expect(erreurs, 'aucune erreur de console ni de page').toEqual([])
    },
    { auto: true },
  ],
})

/**
 * Répond à la question n° `numero` (1, 2, 3…) affichée par QuestionView, quel que soit son type, puis passe à la
 * suivante. La réponse importe peu (le parcours, pas le score, est testé). QuestionView ignore toute réponse
 * dans ses 300 premières ms (verrou anti double toucher) : on retouche jusqu'à voir la correction.
 */
async function repondre(page, numero) {
  const question = page.getByRole('group', { name: `Question ${numero}`, exact: true })
  await expect(question).toBeVisible()
  const suivant = page.getByRole('button', { name: /^(Question suivante|Voir mon résultat)/ })
  const valider = question.getByRole('button', { name: 'Valider l’ordre' })
  await expect(async () => {
    if (await valider.isVisible()) {
      // Remettre dans l'ordre : toucher chaque élément une fois, puis valider
      const elements = question.getByRole('listitem').getByRole('button')
      for (let i = 0; i < (await elements.count()); i++) await elements.nth(i).tap()
      await valider.tap()
    } else {
      const vrai = question.getByRole('button', { name: 'Vrai', exact: true })
      await ((await vrai.isVisible()) ? vrai : question.getByRole('listitem').getByRole('button').first()).tap()
    }
    await expect(suivant).toBeVisible({ timeout: 1_000 })
  }).toPass({ timeout: 10_000 })
  await suivant.tap()
}

/** Nouveau joueur qui passe la bienvenue : il arrive sur la carte du parcours. */
async function passerBienvenue(page) {
  await page.goto('#/bienvenue')
  await page.getByRole('button', { name: 'Passer', exact: true }).tap()
  await expect(page).toHaveURL(/#\/$/)
  await expect(page.getByRole('link', { name: /^Jouer : / })).toBeVisible()
}

test('premier lancement : bienvenue, fil rouge, 2 cartes, 2 questions, puis la carte du parcours', async ({ page }) => {
  await page.goto('#/bienvenue')
  await page.getByRole('button', { name: 'Commencer', exact: true }).tap()

  const fils = page.getByRole('group', { name: 'Fils rouges' })
  const premierFil = fils.getByRole('button').first()
  await premierFil.tap()
  await expect(premierFil).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'Continuer', exact: true }).tap()

  await expect(page.getByRole('heading', { name: 'Toumaï' })).toBeVisible()
  await page.getByRole('button', { name: 'Suivant', exact: true }).tap()
  await expect(page.getByRole('heading', { name: 'Lucy' })).toBeVisible()
  await page.getByRole('button', { name: 'À toi de jouer', exact: true }).tap()

  for (const numero of [1, 2]) await repondre(page, numero)

  await page.getByRole('button', { name: 'Entrer dans l’Aventure' }).tap()
  await expect(page).toHaveURL(/#\/$/)
  await expect(page.getByRole('link', { name: /^Jouer : / })).toBeVisible()
})

test('une salle : « Jouer », « Commencer », puis « Compris » sur 3 cartes fait avancer la progression', async ({ page }) => {
  await passerBienvenue(page)
  await page.getByRole('link', { name: /^Jouer : / }).tap()
  await expect(page).toHaveURL(/#\/aventure\/salle\//)

  await page.getByRole('button', { name: 'Commencer' }).tap()
  // Le titre de la barre du haut suit la carte lue : « <salle> · <étape> · carte N / total »
  const titre = page.getByText(/ · carte \d+ \/ \d+$/)
  await expect(titre).toHaveText(/ · carte 2 \/ \d+$/)
  const total = Number((await titre.textContent()).match(/\/ (\d+)$/)[1])

  for (const carte of [3, 4, 5]) {
    await page.getByRole('button', { name: 'Compris', exact: true }).tap()
    await expect(titre).toHaveText(new RegExp(` · carte ${carte} / ${total}$`))
  }
})

test('Atlas : la fiche de Carthage et ses 6 onglets', async ({ page }) => {
  await page.goto('#/frise/antiquite/carthage')
  await expect(page.getByRole('heading', { level: 1, name: 'Carthage' })).toBeVisible()
  for (const onglet of ['Résumé', 'Histoire', 'Dirigeants', 'Société', 'Guerres', 'Carte']) {
    await expect(page.getByRole('tab', { name: onglet, exact: true })).toBeVisible()
  }
})

test('Guerres : le dossier de la Seconde Guerre mondiale et son bouton « Lecture »', async ({ page }) => {
  await page.goto('#/guerres/seconde-guerre-mondiale')
  await expect(page.getByRole('heading', { level: 1, name: 'Seconde Guerre mondiale' })).toBeVisible()
  // Nom accessible (aria-label) « Lancer la lecture des phases », texte affiché « Lecture »
  const lecture = page.getByRole('button', { name: 'Lancer la lecture des phases' })
  await expect(lecture).toBeVisible()
  await expect(lecture).toHaveText('Lecture')
})

test('anciens liens : #/reviser et #/aventure/mondes mènent à l’Aventure', async ({ page }) => {
  await passerBienvenue(page)
  for (const lien of ['#/reviser', '#/aventure/mondes']) {
    await page.goto(lien)
    await expect(page).toHaveURL(/#\/$/)
    await expect(page.getByRole('heading', { name: 'Aventure : la carte du parcours' })).toBeAttached()
    await expect(page.getByRole('link', { name: /^Jouer : / })).toBeVisible()
  }
})
