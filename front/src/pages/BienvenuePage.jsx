import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { findCivilization, getStats, useCiv } from '../lib/data'
import { useChapter } from '../lib/chapters'
import { questionsSurCartes } from '../lib/epreuve'
import { prepareQuestion, questionPool, rng } from '../lib/quiz'
import { haptic } from '../lib/haptics'
import useDocumentTitle from '../lib/useDocumentTitle'
import { BAREME } from '../lib/xp'
import { solidBg } from '../lib/color'
import { useAmbiance } from '../lib/musique'
import { PARCOURS_AVENTURE as P, useProgress } from '../store/progress'
import RevisionCard from '../components/revision/RevisionCard'
import QuestionView from '../components/quiz/QuestionView'
import { sourcesDe } from '../components/quiz/CarteSource'
import { chapterCards } from '../lib/revision'
import { EFFET, Particules } from '../components/celebration/elements'

/**
 * Premier lancement (maquette 4, V3, sprint 23 ; ticket 102) : bienvenue → fil rouge → 2 cartes
 * de la première salle → 2 questions sur ces cartes → première récompense (+50 XP, la série commence).
 * « Passer » à tout moment. Revu plus tard (Profil › Réglages › « Revoir la présentation ») : même parcours, sans nouvelle récompense.
 */
const POPULAIRES = ['france', 'rome', 'egypte', 'chine', 'japon', 'perse', 'mexique', 'angleterre']
const PREMIERE_SALLE = P.mondes[0].tronc[0]
// Ids de cartes de la 1re salle (hominides-est) ; les ids de cartes ne sont jamais renommés.
const CARTES_BIENVENUE = ['toumai', 'lucy']
// Questions de la bienvenue prévues quand le chapitre n'est pas encore chargé (ou ne donne rien).
const NB_QUESTIONS_PREVUES = 2

// Conteneur qui défile (le dialogue) : chaque écran, une fois monté, le remet en haut.
const DefileCtx = createContext(null)

/**
 * À l'arrivée d'un écran (ou quand `cle` change) : retour en haut, instantané, puis focus sur la cible.
 * Appelé depuis l'écran monté, donc après l'animation de sortie de l'écran précédent.
 */
function useArrivee(cible, cle) {
  const defile = useContext(DefileCtx)
  useEffect(() => {
    if (defile?.current) defile.current.scrollTop = 0
    cible?.current?.focus({ preventScroll: true })
  }, [defile, cible, cle])
}

const pluriel = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`

/** Zone d'action collée en bas de l'écran, au-dessus de la zone sûre ; le fond masque ce qui défile dessous. */
function ZoneAction({ children }) {
  return (
    <div className="sticky bottom-0 mt-auto -mx-5 px-5 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] bg-bg flex flex-col">
      {children}
    </div>
  )
}

export default function BienvenuePage() {
  useDocumentTitle('Bienvenue')
  useAmbiance(PREMIERE_SALLE)
  const navigate = useNavigate()
  const reduire = useReducedMotion()
  const dejaFait = useRef(useProgress.getState().aventure.onboarding).current
  const filActuel = useProgress((s) => s.aventure.filRouge)
  const terminer = useProgress((s) => s.terminerOnboarding)
  const [etape, setEtape] = useState(0) // 0 bienvenue · 1 fil rouge · 2 cartes · 3 questions · 4 récompense
  const [fil, setFil] = useState(filActuel)
  const [justes, setJustes] = useState(0)
  const [total, setTotal] = useState(0)
  const [gain, setGain] = useState(0)
  const bouton = useRef(null)
  const defile = useRef(null)

  // Le chapitre de la 1re salle est préchargé dès l'ouverture (pas de ChapterGate : il s'affiche dans une couche sous cet écran).
  const ref = useMemo(() => findCivilization(PREMIERE_SALLE), [])
  const chapitre = useChapter(PREMIERE_SALLE)
  const fiche = useCiv(PREMIERE_SALLE)
  const pret = chapitre.status === 'ready' && fiche.status === 'ready'
  const erreur = chapitre.status === 'error' || fiche.status === 'error'
  const full = useMemo(() => (pret ? { ...ref, civ: fiche.civ, hand: chapitre.chapter } : null), [pret, ref, fiche.civ, chapitre.chapter])
  const cartes = useMemo(() => {
    const disponibles = full?.hand?.cards ?? []
    return CARTES_BIENVENUE.map((id) => disponibles.find((c) => c.id === id)).filter(Boolean)
  }, [full])

  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])
  // Questions de la bienvenue : tirées des 2 cartes lues ; leur nombre alimente le sous-titre de l'étape 2.
  const questions = useMemo(() => {
    if (!full) return []
    const ids = cartes.map((c) => c.id)
    return questionsSurCartes(questionPool(full, { niveaux: [1] }), ids, rng('bienvenue')).map((q) => prepareQuestion(q, 0))
  }, [full, cartes])

  const passer = () => {
    terminer({ filRouge: fil, recompense: false })
    navigate('/', { replace: true })
  }
  const finir = useCallback(
    (nbJustes, nbTotal = 0) => {
      setJustes(nbJustes)
      setTotal(nbTotal)
      const ev = terminer({ filRouge: fil, recompense: !dejaFait })
      setGain(ev.filter((e) => e.type === 'xp').reduce((n, e) => n + e.montant, 0))
      haptic('recompense')
      setEtape(4)
    },
    [terminer, fil, dejaFait],
  )

  return (
    <div ref={defile} className="fixed inset-0 z-[60] bg-bg flex flex-col overflow-y-auto" role="dialog" aria-modal="true" aria-label="Bienvenue dans HistoMap">
      <DefileCtx.Provider value={defile}>
        <div className="w-full max-w-md mx-auto px-5 pt-[max(1rem,env(safe-area-inset-top))] flex items-center justify-between">
          <div className="flex gap-1.5" role="img" aria-label={`Étape ${etape + 1} sur 5`}>
            {[0, 1, 2, 3, 4].map((k) => <span key={k} className={`w-6 h-1 ${k <= etape ? 'bg-accent' : 'bg-line'}`} />)}
          </div>
          {etape < 4 && <button onClick={passer} className="min-h-[44px] px-2 text-sm font-semibold text-muted hover:text-ink">Passer</button>}
        </div>

        <div className={`flex-1 w-full max-w-md mx-auto px-5 flex flex-col ${etape === 3 ? 'pb-[max(1.5rem,env(safe-area-inset-bottom))]' : ''}`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={etape}
              initial={reduire ? false : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduire ? undefined : { opacity: 0, x: -24 }}
              transition={{ duration: reduire ? 0 : 0.25 }}
              className="flex-1 flex flex-col"
            >
              {etape === 0 && <Accueil bouton={bouton} onCommencer={() => setEtape(1)} />}

              {etape === 1 && <FilRouge bouton={bouton} fil={fil} onChoisir={setFil} onContinuer={() => setEtape(2)} />}

              {etape === 2 && (
                <Cartes
                  refCiv={ref}
                  full={full}
                  erreur={erreur}
                  cartes={cartes}
                  nbQuestions={questions.length || NB_QUESTIONS_PREVUES}
                  bouton={bouton}
                  onSuivant={() => setEtape(3)}
                  onFin={finir}
                />
              )}

              {etape === 3 && <Questions refCiv={ref} full={full} erreur={erreur} questions={questions} onFin={finir} />}

              {etape === 4 && (
                <Recompense
                  gain={gain}
                  justes={justes}
                  total={total}
                  dejaFait={dejaFait}
                  reduire={reduire}
                  bouton={bouton}
                  onEntrer={() => navigate('/', { replace: true })}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </DefileCtx.Provider>
    </div>
  )
}

function Accueil({ bouton, onCommencer }) {
  useArrivee(bouton, 'accueil')
  return (
    <>
      <p className="mt-10 eyebrow text-accent">Bienvenue au musée</p>
      <h1 className="font-display text-5xl font-bold text-ink leading-[1.02] mt-2">L’histoire du monde, salle après salle</h1>
      <p className="mt-4 text-[17px] leading-relaxed text-ink/90">
        {getStats().civs} civilisations réparties en 5 mondes, de la Préhistoire à nos jours. Chaque salle se découvre en quelques minutes, puis se gagne à l’Épreuve : jusqu’à trois étoiles.
      </p>
      <ul className="mt-6 mb-4 space-y-2.5 text-[15px] text-ink">
        <li className="flex gap-3"><span className="font-display text-xl font-bold text-accent w-6">1</span> Découvrir, puis l’Épreuve ; Approfondir en bonus</li>
        <li className="flex gap-3"><span className="font-display text-xl font-bold text-accent w-6">2</span> XP, rangs, étoiles et titres à collectionner</li>
        <li className="flex gap-3"><span className="font-display text-xl font-bold text-accent w-6">3</span> L’Atlas reste ouvert : frise, carte, fiches</li>
      </ul>
      <ZoneAction>
        <button ref={bouton} onClick={onCommencer} className="btn-accent h-[52px] w-full text-base font-bold">Commencer</button>
        {/* Joueur qui a déjà joué sur un autre appareil : le lien de reprise (ticket 602) */}
        <Link to="/reprendre" state={{ depuis: 'bienvenue' }} className="mt-1 min-h-[44px] inline-flex items-center justify-center text-[15px] font-semibold text-muted hover:text-ink underline underline-offset-4 decoration-1">J’ai déjà une progression</Link>
      </ZoneAction>
    </>
  )
}

function FilRouge({ bouton, fil, onChoisir, onContinuer }) {
  const premier = useRef(null)
  // Sans choix à l'arrivée, le bouton « Continuer » est désactivé : le focus va sur le premier fil.
  const filALArrivee = useRef(fil).current
  useArrivee(filALArrivee ? bouton : premier, 'fil')
  return (
    <>
      <h1 className="mt-8 font-display text-4xl font-bold text-ink leading-tight">Quel fil rouge te fait envie ?</h1>
      <p className="mt-2 text-[15px] text-ink/90">Tu traverseras toutes les époques ; les salles de ton fil rouge s’ajoutent à ton chemin, de la première à la dernière.</p>
      <div className="mt-5 grid grid-cols-2 gap-2.5" role="group" aria-label="Fils rouges">
        {POPULAIRES.map((id) => P.filsRouges.find((f) => f.id === id)).filter(Boolean).map((f, k) => (
          <button
            key={f.id}
            ref={k === 0 ? premier : undefined}
            onClick={() => { haptic('select'); onChoisir(f.id) }}
            aria-pressed={fil === f.id}
            className={`min-h-[60px] p-2.5 text-left flex items-center gap-2.5 border transition ${fil === f.id ? 'border-accent ring-2 ring-accent bg-surface' : 'border-line bg-surface hover:border-muted'}`}
          >
            <span aria-hidden="true" className="w-8 h-8 shrink-0 rounded-full grid place-items-center text-[12px] font-bold text-white" style={{ background: solidBg(f.couleur ?? '#6e5a3c') }}>{f.label.slice(0, 2)}</span>
            <span className="text-sm font-semibold text-ink leading-tight">{f.label}</span>
          </button>
        ))}
      </div>
      <p className="mt-3 mb-4 text-xs text-muted">{P.filsRouges.length} fils rouges en tout, à retrouver dans ton Profil (Collections).</p>
      <ZoneAction>
        {!fil && <p id="aide-fil" className="mb-2 text-center text-sm text-muted">Choisis un fil rouge pour continuer.</p>}
        <button ref={bouton} onClick={onContinuer} disabled={!fil} aria-describedby={fil ? undefined : 'aide-fil'} className="btn-accent h-[52px] w-full text-base font-bold">Continuer</button>
        {!fil && <button onClick={onContinuer} className="mt-1 min-h-[44px] inline-flex items-center justify-center text-[15px] font-semibold text-muted hover:text-ink underline underline-offset-4 decoration-1">Choisir plus tard</button>}
      </ZoneAction>
    </>
  )
}

function SqueletteSalle() {
  return (
    <div className="mt-6 space-y-3 animate-pulse" aria-busy="true" aria-label="Chargement de la première salle">
      <div className="h-6 w-3/4 bg-surface2" />
      {[0, 1, 2, 3].map((k) => <div key={k} className="h-14 bg-surface2" />)}
    </div>
  )
}

function ErreurSalle({ bouton, onContinuer }) {
  return (
    <div className="mt-6">
      <p className="text-[15px] text-ink">La première salle n’a pas pu être chargée (connexion ?). Tu la retrouveras dans l’Aventure.</p>
      <button ref={bouton} onClick={onContinuer} className="btn-accent h-12 w-full mt-4 font-bold">Continuer</button>
    </div>
  )
}

/** Lecture des premières cartes de la 1re salle, sans glisser ni écriture dans la progression. */
function Cartes({ refCiv, full, erreur, cartes, nbQuestions, bouton, onSuivant, onFin }) {
  const [index, setIndex] = useState(0)
  const carte = cartes[index]
  const derniere = index >= cartes.length - 1
  // Le bouton n'existe qu'une fois la salle chargée : le focus suit le chargement et chaque changement de carte.
  useArrivee(bouton, `${index}-${full ? 'pret' : erreur ? 'erreur' : 'attente'}`)
  return (
    <>
      <p className="mt-6 eyebrow">Première salle · {refCiv.civ.label}</p>
      <h1 className="font-display text-3xl font-bold text-ink leading-tight mt-1">Tes premières cartes</h1>
      {!full && !erreur ? (
        <SqueletteSalle />
      ) : erreur || !carte ? (
        <ErreurSalle bouton={bouton} onContinuer={() => onFin(0, 0)} />
      ) : (
        <>
          <p className="mt-1 text-[15px] text-ink/90">Lis ces {pluriel(cartes.length, 'carte')}, puis réponds à {pluriel(nbQuestions, 'question')} dessus.</p>
          <p className="mt-4 text-sm font-semibold text-muted tabular-nums" aria-live="polite">Carte {index + 1} sur {cartes.length}</p>
          <div className="mt-1.5 mb-4 bg-surface border border-line rounded-2xl shadow-sm overflow-hidden">
            <RevisionCard key={carte.id} card={carte} civ={full.civ} epoch={full.epoch} />
          </div>
          <ZoneAction>
            <button
              ref={bouton}
              onClick={() => {
                haptic('select')
                if (derniere) onSuivant()
                else setIndex((n) => n + 1)
              }}
              className="btn-accent h-[52px] w-full text-base font-bold"
            >
              {derniere ? 'À toi de jouer' : 'Suivant'}
            </button>
          </ZoneAction>
        </>
      )}
    </>
  )
}

/** Questions tirées uniquement des cartes qui viennent d'être lues à l'étape précédente. */
function Questions({ refCiv, full, erreur, questions, onFin }) {
  // Pas de bouton principal ici : le focus va sur le titre, d'où Tab mène à la première réponse.
  const titre = useRef(null)
  useArrivee(titre, 'questions')
  return (
    <>
      <p className="mt-6 eyebrow">Première salle · {refCiv.civ.label}</p>
      <h1 ref={titre} tabIndex={-1} className="font-display text-3xl font-bold text-ink leading-tight mt-1 focus:outline-none">Ce que tu viens de lire</h1>
      {full ? (
        <Serie refCiv={full} questions={questions} titre={titre} onFin={onFin} />
      ) : erreur ? (
        <ErreurSalle onContinuer={() => onFin(0, 0)} />
      ) : (
        <SqueletteSalle />
      )}
    </>
  )
}

function Serie({ refCiv, questions, titre, onFin }) {
  const [i, setI] = useState(0)
  const [justes, setJustes] = useState(0)
  const fini = useRef(false)
  const sources = useMemo(() => sourcesDe(chapterCards(refCiv)), [refCiv])
  // Question suivante : le bouton cliqué disparaît, le focus revient au titre plutôt que sur `body`.
  useEffect(() => {
    if (i > 0) titre.current?.focus({ preventScroll: true })
  }, [i, titre])
  useEffect(() => {
    if (questions.length === 0 && !fini.current) {
      fini.current = true
      onFin(0, 0)
    }
  }, [questions.length, onFin])
  const q = questions[i]
  if (!q) return null
  return (
    <div className="mt-4 relative">
      <AnimatePresence mode="wait">
        <QuestionView
          key={q.id}
          question={q}
          index={i}
          total={questions.length}
          civ={refCiv.civ}
          {...sources(q)}
          onAnswer={(_, ok) => ok && setJustes((n) => n + 1)}
          onNext={() => (i < questions.length - 1 ? setI(i + 1) : onFin(justes, questions.length))}
          isLast={i === questions.length - 1}
        />
      </AnimatePresence>
    </div>
  )
}

function Recompense({ gain, justes, total, dejaFait, reduire, bouton, onEntrer }) {
  useArrivee(bouton, 'recompense')
  const afficherChiffre = !dejaFait || total > 0
  const score = total > 0 ? `${justes} bonne${justes > 1 ? 's' : ''} réponse${justes > 1 ? 's' : ''} sur ${total}. ` : ''
  return (
    <div className="fixed inset-0 z-10 flex flex-col items-center px-5 text-center overflow-hidden" style={{ background: '#1f1812', color: '#f6efe2' }}>
      {!dejaFait && <Particules effet={EFFET} />}
      <div className="relative w-full max-w-sm flex-1 flex flex-col items-center pt-[14vh]">
        <p className="text-xs font-bold uppercase tracking-[.22em]" style={{ color: '#e0c27a' }}>{dejaFait ? 'Bon retour' : 'Première récompense'}</p>
        {afficherChiffre && (
          <>
            <motion.p
              initial={reduire ? false : { scale: 0.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', damping: 9, delay: 0.1 }}
              className="mt-6 font-display text-8xl font-bold leading-none tabular-nums"
              style={{ color: '#e0c27a' }}
            >
              {dejaFait ? `${justes}/${total}` : `+${gain || BAREME.onboarding}`}
            </motion.p>
            <p className="mt-2 text-sm" style={{ color: '#c9b48c' }}>{dejaFait ? 'bonnes réponses' : 'XP'}</p>
          </>
        )}
        <h2 className="mt-6 font-display text-4xl font-bold leading-tight">{dejaFait ? 'Tu connais déjà la maison' : 'Rang : Curieux'}</h2>
        <p className="mt-2 text-[15px]" style={{ color: '#d8c7a6' }}>
          {dejaFait ? 'Ton fil rouge est enregistré.' : `${score}Ta série de jours commence aujourd’hui : reviens demain pour l’entretenir.`}
        </p>
        <button ref={bouton} onClick={onEntrer} className="mt-auto mb-[max(1.75rem,env(safe-area-inset-bottom))] w-full min-h-[54px] font-bold text-base" style={{ background: '#e0c27a', color: '#2a2118' }}>
          Entrer dans l’Aventure
        </button>
      </div>
    </div>
  )
}
