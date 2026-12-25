/**
 * carteParcours.js — Mise en page de la carte du parcours (V3.1, sprint 30)
 * ===========================================================================
 * Fonctions pures, sans React : elles reçoivent la liste des salles du chemin déjà décrites (nom affiché,
 * salle en cours, annexes…) et rendent la géométrie de la carte. Testées par scripts/test-aventure.mjs :
 * aucun chevauchement, rien hors de l'écran, la route ne traverse aucun bouton d'annexes, à toutes les largeurs et
 * pour tous les fils rouges.
 *
 * Décisions (CLAUDE.md § V3.1, maquettes du sprint 27, points tranchés le 17/11/2026 et ticket 105 du 25/12/2026) :
 *   - une carte verticale, de bas (Préhistoire) en haut (arrivée), chemin en serpentin ;
 *   - une porte par monde, en bas de son monde ; l'arrivée tout en haut ;
 *   - pastilles rondes (salle en cours plus grosse, avec « Jouer » sous son nom), nom court et étoiles dessous ;
 *   - bouton « N annexes » (≥ 44 px, « 2 / 4 faites ») à côté de chaque salle qui en a, du côté opposé
 *     à la route, ouvrant la liste complète (AnnexesSheet) ;
 *   - bulle « À revoir » de l'autre côté de la salle en cours.
 *
 * Repère : x de gauche à droite ; on empile de bas en haut en « hauteur depuis le bas » (h), puis tout est
 * converti en y de haut en bas (repère du DOM) : y = hauteur totale − h.
 */

import { aRattraper, cheminDe, estOuvert, estTronc, ilots, nomCourt, ouverture, salleDe, salleEnCours } from './aventure.js'

export const GEO = {
  marge: 8, // bord de l'écran
  amplitude: 46, // écart du serpentin de part et d'autre du centre
  r: 30, // rayon d'une pastille
  rCours: 42, // rayon de la salle en cours
  annexes: { l: 100, h: 48 }, // bouton « N annexes » (« 10 / 11 faites » tient en entier ; zone de toucher ≥ 44 px)
  ecart: 18, // espace vertical minimal entre deux éléments
  porte: 104, // hauteur d'une porte de monde
  arrivee: 236, // hauteur du bloc d'arrivée
  arriveeCentre: 94, // centre de son médaillon (fin de la route), depuis le haut
  bas: 16, // marge sous la première porte
  etiquette: { l: 132, ligne: 18, ligneCours: 22, etoiles: 17, rattraper: 24, haut: 5 },
  jouer: { l: 112, h: 44, ecart: 8 },
  revoir: { d: 56, pas: 46, etiquette: 18 },
  filigrane: 120, // pictogrammes du décor
}

/** Nombre de lignes d'un nom sur une étiquette (≈ 7,4 px par caractère en 16 px, 8,8 px en 19 px). */
export const lignesNom = (nom, cours = false) => (String(nom).length * (cours ? 8.8 : 7.4) > GEO.etiquette.l - 14 ? 2 : 1)

/** Hauteur de l'étiquette d'une salle (nom, étoiles, « À rattraper »). */
function hauteurEtiquette(s) {
  const E = GEO.etiquette
  return lignesNom(s.nom, s.cours) * (s.cours ? E.ligneCours : E.ligne) + (s.etoiles ? E.etoiles : 0) + (s.rattraper ? E.rattraper : 0) + 4
}

/**
 * Résumé des annexes d'une salle pour son bouton sur la carte.
 * → null s'il n'y en a aucune, sinon { total, faites, ouvertes, fermees, etat: 'fermee' | 'ouverte' | 'faite', reprendre,
 *   titre (« 4 annexes »), compteur (2e ligne : « fermées », « 2 / 4 faites » ou « faites »), avancement (« 2 sur 4 faites ») }
 * « faite(s) » et « fermée(s) » s'accordent avec le total.
 */
export function resumeAnnexes(annexes = []) {
  const total = annexes.length
  if (!total) return null
  const faites = annexes.filter((b) => b.etat === 'faite').length
  const ouvertes = annexes.filter((b) => b.etat === 'ouverte').length
  const fermees = total - faites - ouvertes
  const etat = faites === total ? 'faite' : fermees === total ? 'fermee' : 'ouverte'
  const s = total > 1 ? 's' : ''
  const reprendre = annexes.some((b) => b.reprendre)
  return {
    total,
    faites,
    ouvertes,
    fermees,
    etat,
    reprendre,
    titre: `${total} annexe${s}`,
    compteur: { fermee: `fermée${s}`, ouverte: `${faites} / ${total} faite${s}`, faite: `faite${s}` }[etat],
    avancement: `${faites} sur ${total} faite${s}`,
  }
}

/** Nom accessible du bouton d'annexes : salle, nombre d'annexes, nombre faites, état. */
export function labelBoutonAnnexes(labelSalle, annexes = []) {
  const r = resumeAnnexes(annexes)
  if (!r) return ''
  const faites = `${r.faites} ${r.faites > 1 ? 'faites' : 'faite'} sur ${r.total}`
  const etat =
    r.etat === 'fermee'
      ? r.total > 1
        ? 'toutes fermées'
        : 'fermée'
      : r.etat === 'faite'
        ? r.total > 1
          ? 'toutes faites'
          : 'terminée'
        : r.ouvertes > 0
          ? r.total > 1
            ? `${r.ouvertes} à faire`
            : 'à faire'
          : r.total - r.faites > 1
            ? 'les autres fermées'
            : 'l’autre fermée'
  return `${r.titre}, salle ${labelSalle}, ${faites}, ${etat}${r.reprendre ? ', séance commencée' : ''}`
}

/**
 * Mise en page de la carte.
 * @param {object[]} salles  salles du chemin, dans l'ordre : { id, w (monde), nom (nom affiché), cours, etoiles
 *                           (ligne d'étoiles), rattraper, revoir (bulle « À revoir » à côté), annexes }
 * @param {object} options   { largeur, mondes (nombre de mondes) }
 * @returns {{ largeur, hauteur, salles, portes, arrivee, bandes, route, rangRoute, longueurs, filigranes }}
 */
export function disposerCarte(salles, { largeur, mondes = 5 }) {
  const G = GEO
  const W = Math.max(300, Math.round(largeur))
  const cx = W / 2
  const A = Math.min(G.amplitude, Math.round(W * 0.12))
  const xSalle = (i) => Math.round(cx + A * Math.sin(i * 0.95 + 0.4))

  // Points de passage de la route (hors étages) : porte 0, salles, portes suivantes, arrivée ; leur x d'abord.
  const xs = salles.map((_, i) => xSalle(i))
  const xSuivant = (i) => (i + 1 < salles.length && salles[i + 1].w === salles[i].w ? xs[i + 1] : cx)

  const out = [] // salles placées (h depuis le bas)
  const portes = []
  const route = [] // [x, h]
  const rangRoute = [] // index de chaque salle dans `route`
  let plafond = G.bas // plus haut point occupé
  let monde = -1

  const porte = (w) => {
    const bas = plafond + (w > 0 ? G.ecart : 0)
    portes.push({ w, bas, haut: bas + G.porte })
    route.push([cx, bas + G.porte / 2])
    plafond = bas + G.porte
  }

  salles.forEach((s, i) => {
    while (monde < s.w) porte(++monde)
    const r = s.cours ? G.rCours : G.r
    const hEt = hauteurEtiquette(s)
    const dessous = r + G.etiquette.haut + hEt + (s.cours ? G.jouer.ecart + G.jouer.h : 0)
    const h = plafond + G.ecart + dessous
    const x = xs[i]
    const p = { id: s.id, w: s.w, x, h, r, cours: !!s.cours }
    p.etiquette = { x: x - G.etiquette.l / 2, l: G.etiquette.l, haut: h - r - G.etiquette.haut, bas: h - r - G.etiquette.haut - hEt }
    if (s.cours) p.jouer = { x: x - G.jouer.l / 2, l: G.jouer.l, haut: p.etiquette.bas - G.jouer.ecart, bas: p.etiquette.bas - G.jouer.ecart - G.jouer.h }
    let haut = h + r

    // Bouton « N annexes » : du côté opposé à la route qui monte, collé à la salle, sinon repoussé au-delà de la route
    if (s.annexes?.length) {
      const { l, h: hB } = G.annexes
      const xN = xSuivant(i)
      const dx = xN - x
      const pref = Math.abs(dx) > 12 ? -Math.sign(dx) : x > cx ? -1 : 1
      const route0 = Math.min(x, xN) - 30 // la route (et son dépassement de courbe) reste entre route0 et route1
      const route1 = Math.max(x, xN) + 30
      let choix = null
      for (const cote of [pref, -pref]) {
        const xIn = cote > 0 ? Math.max(x + r + 8, route1) : Math.min(x - r - 8, route0)
        const x0 = cote > 0 ? xIn : xIn - l
        if (x0 >= G.marge && x0 + l <= W - G.marge) {
          choix = { cote, x0 }
          break
        }
      }
      if (!choix) choix = { cote: pref, x0: pref > 0 ? W - G.marge - l : G.marge }
      const { cote, x0 } = choix
      const bas = h - hB / 2
      p.annexes = {
        x: x0,
        l,
        bas,
        haut: bas + hB,
        cote,
        tige: cote > 0 ? [x + r, x0] : [x0 + l, x - r],
      }
      haut = Math.max(haut, bas + hB)
    }

    // Bulle « À revoir » : de l'autre côté de la salle (côté de la route), à hauteur de la pastille
    if (s.revoir) {
      const cote = p.annexes ? -p.annexes.cote : x > cx ? -1 : 1
      const d = G.revoir.d
      let bx = x + cote * (r + G.revoir.pas) - d / 2
      bx = Math.min(W - G.marge - d, Math.max(G.marge, bx))
      // son étiquette (dessous) reste au-dessus de celle de la salle
      const bas = h - r - G.etiquette.haut + G.revoir.etiquette + 3
      p.revoir = { x: bx, l: d, haut: bas + d, bas, etiquette: { x: Math.min(W - 80, Math.max(0, bx + d / 2 - 40)), l: 80, haut: bas, bas: bas - G.revoir.etiquette } }
      haut = Math.max(haut, p.revoir.haut)
    }

    rangRoute.push(route.length)
    route.push([x, h])
    out.push(p)
    plafond = haut
  })
  while (monde < mondes - 1) porte(++monde)

  // Arrivée
  const arriveeBas = plafond + G.ecart + 24
  const H = arriveeBas + G.arrivee
  route.push([cx, H - GEO.arriveeCentre]) // centre du médaillon de l'arrivée

  // Conversion en y (haut → bas)
  const Y = (h) => H - h
  const rect = (o) => ({ x: o.x, y: Y(o.haut), l: o.l, h: o.haut - o.bas })
  const sallesY = out.map((p) => ({
    id: p.id,
    w: p.w,
    x: p.x,
    y: Y(p.h),
    r: p.r,
    cours: p.cours,
    etiquette: rect(p.etiquette),
    jouer: p.jouer && rect(p.jouer),
    revoir: p.revoir && { ...rect(p.revoir), etiquette: rect(p.revoir.etiquette) },
    annexes: p.annexes && {
      ...rect(p.annexes),
      cote: p.annexes.cote,
      tige: { x1: p.annexes.tige[0], x2: p.annexes.tige[1], y: Y(p.h) },
    },
  }))
  const portesY = portes.map((g) => ({ w: g.w, y: Y(g.haut), h: G.porte }))
  const routeY = route.map(([x, h]) => [x, Y(h)])

  // Bandes de couleur des mondes : de la porte du monde jusqu'à la porte suivante (le dernier jusqu'en haut)
  const bandes = portesY.map((g, k) => {
    const haut = k + 1 < portesY.length ? portesY[k + 1].y + G.porte / 2 : 0
    const bas = k === 0 ? H : g.y + G.porte / 2
    return { w: g.w, y: haut, h: bas - haut }
  })

  // Pictogrammes du décor : un tous les ≈ 420 px dans chaque bande, en alternant les bords (à moitié hors de l'écran)
  const filigranes = []
  bandes.forEach((b) => {
    const n = Math.max(1, Math.floor(b.h / 420))
    for (let k = 0; k < n; k++) {
      const y = b.y + b.h - G.porte - (k + 0.6) * (b.h - G.porte) / n
      filigranes.push({ w: b.w, k, x: (k + b.w) % 2 ? W - G.filigrane + 18 : -18, y: Math.round(y - G.filigrane / 2) })
    }
  })

  return {
    largeur: W,
    hauteur: H,
    salles: sallesY,
    portes: portesY,
    arrivee: { y: 0, h: G.arrivee },
    bandes,
    route: routeY,
    rangRoute,
    longueurs: longueursRoute(routeY),
    filigranes,
  }
}

// ── Modèle : ce que montre la carte pour un joueur ───────────────────────────

/**
 * Salles du chemin d'un joueur, prêtes pour disposerCarte et pour l'affichage.
 * @param {(id: string) => string} nom  nom complet d'une salle (fiche) ; le nom affiché est son nom court
 * @param {string|null} revoir          salle en cours à côté de laquelle mettre la bulle « À revoir » (ou null)
 * → [{ id, w, nom, label, etat: 'faite' | 'cours' | 'rattraper' | 'ouverte' | 'fermee', ouvert, decouverte, nbEtoiles,
 *      etoiles (ligne d'étoiles), cours, rattraper, fil, reprendre, revoir,
 *      annexes: [{ id, suite, apres, etat, nbEtoiles, reprendre }], boutonAnnexes }]
 * `apres` : pour une suite encore fermée, l'annexe qui la précède et qui l'ouvre ; sinon null.
 */
export function modeleCarte(P, av, { nom = (id) => id, revoir = false } = {}) {
  const enCours = salleEnCours(P, av)
  const rattraper = aRattraper(P, av)
  const tousIlots = ilots(P, av)
  const annexe = ({ id, suite }) => {
    const s = salleDe(av, id)
    const { ouvert, raison } = ouverture(P, av, id)
    return {
      id,
      suite,
      apres: suite && raison?.type === 'parent' ? raison.id : null,
      etat: s.decouverte ? 'faite' : ouvert ? 'ouverte' : 'fermee',
      nbEtoiles: s.etoiles,
      reprendre: !!s.enCours,
    }
  }
  const ch = cheminDe(P, av)
  const revoirSur = revoir ? enCours ?? ch.at(-1) : null // chemin fini : à côté de la dernière salle
  return ch.map((id) => {
    const s = salleDe(av, id)
    const ouvert = estOuvert(P, av, id)
    const cours = id === enCours
    const etat = s.decouverte ? 'faite' : cours ? 'cours' : rattraper.has(id) ? 'rattraper' : ouvert ? 'ouverte' : 'fermee'
    const annexes = (tousIlots.get(id) ?? []).flatMap((g) => g.map(annexe))
    return {
      id,
      w: P.monde.get(id),
      label: nom(id),
      nom: nomCourt(P, id, nom(id)),
      etat,
      ouvert,
      decouverte: s.decouverte,
      nbEtoiles: s.etoiles,
      etoiles: s.decouverte,
      cours,
      rattraper: etat === 'rattraper',
      fil: !estTronc(P, id),
      reprendre: !!s.enCours && !cours,
      revoir: id === revoirSur,
      annexes,
      boutonAnnexes: resumeAnnexes(annexes),
    }
  })
}

/**
 * Où remettre le focus quand le panneau ouvert sur la carte change (croix, Échap, fond ou « Retour »).
 * @param {object[]} salles         modeleCarte(…)
 * @param {{ salle, annexes }} avant  ids du panneau de salle et de la liste d'annexes qui étaient ouverts (ou null)
 * @param {{ salle, annexes }} apres  ceux qui le sont maintenant
 * → { type: 'annexe', id } : ligne de la liste, quand on y revient depuis le panneau d'une annexe ;
 *   { type: 'salle' | 'annexes', id } : pastille ou bouton « N annexes » de la carte, quand plus rien n'est ouvert ;
 *   null : le panneau qui s'ouvre prend lui-même le focus.
 */
export function focusApres(salles, avant, apres) {
  if (apres.salle) return null
  const porteuse = salles.find((s) => s.annexes.some((b) => b.id === avant.salle))
  if (apres.annexes) return porteuse?.id === apres.annexes ? { type: 'annexe', id: avant.salle } : null
  if (avant.salle) return porteuse ? { type: 'annexes', id: porteuse.id } : { type: 'salle', id: avant.salle }
  return avant.annexes ? { type: 'annexes', id: avant.annexes } : null
}

// ── Route : courbe de Catmull-Rom (serpentin), en courbes de Bézier ─────────

const arrondi = (v) => Math.round(v * 10) / 10

/** Points de contrôle du segment k → k+1 (mêmes points pour la route entière et ses morceaux). */
function segment(pts, k) {
  const p0 = pts[k - 1] ?? pts[k]
  const p1 = pts[k]
  const p2 = pts[k + 1]
  const p3 = pts[k + 2] ?? p2
  return [p1, [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6], p2]
}

/** Chemin SVG de la route, du point `de` au point `a` (indices de `route`). */
export function traceRoute(pts, de = 0, a = pts.length - 1) {
  if (a <= de) return ''
  let d = `M${arrondi(pts[de][0])} ${arrondi(pts[de][1])}`
  for (let k = de; k < a; k++) {
    const [, c1, c2, p2] = segment(pts, k)
    d += `C${arrondi(c1[0])} ${arrondi(c1[1])} ${arrondi(c2[0])} ${arrondi(c2[1])} ${arrondi(p2[0])} ${arrondi(p2[1])}`
  }
  return d
}

/** Point de la courbe du segment k à t ∈ [0, 1]. */
export function pointRoute(pts, k, t) {
  const [p1, c1, c2, p2] = segment(pts, k)
  const u = 1 - t
  const f = (i) => u * u * u * p1[i] + 3 * u * u * t * c1[i] + 3 * u * t * t * c2[i] + t * t * t * p2[i]
  return [f(0), f(1)]
}

/** Longueur cumulée de la route à chaque point de passage (pour animer le tracé doré). */
function longueursRoute(pts) {
  const L = [0]
  for (let k = 0; k < pts.length - 1; k++) {
    let l = 0
    let prec = pts[k]
    for (let j = 1; j <= 16; j++) {
      const p = pointRoute(pts, k, j / 16)
      l += Math.hypot(p[0] - prec[0], p[1] - prec[1])
      prec = p
    }
    L.push(L[k] + l)
  }
  return L
}

/**
 * Rectangles occupés (pour les tests et le défilement) : pastilles, étiquettes, « Jouer », boutons d'annexes,
 * « À revoir », portes, arrivée. → [{ type, id, x, y, l, h }]
 */
export function rectangles(carte) {
  const out = []
  for (const s of carte.salles) {
    out.push({ type: 'salle', id: s.id, x: s.x - s.r, y: s.y - s.r, l: 2 * s.r, h: 2 * s.r })
    out.push({ type: 'etiquette', id: s.id, ...s.etiquette })
    if (s.jouer) out.push({ type: 'jouer', id: s.id, ...s.jouer })
    if (s.annexes) out.push({ type: 'annexes', id: s.id, x: s.annexes.x, y: s.annexes.y, l: s.annexes.l, h: s.annexes.h })
    if (s.revoir) {
      out.push({ type: 'revoir', id: s.id, x: s.revoir.x, y: s.revoir.y, l: s.revoir.l, h: s.revoir.h })
      out.push({ type: 'revoir-etiquette', id: s.id, ...s.revoir.etiquette })
    }
  }
  for (const g of carte.portes) out.push({ type: 'porte', id: `monde-${g.w}`, x: 0, y: g.y, l: carte.largeur, h: g.h })
  out.push({ type: 'arrivee', id: 'arrivee', x: 0, y: 0, l: carte.largeur, h: carte.arrivee.h })
  return out
}
