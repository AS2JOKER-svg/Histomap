import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { apporteQuelqueChose, creerReprise, fusionner, lienReprise, lireReprise, resumeReprise } from '../lib/reprise'
import { PARCOURS_AVENTURE as P, useProgress } from '../store/progress'
import { useUI } from '../store/ui'
import Icon from '../components/ui/Icon'
import SousPage from '../components/profil/SousPage'

/**
 * Continuer sur un autre appareil (ticket 602) : le lien de reprise de lib/reprise.js, sans compte ni serveur.
 *   - sans lien reçu : « Emporter ma progression » (créer le lien, le partager ou le copier) et « J'ai un lien » (le coller) ;
 *     venu de la bienvenue (nouvel appareil), seulement « J'ai un lien » ; un lien illisible reste dans le champ, à compléter ;
 *   - lien reçu (#/reprendre?c=<code>, ou collé dans le champ) : aperçu « dans le lien / sur cet appareil / après »,
 *     RIEN n'est enregistré avant « Continuer avec cette progression » ;
 *   - après l'accord : l'adresse perd le code (le bouton retour ne repropose pas la fusion), « Annuler la reprise »
 *     remet l'état d'avant (seulement sur cet écran : ce qui serait joué ensuite serait perdu).
 * Elle s'ouvre sans passer par la bienvenue (seule la carte du parcours y renvoie un nouveau joueur).
 */
const aujourdhui = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const ABIME = 'Ce lien est incomplet ou abîmé. Copie-le en entier, ou refais-en un.'
const ERREURS = {
  vide: ABIME,
  abime: ABIME,
  version: 'Ce lien vient d’une version plus récente de HistoMap. Recharge la page, puis réessaie.',
}

// Titres qui reçoivent le focus à chaque nouvel état (tabIndex -1) : pas de cadre, ce ne sont pas des commandes
const TITRE = 'font-display text-[24px] font-bold text-ink leading-tight outline-none'
// Titre de l'écran de réussite : à la taille d'un titre de page, à côté du bloc vert (ticket 606)
const TITRE_REUSSITE = 'font-display text-[28px] font-bold text-ink leading-tight outline-none min-w-0'

const LIGNES_MAX = 8 // un champ de lien grandit avec son contenu jusqu'à 8 lignes, puis défile

export default function ReprendrePage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const depuisBienvenue = useLocation().state?.depuis === 'bienvenue'
  const showToast = useUI((s) => s.showToast)
  const aventure = useProgress((s) => s.aventure)
  const fiches = useProgress((s) => s.fiches)
  const chapters = useProgress((s) => s.chapters)
  const quizzes = useProgress((s) => s.quizzes)
  const appliquerReprise = useProgress((s) => s.appliquerReprise)
  const annulerReprise = useProgress((s) => s.annulerReprise)

  const codeAdresse = params.get('c') // null : pas de lien dans l'adresse ; '' : lien coupé juste après « c= »
  const [champ, setChamp] = useState('')
  const [saisi, setSaisi] = useState(null) // texte envoyé par « Voir ma progression »
  const [avant, setAvant] = useState(null) // état d'avant l'accord : présent = écran de réussite
  const titre = useRef(null)

  // Un autre lien ouvert pendant que la page est affichée remplace le précédent ; s'il est illisible,
  // le champ le montre en entier (le joueur voit ce qui manque et peut le compléter)
  useEffect(() => {
    if (codeAdresse === null) return
    setSaisi(null)
    setAvant(null)
    setChamp(lienReprise(codeAdresse))
  }, [codeAdresse])

  const texte = saisi ?? codeAdresse
  const jour = aujourdhui()
  const etat = useMemo(() => ({ aventure, fiches, chapters, quizzes }), [aventure, fiches, chapters, quizzes])
  const lecture = useMemo(() => (texte === null ? null : lireReprise(texte, { jour })), [texte, jour])
  // L'aperçu se calcule sans rien enregistrer : seul `appliquerReprise` écrit dans le store
  const fusion = useMemo(() => (lecture?.ok ? fusionner(etat, lecture.reprise, P, { maintenant: Date.now() }) : null), [lecture, etat])
  const vue = avant ? 'fait' : !lecture ? 'accueil' : !lecture.ok ? 'erreur' : apporteQuelqueChose(etat, fusion) ? 'apercu' : 'a-jour'

  // Focus sur le titre de chaque nouvel état, ou d'un autre lien ouvert (pas à l'ouverture de la page sans lien)
  const cleEtat = `${vue}|${texte}`
  const vu = useRef(vue === 'accueil' ? cleEtat : null)
  useEffect(() => {
    if (vu.current === cleEtat) return
    vu.current = cleEtat
    titre.current?.focus()
  }, [cleEtat])

  const sansCode = () => {
    if (codeAdresse !== null) navigate('/reprendre', { replace: true, state: depuisBienvenue ? { depuis: 'bienvenue' } : undefined })
  }
  const voir = (valeur) => setSaisi(valeur)
  const refuser = () => {
    setSaisi(null)
    setChamp('')
    sansCode()
  }
  const accepter = () => {
    setAvant(appliquerReprise(lecture.reprise))
    setSaisi(null)
    setChamp('')
    sansCode()
  }
  const annuler = () => {
    annulerReprise(avant)
    setAvant(null)
    showToast({ text: 'Reprise annulée : cet appareil a retrouvé sa progression d’avant', tone: 'info' })
  }

  return (
    <SousPage
      titre="Continuer sur un autre appareil"
      retour={depuisBienvenue ? '/bienvenue' : '/profil'}
      retourLabel={depuisBienvenue ? 'Retour à la bienvenue' : 'Retour au profil'}
    >
      {vue === 'accueil' && (
        <>
          {/* Le nouvel appareil (venu de la bienvenue) n'a rien à emporter : seulement « J'ai un lien » */}
          {!depuisBienvenue && <Emporter etat={etat} titre={titre} />}
          <JaiUnLien
            champ={champ}
            setChamp={setChamp}
            onVoir={voir}
            titre={depuisBienvenue ? titre : undefined}
            className={depuisBienvenue ? '' : 'mt-8 pt-6 border-t border-line'}
          />
        </>
      )}

      {vue === 'erreur' && <JaiUnLien champ={champ} setChamp={setChamp} onVoir={voir} erreur={ERREURS[lecture.raison] ?? ABIME} cle={texte} titre={titre} />}

      {vue === 'apercu' && (
        <section aria-labelledby="titre-apercu">
          <h2 id="titre-apercu" ref={titre} tabIndex={-1} className={TITRE}>
            On garde le meilleur des deux : rien n’est perdu.
          </h2>
          <Apercu lignes={[
            ['Sur l’autre appareil', resumeReprise(lecture.reprise)],
            ['Sur cet appareil', resumeReprise(aventure)],
            ['Après la reprise', resumeReprise(fusion.aventure)],
          ]} />
          <div className="mt-5 grid gap-2.5">
            <button type="button" onClick={accepter} className="btn-accent h-[52px] w-full text-base font-bold">
              Continuer avec cette progression
            </button>
            <button type="button" onClick={refuser} className="btn-secondary h-12 w-full text-[15px]">
              Annuler
            </button>
          </div>
        </section>
      )}

      {vue === 'a-jour' && (
        <section aria-labelledby="titre-a-jour">
          <div role="status">
            <h2 id="titre-a-jour" ref={titre} tabIndex={-1} className={TITRE}>
              Cet appareil est déjà à jour.
            </h2>
          </div>
          <Resume aventure={aventure} />
          <Link to="/" className="btn-accent h-[52px] w-full text-base font-bold mt-5">
            Reprendre l’Aventure
          </Link>
        </section>
      )}

      {vue === 'fait' && (
        <section aria-labelledby="titre-fait">
          <div role="status" className="flex items-start gap-3">
            <span aria-hidden="true" className="w-10 h-10 shrink-0 grid place-items-center bg-success/15 text-success">
              <Icon name="check" size={22} />
            </span>
            <h2 id="titre-fait" ref={titre} tabIndex={-1} className={`${TITRE_REUSSITE} pt-0.5`}>
              C’est bon, tu peux continuer
            </h2>
          </div>
          <Resume aventure={aventure} />
          <div className="mt-5 grid gap-2.5">
            <Link to="/" className="btn-accent h-[52px] w-full text-base font-bold">
              Reprendre l’Aventure
            </Link>
            <button type="button" onClick={annuler} className="btn-secondary h-12 w-full text-[15px]">
              Annuler la reprise
            </button>
          </div>
        </section>
      )}
    </SousPage>
  )
}

/** « Emporter ma progression » : créer le lien, le partager (si le téléphone sait le faire) ou le copier. */
function Emporter({ etat, titre }) {
  const showToast = useUI((s) => s.showToast)
  const resume = resumeReprise(etat.aventure)
  const rien = !resume.salles && !resume.xp
  const { code, aRevoirOmises } = useMemo(() => (rien ? { code: null, aRevoirOmises: 0 } : creerReprise(etat)), [rien, etat])
  const lien = code ? lienReprise(code) : null
  const [lienVisible, setLienVisible] = useState(false)
  const partage = typeof navigator !== 'undefined' && typeof navigator.share === 'function'

  const copier = async () => {
    try {
      await navigator.clipboard.writeText(lien)
      setLienVisible(false)
      showToast({ text: 'Lien copié : envoie-le-toi, puis ouvre-le sur l’autre appareil', tone: 'success' })
    } catch {
      setLienVisible(true) // copie refusée : le lien s'affiche, à sélectionner à la main
    }
  }
  const partager = async () => {
    try {
      await navigator.share({ title: 'Ma progression HistoMap', url: lien })
    } catch (e) {
      if (e?.name !== 'AbortError') copier()
    }
  }

  return (
    <section aria-labelledby="titre-emporter">
      <p className="eyebrow mb-1">Sur l’ancien appareil</p>
      <h2 id="titre-emporter" ref={titre} tabIndex={-1} className={TITRE}>
        Emporter ma progression
      </h2>
      {rien ? (
        // Rien à emporter : une seule phrase, pour que « J'ai un lien » reste dans la fenêtre à 360 × 640
        <p className="mt-2 text-[15px] leading-relaxed text-ink">Joue d’abord une salle : tu pourras ensuite l’emporter.</p>
      ) : (
        <>
          <p className="mt-2 text-[15px] leading-relaxed text-ink">Crée un lien avec ta progression, envoie-le-toi, puis ouvre-le sur l’autre appareil.</p>
          <Resume aventure={etat.aventure} />
          <div className="mt-4 grid gap-2.5">
            {partage && (
              <button type="button" onClick={partager} className="btn-accent h-[52px] w-full text-base font-bold">
                <Icon name="share" size={20} />
                Partager mon lien
              </button>
            )}
            <button type="button" onClick={copier} className={partage ? 'btn-secondary h-12 w-full text-[15px]' : 'btn-accent h-[52px] w-full text-base font-bold'}>
              <Icon name="link" size={20} />
              Copier le lien
            </button>
          </div>
          {lienVisible && (
            <label className="block mt-3">
              <span className="block text-sm font-semibold text-ink">Ton lien : sélectionne-le, puis copie-le</span>
              <ChampAuto
                readOnly
                value={lien}
                rows={2}
                onFocus={(e) => e.target.select()}
                className="mt-1.5 w-full px-3 py-2.5 bg-surface border border-line text-ink text-sm break-all resize-none"
              />
            </label>
          )}
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Ce lien contient ta progression : garde-le pour toi. Refais-en un chaque fois que tu changes d’appareil.
          </p>
          {aRevoirOmises > 0 && (
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {aRevoirOmises > 1
                ? `Les erreurs à revoir de ${aRevoirOmises} salles anciennes ne sont pas dans le lien.`
                : 'Les erreurs à revoir de 1 salle ancienne ne sont pas dans le lien.'}
            </p>
          )}
        </>
      )}
    </section>
  )
}

/** « J'ai un lien » : coller le lien reçu ; message d'erreur au-dessus du champ (prérempli) si le précédent est illisible. */
function JaiUnLien({ champ, setChamp, onVoir, erreur, cle, titre, className = '' }) {
  const vide = !champ.trim()
  const envoyer = (e) => {
    e.preventDefault()
    if (!vide) onVoir(champ)
  }
  return (
    <section aria-labelledby="titre-lien" className={className}>
      <p className="eyebrow mb-1">Sur le nouvel appareil</p>
      <h2 id="titre-lien" ref={titre} tabIndex={-1} className={TITRE}>
        J’ai un lien
      </h2>
      <p className="mt-2 text-[15px] leading-relaxed text-ink">
        Sur ton ancien appareil, ouvre Profil › Continuer sur un autre appareil, touche « Partager mon lien » (ou « Copier le lien ») et envoie-le-toi. Ouvre ensuite ce lien ici, ou colle-le ci-dessous.
      </p>
      {erreur && (
        <p key={cle} id="erreur-lien" role="alert" className="mt-3 flex items-start gap-2.5 border-l-4 border-danger bg-danger/10 px-3 py-2.5 text-[15px] leading-snug text-ink">
          <Icon name="alert" size={20} className="shrink-0 mt-0.5 text-danger" />
          <span>{erreur}</span>
        </p>
      )}
      <form onSubmit={envoyer} className="mt-3">
        <label htmlFor="lien-recu" className="block text-[15px] font-semibold text-ink">
          Colle ici le lien de ton autre appareil
        </label>
        <ChampAuto
          id="lien-recu"
          value={champ}
          onChange={(e) => setChamp(e.target.value)}
          rows={3}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          aria-describedby={erreur ? 'erreur-lien' : undefined}
          className="mt-1.5 w-full px-3 py-2.5 bg-surface border border-line text-ink text-base break-all resize-none focus:border-ink placeholder:text-muted"
        />
        <button type="submit" disabled={vide} aria-describedby={vide ? 'aide-lien' : undefined} className="btn-primary h-12 w-full mt-2.5 text-[15px] font-semibold">
          Voir ma progression
        </button>
        {vide && (
          <p id="aide-lien" className="mt-2 text-sm text-muted">
            Colle d’abord le lien reçu.
          </p>
        )}
      </form>
    </section>
  )
}

/**
 * Champ de lien qui grandit avec son contenu (`rows` lignes au moins, 8 au plus), puis défile :
 * un lien de 2 000 caractères reste atteignable jusqu'à sa fin (ticket 606).
 */
function ChampAuto({ rows, value, ...autres }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ajuster = () => {
      const st = getComputedStyle(el)
      const ligne = parseFloat(st.lineHeight) || parseFloat(st.fontSize) * 1.5
      const cadre = parseFloat(st.paddingTop) + parseFloat(st.paddingBottom) + parseFloat(st.borderTopWidth) + parseFloat(st.borderBottomWidth)
      el.style.height = 'auto' // `rows` donne la hauteur minimale ; scrollHeight, celle du contenu
      const haut = el.scrollHeight + parseFloat(st.borderTopWidth) + parseFloat(st.borderBottomWidth)
      const max = ligne * LIGNES_MAX + cadre
      el.style.height = `${Math.min(haut, max)}px`
      el.style.overflowY = haut > max ? 'auto' : 'hidden'
    }
    ajuster()
    window.addEventListener('resize', ajuster) // la largeur change le nombre de lignes
    return () => window.removeEventListener('resize', ajuster)
  }, [value])
  return <textarea ref={ref} rows={rows} value={value} {...autres} />
}

/** Salles, étoiles et niveau d'une progression, en trois chiffres (comme le Profil). */
function Resume({ aventure }) {
  const { salles, etoiles, niveau } = resumeReprise(aventure)
  return (
    <dl className="mt-4 grid grid-cols-3 gap-2">
      <Chiffre valeur={salles} label={salles > 1 ? 'salles découvertes' : 'salle découverte'} />
      <Chiffre valeur={`${etoiles} ★`} label={etoiles > 1 ? 'étoiles' : 'étoile'} etoiles />
      <Chiffre valeur={niveau} label="niveau" />
    </dl>
  )
}

function Chiffre({ valeur, label, etoiles = false }) {
  return (
    <div className="card rounded-none p-2.5 flex flex-col-reverse justify-end">
      <dt className="mt-1 text-xs text-muted">{label}</dt>
      <dd className="font-display text-[28px] font-bold leading-none lining-nums text-ink" style={etoiles ? { color: 'var(--carte-etoiles)' } : undefined}>
        {valeur}
      </dd>
    </div>
  )
}

/** Aperçu avant l'accord : un vrai tableau (lu ligne par ligne par un lecteur d'écran). */
function Apercu({ lignes }) {
  return (
    <table className="mt-4 w-full border-collapse text-left">
      <caption className="sr-only">Salles, étoiles et niveau</caption>
      <thead>
        <tr className="border-b border-line">
          <td />
          <th scope="col" className="py-2 px-1.5 text-xs font-semibold text-muted text-right">Salles</th>
          <th scope="col" className="py-2 px-1.5 text-xs font-semibold text-muted text-right">Étoiles</th>
          <th scope="col" className="py-2 pl-1.5 text-xs font-semibold text-muted text-right">Niveau</th>
        </tr>
      </thead>
      <tbody>
        {lignes.map(([label, r], i) => {
          const apres = i === lignes.length - 1
          const nombre = `py-2.5 px-1.5 text-right font-display font-bold lining-nums tabular-nums ${apres ? 'text-[26px] text-ink' : 'text-[22px] text-ink/90'}`
          return (
            <tr key={label} className={apres ? 'bg-surface2' : 'border-b border-line'}>
              <th scope="row" className={`py-2.5 pl-2 pr-1.5 text-[15px] ${apres ? 'font-bold text-ink' : 'font-medium text-ink'}`}>{label}</th>
              <td className={nombre}>{r.salles}</td>
              <td className={nombre}>{r.etoiles} <span aria-hidden="true" style={{ color: 'var(--carte-etoiles)' }}>★</span></td>
              <td className={`${nombre} pr-2`}>{r.niveau}</td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
