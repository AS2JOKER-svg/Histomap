/**
 * Parcours principaux de HistoMap, de bout en bout sur l'app compilée (ticket 002). Lancer : `npm run test:e2e`
 * (construit l'app puis lance les tests, voir playwright.config.js). Chaque test part d'un contexte neuf
 * (localStorage vide) et vérifie qu'aucune erreur de console ni exception de page n'a eu lieu.
 * Sélecteurs par rôle et nom accessible, sans data-testid (l'app n'est pas modifiée pour les tests).
 */
import { test as base, expect } from '@playwright/test'

/** Relève dans `erreurs` les erreurs de console, les exceptions et les requêtes qui quittent l'app, sur `page`. */
function surveiller(page, erreurs) {
  page.on('console', (msg) => {
    if (msg.type() === 'error') erreurs.push(`console : ${msg.text()}`)
  })
  page.on('pageerror', (err) => erreurs.push(`pageerror : ${err.message}`))
  // Aucune requête ne doit quitter l'app (polices comprises) : tout est servi par le serveur local.
  page.on('request', (req) => {
    const url = new URL(req.url())
    if ((url.protocol === 'http:' || url.protocol === 'https:') && url.hostname !== 'localhost') erreurs.push(`requête externe : ${req.url()}`)
  })
}

/** Erreurs de console et exceptions de page, relevées pendant tout le test puis vérifiées à la fin. */
const test = base.extend({
  erreurs: [
    async ({ page }, use) => {
      const erreurs = []
      surveiller(page, erreurs)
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
  // apostrophe droite ou typographique, selon le texte du bouton
  const valider = question.getByRole('button', { name: /^Valider l['’]ordre$/ })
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
  await expect(page.getByRole('button', { name: 'Continuer', exact: true })).toBeDisabled()
  await premierFil.tap()
  await expect(premierFil).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'Continuer', exact: true }).tap()

  await expect(page.getByRole('heading', { name: 'Toumaï' })).toBeVisible()
  await expect(page.getByText('Carte 1 sur 2')).toBeVisible()
  await page.getByRole('button', { name: 'Suivant', exact: true }).tap()
  await expect(page.getByRole('heading', { name: 'Lucy' })).toBeVisible()
  await page.getByRole('button', { name: 'À toi de jouer', exact: true }).tap()

  for (const numero of [1, 2]) await repondre(page, numero)

  await page.getByRole('button', { name: 'Entrer dans l’Aventure' }).tap()
  await expect(page).toHaveURL(/#\/$/)
  await expect(page.getByRole('link', { name: /^Jouer : / })).toBeVisible()
})

/**
 * Ticket 124 : une salle dont la seule erreur est un id disparu du chapitre ne doit pas ouvrir de séance
 * vide : retour à Profil › À revoir, message vide, erreur retirée du stockage sans XP ni jour compté.
 */
async function aRevoirQuestionDisparue(page) {
  const avant = await page.evaluate(() => {
    const p = JSON.parse(localStorage.getItem('histomap_progress'))
    p.state.quizzes['hominides-est'] = { attempts: 1, best: 0, failed: ['carte-chronologie-annee--400'], asked: [], history: [], current: null, lastAt: Date.now() }
    localStorage.setItem('histomap_progress', JSON.stringify(p))
    return { xp: p.state.aventure.xp, aRevoirJour: p.state.aventure.aRevoirJour }
  })
  await page.reload()
  await page.goto('#/aventure/a-revoir/hominides-est')
  await expect(page).toHaveURL(/#\/profil\/a-revoir$/)
  await expect(page.getByText('Rien à revoir pour l’instant.')).toBeVisible()
  const apres = await page.evaluate(() => {
    const p = JSON.parse(localStorage.getItem('histomap_progress'))
    return { failed: p.state.quizzes['hominides-est']?.failed, xp: p.state.aventure.xp, aRevoirJour: p.state.aventure.aRevoirJour }
  })
  expect(apres).toEqual({ failed: [], xp: avant.xp, aRevoirJour: avant.aRevoirJour })
}

/**
 * Ticket 101 : séance « À revoir » d'une seule question (id stable, ordre des options fixe d'un chargement à
 * l'autre). On essaie les options jusqu'à une erreur, sur un petit écran : la bonne réponse (la 3e) doit rester
 * entièrement visible au-dessus de la correction. Puis : « Revoir la carte » au clavier, sans que Entrée
 * ni Échap ne fassent avancer la question.
 */
async function revoirLaCarteAuClavier(page) {
  await page.evaluate(() => {
    const p = JSON.parse(localStorage.getItem('histomap_progress'))
    p.state.quizzes['hominides-est'] = { attempts: 1, best: 0, failed: ['hand-lucy-pays'], asked: [], history: [], current: null, lastAt: Date.now() }
    localStorage.setItem('histomap_progress', JSON.stringify(p))
  })
  // petit écran : sans défilement, la correction recouvrirait la bonne réponse
  await page.setViewportSize({ width: 360, height: 520 })
  // l'app relit la progression au rechargement
  await page.reload()
  await page.goto('#/aventure/a-revoir/hominides-est')

  const question = page.getByRole('group', { name: 'Question 1', exact: true })
  const suivant = page.getByRole('button', { name: 'Voir mon résultat' })
  const revoir = page.getByRole('button', { name: 'Revoir la carte' })
  for (let i = 0; i < 4; i++) {
    if (i > 0) await page.reload()
    await expect(question).toBeVisible()
    await expect(async () => {
      await question.getByRole('listitem').getByRole('button').nth(i).tap()
      await expect(suivant).toBeVisible({ timeout: 1_000 })
    }).toPass({ timeout: 10_000 })
    if (await revoir.isVisible()) break
  }
  await expect(question.getByRole('button', { name: 'En Éthiopie' })).toBeInViewport({ ratio: 0.99 })
  await page.setViewportSize({ width: 390, height: 844 })

  const feuille = page.getByRole('dialog', { name: 'Revoir la carte' })
  const fermer = feuille.getByRole('button', { name: 'Fermer' })
  for (const touche of ['Enter', 'Escape']) {
    await revoir.focus()
    await page.keyboard.press('Enter')
    await expect(feuille.getByRole('heading', { name: 'Lucy' })).toBeVisible()
    await expect(fermer).toBeFocused()
    // Tab et Maj+Tab ne mènent jamais à la page derrière (`body` = passage par la barre du navigateur)
    for (const tab of [...Array(8).fill('Tab'), ...Array(8).fill('Shift+Tab')]) {
      await page.keyboard.press(tab)
      expect(await feuille.evaluate((el) => el.ownerDocument.activeElement === el.ownerDocument.body || el.contains(el.ownerDocument.activeElement)), `${tab} reste dans la feuille`).toBe(true)
    }
    await fermer.focus()
    await page.keyboard.press(touche)
    await expect(feuille).toBeHidden()
    await expect(revoir).toBeFocused()
    await expect(suivant).toBeVisible()
  }
  await suivant.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByText('Séance terminée')).toBeVisible()
}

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

  await aRevoirQuestionDisparue(page)
  await revoirLaCarteAuClavier(page)
})

/**
 * Ticket 120 : sur petit téléphone, après « Question suivante » du quiz express, « Question 2 / 3 » et tout
 * l'énoncé restent entre l'en-tête et la barre d'onglets. On mesure une fois la page immobile.
 */
async function quizExpressSurPetitEcran(page) {
  await page.setViewportSize({ width: 360, height: 640 })
  await page.goto('#/fiche/attila')
  await page.getByRole('button', { name: 'Me tester' }).tap()
  await repondre(page, 1)

  const question = page.getByRole('group', { name: 'Question 2', exact: true })
  const numero = question.getByText('Question 2 / 3')
  const enonce = question.getByRole('heading')
  await expect(enonce).toBeVisible()
  // immobile = même position sur 30 images d'affilée (fin du défilement et de l'animation d'arrivée)
  await enonce.evaluate(
    (el) =>
      new Promise((resolve) => {
        let avant = null
        let stables = 0
        const image = () => {
          const haut = el.getBoundingClientRect().top
          stables = haut === avant ? stables + 1 : 0
          avant = haut
          if (stables >= 30) resolve()
          else el.ownerDocument.defaultView.requestAnimationFrame(image)
        }
        image()
      })
  )
  const entete = await page.locator('header').first().boundingBox()
  const onglets = await page.locator('nav').filter({ has: page.getByRole('link', { name: 'Profil', exact: true }) }).filter({ visible: true }).boundingBox()
  for (const [nom, el] of [['« Question 2 / 3 »', numero], ['l’énoncé', enonce]]) {
    const r = await el.boundingBox()
    expect(r.y, `${nom} sous l’en-tête`).toBeGreaterThanOrEqual(entete.y + entete.height - 1)
    expect(r.y + r.height, `${nom} au-dessus de la barre d’onglets`).toBeLessThanOrEqual(onglets.y + 1)
  }
}

test('Atlas : la fiche de Carthage et ses 6 onglets', async ({ page }) => {
  await page.goto('#/frise/antiquite/carthage')
  await expect(page.getByRole('heading', { level: 1, name: 'Carthage' })).toBeVisible()
  for (const onglet of ['Résumé', 'Histoire', 'Dirigeants', 'Société', 'Guerres', 'Carte']) {
    await expect(page.getByRole('tab', { name: onglet, exact: true })).toBeVisible()
  }

  // ticket 111 : la croix de l'aperçu reçoit le toucher (frise et carte)
  for (const adresse of ['#/frise/antiquite?civ=carthage', '#/carte?annee=-323&civ=carthage']) {
    await page.goto(adresse)
    const apercu = page.getByRole('dialog', { name: 'Aperçu : Carthage' })
    await apercu.getByRole('button', { name: 'Fermer l\'aperçu' }).tap()
    await expect(apercu).toBeHidden()
  }

  // ticket 607 : carte plein écran sur téléphone, curseur d'année toujours visible au-dessus de la barre d'onglets et tiroir
  const curseur = page.getByRole('slider', { name: 'Année de la carte' })
  const lecture = page.getByRole('button', { name: 'Faire défiler le temps' })
  const precedente = page.getByRole('button', { name: 'Carte précédente' })
  const suivante = page.getByRole('button', { name: 'Carte suivante' })
  const carte = page.getByRole('img', { name: /^Carte du monde en / })

  await page.goto('#/carte?annee=1279')
  await expect(carte).toBeVisible()
  for (const ctrl of [curseur, lecture, precedente, suivante]) {
    await expect(ctrl).toBeInViewport({ ratio: 0.99 })
  }
  const mesures = await carte.evaluate((svgEl) => {
    const doc = svgEl.ownerDocument
    const win = doc.defaultView
    const sl = doc.querySelector('input.map-range').getBoundingClientRect()
    const svg = svgEl.getBoundingClientRect()
    const navs = [...doc.querySelectorAll('nav')].filter((n) => win.getComputedStyle(n).position === 'fixed' && win.getComputedStyle(n).display !== 'none')
    const hautBarre = navs.length ? Math.min(...navs.map((n) => n.getBoundingClientRect().top)) : win.innerHeight
    return {
      scrollHeight: doc.documentElement.scrollHeight,
      innerHeight: win.innerHeight,
      hauteurCarte: Math.round(svg.height),
      hauteurCurseur: Math.round(sl.height),
      basCurseur: sl.bottom,
      hautBarre,
    }
  })
  expect(mesures.scrollHeight).toBeLessThanOrEqual(mesures.innerHeight + 1)
  expect(mesures.hauteurCarte).toBeGreaterThanOrEqual(480)
  expect(mesures.hauteurCurseur).toBeGreaterThanOrEqual(44)
  expect(mesures.basCurseur).toBeLessThanOrEqual(mesures.hautBarre)

  const boutonTiroir = page.getByRole('button', { name: /^Civilisations · \d+$/ })
  await boutonTiroir.focus()
  await page.keyboard.press('Enter')
  const tiroir = page.getByRole('dialog', { name: /civilisations? HistoMap$/ })
  await expect(tiroir).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(tiroir).toBeHidden()
  await expect(boutonTiroir).toBeFocused()

  // en paysage : année lisible à côté du bouton du tiroir, fiche d'un conflit entre l'en-tête et le curseur
  await page.setViewportSize({ width: 667, height: 375 })
  const annee = page.locator('p').filter({ hasText: /^1279$/ })
  for (const el of [annee, boutonTiroir, curseur]) await expect(el).toBeInViewport({ ratio: 0.99 })
  const [a, b] = [await annee.boundingBox(), await boutonTiroir.boundingBox()]
  expect(a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y, 'l’année et le bouton « Civilisations » ne se recouvrent pas').toBe(true)

  await carte.locator('circle.cursor-pointer').first().dispatchEvent('click')
  const fiche = page.getByRole('dialog').filter({ hasText: 'Conflit ·' })
  await expect(fiche).toBeVisible()
  await carte.evaluate((el) => el.ownerDocument.defaultView.scrollTo(0, 9999))
  const [f, entete, c] = [await fiche.boundingBox(), await page.locator('header').first().boundingBox(), await curseur.boundingBox()]
  expect(f.y).toBeGreaterThanOrEqual(entete.y + entete.height)
  expect(f.y + f.height).toBeLessThanOrEqual(c.y)
  await fiche.getByRole('button', { name: 'Fermer' }).tap()
  await expect(fiche).toBeHidden()

  await quizExpressSurPetitEcran(page)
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

/** Les chiffres du Profil qui doivent voyager avec le lien de reprise : niveau, salles, étoiles, « À revoir ». */
async function chiffresProfil(page) {
  await expect(page.getByRole('link', { name: /^Continuer sur un autre appareil/ })).toBeVisible()
  return {
    niveau: await page.getByText(/^Niveau \d+$/).textContent(),
    salles: await page.getByText(/^salles? découvertes?$/).locator('..').textContent(),
    etoiles: await page.getByText(/^\d+ ★$/).textContent(),
    aRevoir: await page.getByRole('link', { name: /^À revoir/ }).textContent(),
  }
}

test('continuer sur un autre appareil : le lien du téléphone ouvre la même progression sur un ordinateur vide', async ({ page, browser, erreurs }) => {
  // Téléphone : un joueur qui a avancé (progression v5 préparée : 1re salle découverte, 2 étoiles, 450 XP, erreurs à revoir)
  await passerBienvenue(page)
  const salle = (await page.getByRole('link', { name: /^Jouer : / }).getAttribute('href')).match(/salle\/([^/]+)\//)[1]
  await page.evaluate((salle) => {
    const p = JSON.parse(localStorage.getItem('histomap_progress'))
    p.state.aventure.salles[salle] = { decouverte: true, approfondi: false, etoiles: 2, essais: 1, enCours: null }
    p.state.aventure.xp = 450
    p.state.chapters[salle] = { rounds: 1, toReview: ['carte-a', 'carte-b'], current: null, finishedAt: Date.now() }
    p.state.quizzes[salle] = { attempts: 1, best: 8, failed: ['question-a'], asked: [], history: [], current: null, lastAt: Date.now() }
    localStorage.setItem('histomap_progress', JSON.stringify(p))
  }, salle)
  await page.reload()
  await page.goto('#/profil')
  const telephone = await chiffresProfil(page)
  expect(telephone.salles).toContain('1')
  expect(telephone.etoiles).toBe('2 ★')
  expect(telephone.aRevoir).toContain('2 cartes et 1 question')

  // Le lien : la copie est refusée ici (presse-papiers indisponible), il s'affiche alors dans un champ
  await page.getByRole('link', { name: /^Continuer sur un autre appareil/ }).tap()
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: () => Promise.reject(new Error('refus')) } }))
  await page.getByRole('button', { name: 'Copier le lien' }).tap()
  const lien = await page.getByLabel('Ton lien : sélectionne-le, puis copie-le').inputValue()
  expect(lien).toMatch(/#\/reprendre\?c=[\w-]+$/)

  // Ordinateur : un second contexte vide (autre localStorage), en 1440 × 900, qui n'est jamais passé par la bienvenue
  const ordinateur = await browser.newContext({ baseURL: test.info().project.use.baseURL, locale: 'fr-FR', viewport: { width: 1440, height: 900 }, isMobile: false, hasTouch: false })
  const pc = await ordinateur.newPage()
  surveiller(pc, erreurs)
  await pc.goto(lien)
  await expect(pc.getByRole('heading', { name: 'On garde le meilleur des deux : rien n’est perdu.' })).toBeVisible()
  await expect(pc.getByRole('row', { name: /^Après la reprise/ }).getByRole('cell')).toHaveText(['1', /^2/, telephone.niveau.replace('Niveau ', '')])
  expect(await pc.evaluate(() => localStorage.getItem('histomap_progress')), 'rien d’enregistré avant l’accord').toBeNull()

  await pc.getByRole('button', { name: 'Continuer avec cette progression' }).click()
  await expect(pc.getByRole('status').filter({ hasText: 'C’est bon, tu peux continuer' })).toBeVisible()
  await expect(pc).toHaveURL(/#\/reprendre$/)

  await pc.getByRole('link', { name: 'Profil', exact: true }).click()
  expect(await chiffresProfil(pc)).toEqual(telephone)
  await ordinateur.close()
})
