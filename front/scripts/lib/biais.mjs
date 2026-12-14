// Détection des biais de rédaction des questions rédigées (module pur, sans lecture de fichier).
// Sert au rapport `npm run biais` (scripts/rapport-biais.mjs) pour guider la relecture éditoriale :
//   - bonne réponse plus longue ou nettement plus longue (≥ 1,3×) que chaque leurre ;
//   - mot significatif (≥ 5 lettres) de la bonne réponse présent dans l'énoncé et absent des leurres ;
//   - leurre suspect (vide, restrictif, fantaisiste ou anachronique au regard de la fin de la civilisation) ;
//   - question de compréhension (« pourquoi », causes, conséquences, rôle…).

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
  const nettementPlusLongue = leurres.length > 0 && bonne.length >= 1.3 * maxLeurre

  const motsPrompt = new Set(mots(q.prompt))
  const motsLeurres = new Set(leurres.flatMap((l) => mots(l)))
  const reponseDansEnonce = mots(bonne).some((m) => m.length >= 5 && motsPrompt.has(m) && !motsLeurres.has(m))

  const leurreSuspect = detecterLeurreSuspect(leurres, fin)

  return {
    plusLongue,
    nettementPlusLongue,
    reponseDansEnonce,
    leurreSuspect,
    pourquoi,
  }
}
