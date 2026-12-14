// Rapport des biais de rédaction des questions rédigées → front/reports/biais-questions.md
// Mesure sur l'ensemble des chapitres (ou sur une salle donnée) la longueur relative de la bonne réponse,
// l'équilibre vrai / faux, les mots de la réponse présents dans l'énoncé, les leurres suspects
// (vides, restrictifs, fantaisistes, anachroniques) et la part des questions de compréhension (« pourquoi »).
// Liste salle par salle (tronc puis annexes) les questions à relire en priorité.
//
// Usage : npm run biais              → écrit front/reports/biais-questions.md
//         npm run biais -- carthage  → totaux et questions signalées d'une seule salle (console)
import { mkdirSync, readFileSync, writeFileSync } from 'fs'
import { HANDWRITTEN } from '../src/data/revision/index.js'
import { createParcours, estTronc } from '../src/lib/aventure.js'
import { signauxBiais } from './lib/biais.mjs'
import { loadContent } from './lib/content.mjs'

const ici = (p) => new URL(p, import.meta.url)
const args = process.argv.slice(2).filter((a) => a !== '--')
const civCible = args[0] ?? null

if (civCible !== null && !Object.hasOwn(HANDWRITTEN, civCible)) {
  console.error(`Salle inconnue : ${civCible}`)
  process.exit(1)
}

const dataParcours = JSON.parse(readFileSync(ici('../src/data/parcours.json'), 'utf8'))
const P = createParcours(dataParcours)
const content = loadContent()

const sallesParcours = P.ordre.filter((id) => Object.hasOwn(HANDWRITTEN, id))
const dansOrdre = new Set(P.ordre)
const ordreComplet = [
  ...sallesParcours.filter((id) => estTronc(P, id)),
  ...sallesParcours.filter((id) => !estTronc(P, id)),
  ...Object.keys(HANDWRITTEN).filter((id) => !dansOrdre.has(id)),
]

const salles = civCible ? [civCible] : ordreComplet

const tot = {
  salles: 0,
  questions: 0,
  qcm: 0,
  tf: 0,
  tfVrai: 0,
  ordre: 0,
  plusLongue: 0,
  nettementPlusLongue: 0,
  reponseDansEnonce: 0,
  leurreSuspect: 0,
  motifs: { vide: 0, restrictif: 0, fantaisie: 0, anachronique: 0 },
  pourquoi: 0,
}

const sectionsSalles = []

for (const civId of salles) {
  const ch = HANDWRITTEN[civId]
  const fin = content.civs.get(civId)?.data.end
  const signalees = []
  tot.salles++

  for (const q of ch.quiz) {
    tot.questions++
    if (q.type === 'mcq') tot.qcm++
    else if (q.type === 'tf') {
      tot.tf++
      if (q.answer === true) tot.tfVrai++
    } else if (q.type === 'order') {
      tot.ordre++
    }

    const s = signauxBiais(q, { fin })
    if (s.plusLongue) tot.plusLongue++
    if (s.nettementPlusLongue) tot.nettementPlusLongue++
    if (s.reponseDansEnonce) tot.reponseDansEnonce++
    if (s.leurreSuspect) {
      tot.leurreSuspect++
      tot.motifs[s.leurreSuspect.motif] = (tot.motifs[s.leurreSuspect.motif] ?? 0) + 1
    }
    if (s.pourquoi) tot.pourquoi++

    if (s.nettementPlusLongue || s.reponseDansEnonce || s.leurreSuspect) {
      const motifsLeves = []
      if (s.nettementPlusLongue) motifsLeves.push('bonne réponse nettement plus longue')
      if (s.reponseDansEnonce) motifsLeves.push("réponse dans l'énoncé")
      if (s.leurreSuspect) motifsLeves.push(`leurre suspect (${s.leurreSuspect.motif}) : « ${s.leurreSuspect.texte} »`)
      const choix = Array.isArray(q.options)
        ? q.options.map((opt, i) => (i === q.answer ? `**${opt}**` : opt)).join(' / ')
        : ''
      signalees.push(`- \`${civId}:${q.id}\` — ${motifsLeves.join(', ')} — ${q.prompt} — ${choix}`)
    }
  }

  if (signalees.length > 0) {
    const statut = estTronc(P, civId) ? 'tronc' : 'annexe'
    sectionsSalles.push(`## ${civId} (${statut})`, '', ...signalees, '')
  }
}

const pct = (n, total) => (total > 0 ? `${((100 * n) / total).toFixed(1).replace('.', ',')} %` : '0,0 %')

const lignesTotaux = [
  '## Totaux',
  '',
  `- Questions : **${tot.questions}** (${tot.qcm} QCM, ${tot.tf} vrai / faux, ${tot.ordre} d'ordre)`,
  `- \`plusLongue\` : **${tot.plusLongue}** (${pct(tot.plusLongue, tot.qcm)} des QCM)`,
  `- \`nettementPlusLongue\` : **${tot.nettementPlusLongue}** (${pct(tot.nettementPlusLongue, tot.qcm)} des QCM)`,
  `- Vrai / faux « vrai » : **${tot.tfVrai} / ${tot.tf}** (${pct(tot.tfVrai, tot.tf)})`,
  `- \`reponseDansEnonce\` : **${tot.reponseDansEnonce}**`,
  `- \`leurreSuspect\` : **${tot.leurreSuspect}** (vide ${tot.motifs.vide}, restrictif ${tot.motifs.restrictif}, fantaisie ${tot.motifs.fantaisie}, anachronique ${tot.motifs.anachronique})`,
  `- \`pourquoi\` : **${tot.pourquoi}** (${pct(tot.pourquoi, tot.questions)} de toutes les questions)`,
]

const md = [
  civCible ? `# Biais des questions rédigées — ${civCible}` : '# Biais des questions rédigées',
  '',
  ...(civCible
    ? []
    : [
        'Généré par `npm run biais`. Salles du tronc puis annexes ; seules figurent ci-dessous les salles ayant au moins une question signalée (`nettementPlusLongue`, `reponseDansEnonce` ou `leurreSuspect`).',
        '',
      ]),
  ...lignesTotaux,
  '',
  ...sectionsSalles,
]

if (civCible) {
  console.log(md.join('\n'))
} else {
  mkdirSync(ici('../reports/'), { recursive: true })
  writeFileSync(ici('../reports/biais-questions.md'), md.join('\n'))
  console.log(lignesTotaux.join('\n'))
  console.log('→ reports/biais-questions.md')
}
