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
 * Le bouton dit le nombre de cartes s'il y en a plusieurs ; `titre` : s'il n'y en a qu'une, son titre, à la suite.
 * `nuit` : bouton posé sur fond encre. `decritPar` : id du texte de la question, quand plusieurs boutons se suivent.
 */
export default function CarteSource({ cartes, civ, titre, nuit, decritPar, className = '' }) {
  const [ouvert, setOuvert] = useState(false)
  const bouton = useRef(null)
  if (!cartes?.length) return null
  const libelle = cartes.length > 1 ? `Revoir les ${cartes.length} cartes` : 'Revoir la carte'
  return (
    <>
      <button
        ref={bouton}
        type="button"
        onClick={() => setOuvert(true)}
        aria-haspopup="dialog"
        aria-describedby={decritPar}
        className={`${nuit ? 'btn border hover:brightness-125' : 'btn-secondary'} font-semibold py-2 ${className}`}
        style={nuit ? { borderColor: '#a8791c', color: '#e0c27a' } : undefined}
      >
        <Icon name="cards" size={17} className="shrink-0" />
        {/* deux lignes au plus ; le nom accessible garde le titre entier */}
        <span className="min-w-0 line-clamp-2 leading-snug">{titre && cartes.length === 1 ? `${libelle}\u00a0: ${titre}` : libelle}</span>
      </button>
      {ouvert && <Feuille cartes={cartes} civ={civ} titre={libelle} opener={bouton} onClose={() => setOuvert(false)} />}
    </>
  )
}

/**
 * Rend inerte tout enfant de `body` sauf `garde`, y compris ceux ajoutés ensuite : le focus et les touchers
 * ne peuvent plus atteindre la page. Les écrans plein écran sont eux-mêmes posés sur `body` (ChapterGate),
 * pas dans `#root`. Rend la fonction qui rétablit l'état d'avant (un `inert` déjà là n'est pas touché).
 */
function isoler(garde) {
  const poses = new Set()
  const inerter = (n) => {
    if (n === garde || !(n instanceof HTMLElement) || n.hasAttribute('inert')) return
    n.setAttribute('inert', '')
    poses.add(n)
  }
  Array.from(document.body.children).forEach(inerter)
  const veille = new MutationObserver((lots) => lots.forEach((lot) => lot.addedNodes.forEach(inerter)))
  veille.observe(document.body, { childList: true })
  return () => {
    veille.disconnect()
    poses.forEach((n) => n.removeAttribute('inert'))
  }
}

/**
 * La feuille, au-dessus des écrans plein écran (z-50, et z-[60] de la bienvenue). Posée sur `body` (les
 * ancêtres animés par framer-motion fausseraient `position: fixed`), tout le reste de la page étant inerte.
 */
function Feuille({ cartes, civ, titre, opener, onClose }) {
  const conteneur = useRef(null)
  const fermer = useRef(null)
  const idTitre = useId()
  const contenu = useRef(null)
  const [reste, setReste] = useState(false) // du contenu reste à lire sous la zone : fondu au-dessus de « Fermer »
  const mesurer = () => {
    const z = contenu.current
    if (z) setReste(z.scrollHeight - z.scrollTop - z.clientHeight > 1)
  }

  // au premier affichage, puis quand la zone ou une carte change de taille (image, carte chargée après coup)
  useEffect(() => {
    const z = contenu.current
    const veille = new ResizeObserver(mesurer)
    ;[z, ...z.children].forEach((el) => veille.observe(el))
    return () => veille.disconnect()
  }, [])

  useEffect(() => {
    const retour = opener.current
    const liberer = isoler(conteneur.current)
    fermer.current?.focus({ preventScroll: true })
    return () => {
      // d'abord libérer : un bouton inerte ne peut pas reprendre le focus
      liberer()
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
    <div ref={conteneur} className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center sm:p-4">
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
        <h2 id={idTitre} className="shrink-0 px-5 pt-5 pb-3 font-display text-[26px] font-bold leading-tight">{titre}</h2>
        {/* une seule zone qui défile, atteignable au clavier */}
        <div ref={contenu} onScroll={mesurer} tabIndex={0} role="group" aria-label="Contenu" className="min-h-0 overflow-y-auto overscroll-contain px-4 pb-1 space-y-3">
          {cartes.map((c) => (
            <div key={c.id} className="bg-surface border border-line rounded-2xl shadow-soft overflow-hidden">
              <RevisionCard card={c} civ={civ} />
            </div>
          ))}
        </div>
        <div className="relative shrink-0 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
          {reste && <span aria-hidden="true" data-fondu className="pointer-events-none absolute inset-x-0 bottom-full h-8 bg-gradient-to-t from-bg to-transparent" />}
          <button ref={fermer} type="button" onClick={onClose} className="btn-primary w-full h-12 font-semibold">Fermer</button>
        </div>
      </motion.section>
    </div>,
    document.body,
  )
}
