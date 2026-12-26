import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { MAP_YEARS, conflictsAt, epochOfYear, loadLand, loadSnapshot, nearestMapYear, linkTerritoryFor } from '../lib/map'
import { mapYears } from '../lib/revision'
import { findCivilization } from '../lib/data'
import { formatYear } from '../lib/time'
import { haptic } from '../lib/haptics'
import { load, save } from '../lib/storage'
import { useProgress } from '../store/progress'
import useDocumentTitle from '../lib/useDocumentTitle'
import Icon from '../components/ui/Icon'
import WorldMap from '../components/map/WorldMap'
import TimeSlider from '../components/map/TimeSlider'
import LegendeSheet from '../components/map/LegendeSheet'
import CivPreview from '../components/timeline/CivPreview'
import AtlasSwitch, { rememberAtlasView } from '../components/AtlasSwitch'

const YEAR_KEY = 'histomap_map_year'
const DEFAULT_YEAR = 1279
const PLAY_DELAY = 1700 // ms entre deux cartes en lecture automatique
const MARGE_REPERE = 26 // px gardés sous le milieu de la carte pour le repère d'une salle et son contour (paysage)

/** Distance du haut de la page, sans les transformations (l'AppShell anime l'arrivée des pages). */
function hautDansLaPage(element) {
  let haut = 0
  for (let el = element; el; el = el.offsetParent) haut += el.offsetTop
  return haut
}

export default function MapPage() {
  const [params, setParams] = useSearchParams()
  const sectionRef = useRef(null)
  const mapRef = useRef(null)
  const curseurRef = useRef(null)
  const legendeBtnRef = useRef(null)
  const sansAnimation = useReducedMotion()

  // Année : URL (?annee=) > dernière année consultée > 1279
  const year = useMemo(() => {
    const fromUrl = Number(params.get('annee'))
    if (params.has('annee') && Number.isFinite(fromUrl)) return nearestMapYear(fromUrl)
    return nearestMapYear(load(YEAR_KEY, DEFAULT_YEAR))
  }, [params])
  const index = MAP_YEARS.indexOf(year)
  const epoch = epochOfYear(year)
  const selected = params.get('civ') ? findCivilization(params.get('civ')) : null
  // ?salle= (fin de Découvrir) : carte vue depuis cette civilisation, centrée sur elle, sans aperçu.
  // Ignoré si l'id est inconnu ou si elle n'a pas de territoire cette année-là.
  const salleId = params.get('salle')
  const salle = useMemo(() => {
    const ref = salleId ? findCivilization(salleId) : null
    return ref && mapYears(ref.civ, Infinity).includes(year) ? ref : null
  }, [salleId, year])
  const vuDe = salle?.civ.id

  useDocumentTitle(`Carte du monde · ${formatYear(year)}`)

  const setLast = useProgress((s) => s.setLast)
  useEffect(() => {
    setLast({ path: `/carte?annee=${year}`, kind: 'carte', title: `Le monde en ${formatYear(year)}`, subtitle: 'Carte du monde', color: epoch.color })
  }, [year, epoch.color, setLast])

  const update = useCallback(
    (patch) =>
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          for (const [k, v] of Object.entries(patch)) (v == null ? next.delete(k) : next.set(k, String(v)))
          return next
        },
        { replace: true, preventScrollReset: true }
      ),
    [setParams]
  )

  const goTo = useCallback(
    (i) => {
      const y = MAP_YEARS[Math.max(0, Math.min(MAP_YEARS.length - 1, i))]
      save(YEAR_KEY, y)
      // changer d'année, c'est quitter la vue de la salle : la carte redevient celle du monde
      update(y === year ? { annee: y } : { annee: y, salle: null })
    },
    [update, year]
  )

  // ── Cadrage plein écran sur téléphone (< 768 px) ────────────────────────
  // Mesure l'espace hors de la section à partir de <main> (en-tête, bandeau AppBanner, barre d'onglets du bas
  // et safe-area), sans être faussé ni par le transform animé de l'AppShell ni par une page précédente en sortie.
  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined
    const main = section.closest('main')

    if (window.innerWidth < 768 && window.innerHeight >= 480 && window.scrollY > 0) {
      window.scrollTo(0, 0)
    }

    const mesurer = () => {
      if (window.innerWidth >= 768) {
        section.style.removeProperty('--map-chrome')
        section.style.removeProperty('--map-marge-bas')
        section.style.removeProperty('--map-bas')
        section.style.removeProperty('--map-haut')
        section.style.removeProperty('--map-curseur')
        return
      }

      // bas de l'en-tête et du bandeau AppBanner, tous deux collés en haut de l'écran
      const hautContenu = hautDansLaPage(main ?? section)
      let haut = hautContenu

      let basFlux = 0
      for (let el = section.parentElement; el && el !== document.documentElement; el = el.parentElement) {
        const cs = getComputedStyle(el)
        if (main && (el === main || main.contains(el))) {
          haut += (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.borderTopWidth) || 0)
        }
        basFlux += (parseFloat(cs.paddingBottom) || 0) + (parseFloat(cs.borderBottomWidth) || 0) + (parseFloat(cs.marginBottom) || 0)
      }

      let hBarre = 0
      for (const nav of document.querySelectorAll('nav')) {
        const ncs = getComputedStyle(nav)
        if (ncs.display === 'none' || ncs.position !== 'fixed') continue
        const r = nav.getBoundingClientRect()
        if (r.bottom >= window.innerHeight - 4 && r.height > 0) {
          hBarre = Math.max(hBarre, nav.offsetHeight || window.innerHeight - r.top)
        }
      }

      const basCible = hBarre > 0 ? Math.ceil(hBarre + 6) : Math.ceil(basFlux)
      const chrome = Math.ceil(haut + basCible)
      const margeBas = basFlux > basCible ? -Math.ceil(basFlux - basCible) : 0

      section.style.setProperty('--map-haut', `${hautContenu}px`)
      section.style.setProperty('--map-curseur', `${curseurRef.current?.offsetHeight ?? 0}px`)
      section.style.setProperty('--map-bas', `${basCible}px`)
      section.style.setProperty('--map-chrome', hBarre > 0 ? `${chrome}px` : `calc(${chrome}px + env(safe-area-inset-bottom, 0px))`)
      section.style.setProperty('--map-marge-bas', `${margeBas}px`)
    }

    mesurer()
    const ro = new ResizeObserver(mesurer)
    ro.observe(document.body)
    if (main) ro.observe(main)
    window.addEventListener('resize', mesurer)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', mesurer)
    }
  }, [])

  // ── Données ─────────────────────────────────────────────────────────────
  const [land, setLand] = useState(null)
  const [features, setFeatures] = useState(null)
  const [shownYear, setShownYear] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadLand().then(setLand).catch(() => {})
  }, [])

  useEffect(() => {
    let alive = true
    setError(null)
    loadSnapshot(year)
      .then((fc) => {
        if (!alive) return
        setFeatures(fc)
        setShownYear(year)
        // précharge la carte suivante : la lecture automatique reste fluide
        const next = MAP_YEARS[MAP_YEARS.indexOf(year) + 1]
        if (next !== undefined) loadSnapshot(next).catch(() => {})
      })
      .catch((e) => alive && setError(e.message))
    return () => {
      alive = false
    }
  }, [year])

  const loading = shownYear !== year && !error

  // ── Lecture automatique ────────────────────────────────────────────────
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    if (!playing || loading) return
    if (index >= MAP_YEARS.length - 1) {
      setPlaying(false)
      return
    }
    const t = setTimeout(() => goTo(index + 1), PLAY_DELAY)
    return () => clearTimeout(t)
  }, [playing, loading, index, goTo])

  const togglePlay = () => {
    haptic('tap')
    if (!playing && index >= MAP_YEARS.length - 1) goTo(0)
    setPlaying((p) => !p)
  }

  // ── Conflits et tiroir de légende ──────────────────────────────────────
  const [showConflicts, setShowConflicts] = useState(true)
  const [conflict, setConflict] = useState(null)
  const [legendeOuverte, setLegendeOuverte] = useState(false)
  const conflicts = useMemo(() => (showConflicts ? conflictsAt(shownYear ?? year) : []), [showConflicts, shownYear, year])
  useEffect(() => setConflict(null), [year])

  // ── Civilisations visibles sur cette carte ─────────────────────────────
  const visibleCivs = useMemo(() => {
    if (!features || shownYear == null) return []
    const seen = new Map()
    for (const f of features.features) {
      const link = linkTerritoryFor(f.properties, shownYear, vuDe)
      if (link && !link.colony && !seen.has(link.civ.id)) seen.set(link.civ.id, link)
    }
    return [...seen.values()].sort((a, b) => a.civ.label.localeCompare(b.civ.label, 'fr'))
  }, [features, shownYear, vuDe])

  // Arrivée depuis une salle : sur grand écran, amène la carte à l'écran. En paysage sur téléphone, le bas de la carte
  // passe sous le curseur collé : défile juste assez pour que son milieu, où se trouve le territoire, reste au-dessus.
  // En portrait, toute la carte est déjà visible.
  const carteRef = useRef(null)
  useEffect(() => {
    if (!vuDe || shownYear !== year) return
    const carte = carteRef.current
    if (!carte) return
    if (window.innerWidth >= 768) carte.scrollIntoView({ block: 'center' })
    else if (window.innerHeight < 480) {
      const bas = parseFloat(sectionRef.current.style.getPropertyValue('--map-bas')) || 0
      const hautCurseur = window.innerHeight - bas - curseurRef.current.offsetHeight
      const milieu = hautDansLaPage(carte) + carte.offsetHeight / 2
      window.scrollTo({ top: Math.max(0, milieu + MARGE_REPERE - hautCurseur) })
    }
  }, [vuDe, shownYear, year])

  const [toast, setToast] = useState(null)
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(t)
  }, [toast])

  const onSelectTerritory = useCallback(
    (shape) => {
      if (shape.link) {
        haptic('select')
        setConflict(null)
        update({ civ: shape.link.civ.id })
      } else {
        setToast(`${shape.name} : pas encore de fiche HistoMap`)
      }
    },
    [update]
  )

  const selectFromList = (link) => {
    haptic('select')
    setLegendeOuverte(false)
    update({ civ: link.civ.id })
    mapRef.current?.focusCiv(link.civ.id)
  }

  useEffect(() => rememberAtlasView('carte'), [])

  return (
    <section ref={sectionRef} className="map-page-mobile flex flex-col md:block">
      <AtlasSwitch current="carte" className="map-bascule shrink-0 mb-2 md:mb-5" />
      {/* En-tête : titre h1 accessible aux lecteurs d'écran sur téléphone, affiché à partir de 768 px */}
      <div className="sr-only md:not-sr-only md:flex md:flex-wrap md:items-end md:justify-between md:gap-3 md:mb-4">
        <div>
          <p className="hidden md:block eyebrow mb-1">Carte du monde</p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
            Le monde en <span className="tabular-nums">{formatYear(year)}</span>
          </h1>
        </div>
        <Link
          to={`/frise/${epoch.id}`}
          className="hidden md:inline-flex items-center gap-2 h-11 pl-2 pr-3.5 rounded-xl bg-surface border border-line text-sm font-medium text-ink hover:border-muted/40 transition"
        >
          <span className="w-6 h-6 rounded-lg" style={{ background: epoch.color }} />
          {epoch.label} <span className="text-muted">· voir la frise</span>
          <Icon name="arrowRight" size={16} className="text-muted" />
        </Link>
      </div>

      <div className="card flex-1 min-h-0 flex flex-col md:block md:overflow-hidden">
        {/* Carte */}
        <div
          ref={carteRef}
          className="map-cadre relative flex-1 min-h-[200px] md:flex-none md:h-[62vh] md:min-h-[360px] md:max-h-[760px] overflow-hidden overscroll-none rounded-t-xl2 md:rounded-none"
        >
          <WorldMap
            ref={mapRef}
            year={shownYear ?? year}
            features={features}
            land={land}
            conflicts={conflicts}
            vuDe={vuDe}
            selectedCivId={selected?.civ.id ?? vuDe}
            onSelectTerritory={onSelectTerritory}
            onSelectConflict={(c) => {
              haptic('select')
              setConflict(c)
            }}
            selectedConflictKey={conflict ? `${conflict.nom}|${conflict.annee}` : null}
          />

          {/* Grande année en surimpression */}
          <div className="map-annee pointer-events-none absolute left-3 top-3 sm:left-4 sm:top-4 px-3 py-1.5 rounded-2xl glass shadow-soft">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.p
                key={year}
                initial={sansAnimation ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: sansAnimation ? 0 : 0.25 }}
                className="font-display text-2xl sm:text-4xl font-bold text-ink tabular-nums"
              >
                {formatYear(year)}
              </motion.p>
            </AnimatePresence>
            {loading && <p className="text-xs text-muted mt-1 animate-pulse">Chargement de la carte…</p>}
            {error && <p className="text-xs text-danger mt-1 pointer-events-auto">{error}</p>}
          </div>

          {/* Contrôles de zoom et calques */}
          <div className="map-zooms absolute right-3 top-3 flex flex-col gap-1.5">
            <MapButton label="Zoomer" onClick={() => mapRef.current?.zoomBy(1.6)}><Icon name="plus" size={18} /></MapButton>
            <MapButton label="Dézoomer" onClick={() => mapRef.current?.zoomBy(1 / 1.6)}><Icon name="minus" size={18} /></MapButton>
            <MapButton label="Vue d’ensemble" onClick={() => mapRef.current?.reset()}><Icon name="globe" size={18} /></MapButton>
            <MapButton
              label={showConflicts ? 'Masquer les conflits' : 'Afficher les conflits'}
              active={showConflicts}
              onClick={() => setShowConflicts((v) => !v)}
            >
              <Icon name="swords" size={18} />
            </MapButton>
          </div>
        </div>

        {/* Curseur temporel (et repère d'ancrage bas pour le bouton du tiroir, la fiche d'un conflit et le message court, jamais cachés) */}
        <div ref={curseurRef} className="map-curseur-mobile relative shrink-0 px-3 py-1.5 sm:px-5 md:pt-4 md:pb-0 bg-surface border-t border-line rounded-b-xl2 md:rounded-none">
          {/* Bouton du tiroir sur téléphone (< 768 px) */}
          <button
            ref={legendeBtnRef}
            type="button"
            onClick={() => {
              haptic('tap')
              setLegendeOuverte(true)
            }}
            aria-haspopup="dialog"
            aria-expanded={legendeOuverte}
            className="map-bouton-civs md:hidden absolute left-3 bottom-full mb-3 z-[5] inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-xl bg-surface/95 border border-line text-ink text-sm font-semibold shadow-soft active:scale-95 transition"
          >
            <Icon name="layers" size={16} className="text-accent shrink-0" />
            <span>
              Civilisations · <span className="tabular-nums">{visibleCivs.length}</span>
            </span>
          </button>

          {/* Fiche d'un conflit : posée au-dessus du curseur */}
          <AnimatePresence>
            {conflict && <ConflictCard conflict={conflict} sansAnimation={sansAnimation} onClose={() => setConflict(null)} />}
          </AnimatePresence>

          {/* Message court (territoire sans fiche) : au-dessus du curseur et du bouton Civilisations. Centré par ses
              marges : framer-motion écrit `transform` et effacerait un `-translate-x-1/2`. */}
          <AnimatePresence>
            {toast && (
              <motion.p
                initial={sansAnimation ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={sansAnimation ? { duration: 0 } : undefined}
                className="map-message pointer-events-none absolute inset-x-0 mx-auto w-fit max-w-[90%] bottom-full mb-16 md:mb-3 z-20 px-3.5 py-2 rounded-xl bg-ink text-bg text-sm text-center shadow-lift"
                role="status"
              >
                {toast}
              </motion.p>
            )}
          </AnimatePresence>

          <div className="flex-1 min-w-0">
            <TimeSlider index={index} onChange={goTo} playing={playing} onTogglePlay={togglePlay} />
          </div>
        </div>

        {/* Légende (à partir de 768 px) */}
        <div className="hidden md:flex px-4 sm:px-5 py-3 border-t border-line flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
          <Legend swatch={<span className="w-3.5 h-3.5 rounded bg-accent" />}>Civilisation avec fiche (cliquable)</Legend>
          <Legend swatch={<span className="w-3.5 h-3.5 rounded bg-accent/40" />}>Territoire sous sa domination</Legend>
          <Legend swatch={<span className="w-3.5 h-3.5 rounded border border-line" style={{ background: 'var(--map-other)' }} />}>Autres peuples et États</Legend>
          <Legend swatch={<span className="w-3 h-3 rounded-full bg-danger ring-2 ring-surface" />}>Conflit de cette période</Legend>
        </div>
      </div>

      {/* Civilisations présentes sur cette carte (à partir de 768 px) */}
      <section className="hidden md:block mt-6" aria-labelledby="visible-civs">
        <h2 id="visible-civs" className="eyebrow mb-3">
          Sur cette carte · {visibleCivs.length} civilisation{visibleCivs.length > 1 ? 's' : ''} HistoMap
        </h2>
        {visibleCivs.length === 0 ? (
          <p className="text-sm text-muted">Aucune civilisation HistoMap sur cette carte : essaie une autre année.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {visibleCivs.map((link) => (
              <button
                key={link.civ.id}
                type="button"
                onClick={() => selectFromList(link)}
                className={`inline-flex items-center gap-2 h-11 px-3.5 rounded-xl border text-sm transition ${
                  selected?.civ.id === link.civ.id ? 'border-ink bg-surface text-ink font-medium' : 'border-line bg-surface text-ink hover:border-muted/40'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: link.civ.color }} />
                {link.civ.label}
              </button>
            ))}
          </div>
        )}
        <p className="mt-6 text-[11px] text-muted">
          Frontières : projet <a className="underline hover:text-ink" href="https://github.com/aourednik/historical-basemaps" target="_blank" rel="noreferrer">historical-basemaps</a> (A. Ourednik, GPL-3.0), approximatives pour les périodes anciennes.
          Chaque cran du curseur est une carte : l’écart entre deux crans n’est pas constant.
        </p>
      </section>

      {legendeOuverte && (
        <LegendeSheet
          opener={legendeBtnRef}
          onClose={() => setLegendeOuverte(false)}
          epoch={epoch}
          visibleCivs={visibleCivs}
          selectedCivId={selected?.civ.id ?? vuDe}
          onSelectCiv={selectFromList}
        />
      )}

      <AnimatePresence>
        {selected && (
          <CivPreview
            key="preview"
            civ={selected.civ}
            epoch={selected.epoch}
            continent={selected.continent}
            onClose={() => update({ civ: null })}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

function MapButton({ label, onClick, active, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      aria-pressed={active}
      className={`grid place-items-center w-11 h-11 rounded-xl shadow-soft border transition active:scale-95 ${
        active === false ? 'bg-surface/80 text-muted border-line' : active ? 'bg-ink text-bg border-ink' : 'bg-surface/90 text-ink border-line hover:bg-surface'
      }`}
    >
      {children}
    </button>
  )
}

function Legend({ swatch, children }) {
  return (
    <span className="inline-flex items-center gap-2">
      {swatch}
      {children}
    </span>
  )
}

function ConflictCard({ conflict, sansAnimation, onClose }) {
  const { ref } = conflict
  return (
    <motion.div
      initial={sansAnimation ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={sansAnimation ? { duration: 0 } : undefined}
      className="map-fiche-conflit absolute left-3 right-3 bottom-full mb-3 sm:right-auto sm:w-[340px] max-h-[min(340px,calc(100vh-9.5rem))] supports-[height:100dvh]:max-h-[min(340px,calc(100dvh-9.5rem))] md:max-h-none flex flex-col overflow-hidden bg-surface border border-line rounded-xl2 shadow-lift z-10"
      role="dialog"
      aria-label={conflict.nom}
    >
      <button onClick={onClose} className="btn-icon absolute z-10 top-1 right-1 bg-surface" aria-label="Fermer">
        <Icon name="close" size={18} />
      </button>
      {/* Seul le texte défile : « Fermer » reste en place (clé : un autre conflit se lit depuis le début) */}
      <div key={`${conflict.nom}|${conflict.annee}`} className="map-fiche-texte min-h-0 overflow-y-auto overscroll-contain p-4">
        <p className="eyebrow text-danger flex items-center gap-1.5">
          <Icon name="swords" size={14} /> Conflit · {formatYear(conflict.annee)}
        </p>
        <h3 className="font-display text-lg font-semibold text-ink leading-tight mt-1 pr-10">{conflict.nom}</h3>
        {conflict.adversaires?.length > 0 && (
          <p className="text-xs text-muted mt-2">
            <span className="font-semibold text-ink">Face à : </span>
            {conflict.adversaires.join(', ')}
          </p>
        )}
        {conflict.vainqueur && (
          <p className="text-xs text-muted mt-1">
            <span className="font-semibold text-ink">Vainqueur : </span>
            {conflict.vainqueur}
          </p>
        )}
        {conflict.consequences && <p className="text-sm text-muted mt-2 leading-relaxed line-clamp-3">{conflict.consequences}</p>}
        {conflict.dossier && (
          <Link to={`/guerres/${conflict.dossier}`} className="mt-3 mr-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:underline">
            <Icon name="layers" size={14} /> Dossier complet de la guerre
          </Link>
        )}
        <Link
          to={`/frise/${ref.epoch.id}/${ref.civ.id}`}
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
        >
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: ref.civ.color }} />
          Fiche : {ref.civ.label} <Icon name="arrowRight" size={14} />
        </Link>
      </div>
    </motion.div>
  )
}
