import { forwardRef, memo, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { geoBounds, geoCentroid, geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo'
import { select } from 'd3-selection'
import { zoom as d3zoom, zoomIdentity, zoomTransform } from 'd3-zoom'
import 'd3-transition' // active selection.transition() pour les zooms animés
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { formatYear } from '../../lib/time'
import { boiteAutour, placerEtiquettes } from '../../lib/etiquettes'
import { cadreTerritoire, linkTerritoryFor } from '../../lib/map'

// Cadre affiché : on coupe l'Antarctique et le Grand Nord, inutiles ici
const FRAME = { type: 'MultiPoint', coordinates: [[-179.9, -56], [179.9, -56], [-179.9, 82], [179.9, 82], [0, -56], [0, 82]] }
const K_MAX = 14
const K_SALLE = 5 // zoom d'arrivée le plus fort de la vue d'une salle : côtes et voisins restent reconnaissables
const LABEL_MIN_AREA = 900 // px² (à zoom 1) pour afficher le nom d'un territoire
const PETIT_TERRITOIRE = 1500 // px² à l'écran (une fois centré) : en dessous, on ajoute un repère

/**
 * Carte du monde historique (SVG + d3-geo).
 * Le zoom est appliqué directement au DOM (pas de re-rendu React à chaque
 * mouvement) : fluide même avec 800 territoires (carte de 1492).
 *
 * ref → { zoomBy(f), reset(), focusCiv(civId) }
 * vuDe : civilisation d'une salle de l'Aventure ; ses territoires sont à son nom (linkTerritoryFor), la carte se
 * centre dessus et un repère signale un territoire minuscule.
 */
const WorldMap = forwardRef(function WorldMap(
  { year, features, land, conflicts, vuDe, selectedCivId, onSelectTerritory, onSelectConflict, selectedConflictKey },
  ref
) {
  const wrapRef = useRef(null)
  const svgRef = useRef(null)
  const gRef = useRef(null)
  const etiquettesRef = useRef(null)
  const mesuresRef = useRef(new Map())
  const appliquerEtiquettesRef = useRef(() => {})
  const zoomRef = useRef(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const [hover, setHover] = useState(null)

  useLayoutEffect(() => {
    const el = wrapRef.current
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const { w, h } = size
  // Écran étroit (téléphone) : le monde entier serait minuscule. On cale la
  // carte sur la hauteur (largeur « virtuelle » vw > w) et on se déplace au doigt.
  const vw = Math.max(w, Math.round((h - 12) * 1.95))
  const path = useMemo(() => {
    if (!w || !h) return null
    return geoPath(geoNaturalEarth1().fitExtent([[6, 6], [vw - 6, h - 6]], FRAME))
  }, [w, h, vw])
  // Vue de départ : centrée sur l'Ancien Monde (longitude 35° E) si la carte déborde
  const home = useMemo(() => {
    if (!path || vw <= w) return zoomIdentity
    const x = path.projection()([35, 20])[0]
    return zoomIdentity.translate(Math.max(w - vw, Math.min(0, w / 2 - x)), 0)
  }, [path, vw, w])

  // ── Zoom / déplacement (souris, molette, pincement) ──────────────────────
  useEffect(() => {
    if (!w || !h) return
    const svg = select(svgRef.current)
    const z = d3zoom()
      .scaleExtent([1, K_MAX])
      .translateExtent([[0, 0], [vw, h]])
      .on('zoom', (e) => {
        gRef.current.setAttribute('transform', e.transform.toString())
        svgRef.current.style.setProperty('--k', e.transform.k)
        setHover(null)
      })
      .on('end', () => appliquerEtiquettesRef.current())
    svg.call(z).on('dblclick.zoom', null)
    svg.call(z.transform, home)
    zoomRef.current = z
    return () => {
      // page quittée pendant un zoom animé : il continuerait d'écrire sur des éléments disparus
      svg.interrupt()
      svg.on('.zoom', null)
    }
  }, [w, h, vw, home])

  // ── Territoires de l'année ──────────────────────────────────────────────
  const shapes = useMemo(() => {
    if (!path || !features) return []
    const liste = features.features.map((f, i) => ({
      key: `${i}-${f.properties.NAME}`,
      d: path(f),
      name: f.properties.NAME,
      link: linkTerritoryFor(f.properties, year, vuDe),
      geometry: f.geometry,
      area: path.area(f),
      centroid: path.centroid(f),
      bounds: path.bounds(f),
    }))
    // le territoire de la salle est dessiné en dernier : aucun voisin ne le recouvre
    if (vuDe) liste.sort((a, b) => (a.link?.civ.id === vuDe) - (b.link?.civ.id === vuDe))
    return liste
  }, [features, path, year, vuDe])

  // ── Territoire de la salle d'où l'on vient : cadrage et repère ──────────
  const vue = useMemo(() => {
    if (!vuDe) return null
    const morceaux = shapes
      .filter((s) => s.link?.civ.id === vuDe && !s.link.colony)
      .flatMap((s) => (s.geometry.type === 'MultiPolygon' ? s.geometry.coordinates : [s.geometry.coordinates]).map((coordinates) => ({ type: 'Polygon', coordinates, civ: s.link.civ })))
      .map((g) => ({ aire: path.area(g), ...emprise(g, path), civ: g.civ }))
    if (!morceaux.length) return null
    const [[x0, y0], [x1, y1]] = cadreTerritoire(morceaux, w, h)
    const k = Math.max(1, Math.min(K_SALLE, 0.6 / Math.max((x1 - x0) / w, (y1 - y0) / h)))
    const principal = morceaux.reduce((a, b) => (b.aire > a.aire ? b : a))
    const aire = morceaux.reduce((n, m) => n + m.aire, 0) * k * k // à l'écran, une fois centré
    return { k, x: (x0 + x1) / 2, y: (y0 + y1) / 2, repere: aire < PETIT_TERRITOIRE ? principal : null }
  }, [vuDe, shapes, path, w, h])

  const sansAnimation = useReducedMotion()
  const dansUneSalle = useRef(false)
  useEffect(() => {
    if (!zoomRef.current) return
    const z = zoomRef.current
    const normal = [[0, 0], [vw, h]]
    if (!vue) {
      z.translateExtent(normal)
      // en quittant la vue d'une salle (année, lecture, paramètre retiré), la carte revient dans les limites du monde
      if (dansUneSalle.current) ramenerDansLeMonde(select(svgRef.current), z, [w, h], normal, sansAnimation)
      dansUneSalle.current = false
      return
    }
    dansUneSalle.current = true
    const centre = zoomIdentity.translate(w / 2, h / 2).scale(vue.k).translate(-vue.x, -vue.y)
    const borne = z.constrain()(centre, [[0, 0], [w, h]], normal)
    // au bord du monde (Hawaï, Tonga, Nouvelle-Zélande), la borne pousserait le territoire sur le côté, voire hors de
    // l'écran : on laisse alors la carte déborder pour le centrer
    const deborde = vue.repere || Math.abs(borne.applyX(vue.x) - w / 2) > w / 4
    z.translateExtent(deborde ? [[-w / 2, -h / 2], [vw + w / 2, h + h / 2]] : normal)
    const cible = deborde ? z.constrain()(centre, [[0, 0], [w, h]], z.translateExtent()) : borne
    const svg = select(svgRef.current)
    if (sansAnimation) svg.call(z.transform, cible)
    else svg.transition().duration(750).call(z.transform, cible)
  }, [vue, home, vw]) // eslint-disable-line react-hooks/exhaustive-deps

  // Un nom par civilisation, sur son plus grand territoire (filtré selon le zoom courant par appliquerEtiquettes)
  const labels = useMemo(() => {
    const best = new Map()
    for (const s of shapes) {
      if (!s.link || s.link.colony || !Number.isFinite(s.centroid[0])) continue
      const prev = best.get(s.link.civ.id)
      if (!prev || s.area > prev.area) best.set(s.link.civ.id, s)
    }
    return [...best.values()]
  }, [shapes])

  // Mesure et placement DOM des étiquettes (sans re-rendre les territoires lors d'un zoom)
  const appliquerEtiquettes = useCallback(() => {
    const svgEl = svgRef.current
    const groupe = etiquettesRef.current
    if (!svgEl || !groupe || !path) return
    const t = zoomTransform(svgEl)
    const k = t.k || 1

    const noeuds = new Map()
    for (const el of groupe.children) {
      const id = el.getAttribute('data-civ')
      if (id) noeuds.set(id, el)
    }

    const entrees = []
    for (const s of labels) {
      const id = s.link.civ.id
      const el = noeuds.get(id)
      if (!el) continue
      const nom = s.link.civ.label
      let m = mesuresRef.current.get(nom)
      if (!m) {
        const prevDisplay = el.style.display
        if (prevDisplay === 'none') el.style.display = ''
        const texte = el.querySelector('text')
        const b = texte?.getBBox?.()
        if (prevDisplay === 'none') el.style.display = prevDisplay
        if (b && b.width > 0 && b.height > 0) {
          // +3 px couvre le contour (strokeWidth 2.5) autour des glyphes
          m = { cx: b.x + b.width / 2, cy: b.y + b.height / 2, largeur: b.width + 3, hauteur: b.height + 3 }
          mesuresRef.current.set(nom, m)
        } else {
          m = { cx: 0, cy: 0, largeur: nom.length * 6.4 + 4, hauteur: 14 }
        }
      }
      if (s.area * k * k < LABEL_MIN_AREA && id !== vuDe && id !== selectedCivId) continue
      const avecRepere = Boolean(vue?.repere && id === vuDe)
      const [x, y] = avecRepere ? vue.repere.centre : s.centroid
      const dyBase = avecRepere ? -21 : 0
      const sx = t.applyX(x + m.cx)
      const sy = t.applyY(y + m.cy) + dyBase
      entrees.push({ id, boite: boiteAutour(sx, sy, m.largeur, m.hauteur), aire: s.area })
    }

    const pastilles = []
    for (const c of conflicts) {
      const p = path.projection()(c.coords)
      if (p) pastilles.push(boiteAutour(t.applyX(p[0]), t.applyY(p[1]), 20, 20))
    }
    if (vue?.repere) {
      pastilles.push(boiteAutour(t.applyX(vue.repere.centre[0]), t.applyY(vue.repere.centre[1]), 18, 18))
    }

    const gardes = placerEtiquettes(entrees, {
      pastilles,
      prioritaires: [selectedCivId, vuDe].filter(Boolean),
      marge: 2,
      decalageMax: 28,
    })

    for (const [id, el] of noeuds) {
      const garde = gardes.get(id)
      if (!garde) {
        el.style.display = 'none'
        el.setAttribute('aria-hidden', 'true')
      } else {
        el.style.display = ''
        el.removeAttribute('aria-hidden')
        const dyBase = vue?.repere && id === vuDe ? -21 : 0
        const totalDy = dyBase + garde.dy
        const dec = el.firstElementChild
        if (dec) dec.style.transform = totalDy ? `translateY(calc(${totalDy}px / var(--k, 1)))` : ''
      }
    }
  }, [path, labels, conflicts, vue, vuDe, selectedCivId])

  appliquerEtiquettesRef.current = appliquerEtiquettes

  useLayoutEffect(() => {
    appliquerEtiquettes()
  }, [appliquerEtiquettes])

  useEffect(() => {
    let actif = true
    document.fonts?.ready?.then(() => {
      if (!actif) return
      mesuresRef.current.clear()
      appliquerEtiquettesRef.current()
    })
    return () => {
      actif = false
    }
  }, [])

  useImperativeHandle(ref, () => ({
    zoomBy(f) {
      const svg = select(svgRef.current)
      if (sansAnimation) svg.call(zoomRef.current.scaleBy, f)
      else svg.transition().duration(300).call(zoomRef.current.scaleBy, f)
    },
    reset() {
      const svg = select(svgRef.current)
      if (sansAnimation) svg.call(zoomRef.current.transform, home)
      else svg.transition().duration(500).call(zoomRef.current.transform, home)
    },
    /** Centre la carte sur les territoires d'une civilisation. */
    focusCiv(civId) {
      const own = shapes.filter((s) => s.link?.civ.id === civId && !s.link.colony)
      if (!own.length) return
      const [[x0, y0], [x1, y1]] = own.reduce(
        ([[a, b], [c, d]], s) => [[Math.min(a, s.bounds[0][0]), Math.min(b, s.bounds[0][1])], [Math.max(c, s.bounds[1][0]), Math.max(d, s.bounds[1][1])]],
        [[Infinity, Infinity], [-Infinity, -Infinity]]
      )
      const k = Math.max(1, Math.min(K_MAX, 0.6 / Math.max((x1 - x0) / w, (y1 - y0) / h)))
      const t = zoomIdentity.translate(w / 2, h / 2).scale(k).translate(-(x0 + x1) / 2, -(y0 + y1) / 2)
      const svg = select(svgRef.current)
      if (sansAnimation) svg.call(zoomRef.current.transform, t)
      else svg.transition().duration(750).call(zoomRef.current.transform, t)
    },
  }))

  // Stable (useCallback) : sinon la couche des territoires serait re-rendue à chaque survol
  const onMove = useCallback((e, s) => {
    if (e.pointerType !== 'mouse') return
    const r = wrapRef.current.getBoundingClientRect()
    setHover({ x: e.clientX - r.left, y: e.clientY - r.top, name: s.name, link: s.link })
  }, [])

  return (
    <div ref={wrapRef} className="absolute inset-0" onPointerLeave={() => setHover(null)}>
      {path && (
        <svg
          ref={svgRef}
          width={w}
          height={h}
          className="map-svg block touch-none select-none cursor-grab active:cursor-grabbing"
          style={{ background: 'var(--map-sea)' }}
          role="img"
          aria-label={`Carte du monde en ${formatYear(year)}`}
        >
          <g ref={gRef}>
            <path d={path(geoGraticule10())} fill="none" stroke="var(--map-grid)" strokeWidth="0.6" />
            {land && <path d={path(land)} fill="var(--map-land)" />}

            <AnimatePresence initial={false}>
              <motion.g
                key={year}
                initial={sansAnimation ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: sansAnimation ? 0 : 0.35 }}
              >
                <Territories
                  shapes={shapes}
                  selectedCivId={selectedCivId}
                  onSelect={onSelectTerritory}
                  onMove={onMove}
                />
              </motion.g>
            </AnimatePresence>

            <g ref={etiquettesRef} pointerEvents="none">
              {labels.map((s) => {
                // territoire minuscule de la salle : le nom suit le repère (le centre de l'ensemble peut être loin)
                const id = s.link.civ.id
                const avecRepere = vue?.repere && id === vuDe
                const [x, y] = avecRepere ? vue.repere.centre : s.centroid
                return (
                  <g key={id} data-civ={id} transform={`translate(${x},${y})`}>
                    {/* décalage vertical hors de map-fixed, à taille d'écran (repère d'une salle ou pastille de conflit) */}
                    <g style={avecRepere ? { transform: 'translateY(calc(-21px / var(--k, 1)))' } : undefined}>
                      <g className="map-fixed">
                        <text
                          textAnchor="middle"
                          dy="0.35em"
                          className="font-body"
                          style={{ fontSize: 10.5, fontWeight: 600, fill: '#fff', paintOrder: 'stroke', stroke: 'rgba(0,0,0,.45)', strokeWidth: 2.5, letterSpacing: '.01em' }}
                        >
                          {s.link.civ.label}
                        </text>
                      </g>
                    </g>
                  </g>
                )
              })}
            </g>

            {conflicts.map((c) => {
              const p = path.projection()(c.coords)
              if (!p) return null
              const key = `${c.nom}|${c.annee}`
              const active = key === selectedConflictKey
              return (
                <g key={key} transform={`translate(${p[0]},${p[1]})`}>
                  <g className="map-fixed">
                    <circle r="7" fill="rgb(var(--c-danger))" className="map-pulse motion-reduce:hidden" pointerEvents="none" />
                    <circle
                      r={active ? 8 : 6}
                      fill="rgb(var(--c-danger))"
                      stroke="#fff"
                      strokeWidth="2"
                      className="cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation()
                        onSelectConflict(c)
                      }}
                      onPointerMove={(e) => onMove(e, { name: `⚔ ${c.nom} (${formatYear(c.annee)})`, link: null })}
                    >
                      <title>{c.nom}</title>
                    </circle>
                  </g>
                </g>
              )
            })}

            {vue?.repere && (
              <g transform={`translate(${vue.repere.centre[0]},${vue.repere.centre[1]})`} pointerEvents="none">
                <g className="map-fixed">
                  <circle r="11" fill={vue.repere.civ.color} className="map-pulse motion-reduce:hidden" />
                  <circle r="6" fill={vue.repere.civ.color} stroke="rgb(var(--c-ink))" strokeWidth="2" />
                </g>
              </g>
            )}
          </g>
        </svg>
      )}

      {hover && (
        <div
          className="pointer-events-none absolute z-10 px-3 py-2 rounded-xl bg-ink text-bg shadow-lift text-xs max-w-[240px]"
          style={{ left: Math.min(hover.x + 14, w - 250), top: Math.max(hover.y - 12, 8), transform: 'translateY(-100%)' }}
        >
          {hover.link ? (
            <>
              <span className="block font-semibold text-[13px]">{hover.link.civ.label}</span>
              <span className="block opacity-75">
                {/* pas le nom brut du fond de carte : il est en anglais et parfois anachronique (ex. « Watassid Morocco » en 1600) */}
                {hover.link.colony ? 'Territoire sous sa domination' : hover.link.civ.period}
              </span>
              <span className="block mt-1 opacity-90">Cliquer pour l'aperçu →</span>
            </>
          ) : (
            <span className="block font-medium">{hover.name}</span>
          )}
        </div>
      )}
    </div>
  )
})

export default WorldMap

/**
 * Ramène la position courante dans les limites du monde, au même zoom (rien si elle y est déjà). Interrompt d'abord
 * le zoom d'arrivée, qui viserait encore hors des limites ; en plein vol, il peut aussi être sous le zoom 1.
 */
function ramenerDansLeMonde(svg, z, [w, h], limites, sansAnimation) {
  svg.interrupt()
  const ici = zoomTransform(svg.node())
  const milieu = ici.invert([w / 2, h / 2])
  const aZoomPermis = ici.k >= 1 ? ici : zoomIdentity.translate(w / 2, h / 2).translate(-milieu[0], -milieu[1])
  const cible = z.constrain()(aZoomPermis, [[0, 0], [w, h]], limites)
  if (cible.k === ici.k && Math.hypot(cible.x - ici.x, cible.y - ici.y) < 0.5) return
  if (sansAnimation) svg.call(z.transform, cible)
  else svg.transition().duration(300).call(z.transform, cible)
}

/**
 * Cadre et centre à l'écran d'un morceau de territoire. À cheval sur le 180e méridien, il est coupé aux deux bords
 * de la carte : on ne garde que le côté où se trouve son centre (sinon la carte se centrerait à l'opposé).
 */
function emprise(g, path) {
  const [[ouest], [est]] = geoBounds(g)
  if (ouest <= est) return { boite: path.bounds(g), centre: path.centroid(g) }
  const milieu = geoCentroid(g)
  const cote = g.coordinates[0].filter(([lon]) => lon >= 0 === milieu[0] >= 0)
  return { boite: path.bounds({ type: 'MultiPoint', coordinates: cote }), centre: path.projection()(milieu) }
}

/** Couche des territoires : mémorisée pour ne pas être recalculée au survol. */
const Territories = memo(function Territories({ shapes, selectedCivId, onSelect, onMove }) {
  return shapes.map((s) => {
    const civ = s.link?.civ
    const selected = civ && civ.id === selectedCivId
    return (
      <path
        key={s.key}
        d={s.d}
        className="map-territory"
        fill={civ ? civ.color : 'var(--map-other)'}
        fillOpacity={civ ? (s.link.colony ? 0.45 : selectedCivId && !selected ? 0.55 : 0.9) : 1}
        stroke={selected ? 'rgb(var(--c-ink))' : 'var(--map-border)'}
        strokeWidth={selected ? 1.6 : 0.5}
        onClick={() => onSelect(s)}
        onPointerMove={(e) => onMove(e, s)}
      />
    )
  })
})
