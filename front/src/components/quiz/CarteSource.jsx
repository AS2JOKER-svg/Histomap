import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import { cartesDe } from '../../lib/questionsCartes'
import Icon from '../ui/Icon'
import RevisionCard from '../revision/RevisionCard'

/**
 * D'après les cartes d'un chapitre (`chapterCards`) : pour une question, `source` = titre(s) des cartes
 * où se lit sa réponse (null si aucune) et `cartes` = ces cartes. Couverture, lignée et bilan n'ont pas
 * de titre : ils ne sont jamais des sources.
 */
export function sourcesDe(toutes) {
  const titre = (c) => c.title ?? c.nom ?? c.kicker
  const byId = Object.fromEntries(toutes.map((c) => [c.id, c]))
  return (q) => {
    const cartes = (cartesDe(q) ?? []).map((id) => byId[id]).filter((c) => c && titre(c))
    return { source: cartes.length ? cartes.map(titre).join(' ; ') : null, cartes }
  }
}

/**
 * « Revoir la carte » (ticket 101) : bouton + feuille du bas en lecture seule, sans écriture dans la progression.
 * `nuit` : bouton posé sur fond encre. `decritPar` : id du texte de la question, quand plusieurs boutons se suivent.
 */
export default function CarteSource({ cartes, civ, nuit, decritPar, className = '' }) {
  const [ouvert, setOuvert] = useState(false)
  const bouton = useRef(null)
  if (!cartes?.length) return null
  const libelle = cartes.length > 1 ? 'Revoir les cartes' : 'Revoir la carte'
  return (
    <>
      <button
        ref={bouton}
        type="button"
        onClick={() => setOuvert(true)}
        aria-haspopup="dialog"
        aria-describedby={decritPar}
        className={`${nuit ? 'btn border hover:brightness-125' : 'btn-secondary'} font-semibold ${className}`}
        style={nuit ? { borderColor: '#a8791c', color: '#e0c27a' } : undefined}
      >
        <Icon name="cards" size={17} /> {libelle}
      </button>
      {ouvert && <Feuille cartes={cartes} civ={civ} titre={libelle} opener={bouton} onClose={() => setOuvert(false)} />}
    </>
  )
}

/**
 * La feuille, au-dessus des écrans plein écran (z-50, et z-[60] de la bienvenue). Posée sur `body` (les
 * ancêtres animés par framer-motion fausseraient `position: fixed`), l'application restant inerte derrière.
 */
function Feuille({ cartes, civ, titre, opener, onClose }) {
  const fermer = useRef(null)
  const idTitre = useId()

  useEffect(() => {
    const app = document.getElementById('root')
    const retour = opener.current
    app?.setAttribute('inert', '')
    fermer.current?.focus({ preventScroll: true })
    return () => {
      app?.removeAttribute('inert')
      if (retour && document.contains(retour)) retour.focus({ preventScroll: true })
    }
  }, [opener])

  // En capture : aucune touche n'atteint les raccourcis de l'écran derrière (Entrée et Tab gardent leur effet natif).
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
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center sm:p-4">
      <motion.div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClose} />
      <motion.section
        role="dialog"
        aria-modal="true"
        aria-labelledby={idTitre}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 30, stiffness: 340 }}
        className="relative w-full sm:w-[480px] max-h-[88vh] supports-[height:100dvh]:max-h-[88dvh] flex flex-col bg-bg text-ink text-left rounded-t-4xl sm:rounded-4xl sm:border sm:border-line shadow-lift"
      >
        <span aria-hidden="true" className="sm:hidden block mx-auto mt-2.5 w-11 h-[5px] shrink-0 rounded-full bg-line" />
        <h2 id={idTitre} className="shrink-0 px-5 pt-3 pb-3 font-display text-[26px] font-bold leading-tight">{titre}</h2>
        {/* une seule zone qui défile, atteignable au clavier */}
        <div tabIndex={0} role="group" aria-label="Contenu" className="min-h-0 overflow-y-auto overscroll-contain px-4 pb-1 space-y-3">
          {cartes.map((c) => (
            <div key={c.id} className="bg-surface border border-line rounded-2xl shadow-soft overflow-hidden">
              <RevisionCard card={c} civ={civ} />
            </div>
          ))}
        </div>
        <div className="shrink-0 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <button ref={fermer} type="button" onClick={onClose} className="btn-primary w-full h-12 font-semibold">Fermer</button>
        </div>
      </motion.section>
    </div>,
    document.body,
  )
}
