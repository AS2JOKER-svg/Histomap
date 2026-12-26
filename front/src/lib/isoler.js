/**
 * Rend inerte tout enfant de `body` sauf `garde`, y compris ceux ajoutés ensuite : le focus et les touchers
 * ne peuvent plus atteindre la page. Les écrans plein écran sont eux-mêmes posés sur `body` (ChapterGate),
 * pas dans `#root`. Rend la fonction qui rétablit l'état d'avant (un `inert` déjà là n'est pas touché).
 */
export function isoler(garde) {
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
