/**
 * reprise.js — Lien de reprise : emporter sa progression d'un appareil à l'autre (ticket 601)
 * ===========================================================================================
 * La progression vit dans le navigateur de chaque appareil (store/progress.js). Pour continuer sur un
 * autre, sans compte ni serveur, le joueur ouvre un lien qui CONTIENT sa progression :
 *
 *   #/reprendre?c=<code>
 *
 * À l'arrivée, rien n'est écrasé : `fusionner` garde le meilleur des deux appareils.
 * Fonctions pures et synchrones : le jour, l'heure et l'adresse de la page sont donnés par l'appelant.
 *
 *   creerReprise(etat, { max })                  → { code, aRevoirOmises }
 *   lienReprise(code, base)                      → adresse à partager
 *   lireReprise(texte, { jour })                 → { ok: true, reprise } | { ok: false, raison }
 *   fusionner(etat, reprise, P, { maintenant })  → { aventure, fiches, chapters, quizzes }
 *   resumeReprise(aventure)                      → { salles, etoiles, niveau, xp }
 *   apporteQuelqueChose(etat, fusion)            → booléen
 *
 * Ce qui voyage : salles (découverte, approfondie, étoiles, déjà essayée), XP, série, titres, fil rouge,
 * salles gardées ouvertes, fiches lues et listes « À revoir ».
 * Ce qui ne voyage PAS : la séance ou l'épreuve en cours, l'historique des notes, les quiz express,
 * les réglages, le prénom des défis. Le Premium (phase 6), lui, ne devra JAMAIS passer par ce lien :
 * un lien se copie et se partage, un achat non.
 * Le contrôle d'intégrité repère un lien abîmé, il ne protège pas d'un lien fabriqué : sans serveur,
 * un joueur peut tricher avec sa propre progression (comme dans son navigateur).
 *
 * ── Format 1 ── base64url (A-Z a-z 0-9 - _, sans « = ») de :
 *   1 octet           version du format
 *   2 octets          nombre de salles N (les N premières de ORDRE_REPRISE)
 *   N × 5 bits        salle : découverte, approfondie, étoiles (2 bits), essayée
 *   N × 1 bit         fiche de la civilisation lue
 *   N × 1 bit         salle gardée ouverte (`ouvertes`)
 *                     (complété par des 0 jusqu'à l'octet)
 *   JSON (UTF-8)      le reste, clés courtes, valeurs par défaut omises (voir `CLES`)
 *   4 octets          CRC-32 de tout ce qui précède
 * Tout format futur doit garder le 1er octet (version) et les 4 derniers (contrôle) : c'est ce qui permet
 * à une ancienne app de répondre « mets l'app à jour » et non « lien abîmé ».
 */
import { SALLE_VIDE, estOuvert, estTronc, titresObtenus } from './aventure.js'
import { ORDRE_REPRISE, TITRES_REPRISE } from './ordreReprise.js'
import { aventureVide, ecartJours } from './progression.js'
import { NIVEAU_MAX, emplacementsJokers, niveau } from './xp.js'

const FORMAT = 1
const ENTETE = 3 // version (1 octet) + nombre de salles (2 octets)
const CONTROLE = 4
const BITS_SALLE = 7 // 5 bits d'état + fiche lue + gardée ouverte
/** Au-delà, ce n'est pas un lien de reprise : on ne cherche pas à le lire. */
const CODE_MAX = 20000
const JOUR_MS = 86400000

/** Bornes des nombres (larges : elles n'écartent que les valeurs absurdes). */
const MAX = { xp: 9999999, jours: 99999, jokers: emplacementsJokers(NIVEAU_MAX), niveau: NIVEAU_MAX }

/** Clés du JSON. Les valeurs vides ou par défaut ne sont pas écrites. */
const CLES = {
  xp: 'x',
  serie: 's', // [jours, record, dernier | 0, jokers]
  joursJoues: 'j',
  niveauCredite: 'n',
  titres: 't', // [position dans TITRES_REPRISE, ou titre en toutes lettres]
  titreAffiche: 'a', // idem
  filRouge: 'f',
  jalons: 'l', // [id]
  bonusJour: 'b',
  aRevoirJour: 'v',
  onboarding: 'o', // 1
  aRevoir: 'r', // [[position de la salle, jour depuis 1970 (0 : inconnu), 'cartes', 'questions']], ids séparés par une espace
}

// ── Valeurs sûres ─────────────────────────────────────────────────────────────

/** Entier entre min et max (valeur douteuse → min) : à l'écriture, le lien créé doit toujours être lisible. */
const borner = (v, max, min = 0) => (Number.isFinite(v) ? Math.min(max, Math.max(min, Math.floor(v))) : min)

/** À la lecture : entier attendu, sinon le lien est refusé (exception rattrapée par lireReprise). */
function entier(v, max, min = 0) {
  if (v === undefined) return min
  if (!Number.isInteger(v) || v < min || v > max) throw new Error('nombre invalide')
  return v
}

/** Texte au bon format, hors noms internes de JavaScript (« constructor », « __proto__ »…), jamais des ids. */
const texteSur = (v, format) => typeof v === 'string' && format.test(v) && !(v in Object.prototype)
const FORMAT_ID = /^[\w-]{1,80}$/ // cartes, questions, fils rouges, jalons
const FORMAT_TITRE = /^[\w:-]{1,80}$/ // « monde:antiquite », « fil:france », « ultime »
const idSur = (v) => texteSur(v, FORMAT_ID)
const titreSur = (v) => texteSur(v, FORMAT_TITRE)

const union = (...listes) => [...new Set(listes.flat())]
const liste = (v) => (Array.isArray(v) ? v : [])

/** Date « AAAA-MM-JJ » qui existe, et au plus le lendemain de `jour` (fuseaux horaires) ; sinon null. */
function dateSure(v, jour) {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return null
  const d = new Date(`${v}T00:00:00Z`)
  if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== v) return null
  return jour && ecartJours(jour, v) > 1 ? null : v
}

// ── Octets, base64url, contrôle ───────────────────────────────────────────────

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
const VALEURS = new Map([...ALPHABET].map((c, i) => [c, i]))

function versBase64url(octets) {
  let code = ''
  for (let i = 0; i < octets.length; i += 3) {
    const bloc = (octets[i] << 16) | ((octets[i + 1] ?? 0) << 8) | (octets[i + 2] ?? 0)
    const utiles = Math.min(3, octets.length - i) + 1
    for (let k = 0; k < utiles; k++) code += ALPHABET[(bloc >> (18 - 6 * k)) & 63]
  }
  return code
}

/** Octets d'un code, ou null : caractère inconnu, longueur impossible, bits de fin non nuls (une seule écriture possible). */
function deBase64url(code) {
  if (code.length % 4 === 1) return null
  const octets = new Uint8Array(Math.floor((code.length * 3) / 4))
  let tampon = 0
  let bits = 0
  let n = 0
  for (const c of code) {
    const v = VALEURS.get(c)
    if (v === undefined) return null
    tampon = ((tampon << 6) | v) & 0xffff
    bits += 6
    if (bits >= 8) {
      bits -= 8
      octets[n++] = (tampon >> bits) & 255
    }
  }
  return tampon & ((1 << bits) - 1) ? null : octets
}

/** CRC-32 : repère à coup sûr tout caractère modifié, contrairement à une simple empreinte. */
function crc32(octets) {
  let crc = ~0
  for (const o of octets) {
    crc ^= o
    for (let k = 0; k < 8; k++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0)
  }
  return ~crc >>> 0
}

const ecrireNombre = (octets, position, taille, valeur) => {
  for (let k = 0; k < taille; k++) octets[position + k] = (valeur >>> (8 * (taille - 1 - k))) & 255
}
const lireNombre = (octets, position, taille) => {
  let v = 0
  for (let k = 0; k < taille; k++) v = v * 256 + octets[position + k]
  return v
}

/** Suite de bits dans un tableau d'octets, du bit fort au bit faible. */
function curseurBits(octets, depart) {
  let p = depart * 8
  return {
    ecrire(valeur, nombre) {
      for (let k = nombre - 1; k >= 0; k--, p++) if ((valeur >> k) & 1) octets[p >> 3] |= 128 >> (p & 7)
    },
    lire(nombre) {
      let v = 0
      for (let k = 0; k < nombre; k++, p++) v = (v << 1) | ((octets[p >> 3] >> (7 - (p & 7))) & 1)
      return v
    },
  }
}

// ── Ids raccourcis ────────────────────────────────────────────────────────────

/** Débuts d'ids de questions très fréquents (lib/epreuve.js) : un seul caractère, interdit dans un id. */
const DEBUTS = [['hand-', '*'], ['carte-', '+']]
const serrer = (id) => {
  const [debut, signe] = DEBUTS.find(([d]) => id.startsWith(d)) ?? ['', '']
  return signe + id.slice(debut.length)
}
const desserrer = (s) => {
  const [debut, signe] = DEBUTS.find(([, x]) => s.startsWith(x)) ?? ['', '']
  return debut + s.slice(signe.length)
}
const ecrireIds = (ids) => ids.map(serrer).join(' ')
const lireIds = (texte) => (typeof texte === 'string' ? union(texte.split(' ').map(desserrer).filter(idSur)) : [])

const ecrireTitre = (id) => {
  const i = TITRES_REPRISE.indexOf(id)
  return i >= 0 ? i : id
}
/** Titre lu, ou null (position inconnue de cette version de l'app, texte douteux). */
const lireTitre = (v) => {
  const id = Number.isInteger(v) ? TITRES_REPRISE[v] : v
  return titreSur(id) ? id : null
}

// ── Écriture ──────────────────────────────────────────────────────────────────

/** Listes « à revoir » de l'appareil → [{ civId, cartes, questions, date }], la plus récente d'abord. */
function listesARevoir({ chapters = {}, quizzes = {} }) {
  const out = []
  ORDRE_REPRISE.forEach((civId, i) => {
    const cartes = union(liste(chapters?.[civId]?.toReview)).filter(idSur)
    const questions = union(liste(quizzes?.[civId]?.failed)).filter(idSur)
    if (!cartes.length && !questions.length) return
    // une seule date par salle : celle du plus vieux passage concerné, comme listeARevoir (lib/aventure.js)
    const dates = [cartes.length && chapters[civId].finishedAt, questions.length && quizzes[civId].lastAt].filter((d) => d > 0 && Number.isFinite(d))
    out.push({ i, cartes, questions, date: dates.length ? Math.min(...dates) : 0 })
  })
  return out.sort((a, b) => b.date - a.date || a.i - b.i)
}

/**
 * Code de reprise d'un état du store ({ aventure, fiches, chapters, quizzes }).
 * Le code ne dépasse pas `max` caractères (un lien trop long est coupé par certaines messageries) : au besoin,
 * les salles « à revoir » les plus anciennes n'y sont pas, et `aRevoirOmises` dit combien. Rien d'autre n'est retiré.
 */
export function creerReprise(etat, { max = 2000 } = {}) {
  const av = { ...aventureVide(), ...etat?.aventure }
  const fiches = etat?.fiches ?? {}
  const N = ORDRE_REPRISE.length

  const tete = new Uint8Array(ENTETE + Math.ceil((N * BITS_SALLE) / 8))
  tete[0] = FORMAT
  ecrireNombre(tete, 1, 2, N)
  const bits = curseurBits(tete, ENTETE)
  for (const id of ORDRE_REPRISE) {
    const s = { ...SALLE_VIDE, ...av.salles?.[id] }
    bits.ecrire(s.decouverte ? 1 : 0, 1)
    bits.ecrire(s.approfondi ? 1 : 0, 1)
    bits.ecrire(borner(s.etoiles, 3), 2)
    bits.ecrire(s.essais > 0 ? 1 : 0, 1)
  }
  for (const id of ORDRE_REPRISE) bits.ecrire(fiches[id] ? 1 : 0, 1)
  const ouvertes = new Set(liste(av.ouvertes))
  for (const id of ORDRE_REPRISE) bits.ecrire(ouvertes.has(id) ? 1 : 0, 1)

  const s = av.serie ?? {}
  const serie = [borner(s.jours, MAX.jours), borner(s.record, MAX.jours), dateSure(s.dernier) ?? 0, borner(s.jokers, MAX.jokers)]
  const titres = liste(av.titres).filter(titreSur).map(ecrireTitre)
  const jalons = liste(av.jalons).filter(idSur)
  const joursJoues = borner(av.joursJoues, MAX.jours)
  // JSON.stringify n'écrit pas les clés `undefined`
  const reste = {
    [CLES.xp]: borner(av.xp, MAX.xp) || undefined,
    [CLES.serie]: serie.some(Boolean) ? serie : undefined,
    [CLES.joursJoues]: joursJoues || undefined,
    [CLES.niveauCredite]: borner(av.niveauCredite, MAX.niveau, 1),
    [CLES.titres]: titres.length ? titres : undefined,
    [CLES.titreAffiche]: titreSur(av.titreAffiche) ? ecrireTitre(av.titreAffiche) : undefined,
    [CLES.filRouge]: idSur(av.filRouge) ? av.filRouge : undefined,
    [CLES.jalons]: jalons.length ? jalons : undefined,
    [CLES.bonusJour]: dateSure(av.bonusJour) ?? undefined,
    [CLES.aRevoirJour]: dateSure(av.aRevoirJour) ?? undefined,
    [CLES.onboarding]: av.onboarding ? 1 : undefined,
  }
  const listes = listesARevoir(etat ?? {}).map((r) => [r.i, Math.floor(r.date / JOUR_MS), ecrireIds(r.cartes), ecrireIds(r.questions)])

  /** Code avec les `k` salles « à revoir » les plus récentes. */
  const coder = (k) => {
    const texte = new TextEncoder().encode(JSON.stringify({ ...reste, [CLES.aRevoir]: k ? listes.slice(0, k) : undefined }))
    const octets = new Uint8Array(tete.length + texte.length + CONTROLE)
    octets.set(tete)
    octets.set(texte, tete.length)
    const fin = octets.length - CONTROLE
    ecrireNombre(octets, fin, CONTROLE, crc32(octets.subarray(0, fin)))
    return versBase64url(octets)
  }

  const limite = Math.min(max, CODE_MAX)
  let code = coder(listes.length)
  if (code.length <= limite) return { code, aRevoirOmises: 0 }
  // le plus grand nombre de salles « à revoir » qui tient (la longueur ne fait que croître : dichotomie)
  let tient = 0
  let trop = listes.length
  code = coder(0)
  while (trop - tient > 1) {
    const k = (tient + trop) >> 1
    const essai = coder(k)
    if (essai.length <= limite) {
      tient = k
      code = essai
    } else trop = k
  }
  return { code, aRevoirOmises: listes.length - tient }
}

/** Lien à partager. `base` : l'adresse de l'app sans le « # » (par défaut, celle de la page). */
export function lienReprise(code, base = typeof location !== 'undefined' ? location.href.split('#')[0] : '') {
  return `${base}#/reprendre?c=${code}`
}

// ── Lecture ───────────────────────────────────────────────────────────────────

const echec = (raison) => ({ ok: false, raison })

/** Contenu JSON → partie « aventure » de la reprise, chaque valeur contrôlée. */
function lireReste(j, jour) {
  const [jours, record, dernier, jokers] = j[CLES.serie] === undefined ? [] : j[CLES.serie]
  const jourSerie = dateSure(dernier, jour)
  const serie = {
    jours: entier(jours, MAX.jours),
    record: Math.max(entier(record, MAX.jours), entier(jours, MAX.jours)),
    dernier: jourSerie,
    jokers: entier(jokers, MAX.jokers),
  }
  if (!jourSerie) serie.jours = 0 // sans dernier jour connu, il n'y a pas de série à continuer (le record reste)
  const filRouge = j[CLES.filRouge]
  return {
    xp: entier(j[CLES.xp], MAX.xp),
    serie,
    joursJoues: entier(j[CLES.joursJoues], MAX.jours),
    niveauCredite: entier(j[CLES.niveauCredite], MAX.niveau, 1),
    titres: union(liste(j[CLES.titres]).map(lireTitre).filter(Boolean)),
    titreAffiche: lireTitre(j[CLES.titreAffiche]),
    filRouge: idSur(filRouge) ? filRouge : null,
    jalons: union(liste(j[CLES.jalons]).filter(idSur)),
    bonusJour: dateSure(j[CLES.bonusJour], jour),
    aRevoirJour: dateSure(j[CLES.aRevoirJour], jour),
    onboarding: j[CLES.onboarding] === 1,
  }
}

/** Listes « à revoir » du lien ; `date` en millisecondes, 0 si elle est inconnue ou douteuse. */
function lireARevoir(listes, nombre, jour) {
  const vues = new Set()
  const out = []
  for (const r of liste(listes)) {
    if (!Array.isArray(r)) continue
    const [i, j, c, q] = r
    if (!Number.isInteger(i) || i < 0 || i >= nombre || vues.has(i)) continue
    const cartes = lireIds(c)
    const questions = lireIds(q)
    if (!cartes.length && !questions.length) continue
    vues.add(i)
    const plausible = Number.isInteger(j) && j > 0 && (!jour || j * JOUR_MS <= Date.parse(`${jour}T00:00:00Z`) + JOUR_MS)
    out.push({ civId: ORDRE_REPRISE[i], cartes, questions, date: plausible ? j * JOUR_MS : 0 })
  }
  return out
}

/** Lit un code complet. Peut lever une exception sur un contenu fabriqué : toujours appelée par lireReprise. */
function lireCode(code, jour) {
  const octets = deBase64url(code)
  if (!octets || octets.length < ENTETE + CONTROLE) return echec('abime')
  const fin = octets.length - CONTROLE
  if (crc32(octets.subarray(0, fin)) !== lireNombre(octets, fin, CONTROLE)) return echec('abime')
  // à partir d'ici le lien est entier : il vient d'une app plus récente, ou il est lisible
  if (octets[0] > FORMAT) return echec('version')
  const nombre = lireNombre(octets, 1, 2)
  if (nombre > ORDRE_REPRISE.length) return echec('version')
  const debutTexte = ENTETE + Math.ceil((nombre * BITS_SALLE) / 8)
  if (octets[0] !== FORMAT || debutTexte > fin) return echec('abime')

  const bits = curseurBits(octets, ENTETE)
  const ids = ORDRE_REPRISE.slice(0, nombre)
  const salles = {}
  for (const id of ids) {
    const s = { decouverte: bits.lire(1) === 1, approfondi: bits.lire(1) === 1, etoiles: bits.lire(2), essayee: bits.lire(1) === 1 }
    if (s.decouverte || s.approfondi || s.etoiles || s.essayee) salles[id] = s
  }
  const fiches = ids.filter(() => bits.lire(1))
  const ouvertes = ids.filter(() => bits.lire(1))

  const j = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(octets.subarray(debutTexte, fin)))
  if (!j || typeof j !== 'object' || Array.isArray(j)) return echec('abime')
  return { ok: true, reprise: { ...lireReste(j, jour), salles, ouvertes, fiches, aRevoir: lireARevoir(j[CLES.aRevoir], nombre, jour) } }
}

/** Espaces, retours à la ligne et caractères invisibles ajoutés par certaines messageries. */
const BLANC = '\\s\\u00ad\\u200b-\\u200d\\u2060'
const BLANCS = new RegExp(`[${BLANC}]+`)
const DEBUT_CODE = new RegExp(`[?&][${BLANC}]*c[${BLANC}]*=`, 'g')
const SUITE_CODE = new RegExp(`^[\\w${BLANC}-]*`)
/** Nombre de morceaux essayés un par un quand le code est suivi d'autres mots. */
const MAX_MORCEAUX = 200

/** Lit le code placé au début de `texte`, même coupé par des espaces ou suivi d'autres mots. */
function lireDebut(texte, jour) {
  const morceaux = SUITE_CODE.exec(texte.slice(0, CODE_MAX * 2))[0].split(BLANCS).filter(Boolean)
  if (!morceaux.length) return echec('vide')
  // d'abord tout recollé (code coupé par des retours à la ligne)…
  const tout = morceaux.join('')
  let r = tout.length <= CODE_MAX ? lireCode(tout, jour) : echec('abime')
  // … sinon en s'arrêtant plus tôt (« <lien> à ouvrir sur ton ordinateur »)
  let code = ''
  for (const m of morceaux.slice(0, MAX_MORCEAUX)) {
    if (r.ok || r.raison !== 'abime') break
    code += m
    if (code.length > CODE_MAX) break
    r = lireCode(code, jour)
  }
  return r
}

/**
 * Lit ce que le joueur a ouvert ou collé : le code seul, le lien, ou un message qui contient le lien.
 * → { ok: true, reprise } ou { ok: false, raison } ; ne lève jamais d'exception.
 *   raison : 'vide' (rien à lire) · 'abime' (code incomplet ou modifié, autre texte)
 *            · 'version' (lien créé par une app plus récente : celle-ci doit être mise à jour)
 * `jour` (« AAAA-MM-JJ ») : date de l'appareil ; une date plus loin que son lendemain est ignorée.
 */
export function lireReprise(texte, options) {
  try {
    if (typeof texte !== 'string' || !texte.split(BLANCS).some(Boolean)) return echec('vide')
    const jour = dateSure(options?.jour)
    const departs = [...texte.matchAll(DEBUT_CODE)].map((m) => m.index + m[0].length)
    if (!departs.length) {
      const r = lireDebut(texte, jour)
      return r.raison === 'vide' ? echec('abime') : r // du texte, mais pas un code
    }
    let resultat = null
    for (const d of departs.slice(0, 5)) {
      const r = lireDebut(texte.slice(d), jour)
      if (r.ok) return r
      if (!resultat || r.raison === 'version') resultat = r
    }
    return resultat
  } catch {
    return echec('abime')
  }
}

// ── Fusion : le meilleur des deux appareils ───────────────────────────────────

const plusTard = (a, b) => (!a || (b && b > a) ? b ?? null : a) // dates « AAAA-MM-JJ »

/** L'étape en cours sur l'appareil a-t-elle été faite sur l'autre ? (Une étape rejouée, déjà faite avant, reste en cours.) */
function faiteAilleurs(avant, apres, annexe) {
  const decouverte = !avant.decouverte && apres.decouverte
  if (avant.enCours === 'decouvrir') return decouverte
  if (avant.enCours === 'approfondir') return !avant.approfondi && apres.approfondi
  // une annexe est faite dès la fin de sa mini-épreuve, quelle que soit la note
  if (avant.enCours === 'epreuve') return apres.etoiles > avant.etoiles || (annexe && decouverte)
  return false
}

function fusionnerSalle(s, lien, annexe) {
  const avant = { ...SALLE_VIDE, ...s }
  const apres = {
    ...avant,
    decouverte: avant.decouverte || lien.decouverte,
    approfondi: avant.approfondi || lien.approfondi,
    etoiles: Math.max(avant.etoiles, lien.etoiles),
    essais: Math.max(avant.essais, lien.essayee ? 1 : 0),
  }
  const inchangee = ['decouverte', 'approfondi', 'etoiles', 'essais'].every((k) => apres[k] === avant[k])
  if (s && inchangee) return s
  if (faiteAilleurs(avant, apres, annexe)) apres.enCours = null
  return apres
}

/**
 * Série de jours des deux appareils. Deux séries qui se touchent n'en font qu'une : 12 jours jusqu'à hier
 * sur l'un et 1 jour aujourd'hui sur l'autre → 13. Sinon la plus récente compte, et le record reste.
 */
function fusionnerSerie(a, b, placesJokers) {
  let jours
  let jokers
  if ((a.dernier ?? null) === (b.dernier ?? null)) {
    jours = Math.max(a.jours, b.jours)
    jokers = Math.max(a.jokers, b.jokers)
  } else {
    const [ancienne, recente] = !a.dernier || (b.dernier && b.dernier > a.dernier) ? [a, b] : [b, a]
    jours = recente.jours
    jokers = recente.jokers
    if (ancienne.dernier) {
      const ecart = ecartJours(ancienne.dernier, recente.dernier)
      // la récente a commencé (recente.jours - 1) jours avant son dernier jour : elles se touchent si
      // l'ancienne s'est arrêtée la veille de ce début, ou plus tard
      if (ecart <= recente.jours) jours = Math.max(jours, ancienne.jours + ecart)
    }
  }
  return {
    jours,
    record: Math.max(a.record, b.record, jours),
    dernier: plusTard(a.dernier, b.dernier),
    jokers: Math.min(jokers, placesJokers),
  }
}

/** Titres qui existent dans ce parcours (un titre inconnu venu d'un lien est ignoré). */
const titresConnus = (P) => new Set([...P.mondes.map((m) => `monde:${m.epoque}`), ...P.filsRouges.map((f) => `fil:${f.id}`), 'ultime'])

function fusionnerAventure(av, reprise, P) {
  const connue = (id) => P.monde.has(id)
  const connus = titresConnus(P)
  const filDuLien = P.filsRouges.some((f) => f.id === reprise.filRouge) ? reprise.filRouge : null

  const salles = { ...av.salles }
  for (const [id, lien] of Object.entries(reprise.salles)) if (connue(id)) salles[id] = fusionnerSalle(salles[id], lien, !estTronc(P, id))

  const xp = Math.max(av.xp, reprise.xp)
  const n = niveau(xp).niveau
  const ouvertesDuLien = reprise.ouvertes.filter(connue)
  let next = {
    ...av,
    xp,
    salles,
    serie: fusionnerSerie({ ...aventureVide().serie, ...av.serie }, reprise.serie, emplacementsJokers(n)),
    joursJoues: Math.max(av.joursJoues, reprise.joursJoues),
    // les récompenses de ces niveaux ont été données sur l'un ou l'autre appareil : jamais deux fois
    niveauCredite: Math.max(av.niveauCredite, reprise.niveauCredite, n),
    filRouge: (reprise.xp > av.xp ? filDuLien ?? av.filRouge : av.filRouge ?? filDuLien) ?? null,
    ouvertes: union(av.ouvertes, ouvertesDuLien),
    jalons: union(av.jalons, reprise.jalons),
    bonusJour: plusTard(av.bonusJour, reprise.bonusJour),
    aRevoirJour: plusTard(av.aRevoirJour, reprise.aRevoirJour),
    onboarding: av.onboarding || reprise.onboarding,
  }

  // Rien ne se referme : le chemin dépend du fil rouge, qui a pu changer pour l'un des deux côtés
  const avLien = { salles: reprise.salles, filRouge: filDuLien, ouvertes: ouvertesDuLien }
  const fermees = P.ordre.filter((id) => (estOuvert(P, av, id) || estOuvert(P, avLien, id)) && !estOuvert(P, next, id))
  if (fermees.length) next = { ...next, ouvertes: union(next.ouvertes, fermees) }

  // Titres des deux côtés, et ceux que la réunion des étoiles fait obtenir (sans XP)
  const titres = union(av.titres, reprise.titres.filter((t) => connus.has(t)), titresObtenus(P, next).map((t) => t.id))
  const titreDuLien = titres.includes(reprise.titreAffiche) ? reprise.titreAffiche : null
  return { ...next, titres, titreAffiche: av.titreAffiche ?? titreDuLien }
}

/** Champs d'un chapitre et d'un quiz attendus par le store (store/progress.js). */
const CHAPITRE = { rounds: 0, toReview: [], current: null }
const QUIZ = { attempts: 0, best: null, failed: [], asked: [], history: [], current: null }

/**
 * Ajoute des ids venus du lien à une liste « à revoir » ; rien de nouveau → objet inchangé.
 * La date (celle du passage concerné) devient la plus ancienne des deux si l'appareil avait déjà des erreurs.
 */
function ajouterErreurs(objet, vide, { champ, champDate, ids, date }) {
  const deja = liste(objet?.[champ])
  const nouveaux = ids.filter((id) => !deja.includes(id))
  if (!nouveaux.length) return objet
  const dateIci = deja.length ? objet[champDate] : null
  return { ...vide, ...objet, [champ]: [...deja, ...nouveaux], [champDate]: dateIci ? Math.min(dateIci, date) : date }
}

/**
 * Réunit l'état de l'appareil et une reprise lue par `lireReprise`, sans modifier l'un ni l'autre.
 * Aucun gain : ni XP, ni joker, ni célébration. Refaire la même fusion ne change plus rien.
 * `maintenant` (ms) : date des fiches et des erreurs dont le lien ne donne pas la date.
 */
export function fusionner(etat, reprise, P, { maintenant }) {
  const aventure = fusionnerAventure({ ...aventureVide(), ...etat?.aventure }, reprise, P)

  const fiches = { ...etat?.fiches }
  for (const id of reprise.fiches) fiches[id] ??= { firstAt: maintenant, lastAt: maintenant, views: 1 }

  const chapters = { ...etat?.chapters }
  const quizzes = { ...etat?.quizzes }
  for (const { civId, cartes, questions, date: dateDuLien } of reprise.aRevoir) {
    if (!P.monde.has(civId)) continue
    const date = Math.min(dateDuLien || maintenant, maintenant) // l'autre appareil peut être en avance d'un jour
    const s = aventure.salles[civId]
    const chapitre = ajouterErreurs(chapters[civId], { ...CHAPITRE, rounds: s?.approfondi ? 2 : 1 }, { champ: 'toReview', champDate: 'finishedAt', ids: cartes, date })
    if (chapitre) chapters[civId] = chapitre
    const quiz = ajouterErreurs(quizzes[civId], { ...QUIZ, attempts: Math.max(1, s?.essais ?? 0) }, { champ: 'failed', champDate: 'lastAt', ids: questions, date })
    if (quiz) quizzes[civId] = quiz
  }
  return { aventure, fiches, chapters, quizzes }
}

// ── Aperçu avant de fusionner (écran du ticket 602) ───────────────────────────

/** Chiffres d'une progression : `aventure` du store, d'une fusion, ou une reprise lue. */
export function resumeReprise(aventure) {
  const salles = Object.values(aventure?.salles ?? {})
  const xp = aventure?.xp ?? 0
  return {
    salles: salles.filter((s) => s.decouverte).length,
    etoiles: salles.reduce((n, s) => n + (s.etoiles ?? 0), 0),
    niveau: niveau(xp).niveau,
    xp,
  }
}

/** Même contenu ? (données JSON ; l'ordre des clés ne compte pas) */
function pareil(a, b) {
  if (a === b) return true
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false
  const cles = Object.keys(a)
  return cles.length === Object.keys(b).length && cles.every((k) => k in b && pareil(a[k], b[k]))
}

/** Les listes `champ` non vides, salle par salle. */
const listesPleines = (objets, champ) => Object.fromEntries(Object.entries(objets ?? {}).map(([id, o]) => [id, liste(o?.[champ])]).filter(([, l]) => l.length))

/** La fusion change-t-elle quelque chose (aventure, fiches lues, listes « à revoir ») ? */
export function apporteQuelqueChose(etat, fusion) {
  return !(
    pareil({ ...aventureVide(), ...etat?.aventure }, fusion.aventure) &&
    Object.keys(fusion.fiches).every((id) => etat?.fiches?.[id]) &&
    pareil(listesPleines(etat?.chapters, 'toReview'), listesPleines(fusion.chapters, 'toReview')) &&
    pareil(listesPleines(etat?.quizzes, 'failed'), listesPleines(fusion.quizzes, 'failed'))
  )
}
