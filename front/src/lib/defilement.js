/** Partie de la fenêtre que ne couvrent ni les barres fixes ni les éléments collés (en-tête, onglets, bouton). */
export function fenetreLibre() {
  let haut = 0
  let bas = window.innerHeight
  document.querySelectorAll('.sticky, .fixed').forEach((el) => {
    const style = getComputedStyle(el)
    const r = el.getBoundingClientRect()
    if (!r.height || r.height > window.innerHeight / 2 || style.pointerEvents === 'none') return
    if (style.position === 'fixed') {
      if (r.top < window.innerHeight / 2) haut = Math.max(haut, r.bottom)
      else bas = Math.min(bas, r.top)
    } else if (style.position === 'sticky') {
      // collé en haut ou en bas : sa place une fois collé, qu'il le soit déjà ou non
      if (style.top !== 'auto') haut = Math.max(haut, parseFloat(style.top) + r.height)
      else if (style.bottom !== 'auto') bas = Math.min(bas, window.innerHeight - parseFloat(style.bottom) - r.height)
    }
  })
  return { haut, bas }
}

/**
 * Défilement vertical minimal pour rendre [debut, fin] visible dans la fenêtre libre (haut..bas) :
 * les deux bornes si la hauteur le permet, sinon debut d'abord ; 0 si tout est déjà visible.
 */
export function ecartFenetre(debut, fin, { haut, bas }, marge = 8) {
  return Math.min(Math.max(0, fin + marge - bas), debut - haut - marge)
}

/** Fait défiler la fenêtre de l'écart minimal pour voir [debut, fin] ; instantané si réduire les animations. */
export function defilerPourVoir(debut, fin, { reduit = false, marge = 8 } = {}) {
  const ecart = ecartFenetre(debut, fin, fenetreLibre(), marge)
  if (ecart) window.scrollBy({ top: ecart, behavior: reduit ? 'instant' : 'smooth' })
  return ecart
}
