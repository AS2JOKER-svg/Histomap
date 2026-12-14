// Lance les vérifications adaptées aux fichiers modifiés par rapport à `main` (ou `--base <ref>`).
// Utilisation : `npm run test:cible` | `npm run test:cible -- --dry-run` | `npm run test:cible -- --base <ref>`.
import { execFileSync, spawnSync } from 'node:child_process'
import { join } from 'node:path'
import { analyserArguments, choisirVerifications, filtrerFichiersModifies } from './lib/test-cible.mjs'

let options
try {
  options = analyserArguments(process.argv.slice(2))
} catch (e) {
  console.error(`❌ ${e.message}`)
  process.exit(1)
}

const { dryRun, base } = options

const executerGit = (args, cwd) =>
  execFileSync('git', ['-c', 'core.quotepath=false', ...args], {
    cwd,
    encoding: 'utf8',
  })

let racine
let fichiers
try {
  racine = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim()
  fichiers = filtrerFichiersModifies([
    executerGit(['diff', '--name-only', `${base}...HEAD`], racine),
    executerGit(['diff', '--name-only'], racine),
    executerGit(['diff', '--name-only', '--cached'], racine),
    executerGit(['ls-files', '--others', '--exclude-standard'], racine),
  ])
} catch (e) {
  console.error(`❌ Impossible de lire les fichiers modifiés via git (base : ${base}) : ${e.message}`)
  process.exit(1)
}

if (fichiers.length === 0) {
  console.log(`Aucun fichier modifié par rapport à ${base} : rien à vérifier.`)
  process.exit(0)
}

const { niveau, commandes, raisons } = choisirVerifications(fichiers)

console.log(`Fichiers modifiés (${fichiers.length}, base : ${base}) :`)
for (const f of fichiers) console.log(`  - ${f}`)
console.log(`Niveau : ${niveau}`)
console.log('Raisons :')
for (const r of raisons) console.log(`  - ${r}`)

if (commandes.length === 0) {
  console.log('Commandes : aucune — rien à vérifier.')
  process.exit(0)
}

console.log('Commandes :')
for (const cmd of commandes) console.log(`  - ${cmd}`)

if (dryRun) {
  console.log('Mode --dry-run : aucune commande lancée.')
  process.exit(0)
}

const dossierFront = join(racine, 'front')
for (const cmd of commandes) {
  console.log(`\n▶ ${cmd}`)
  const [programme, ...args] = cmd.split(' ')
  const res = spawnSync(programme, args, {
    cwd: dossierFront,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  })
  if (res.error) {
    console.error(`❌ Échec du lancement de « ${cmd} » : ${res.error.message}`)
    process.exit(1)
  }
  if (res.status !== 0) {
    process.exit(res.status ?? 1)
  }
}
