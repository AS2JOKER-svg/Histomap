import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { isCorrect } from '../../lib/questions'
import { haptic } from '../../lib/haptics'
import useDelai from '../../lib/useDelai'
import Icon from '../ui/Icon'
import CarteSource from './CarteSource'
import { civTextStyle } from '../../lib/color'

// carte (d3) chargée seulement pour les questions « carte »
const MiniMap = lazy(() => import('../revision/MiniMap'))

const LETTERS = ['A', 'B', 'C', 'D']
const TYPE_LABEL = { mcq: 'QCM', tf: 'Vrai ou faux', order: 'Remettre dans l’ordre', map: 'Carte' }

/**
 * Une question + sa correction.
 *   onAnswer(response, correct) : enregistre la réponse (une seule fois)
 *   onNext()                    : question suivante (ou résultat)
 *   answered                    : réponse déjà donnée (reprise d'un quiz)
 *   source                      : titre(s) de la carte où se lit la réponse (Aventure, V3.1), affiché à la correction
 *   cartes                      : ces cartes ; après une réponse fausse, un bouton « Revoir… » les rouvre et remplace
 *                                 la ligne des titres (ticket 101)
 * Verrou anti double toucher (sprint 26) : une seule réponse et un seul « suivant » par question, et
 * aucune réponse dans les 300 premières ms (le 2e toucher d'un double toucher sur « Question suivante »
 * ne répond pas à la question qui arrive).
 */
export default function QuestionView({ question: q, index, total, civ, answered, onAnswer, onNext, isLast, source, cartes }) {
  const [response, setResponse] = useState(answered?.response ?? null)
  const [order, setOrder] = useState([]) // sélection en cours (type « order »)
  const done = response !== null
  const correct = done && isCorrect(q, response)
  const pret = useDelai(300)
  const repondu = useRef(answered != null)
  const parti = useRef(false)
  const zone = useRef(null)
  const reduit = useReducedMotion()

  const submit = (r) => {
    if (done || repondu.current || !pret()) return
    repondu.current = true
    const ok = isCorrect(q, r)
    setResponse(r)
    haptic(ok ? 'success' : 'error')
    onAnswer(r, ok)
  }
  const suivant = () => {
    if (parti.current) return
    parti.current = true
    onNext()
  }

  // Le bloc de correction réduit la zone des réponses : la bonne réponse, si elle est rognée, y est ramenée.
  // Seule la zone défile (`scrollIntoView` déplacerait aussi la page). « Ordre » : le bon ordre est dans le bloc.
  useEffect(() => {
    const z = zone.current
    if (!done || q.type === 'order' || !z) return
    const montrer = () => {
      const bonne = z.querySelector('[data-etat="right"]')
      if (!bonne) return
      const cadre = z.getBoundingClientRect()
      const r = bonne.getBoundingClientRect()
      let ecart = 0
      if (r.bottom > cadre.bottom) ecart = Math.min(r.bottom - cadre.bottom + 4, r.top - cadre.top)
      else if (r.top < cadre.top) ecart = r.top - cadre.top - 4
      if (ecart) z.scrollBy({ top: ecart, behavior: reduit ? 'instant' : 'smooth' })
    }
    // appelé une fois le bloc posé, puis à chaque changement de taille de la zone
    const veille = new ResizeObserver(montrer)
    veille.observe(z)
    return () => veille.disconnect()
  }, [done, q.type, reduit])

  // « Question suivante » prend le focus dès qu'il apparaît. Plein écran (Découvrir, Épreuve, « À revoir »,
  // bienvenue) : comportement du 101. Quiz express, posé dans la page : sans défilement natif, qui pouvait
  // sortir la bonne réponse par le haut (ticket 112).
  const focaliser = useCallback(
    (bouton) => {
      if (!bouton) return
      if (dansUnPleinEcran(bouton)) return bouton.focus()
      bouton.focus({ preventScroll: true })
      ajusterPage(bouton, reduit)
    },
    [reduit]
  )

  // Raccourcis : 1-4 / A-D pour répondre, V/F, Entrée pour continuer.
  // Entrée sur un bouton (ou un lien) n'active que lui : « Question suivante » l'est par son propre clic.
  // La feuille « Revoir la carte » retient toutes les touches tant qu'elle est ouverte (CarteSource).
  useEffect(() => {
    const onKey = (e) => {
      if (done && e.key === 'Enter') return e.target.closest?.('button, a, summary') ? undefined : suivant()
      if (done) return
      if ((q.type === 'mcq' || q.type === 'map') && /^[1-4]$/.test(e.key) && q.options[+e.key - 1] !== undefined) submit(+e.key - 1)
      if (q.type === 'tf' && (e.key === 'v' || e.key === 'f')) submit(e.key === 'v')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <motion.div
      key={q.id}
      initial={{ opacity: 0, x: 40 }}
      animate={done && !correct ? { opacity: 1, x: [0, -10, 10, -6, 6, 0] } : { opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: done && !correct ? 0.45 : 0.3 }}
      className="w-full max-w-[560px] mx-auto flex flex-col min-h-0 flex-1"
    >
      {/* zone qui défile : atteignable au clavier même quand les réponses sont désactivées (WCAG, axe scrollable-region-focusable) */}
      <div ref={zone} className="flex-1 min-h-0 overflow-y-auto overscroll-contain pb-4" tabIndex={0} role="group" aria-label={`Question ${index + 1}`}>
        <p className="eyebrow mb-2 civ-text" style={civTextStyle(civ.color)}>
          Question {index + 1}{total ? ` / ${total}` : ''} · {TYPE_LABEL[q.type]}
        </p>
        <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink leading-snug text-balance">{q.prompt}</h2>

        {q.type === 'map' && (
          <div className="mt-4">
            <Suspense fallback={<div className="h-[220px] rounded-xl bg-surface2 animate-pulse" aria-label="Chargement de la carte" />}>
              <MiniMap civ={civ} years={[q.year]} quiz />
            </Suspense>
          </div>
        )}

        <div className="mt-5">
          {(q.type === 'mcq' || q.type === 'map') && (
            <ul className="grid gap-2.5">
              {q.options.map((opt, i) => {
                const state = !done ? 'idle' : i === q.answer ? 'right' : i === response ? 'wrong' : 'dim'
                return (
                  <li key={i}>
                    <OptionButton state={state} onClick={() => submit(i)} disabled={done} letter={LETTERS[i]}>
                      {opt}
                    </OptionButton>
                  </li>
                )
              })}
            </ul>
          )}

          {q.type === 'tf' && (
            <div className="grid grid-cols-2 gap-3">
              {[true, false].map((v) => {
                const state = !done ? 'idle' : v === q.answer ? 'right' : v === response ? 'wrong' : 'dim'
                return (
                  <OptionButton key={String(v)} state={state} onClick={() => submit(v)} disabled={done} big>
                    {v ? 'Vrai' : 'Faux'}
                  </OptionButton>
                )
              })}
            </div>
          )}

          {q.type === 'order' && (
            <OrderQuestion q={q} order={done ? response : order} setOrder={setOrder} done={done} onSubmit={() => submit(order)} />
          )}
        </div>
      </div>

      {/* Correction */}
      <AnimatePresence>
        {done && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className={`shrink-0 rounded-2xl p-4 border-2 ${correct ? 'border-success/40 bg-success/10' : 'border-danger/40 bg-danger/10'}`}
            role="status"
          >
            <p className={`flex items-center gap-2 font-semibold ${correct ? 'text-success' : 'text-danger'}`}>
              <span className={`grid place-items-center w-7 h-7 rounded-full text-white ${correct ? 'bg-success' : 'bg-danger'}`}>
                <Icon name={correct ? 'check' : 'close'} size={15} strokeWidth={2.8} />
              </span>
              {correct ? pickPraise(q.id) : 'Pas tout à fait…'}
            </p>
            {!correct && q.type === 'order' && <p className="text-sm text-ink mt-2"><strong>Bon ordre :</strong> {q.items.join(' → ')}</p>}
            {!correct && q.type === 'tf' && <p className="text-sm text-ink mt-2">C'était <strong>{q.answer ? 'vrai' : 'faux'}</strong>.</p>}
            {q.explanation && <p className="text-sm text-ink/80 mt-2 leading-relaxed">{q.explanation}</p>}
            {!correct && cartes?.length ? (
              <CarteSource cartes={cartes} civ={civ} titre={source} className="w-full mt-2.5" />
            ) : (
              source && (
                <p className="text-[13px] text-muted mt-2 flex items-start gap-1.5">
                  <Icon name="cards" size={15} className="shrink-0 mt-px" /> <span>Se lit sur la carte : {source}</span>
                </p>
              )
            )}
            <button ref={focaliser} onClick={suivant} className="btn-primary w-full h-12 mt-3">
              {isLast ? 'Voir mon résultat' : 'Question suivante'} <Icon name="arrowRight" size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/** L'écran est-il fixe (la page derrière ne doit pas bouger) ? */
function dansUnPleinEcran(el) {
  for (let n = el; n; n = n.parentElement) if (getComputedStyle(n).position === 'fixed') return true
  return false
}

/** Partie de la fenêtre que ne couvrent ni les barres fixes ni les éléments collés (en-tête, onglets, bouton). */
function fenetreLibre() {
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
 * Fait défiler la page du seul nécessaire après une réponse : la bonne réponse et le bouton visibles quand la
 * hauteur le permet, sinon la bonne réponse d'abord. Les positions verticales viennent du bloc de la question,
 * pas du bloc de correction, encore décalé par son animation d'arrivée.
 */
function ajusterPage(bouton, reduit) {
  const bloc = bouton.parentElement
  const racine = bloc.parentElement
  const fin = racine.getBoundingClientRect().bottom
  // « Remettre dans l'ordre » : le bon ordre est dans le bloc de correction
  const bonne = racine.querySelector('[data-etat="right"]')
  const debut = bonne ? bonne.getBoundingClientRect().top : fin - bloc.offsetHeight
  const finBouton = fin - (bloc.getBoundingClientRect().bottom - bouton.getBoundingClientRect().bottom)
  const { haut, bas } = fenetreLibre()
  const marge = 8
  const ecart = Math.min(Math.max(0, finBouton + marge - bas), debut - haut - marge)
  if (ecart) window.scrollBy({ top: ecart, behavior: reduit ? 'instant' : 'smooth' })
}

function OptionButton({ state, letter, big, children, ...props }) {
  const styles = {
    idle: 'bg-surface border-line hover:border-muted/50 hover:bg-surface2 active:scale-[.98]',
    right: 'bg-success/10 border-success text-ink',
    wrong: 'bg-danger/10 border-danger text-ink',
    dim: 'bg-surface border-line opacity-50',
  }[state]
  return (
    <button
      type="button"
      {...props}
      data-etat={state}
      className={`w-full flex items-center gap-3 text-left rounded-2xl border-2 px-4 transition ${big ? 'h-20 justify-center text-lg font-semibold' : 'min-h-[56px] py-3'} ${styles}`}
    >
      {letter && (
        <span
          className={`grid place-items-center w-8 h-8 rounded-lg text-sm font-bold shrink-0 ${
            state === 'right' ? 'bg-success text-white' : state === 'wrong' ? 'bg-danger text-white' : 'bg-surface2 text-muted'
          }`}
        >
          {state === 'right' ? <Icon name="check" size={16} strokeWidth={2.8} /> : state === 'wrong' ? <Icon name="close" size={16} strokeWidth={2.8} /> : letter}
        </span>
      )}
      <span className="text-[15px] text-ink leading-snug">{children}</span>
    </button>
  )
}

/** Remettre dans l'ordre : on touche les éléments dans l'ordre voulu. */
function OrderQuestion({ q, order, setOrder, done, onSubmit }) {
  const toggle = (item) => {
    if (done) return
    haptic('tap')
    setOrder((o) => (o.includes(item) ? o.filter((x) => x !== item) : [...o, item]))
  }
  return (
    <div>
      <p className="text-sm text-muted mb-3">Touche les éléments du plus ancien au plus récent. Touche à nouveau pour retirer.</p>
      <ul className="grid gap-2.5">
        {q.shuffled.map((item) => {
          const rank = order.indexOf(item)
          const rightRank = q.items.indexOf(item)
          const state = !done ? (rank >= 0 ? 'picked' : 'idle') : rank === rightRank ? 'right' : 'wrong'
          return (
            <li key={item}>
              <button
                type="button"
                onClick={() => toggle(item)}
                disabled={done}
                className={`w-full min-h-[56px] py-3 px-4 flex items-center gap-3 text-left rounded-2xl border-2 transition ${
                  state === 'picked' ? 'border-ink bg-surface2' : state === 'right' ? 'border-success bg-success/10' : state === 'wrong' ? 'border-danger bg-danger/10' : 'border-line bg-surface hover:border-muted/50'
                }`}
              >
                <span className={`grid place-items-center w-8 h-8 rounded-lg text-sm font-bold shrink-0 ${rank >= 0 ? 'bg-ink text-bg' : 'bg-surface2 text-muted'}`}>
                  {rank >= 0 ? rank + 1 : '·'}
                </span>
                <span className="text-[15px] text-ink leading-snug flex-1">{item}</span>
                {done && <span className="text-xs text-muted shrink-0">n° {rightRank + 1}</span>}
              </button>
            </li>
          )
        })}
      </ul>
      {!done && (
        <button onClick={onSubmit} disabled={order.length !== q.items.length} className="btn-primary w-full h-12 mt-4">
          Valider l'ordre
        </button>
      )}
    </div>
  )
}

const PRAISES = ['Bonne réponse !', 'Exact !', 'Bien vu !', 'Parfait !', 'Bravo !']
function pickPraise(id) {
  let h = 0
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return PRAISES[h % PRAISES.length]
}
