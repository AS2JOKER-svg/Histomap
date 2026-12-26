import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { isoler } from '../../lib/isoler'
import Icon from '../ui/Icon'

/**
 * Tiroir du bas sur téléphone : légende des couleurs, lien vers la frise de l’époque, civilisations visibles sur la
 * carte et crédit des frontières. La légende passe avant la liste, longue de plusieurs écrans.
 * Page rendue inerte derrière, focus géré à l’ouverture et au retour.
 */
export default function LegendeSheet({ opener, onClose, epoch, visibleCivs, selectedCivId, onSelectCiv }) {
  const conteneur = useRef(null)
  const fermer = useRef(null)
  const idTitre = useId()
  const sansAnimation = useReducedMotion()

  useEffect(() => {
    const retour = opener?.current
    const liberer = isoler(conteneur.current)
    fermer.current?.focus({ preventScroll: true })
    return () => {
      liberer()
      if (retour && document.contains(retour)) retour.focus({ preventScroll: true })
    }
  }, [opener])

  useEffect(() => {
    const onKey = (e) => {
      e.stopPropagation()
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [onClose])

  return createPortal(
    <div ref={conteneur} className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center sm:p-4">
      <motion.div
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
        initial={sansAnimation ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={sansAnimation ? { duration: 0 } : undefined}
        onClick={onClose}
      />
      <motion.section
        role="dialog"
        aria-modal="true"
        aria-labelledby={idTitre}
        initial={sansAnimation ? false : { y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={sansAnimation ? { duration: 0 } : { type: 'spring', damping: 30, stiffness: 340 }}
        className="relative w-full sm:w-[480px] max-h-[88vh] supports-[height:100dvh]:max-h-[88dvh] flex flex-col bg-bg text-ink text-left rounded-t-4xl sm:rounded-4xl sm:border sm:border-line shadow-lift"
      >
        <div className="shrink-0 flex items-start justify-between gap-3 px-5 pt-5 pb-3 border-b border-line">
          <div>
            <p className="eyebrow">Sur cette carte</p>
            <h2 id={idTitre} className="font-display text-2xl font-bold text-ink leading-tight mt-0.5 tabular-nums">
              {visibleCivs.length} civilisation{visibleCivs.length > 1 ? 's' : ''} HistoMap
            </h2>
          </div>
          <button ref={fermer} type="button" onClick={onClose} className="btn-icon shrink-0 -mr-1 -mt-1" aria-label="Fermer">
            <Icon name="close" size={18} />
          </button>
        </div>

        <div className="min-h-0 overflow-y-auto overscroll-contain px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-5">
          <div>
            <h3 className="eyebrow mb-2.5">Légende</h3>
            <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 text-[13px] leading-snug text-muted">
              <span className="flex items-start gap-2">
                <span className="mt-0.5 w-3.5 h-3.5 rounded bg-accent shrink-0" />
                Civilisation avec fiche (cliquable)
              </span>
              <span className="flex items-start gap-2">
                <span className="mt-0.5 w-3.5 h-3.5 rounded bg-accent/40 shrink-0" />
                Territoire sous sa domination
              </span>
              <span className="flex items-start gap-2">
                <span className="mt-0.5 w-3.5 h-3.5 rounded border border-line shrink-0" style={{ background: 'var(--map-other)' }} />
                Autres peuples et États
              </span>
              <span className="flex items-start gap-2">
                <span className="mt-[3px] mx-px w-3 h-3 rounded-full bg-danger ring-2 ring-surface shrink-0" />
                Conflit de cette période
              </span>
            </div>
          </div>

          <Link
            to={`/frise/${epoch.id}`}
            onClick={onClose}
            className="flex items-center justify-between gap-2 min-h-[44px] pl-2.5 pr-3.5 py-2 rounded-xl bg-surface border border-line text-sm font-medium text-ink hover:border-muted/40 transition"
          >
            <span className="inline-flex items-center gap-2.5 min-w-0">
              <span className="w-6 h-6 rounded-lg shrink-0" style={{ background: epoch.color }} />
              <span className="truncate">
                {epoch.label} <span className="text-muted">· voir la frise</span>
              </span>
            </span>
            <Icon name="arrowRight" size={16} className="text-muted shrink-0" />
          </Link>

          <div className="pt-4 border-t border-line">
            <h3 className="eyebrow mb-2.5">Civilisations</h3>
            {visibleCivs.length === 0 ? (
              <p className="text-sm text-muted">Aucune civilisation HistoMap sur cette carte : essaie une autre année.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {visibleCivs.map((link) => (
                  <button
                    key={link.civ.id}
                    type="button"
                    onClick={() => onSelectCiv(link)}
                    className={`inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-xl border text-sm text-left transition ${
                      selectedCivId === link.civ.id
                        ? 'border-ink bg-surface text-ink font-semibold'
                        : 'border-line bg-surface text-ink hover:border-muted/40'
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: link.civ.color }} />
                    <span>{link.civ.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <p className="pt-3 border-t border-line text-[11px] text-muted leading-relaxed">
            Frontières : projet{' '}
            <a className="underline hover:text-ink" href="https://github.com/aourednik/historical-basemaps" target="_blank" rel="noreferrer">
              historical-basemaps
            </a>{' '}
            (A. Ourednik, GPL-3.0), approximatives pour les périodes anciennes. Chaque cran du curseur est une carte : l’écart entre deux crans n’est pas constant.
          </p>
        </div>
      </motion.section>
    </div>,
    document.body,
  )
}
