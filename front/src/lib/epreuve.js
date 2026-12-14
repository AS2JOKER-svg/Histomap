/**
 * epreuve.js — Questions d'une salle sur les cartes vues, et composition de l'Épreuve (V3.1, sprint 29)
 * ======================================================================================================
 * Décision 8 : toute question porte sur une carte déjà vue.
 *   - Épreuve d'une salle du tronc (12 questions) : cartes de Découvrir, + celles d'Approfondir s'il est fait ;
 *   - mini-épreuve d'une annexe (8 questions) : cartes de la séance (Découvrir) ;
 *   - défis, quiz infini, « À revoir » : cartes de Découvrir et d'Approfondir.
 * Réservoir = questions rédigées dont toutes les cartes (champ `carte`) sont vues, puis questions générées
 * depuis ces cartes (lib/questionsCartes.js). Une question « hors cartes » (`carte: null`) n'est jamais posée.
 * Épreuve sans doublon (ticket 106) : au plus une question d'ordre, et un fait daté (carte, année) jamais
 * demandé deux fois (voir `incompatibles`).
 *
 * Module pur, sans données : utilisé par l'app (lib/quiz.js) et par les scripts (tests, simulation).
 */
import { rng, shuffle } from './random.js'
import { PREFIXE, cartesDe, questionsDesCartes } from './questionsCartes.js'
import { formatYear } from './time.js'

/** Ids des cartes des niveaux donnés (1 = Découvrir, 2 = Approfondir). */
export const cartesVues = (cartes = [], niveaux = [1]) => new Set(cartes.filter((c) => niveaux.includes(c.tier)).map((c) => c.id))

/**
 * Réservoir de questions d'une salle.
 *   chapitre  : chapitre rédigé ({ cards, quiz }, src/data/revision/<id>.js)
 *   niveaux   : [1] ou [1, 2]
 *   personnes : leurres de « Qui est-ce ? » (lib/questionsCartes.js → leurresPersonnes)
 * Les questions rédigées prennent l'id « hand-<id> » (mémorisé dans la progression) ; les générées gardent
 * le leur (« carte-<carte>-… »). Les questions générées le sont depuis TOUTES les cartes du chapitre
 * (leurres et ids identiques à ceux du validateur), puis filtrées sur les cartes vues.
 */
export function reservoirSalle(chapitre, { niveaux = [1], personnes = [] } = {}) {
  const cartes = chapitre?.cards ?? []
  const vues = cartesVues(cartes, niveaux)
  const lisible = (ids) => !!ids && ids.length > 0 && ids.every((id) => vues.has(id))
  const redigees = (chapitre?.quiz ?? []).filter((q) => lisible(cartesDe(q))).map((q) => ({ ...q, id: `hand-${q.id}` }))
  const generees = questionsDesCartes(cartes, { personnes }).filter((q) => vues.has(q.carte))
  return [...redigees, ...generees]
}

/**
 * Tire au plus une question par carte montrée, dans l'ordre de `cartes` (ids de cartes) :
 * pour chaque carte, parmi les questions de `reservoir` non encore choisies qui portent sur cette carte
 * et uniquement sur des cartes de `cartes`, privilégie les questions rédigées (`hand-…`) avant les générées.
 */
export function questionsSurCartes(reservoir, cartes, alea) {
  const vues = new Set(cartes)
  const pris = new Set()
  const choisies = []
  for (const c of cartes) {
    const liees = (reservoir ?? []).filter((q) => {
      if (pris.has(q.id)) return false
      const ids = cartesDe(q)
      return !!ids && ids.includes(c) && ids.every((id) => vues.has(id))
    })
    if (!liees.length) continue
    const redigees = liees.filter((q) => q.id.startsWith('hand-'))
    const retenue = shuffle(redigees.length ? redigees : liees, alea)[0]
    pris.add(retenue.id)
    choisies.push(retenue)
  }
  return choisies
}

/** Part des questions rédigées à la main dans une épreuve (comme avant : 14 sur 20). */
export const PART_REDIGEE = 0.7

// ── Doublons : un fait daté une seule fois, une seule question d'ordre (ticket 106) ─────────────
const sansEspacesDansNombres = (t) => String(t ?? '').replace(/(\d)[\s\u00a0\u202f]+(?=\d)/g, '$1')

/** Année d'un texte formaté par formatYear (« 1938 », « 3 000 av. J.-C. »), sinon null. */
function anneeFormatee(texte) {
  const m = /^(\d[\d\s\u00a0\u202f]*?)( av\. J\.-C\.)?$/.exec(String(texte ?? ''))
  if (!m) return null
  const y = Number(m[1].replace(/\D/g, '')) * (m[2] ? -1 : 1)
  return formatYear(y) === texte ? y : null
}

/**
 * Fait daté d'une question générée : { carte, annee }, sinon null.
 *   « carte-<c>-annee-<y> », « carte-<c>-evenement-<y> » : année de l'id (`<c>` = champ `carte`, l'id d'une
 *     carte peut contenir des tirets, `<y>` peut être négatif : « …-annee--814 ») ;
 *   « carte-<c>-annee » (carte de bataille ou de guerre) : l'année de la carte, celle que la question
 *     demande, c'est-à-dire sa bonne réponse (formatYear de l'année de la carte).
 */
export function faitDate(q) {
  if (!q?.carte || typeof q.carte !== 'string') return null
  const base = `${PREFIXE}${q.carte}`
  if (q.id === `${base}-annee`) {
    const annee = q.type === 'mcq' ? anneeFormatee(q.options?.[q.answer]) : null
    return annee === null ? null : { carte: q.carte, annee }
  }
  for (const genre of ['annee', 'evenement']) {
    const debut = `${base}-${genre}-`
    if (q.id.startsWith(debut) && /^-?\d+$/.test(q.id.slice(debut.length))) return { carte: q.carte, annee: Number(q.id.slice(debut.length)) }
  }
  return null
}

/** Une question donne-t-elle l'année `y` (formatée par formatYear, ou en chiffres) dans son énoncé ou sa bonne réponse ? */
export function citeAnnee(q, y) {
  const bonne = q.type === 'order' ? (q.items ?? []).join(' | ') : q.type === 'tf' ? '' : q.options?.[q.answer] ?? ''
  // espaces des milliers retirés, formatYear(y) (« 9 600 av. J.-C. ») contient l'année en chiffres (« 9600 ») :
  // chercher ces chiffres, jamais au milieu d'un autre nombre (« 19380 » ne cite pas 1938), couvre les deux formes
  const texte = sansEspacesDansNombres(`${q.prompt ?? ''} | ${bonne}`)
  return new RegExp(`(?<!\\d)${Math.abs(y)}(?!\\d)`).test(texte)
}

const redigee = (q) => q.id.startsWith('hand-')

/**
 * Deux questions qui ne vont pas dans la même épreuve :
 *   - deux questions d'ordre (« Remets dans l'ordre ») ;
 *   - deux questions générées sur le même fait daté (même carte, même année) ;
 *   - une question générée sur un fait daté (carte c, année y) et une question rédigée liée à la carte c
 *     qui donne l'année y dans son énoncé ou sa bonne réponse (l'une donnerait la réponse de l'autre).
 */
export function incompatibles(a, b) {
  if (a.type === 'order' && b.type === 'order') return true
  const fa = faitDate(a)
  const fb = faitDate(b)
  if (fa && fb) return fa.carte === fb.carte && fa.annee === fb.annee
  const [f, autre] = fa ? [fa, b] : fb ? [fb, a] : [null, null]
  return !!f && redigee(autre) && (cartesDe(autre) ?? []).includes(f.carte) && citeAnnee(autre, f.annee)
}

/**
 * Compose une épreuve de `longueur` questions (moins si le réservoir est plus petit) :
 *   - d'abord jusqu'à `rattrapage` questions ratées la fois précédente ;
 *   - puis ≈ 70 % de questions rédigées et le reste de questions générées, en prenant dans chaque
 *     groupe les jamais posées, puis les déjà réussies, puis les déjà ratées ;
 *   - s'il en manque, on complète avec ce qui reste.
 * Sans doublon : une question incompatible avec une question déjà choisie (voir `incompatibles` : au plus
 * une question d'ordre, un fait daté une seule fois) est passée, et la suivante du même groupe la remplace.
 * Renvoie des ids de questions (ordre mélangé, reproductible pour une tentative donnée).
 */
export function composerEpreuve(pool, { longueur, rattrapage = 0, failed = [], asked = [], attempt = 0 }) {
  const rand = rng(`compose-${attempt}-${pool.length}`)
  const parId = new Map(pool.map((q) => [q.id, q]))
  const ids = pool.map((q) => q.id)
  const chosen = []
  // prend dans `liste`, dans l'ordre, au plus `max` questions compatibles avec celles déjà choisies
  const prendre = (liste, max) => {
    let pris = 0
    for (const id of liste) {
      if (pris >= max || chosen.length >= longueur) break
      if (chosen.includes(id) || chosen.some((c) => incompatibles(parId.get(id), parId.get(c)))) continue
      chosen.push(id)
      pris++
    }
  }
  prendre(shuffle(failed.filter((id) => ids.includes(id)), rand), Math.min(rattrapage, longueur))
  const fromFailed = [...chosen]
  const ordre = (groupe) => {
    const g = groupe.filter((id) => !fromFailed.includes(id))
    return [
      ...shuffle(g.filter((id) => !asked.includes(id)), rand),
      ...shuffle(g.filter((id) => asked.includes(id) && !failed.includes(id)), rand),
      ...shuffle(g.filter((id) => failed.includes(id)), rand),
    ]
  }
  const redigees = ordre(ids.filter((id) => id.startsWith('hand-')))
  const generees = ordre(ids.filter((id) => !id.startsWith('hand-')))
  const reste = longueur - fromFailed.length
  const nbRedigees = Math.min(redigees.length, Math.round(PART_REDIGEE * reste))
  prendre(redigees, nbRedigees)
  prendre(generees, reste - nbRedigees)
  prendre([...redigees, ...generees], longueur)
  return shuffle(chosen, rand)
}
