// Détection des biais de rédaction des questions rédigées (module pur, sans lecture de fichier).
// Sert au rapport `npm run biais` (scripts/rapport-biais.mjs) et au validateur `validate-revision.mjs` :
//   - bonne réponse plus longue, strictement plus longue ou nettement plus longue (≥ 1,3×) que chaque leurre ;
//   - mot significatif (≥ 5 lettres) de la bonne réponse présent dans l'énoncé et absent des leurres ;
//   - leurre suspect (vide, restrictif, fantaisiste ou anachronique au regard de la fin de la civilisation) ;
//   - question de compréhension (« pourquoi », causes, conséquences, rôle…) ;
//   - équilibre vrai / faux par époque.

/** Seuils de qualité des questions rédigées (validés le 29/12/2026). */
export const SEUILS_BIAIS = {
  /** Part maximale de QCM dont la bonne réponse est strictement la plus longue dans une salle (35 %). */
  partStrictementPlusLongueMax: 0.35,
  /** Nombre minimal de questions de compréhension (« pourquoi ») par salle. */
  pourquoiMin: { tronc: 2, annexe: 1 },
  /** Part de réponses « vrai » dans les vrai / faux d'une époque (entre 40 % et 60 % inclus). */
  partVraiMin: 0.4,
  partVraiMax: 0.6,
}

/**
 * Exceptions éditoriales assumées : `'salle/question'` → raison non vide.
 * Vide au départ ; une exception sans raison ou devenue inutile est une erreur du validateur.
 */
export const EXCEPTIONS_BIAIS = {}

/** Texte en minuscules sans accents ni espaces de bord. */
const norm = (t) =>
  String(t ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .trim()

/** Mots (suites de lettres) d'un texte normalisé. */
const mots = (t) => norm(t).match(/\p{L}+/gu) ?? []

/** Motifs de leurres suspects testés sur `norm(leurre)`, dans cet ordre. */
export const LEURRES_SUSPECTS = [
  // Réponse vide ou négation absolue (à relire : parfois légitime, ex. « Aucune »)
  { motif: 'vide', re: /^(personne|rien|aucun|aucune|presque personne|presque rien|jamais)$/ },
  // Restriction artificielle (« uniquement », « seulement », « … seul(e)(s) ») ; « Un seul » / « Une seule » seuls exclus
  { motif: 'restrictif', re: /\buniquement\b|^seulement\b|^(?!une? seule?$).*\bseule?s?$/ },
  // Leurre fantaisiste ou humoristique qui s'élimine sans connaissance historique
  { motif: 'fantaisie', re: /\b(extraterrestres?|chateaux? de sable|licornes?|par magie|pyramides? en verre)\b/ },
]

/**
 * Mots modernes (sans accent, comme `norm`) avec l'année à partir de laquelle le leurre cesse d'être anachronique.
 * Note : les produits américains hors d'Amérique avant 1500 (café, cacao, maïs, chocolat) relèvent
 * d'une règle du guide d'édition (contexte géographique + date), pas d'un motif purement lexical.
 */
export const MOTS_ANACHRONIQUES = [
  { mot: 'petrole', annee: 1850 },
  { mot: 'plastique', annee: 1900 },
  { mot: 'aluminium', annee: 1890 },
  { mot: 'electricite', annee: 1880 },
  { mot: 'avion', annee: 1905 },
  { mot: 'chemin de fer', annee: 1830 },
  { mot: 'train', annee: 1830 },
  { mot: 'vapeur', annee: 1700 },
  { mot: 'imprimante', annee: 1950 },
  { mot: 'football', annee: 1860 },
  // Garde-fous (aucun cas dans les chapitres actuels)
  { mot: 'telephone', annee: 1880 },
  { mot: 'television', annee: 1930 },
  { mot: 'ordinateur', annee: 1950 },
  { mot: 'internet', annee: 1990 },
  { mot: 'voiture', annee: 1890 },
  { mot: 'automobile', annee: 1890 },
  { mot: 'nucleaire', annee: 1940 },
]

/**
 * Motifs repérant une question de compréhension (causes, conséquences, fonction, motivations) sur `norm(prompt)`.
 * Ne pas ajouter `permet`, `origine`, `explique` ni `grace a` seul : trop de faux positifs factuels.
 */
export const MOTIFS_POURQUOI = [
  /\bpourquoi\b/,
  /pour quelle raison/,
  /\bconsequences?\b/,
  /\bcauses?\b/,
  /\brole\b/,
  /a quoi serv/,
  /\b(provoquent?|entrainent?|entrainant)\b/,
  /qu.est-ce qui/,
  /\bpouss(e|ent)\b/,
  /\b(affaiblit|affaiblissent|favorise|favorisent)\b/,
  /grace a (quoi|quel)/,
]

/** Faux positifs connus des motifs « pourquoi » (questions de vocabulaire ou de notoriété). */
export const EXCLUSIONS_POURQUOI = [
  /pour quelle cause/,
  /\bpourquoi\b.*\b(s.appell|nomme|surnomme|celebre)/,
]

function detecterLeurreSuspect(leurres, fin) {
  for (const leurre of leurres) {
    const nl = norm(leurre)
    for (const { motif, re } of LEURRES_SUSPECTS) {
      if (re.test(nl)) return { texte: leurre, motif }
    }
    if (typeof fin === 'number') {
      for (const { mot, annee } of MOTS_ANACHRONIQUES) {
        if (fin < annee && new RegExp(`\\b${mot}s?\\b`).test(nl)) {
          return { texte: leurre, motif: 'anachronique' }
        }
      }
    }
  }
  return null
}

/**
 * Calcule les signaux de biais d'une question rédigée.
 * @param {object} q Question `{ type, prompt, options?, answer? }`
 * @param {{ fin?: number }} [contexte] `fin` = année de fin de la civilisation (absente → pas de test anachronique)
 */
export function signauxBiais(q, { fin } = {}) {
  const np = norm(q?.prompt)
  const pourquoi = MOTIFS_POURQUOI.some((re) => re.test(np)) && !EXCLUSIONS_POURQUOI.some((re) => re.test(np))

  if (q?.type !== 'mcq' || !Array.isArray(q.options) || typeof q.options[q.answer] !== 'string') {
    return {
      plusLongue: false,
      strictementPlusLongue: false,
      nettementPlusLongue: false,
      reponseDansEnonce: false,
      leurreSuspect: null,
      pourquoi,
    }
  }

  const bonne = q.options[q.answer]
  const leurres = q.options.filter((_, i) => i !== q.answer)
  const maxLeurre = leurres.length > 0 ? Math.max(...leurres.map((l) => l.length)) : Infinity

  const plusLongue = leurres.length > 0 && bonne.length >= maxLeurre
  const strictementPlusLongue = leurres.length > 0 && bonne.length > maxLeurre
  const nettementPlusLongue = leurres.length > 0 && bonne.length >= 1.3 * maxLeurre

  const motsPrompt = new Set(mots(q.prompt))
  const motsLeurres = new Set(leurres.flatMap((l) => mots(l)))
  const reponseDansEnonce = mots(bonne).some((m) => m.length >= 5 && motsPrompt.has(m) && !motsLeurres.has(m))

  const leurreSuspect = detecterLeurreSuspect(leurres, fin)

  return {
    plusLongue,
    strictementPlusLongue,
    nettementPlusLongue,
    reponseDansEnonce,
    leurreSuspect,
    pourquoi,
  }
}

const fmtPct = (part) => `${(part * 100).toFixed(1).replace(/\.0$/, '').replace('.', ',')} %`

/**
 * Contrôle les biais de rédaction d'une salle sur ses questions rédigées (`chapter.quiz`).
 * @param {object[]} quiz Questions rédigées de la salle
 * @param {{ salle?: string, tronc?: boolean, fin?: number, exceptions?: Record<string, string> }} [options]
 * @returns {Array<{ regle: string, question: string | null, message: string }>}
 */
export function problemesBiaisSalle(quiz, { salle, tronc = false, fin, exceptions = EXCEPTIONS_BIAIS } = {}) {
  const problemes = []
  const actives = new Set()
  const utilisees = new Set()

  if (salle && exceptions) {
    const prefixe = `${salle}/`
    for (const [cle, raison] of Object.entries(exceptions)) {
      if (!cle.startsWith(prefixe)) continue
      const qid = cle.slice(prefixe.length)
      if (!qid) {
        problemes.push({
          regle: 'exceptionInutile',
          question: null,
          message: `clé d'exception invalide « ${cle} » (identifiant de question manquant)`,
        })
        continue
      }
      if (typeof raison !== 'string' || raison.trim().length === 0) {
        problemes.push({
          regle: 'exceptionSansRaison',
          question: qid,
          message: `exception « ${cle} » sans raison`,
        })
        continue
      }
      actives.add(qid)
    }
  }

  let nbMcq = 0
  let nbStrictementPlusLongue = 0
  let nbPourquoi = 0

  for (const q of quiz ?? []) {
    const s = signauxBiais(q, { fin })
    const estMcq = q?.type === 'mcq' && Array.isArray(q.options) && typeof q.options[q.answer] === 'string'
    if (estMcq) {
      nbMcq++
      if (s.strictementPlusLongue) nbStrictementPlusLongue++
    }
    if (s.pourquoi) nbPourquoi++

    const aSignalQuestion = s.nettementPlusLongue || s.reponseDansEnonce || s.leurreSuspect !== null
    if (q?.id && actives.has(q.id)) {
      if (aSignalQuestion) utilisees.add(q.id)
      continue
    }

    if (s.nettementPlusLongue) {
      const bonne = q.options[q.answer]
      const maxLeurre = Math.max(...q.options.filter((_, i) => i !== q.answer).map((l) => l.length))
      problemes.push({
        regle: 'nettementPlusLongue',
        question: q.id ?? null,
        message: `bonne réponse nettement plus longue que les leurres (${bonne.length} car. contre ${maxLeurre} max)`,
      })
    }
    if (s.reponseDansEnonce) {
      problemes.push({
        regle: 'reponseDansEnonce',
        question: q.id ?? null,
        message: 'un mot significatif de la bonne réponse figure dans l’énoncé et pas dans les leurres',
      })
    }
    if (s.leurreSuspect) {
      problemes.push({
        regle: 'leurreSuspect',
        question: q.id ?? null,
        message: `leurre suspect « ${s.leurreSuspect.texte} » (${s.leurreSuspect.motif})`,
      })
    }
  }

  if (nbMcq > 0 && nbStrictementPlusLongue / nbMcq > SEUILS_BIAIS.partStrictementPlusLongueMax) {
    problemes.push({
      regle: 'strictementPlusLongue',
      question: null,
      message: `${nbStrictementPlusLongue}/${nbMcq} QCM (${fmtPct(nbStrictementPlusLongue / nbMcq)}) ont la bonne réponse strictement la plus longue (max ${fmtPct(SEUILS_BIAIS.partStrictementPlusLongueMax)})`,
    })
  }

  const minPourquoi = tronc ? SEUILS_BIAIS.pourquoiMin.tronc : SEUILS_BIAIS.pourquoiMin.annexe
  if (nbPourquoi < minPourquoi) {
    problemes.push({
      regle: 'pourquoi',
      question: null,
      message: `${nbPourquoi} question(s) « pourquoi » (min ${minPourquoi} pour ${tronc ? 'une salle du tronc' : 'une annexe'})`,
    })
  }

  for (const qid of actives) {
    if (!utilisees.has(qid)) {
      problemes.push({
        regle: 'exceptionInutile',
        question: qid,
        message: `exception « ${salle}/${qid} » devenue inutile (question absente ou sans signal de biais)`,
      })
    }
  }

  return problemes
}

/**
 * Contrôle l'équilibre vrai / faux sur une époque (entre 40 % et 60 % de « vrai » inclus).
 * @param {boolean[]} reponses Réponses (`true` / `false`) des questions vrai / faux de l'époque
 * @returns {{ regle: string, message: string, vrai: number, total: number, part: number } | null}
 */
export function problemeBiaisEpoque(reponses) {
  const vf = (reponses ?? []).filter((r) => typeof r === 'boolean')
  if (vf.length === 0) return null
  const vrai = vf.filter(Boolean).length
  const part = vrai / vf.length
  if (part >= SEUILS_BIAIS.partVraiMin && part <= SEUILS_BIAIS.partVraiMax) return null
  return {
    regle: 'equilibreVraiFaux',
    vrai,
    total: vf.length,
    part,
    message: `${vrai}/${vf.length} réponses « vrai » (${fmtPct(part)} ; attendu entre ${fmtPct(SEUILS_BIAIS.partVraiMin)} et ${fmtPct(SEUILS_BIAIS.partVraiMax)})`,
  }
}

/**
 * Vérifie les clés d'exceptions mal formées ou visant une salle absente.
 * À appeler en validation complète, en complément de `problemesBiaisSalle`.
 * @param {Iterable<string>} sallesConnues
 * @param {Record<string, string>} [exceptions]
 * @returns {Array<{ regle: string, salle: string | null, question: string | null, message: string }>}
 */
export function problemesExceptionsBiais(sallesConnues, exceptions = EXCEPTIONS_BIAIS) {
  const connues = new Set(sallesConnues)
  const problemes = []
  for (const [cle, raison] of Object.entries(exceptions ?? {})) {
    const sep = cle.indexOf('/')
    const salle = sep > 0 ? cle.slice(0, sep) : ''
    const question = sep > 0 ? cle.slice(sep + 1) : ''
    if (!salle) {
      problemes.push({
        regle: 'exceptionInutile',
        salle: null,
        question: null,
        message: `clé d'exception invalide « ${cle} » (format attendu : « salle/question »)`,
      })
      continue
    }
    if (!connues.has(salle)) {
      const raisonValide = typeof raison === 'string' && raison.trim().length > 0
      problemes.push({
        regle: raisonValide ? 'exceptionInutile' : 'exceptionSansRaison',
        salle,
        question: question || null,
        message: raisonValide
          ? `exception « ${cle} » devenue inutile (salle « ${salle} » inconnue)`
          : `exception « ${cle} » sans raison (salle « ${salle} » inconnue)`,
      })
    }
  }
  return problemes
}
