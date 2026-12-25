import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { findCivilization } from '../../lib/data'
import { formatYear } from '../../lib/time'
import Icon from '../ui/Icon'
import EtatSalle from './EtatSalle'

/**
 * Liste des annexes d'une salle (ouverte par le bouton « N annexes » sur la carte du parcours).
 * Une ligne par annexe, avec son nom entier, sa date, son continent et son état ; une suite (s'ouvre après la
 * précédente) est décalée avec « › ». Toucher une annexe ouvre son panneau (SalleSheet).
 */
export default function AnnexesSheet({ salle, onClose, onOuvrir }) {
  const closeRef = useRef(null)
  const [opener] = useState(() => document.activeElement)
  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true })
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      if (opener instanceof HTMLElement && document.contains(opener)) opener.focus({ preventScroll: true })
    }
  }, [onClose, opener])

  const total = salle.annexes.length
  const faites = salle.annexes.filter((b) => b.etat === 'faite').length
  return (
    <>
      <motion.div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center pointer-events-none sm:p-4">
        <motion.section
          role="dialog"
          aria-modal="true"
          aria-label={`Annexes de ${salle.label}`}
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ type: 'spring', damping: 30, stiffness: 340 }}
          className="pointer-events-auto w-full sm:w-[460px] max-h-[88vh] overflow-y-auto overscroll-contain bg-bg rounded-t-4xl sm:rounded-4xl sm:border sm:border-line shadow-lift px-5 pt-3 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:pb-6"
        >
          <span className="sm:hidden block mx-auto mb-3 w-11 h-1 rounded-full bg-line" />
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="eyebrow">
                {total === 1 ? `Annexe de la salle · ${faites} / 1 faite` : `Annexes de la salle · ${faites} / ${total} ${faites > 1 ? 'faites' : 'faite'}`}
              </p>
              <h2 className="font-display text-3xl font-bold text-ink leading-none mt-1">{salle.label}</h2>
            </div>
            <button ref={closeRef} type="button" onClick={onClose} className="btn-icon -mr-2" aria-label="Fermer">
              <Icon name="close" />
            </button>
          </div>
          <p className="mt-2.5 text-sm text-muted leading-snug">
            Les annexes sont des salles bonus : elles s’ouvrent quand tu as découvert la salle à côté.
          </p>
          <ul className="mt-3 border-t border-line">
            {salle.annexes.map((b) => {
              const ref = findCivilization(b.id)
              if (!ref) return null
              return (
                <li key={b.id} className="border-b border-line">
                  <button type="button" onClick={() => onOuvrir(b.id)} className={`w-full min-h-[56px] py-2.5 flex items-center gap-3 text-left ${b.suite ? 'pl-6' : ''}`}>
                    {b.suite && <span aria-hidden="true" className="-ml-4 text-muted">›</span>}
                    <span className="relative shrink-0">
                      <EtatSalle decouverte={b.etat === 'faite'} etoiles={b.nbEtoiles} ouvert={b.etat !== 'fermee'} taille={30} />
                      {b.reprendre && (
                        <span
                          aria-hidden="true"
                          className="absolute -right-1 -top-1 w-4 h-4 rounded-full grid place-items-center bg-accentbtn text-white border-2"
                          style={{ borderColor: 'rgb(var(--c-bg))' }}
                        >
                          <Icon name="play" size={7} strokeWidth={3} />
                        </span>
                      )}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className={`block font-semibold leading-snug ${b.etat === 'fermee' ? 'text-muted' : 'text-ink'}`}>{ref.civ.label}</span>
                      <span className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-muted tabular-nums">
                        <span>
                          {formatYear(ref.civ.start)} · {ref.continent.label}
                          {b.suite ? ' · après la précédente' : ''}
                        </span>
                        {b.reprendre && <span className="px-1.5 py-0.5 rounded-md font-bold leading-none bg-accentbtn text-white">à reprendre</span>}
                      </span>
                    </span>
                    <Icon name="chevronRight" size={18} className="text-muted shrink-0" />
                  </button>
                </li>
              )
            })}
          </ul>
        </motion.section>
      </div>
    </>
  )
}
