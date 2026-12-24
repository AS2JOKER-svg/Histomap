/**
 * map.js — Données de la carte historique
 * ========================================
 *   MAP_YEARS                 années disponibles (une carte par année)
 *   loadSnapshot(year)        → Promise<FeatureCollection>  (mis en cache)
 *   loadLand()                → Promise<Feature>            (terres émergées)
 *   linkTerritory(props, y)   → { civ, epoch, continent, colony } | null
 *   conflictsAt(year)         → guerres à afficher sur la carte de cette année
 *   epochOfYear(year)         → époque contenant cette année
 */
import { feature } from 'topojson-client'
import MAP_YEARS from '../data/map-years.json'
import TERRITORIES from '../data/territories.json'
import CONFLICTS from '../data/conflicts.json'
import { epochOfYear, findCivilization, getEpochs, nearestMapYear } from './data'

export { MAP_YEARS }

const BASE = `${import.meta.env.BASE_URL}map/`
const cache = new Map()

function fetchTopo(file) {
  if (!cache.has(file)) {
    const p = fetch(BASE + file)
      .then((r) => {
        if (!r.ok) throw new Error(`Carte introuvable : ${file}`)
        return r.json()
      })
      .catch((e) => {
        cache.delete(file) // permet de réessayer
        throw e
      })
    cache.set(file, p)
  }
  return cache.get(file)
}

export function loadSnapshot(year) {
  return fetchTopo(`world_${year}.json`).then((topo) => feature(topo, topo.objects.world))
}

export function loadLand() {
  return fetchTopo('land.json').then((topo) => feature(topo, topo.objects.land))
}

// ── Toutes les civilisations, à plat ──────────────────────────────────────────
const ALL = getEpochs().flatMap((epoch) =>
  epoch.continents.flatMap((continent) => continent.civilizations.map((civ) => ({ civ, epoch, continent })))
)

/**
 * Années de carte où chaque civilisation est « active » : celles comprises dans
 * sa période ; si aucune (civilisation brève), la carte la plus proche.
 */
const ACTIVE = new Map(
  ALL.map((ref) => {
    const { start, end } = ref.civ
    let years = MAP_YEARS.filter((y) => y >= start && y <= end)
    if (!years.length) {
      const dist = (y) => (y < start ? start - y : y - end)
      years = [MAP_YEARS.reduce((best, y) => (dist(y) < dist(best) ? y : best))]
    }
    return [ref.civ.id, new Set(years)]
  })
)

// nom de territoire → civilisations candidates
const BY_NAME = new Map()
for (const ref of ALL) {
  for (const name of TERRITORIES[ref.civ.id] ?? []) {
    if (!BY_NAME.has(name)) BY_NAME.set(name, [])
    BY_NAME.get(name).push(ref)
  }
}

function pick(name, year) {
  const refs = (BY_NAME.get(name) ?? []).filter((r) => ACTIVE.get(r.civ.id).has(year))
  // Deux civilisations se passent le relais la même année (ex. France 1492) :
  // on garde la plus récente.
  return refs.sort((a, b) => b.civ.start - a.civ.start)[0] ?? null
}

/** Civilisation HistoMap correspondant à un territoire de la carte de `year`. */
export function linkTerritory(props, year) {
  const direct = pick(props.NAME, year)
  if (direct) return { ...direct, colony: false }
  if (props.SUBJECTO && props.SUBJECTO !== props.NAME) {
    const ruler = pick(props.SUBJECTO, year)
    if (ruler) return { ...ruler, colony: true }
  }
  return null
}

/**
 * Comme linkTerritory, mais du point de vue d'une civilisation donnée (mini-cartes
 * d'un chapitre) : si elle peut revendiquer ce territoire cette année-là, on la
 * préfère à la plus récente (ex. Songhaï et Songhaï « apogée » en 1492).
 */
export function linkTerritoryFor(props, year, civId) {
  // (pas de filtre de période : les années proposées viennent de map-presence.json,
  // où le territoire existe ; ex. Ibères, visibles seulement sur la carte de -700)
  const mine = (name) => (BY_NAME.get(name) ?? []).find((r) => r.civ.id === civId)
  const direct = mine(props.NAME)
  if (direct) return { ...direct, colony: false }
  if (props.SUBJECTO && props.SUBJECTO !== props.NAME) {
    const ruler = mine(props.SUBJECTO)
    if (ruler) return { ...ruler, colony: true }
  }
  return linkTerritory(props, year)
}

/**
 * Cadre { boite } d'un territoire fait de plusieurs morceaux ({ aire, boite: [[x0, y0], [x1, y1]] }, en px à zoom 1) :
 * le plus grand morceau, puis les autres morceaux notables qui tiennent avec lui à l'écran. Un empire aux deux
 * bouts de la carte ne la centre ainsi jamais entre ses morceaux, sur une zone où il n'est pas.
 */
export function cadreTerritoire(morceaux, largeur, hauteur) {
  const [principal, ...autres] = [...morceaux].sort((a, b) => b.aire - a.aire)
  let [[x0, y0], [x1, y1]] = principal.boite
  for (const { aire, boite } of autres) {
    if (aire < principal.aire * 0.05) break
    const [a, b, c, d] = [Math.min(x0, boite[0][0]), Math.min(y0, boite[0][1]), Math.max(x1, boite[1][0]), Math.max(y1, boite[1][1])]
    if (c - a <= largeur * 0.9 && d - b <= hauteur * 0.7) [x0, y0, x1, y1] = [a, b, c, d]
  }
  return [[x0, y0], [x1, y1]]
}

/**
 * Guerres affichées sur la carte de `year` : chaque guerre apparaît sur la
 * carte la plus proche de sa date (entre les deux milieux d'intervalles).
 */
// (liste calculée au build : scripts/build-content.mjs → src/data/conflicts.json)
const WARS = CONFLICTS.map(({ civId, ...war }) => ({ ...war, ref: findCivilization(civId) }))

export function conflictsAt(year) {
  const i = MAP_YEARS.indexOf(year)
  const from = i > 0 ? (MAP_YEARS[i - 1] + year) / 2 : -Infinity
  const to = i < MAP_YEARS.length - 1 ? (year + MAP_YEARS[i + 1]) / 2 : Infinity
  const seen = new Set()
  return WARS.filter((w) => {
    if (w.annee <= from || w.annee > to) return false
    // même guerre vue des deux camps (ex. Qadesh) : un seul point
    const key = `${w.nom}|${w.annee}`
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

// (définis dans lib/data : utilisables sans charger d3 ; ré-exportés ici pour la carte)
export { epochOfYear, nearestMapYear }
