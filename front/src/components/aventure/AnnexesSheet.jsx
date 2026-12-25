import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { findCivilization } from '../../lib/data'
import { formatYear } from '../../lib/time'
import Icon from '../ui/Icon'
import EtatSalle from './EtatSalle'

const nomDe = (id) => findCivilization(id)?.civ.label ?? id

/**
 * Liste des annexes d'une salle (ouverte par le bouton « N annexes » sur la carte du parcours).
 * Une ligne par annexe, avec son nom entier, sa date, son continent et son état ; une suite (ouverte par l'annexe
 * qui la précède) est décalée avec « › ». Toucher une annexe ouvre son panneau (SalleSheet), qui nomme la salle à
 * découvrir si elle est fermée. L'en-tête et la croix restent en place, seule la liste défile.
 * Prend le focus à l'ouverture ; à la fermeture, c'est la page qui le rend (focusApres, lib/carteParcours.js).
 */
export default function AnnexesSheet({ salle, onClose, onOuvrir }) {
  const closeRef = useRef(null)
  useEffect(() => closeRef.current?.focus({ preventScroll: true }), [])
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const { total, ouvertes, fermees, avancement } = salle.boutonAnnexes
  return (
    <>
      <motion.div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center pointer-events-none sm:p-4">
        <motion.section
          role="dialog"
          aria-modal="true"
          aria-label={`Annexes, salle ${salle.label}`}
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ type: 'spring', damping: 30, stiffness: 340 }}
          className="pointer-events-auto w-full sm:w-[460px] max-h-[88vh] flex flex-col overflow-hidden bg-bg rounded-t-4xl sm:rounded-4xl sm:border sm:border-line shadow-lift"
        >
          <div className="shrink-0 px-5 pt-3 pb-3 border-b border-line">
            <span aria-hidden="true" className="sm:hidden block mx-auto mb-3 w-11 h-1 rounded-full bg-line" />
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="eyebrow">{total > 1 ? 'Annexes de la salle' : 'Annexe de la salle'}</p>
                <h2 className="font-display text-3xl font-bold text-ink leading-none mt-1">{salle.label}</h2>
                <p className="mt-1.5 text-sm text-muted tabular-nums">
                  {avancement}
                  {ouvertes > 0 && (
                    <>
                      {' · '}
                      <span className="font-bold text-ink">{ouvertes} à jouer</span>
                    </>
                  )}
                </p>
              </div>
              <button ref={closeRef} type="button" onClick={onClose} className="btn-icon -mr-2 shrink-0" aria-label="Fermer">
                <Icon name="close" />
              </button>
            </div>
          </div>
          <div className="min-h-0 overflow-y-auto overscroll-contain px-5 pt-3 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:pb-6">
            <p className="text-sm text-muted leading-snug">
              {fermees > 0
                ? 'Des salles bonus. Touche une annexe avec un cadenas pour savoir quelle salle découvrir d’abord.'
                : 'Des salles bonus, en plus du chemin. Choisis celle que tu veux.'}
            </p>
            <ul className="mt-1">
              {salle.annexes.map((b) => {
                const ref = findCivilization(b.id)
                if (!ref) return null
                return (
                  <li key={b.id} className="border-b border-line last:border-b-0">
                    <button type="button" data-annexe={b.id} onClick={() => onOuvrir(b.id)} className={`w-full min-h-[56px] py-2.5 flex items-center gap-3 text-left ${b.suite ? 'pl-6' : ''}`}>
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
                            {b.apres && ` · s’ouvre après ${nomDe(b.apres)}`}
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
          </div>
        </motion.section>
      </div>
    </>
  )
}
