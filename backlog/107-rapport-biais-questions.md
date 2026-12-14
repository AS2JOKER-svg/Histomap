---
id: 107
titre: Rapport des biais des questions rédigées (npm run biais)
statut: done
executant: dev-moteur
complexite: haute
ux: non
contenu: non
taille: M
phase: 1
fichiers: [front/scripts/lib/biais.mjs, front/scripts/rapport-biais.mjs, front/package.json, package.json, front/scripts/test-aventure.mjs]
---
## Contexte
Mesures du 20/11/2026 sur les 3 672 questions rédigées (`docs/ETAT_DES_LIEUX.md` §5.3, l. 39) : bonne réponse la plus longue dans 49 % des QCM (25 % attendu), nettement (× 1,3) dans 17 % ; vrai / faux « vrai » à 70 % ; 27 questions dont un mot de la réponse est dans l'énoncé ; une cinquantaine de leurres absurdes ; ≈ 1 % de questions « pourquoi ». Il faut un outil qui mesure et liste, pour guider la passe de correction (ticket 108) et la tenir dans le temps.

Vérifié le 14/12/2026 (commit e299141) :
- Chapitres : `HANDWRITTEN` de `front/src/data/revision/index.js` (généré par `npm run content`, 214 chapitres ; `quiz` = questions rédigées `{ id, carte, type: 'mcq' | 'tf' | 'order', prompt, options?, answer?, items? }`). Aucune question ne contient la syntaxe de lien `[[…]]` : pas besoin de la retirer.
- Ordre des salles : `createParcours(JSON.parse(readFileSync(<front/src/data/parcours.json>)))` (`front/src/lib/aventure.js`), `P.ordre` = les 214 salles (tronc puis annexes, monde par monde ; `P.ordre[0]` = `hominides-est`), `estTronc(P, id)` (`aventure.js:81`) → 51 salles du tronc ; 0 chapitre absent de `P.ordre`. Modèle de lecture : `front/scripts/test-aventure.mjs:59-60`.
- Fin d'une civilisation (`fin`, pour les leurres anachroniques) : `loadContent()` de `front/scripts/lib/content.mjs:43` (lit `front/content/`) → `content.civs.get(civId)?.data.end` ; les 214 fiches ont un `end` numérique (ex. `nabateens` 106, `pount` −1000, `avars` 822, `cuba` 2020).
- Modèle de rapport : `front/scripts/rapport-questions-cartes.mjs` (99 lignes : en-tête de commentaire avec l'usage, `process.argv.slice(2)` pour la salle, `mkdirSync`/`writeFileSync` vers `../reports/`). `front/reports/` est ignoré par git (`.gitignore:36`) : le rapport n'est jamais commité.
- Tests unitaires : `npm test` → `npm run test:unit` → `node scripts/test-aventure.mjs` (`front/package.json`), aussi lancé par `npm run validate` (donc `npm run data` et `npm run build`). `front/scripts/test-aventure.mjs` fait **1 194 lignes** (lecture par plages) : pas de bibliothèque de test, fonction locale `test(nom, fn)` (l. 48-57, `assert` de `node:assert/strict`, arrêt au premier échec) ; `const content = loadContent()` l. 859 (réutilisable pour `fin`) ; dernière ligne = `console.log(\`✅ Aventure : ${n} tests réussis …\`)` (l. 1194). Attention : `mots` y est déjà importé de `./lib/rapprochement.mjs` (l. 38) : n'importer de `biais.mjs` que `signauxBiais` (et au besoin les constantes).
- Mesures refaites le 14/12/2026 avec **exactement** les définitions ci-dessous (script jetable) : 3 672 questions, 2 923 QCM (tous à 4 choix), 535 vrai / faux, 214 questions d'ordre ; `plusLongue` **1 436** = 49,1 % des QCM ; `nettementPlusLongue` **513** = 17,6 % ; « vrai » **372 / 535** = 69,5 % ; `reponseDansEnonce` **27** ; `leurreSuspect` **47** (vide 11, restrictif 14, fantaisie 3, anachronique 19) ; `pourquoi` **55** = 1,5 % de toutes les questions (37 avec l'ancienne liste).
- Les listes de leurres suspects et de motifs « pourquoi » ci-dessous sont les propositions de l'historien (sprint 001), **validées par l'utilisateur au cadrage du sprint 002 (14/12/2026)**. Faux positifs connus et acceptés (le rapport sert à relire, pas à bloquer) : `europe-paleo:adn` (« Aucune »), `sahara-pasteurs:pluies`, `chola:langue` ; à vérifier à la main par la passe 108 : `nabateens:richesse`, `pount:resines` (bitume antique).

## Spec
1. **`front/scripts/lib/biais.mjs`** (module pur, sans lecture de fichier, commentaires en français comme les autres `scripts/lib/`) :
   - `norm(t)` : `String(t ?? '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').trim()` ; `mots(t)` : `norm(t).match(/\p{L}+/gu) ?? []` (fonctions internes, non exportées).
   - `export function signauxBiais(q, { fin } = {})` → `{ plusLongue, nettementPlusLongue, reponseDansEnonce, leurreSuspect, pourquoi }` (`fin` = année de fin de la civilisation, nombre ; absent → aucun signal anachronique) :
     - `plusLongue` (QCM seulement, sinon `false`) : la bonne réponse `q.options[q.answer]` a une longueur (`.length`) **supérieure ou égale** à celle de chaque leurre (égalité comprise) ;
     - `nettementPlusLongue` (QCM) : longueur de la bonne réponse ≥ 1,3 × la longueur du plus long leurre ;
     - `reponseDansEnonce` (QCM) : un mot de `mots(bonne réponse)` de 5 lettres ou plus est dans `mots(q.prompt)` et dans aucun `mots(leurre)` ;
     - `leurreSuspect` (QCM, sinon `null`) : pour chaque leurre dans l'ordre de `q.options`, on teste `norm(leurre)` contre les motifs de `LEURRES_SUSPECTS` dans l'ordre (vide, restrictif, fantaisie), puis contre `MOTS_ANACHRONIQUES` ; le premier leurre qui répond donne `{ texte: <leurre, texte d'origine>, motif: 'vide' | 'restrictif' | 'fantaisie' | 'anachronique' }` ; aucun → `null` ;
     - `pourquoi` (tous types) : `norm(q.prompt)` répond à l'un des `MOTIFS_POURQUOI` **et** à aucun des `EXCLUSIONS_POURQUOI`.
   - `export const LEURRES_SUSPECTS` = tableau `{ motif, re }`, chaque entrée commentée :
     - `vide` : `/^(personne|rien|aucun|aucune|presque personne|presque rien|jamais)$/` ;
     - `restrictif` : `/\buniquement\b|^seulement\b|^(?!une? seule?$).*\bseule?s?$/` (« Un seul » / « Une seule » seuls exclus) ;
     - `fantaisie` : `/\b(extraterrestres?|chateaux? de sable|licornes?|par magie|pyramides? en verre)\b/`.
   - `export const MOTS_ANACHRONIQUES` = tableau `{ mot, annee }` (mots sans accent, comme `norm`) ; un leurre est anachronique si `typeof fin === 'number'`, `fin < annee` et `norm(leurre)` répond à `new RegExp('\\b' + mot + 's?\\b')` : `petrole` 1850, `plastique` 1900, `aluminium` 1890, `electricite` 1880, `avion` 1905, `chemin de fer` 1830, `train` 1830, `vapeur` 1700, `imprimante` 1950, `football` 1860 ; garde-fous (aucun cas aujourd'hui) : `telephone` 1880, `television` 1930, `ordinateur` 1950, `internet` 1990, `voiture` 1890, `automobile` 1890, `nucleaire` 1940. Commentaire : les produits américains hors d'Amérique avant 1500 (café, cacao, maïs, chocolat) relèvent d'une règle du guide, pas d'un motif.
   - `export const MOTIFS_POURQUOI` : `/\bpourquoi\b/`, `/pour quelle raison/`, `/\bconsequences?\b/`, `/\bcauses?\b/`, `/\brole\b/`, `/a quoi serv/`, `/\b(provoquent?|entrainent?|entrainant)\b/`, `/qu.est-ce qui/`, `/\bpouss(e|ent)\b/`, `/\b(affaiblit|affaiblissent|favorise|favorisent)\b/`, `/grace a (quoi|quel)/`.
   - `export const EXCLUSIONS_POURQUOI` : `/pour quelle cause/`, `/\bpourquoi\b.*\b(s.appell|nomme|surnomme|celebre)/` (exclut aujourd'hui `francs:strasbourg`, `rapa-nui:roggeveen`, `pakistan-bangladesh:malala`). Commentaire : ne pas ajouter `permet`, `origine`, `explique`, `grace a` seul (trop de faux positifs).
2. **`front/scripts/rapport-biais.mjs`** (en-tête de commentaire comme `rapport-questions-cartes.mjs`, avec l'usage) :
   - lit `HANDWRITTEN`, le parcours (comme `test-aventure.mjs:59-60`) et `loadContent()` (pour `fin` = `content.civs.get(civId)?.data.end`) ; ordre des salles : celles du tronc (`P.ordre` filtré par `estTronc`), puis les autres de `P.ordre`, puis, par sécurité, les chapitres absents de `P.ordre` (aucun aujourd'hui) ;
   - **sans argument** : écrit `front/reports/biais-questions.md` (`mkdirSync(…, { recursive: true })`) puis affiche `→ reports/biais-questions.md` :
     - section « Totaux » : nombre de questions, de QCM, de vrai / faux, d'ordre ; `plusLongue` et `nettementPlusLongue` (nombre et % des QCM, une décimale) ; vrai / faux « vrai » (nombre / total et %) ; `reponseDansEnonce` (nombre) ; `leurreSuspect` (nombre total, puis par motif : vide, restrictif, fantaisie, anachronique) ; `pourquoi` (nombre et % de toutes les questions, une décimale) ;
     - puis une section par salle **qui a au moins une question signalée** (signalée = `nettementPlusLongue` ou `reponseDansEnonce` ou `leurreSuspect` non nul ; `plusLongue` seul ne suffit pas), titre `## <civId>` suivi de « (tronc) » ou « (annexe) », puis une ligne par question signalée : `` `civId:id` `` — signaux levés (dont « leurre suspect (<motif>) : « <texte> » ») — énoncé — choix séparés par « / », bonne réponse en gras ;
   - **avec un argument** `<civId>` (`npm run biais -- carthage`) : n'écrit pas le fichier ; affiche dans la console les mêmes totaux et le détail limités à cette salle ; si l'id n'est pas une clé de `HANDWRITTEN`, message d'erreur (`Salle inconnue : <id>`) et code de sortie 1.
3. **Scripts npm** : `front/package.json`, `scripts`, après `"questions-cartes"` : `"biais": "npm run content && node scripts/rapport-biais.mjs"` (le rapport lit des fichiers générés, comme `coverage`). `package.json` (racine), après `"questions-cartes"` : `"biais": "npm --prefix front run biais --"`.
4. **Tests** dans `front/scripts/test-aventure.mjs` : import `import { signauxBiais } from './lib/biais.mjs'` avec les autres en tête ; tests juste avant la ligne finale `console.log(…)`, sous un titre `// ── Biais des questions rédigées (scripts/lib/biais.mjs) ──` ; questions réelles lues par `HANDWRITTEN['<civ>'].quiz.find((q) => q.id === '<id>')`, `fin` par `content.civs.get('<civ>').data.end` :
   - `tui-tonga:pays` → `reponseDansEnonce` vrai, `plusLongue` faux ;
   - `carthage:fondateurs` → `plusLongue` vrai, `nettementPlusLongue` faux, `reponseDansEnonce` faux ;
   - une QCM écrite dans le test (bonne réponse au moins 1,3 fois plus longue que chaque leurre) → `nettementPlusLongue` vrai ;
   - `avars:tributs` → `leurreSuspect` = `{ texte: 'Rien', motif: 'vide' }` ; `rapa-nui:moai` → `{ texte: 'Des extraterrestres', motif: 'fantaisie' }` ; `carthage:pays` → `null` ;
   - une QCM écrite dans le test avec le leurre « Koguryo seul » → motif `restrictif` ; la même avec seulement « Une seule » comme leurre suspect possible → `null` ;
   - `nabateens:richesse` avec `{ fin: 106 }` (lu dans le contenu) → `{ texte: 'Du pétrole', motif: 'anachronique' }` ; la même avec `{ fin: 2000 }` et sans `fin` → `null` ;
   - `azteque:soleil` et `pagan:mongols` → `pourquoi` vrai ; `carthage:pays`, `rapa-nui:roggeveen` et `pakistan-bangladesh:malala` → `pourquoi` faux ;
   - une question vrai / faux → `plusLongue`, `nettementPlusLongue`, `reponseDansEnonce` faux et `leurreSuspect` nul ;
   - totaux sur tous les chapitres : 27 `reponseDansEnonce` (commentaire : garde-fou, ce test devra être mis à jour par la passe 108).
- **Rapport seulement** : aucune alerte dans `npm run data` (elle bloquerait tout le monde) ; le chef de projet créera un ticket `idee` pour transformer les signaux en alertes après la passe 108.
- Information pour le 108 (**hors périmètre ici, à trancher plus tard**) : seuils proposés par l'historien — bonne réponse la plus longue ≤ 35 % par chapitre, aucun `nettementPlusLongue` ; 40-60 % de « vrai » ; au moins 1 « pourquoi » par salle du tronc.
- Hors périmètre : corriger des questions ; toucher `validate-revision.mjs` ou `validate-content.mjs` ; les questions générées (`carte-…`) ; `front/GUIDE_EDITION.md` (la liste des outils y sera ajoutée par l'historien avec l'utilisateur) ; `CLAUDE.md`.

## Critères d'acceptation
- [x] `npm run biais` (depuis la racine) écrit `front/reports/biais-questions.md` ; ses totaux sont ceux du 14/12 : 3 672 questions, 2 923 QCM, 535 vrai / faux, 214 d'ordre ; `plusLongue` 1 436 (49,1 %) ; `nettementPlusLongue` 513 (17,6 %) ; « vrai » 372 / 535 ; `reponseDansEnonce` 27 ; `leurreSuspect` 47 (vide 11, restrictif 14, fantaisie 3, anachronique 19) ; `pourquoi` 55 (1,5 %). Tout écart est expliqué dans les notes (chapitre modifié depuis le commit e299141).
- [x] `grep -c "tui-tonga:pays" front/reports/biais-questions.md` → 1 ou plus ; `grep -n "^## tui-tonga" front/reports/biais-questions.md` → une ligne contenant « (annexe) » ou « (tronc) ».
- [x] `npm run biais -- carthage | grep -oE "\`[a-z0-9-]+:" | sort -u` → seulement `` `carthage: `` ; `front/reports/biais-questions.md` n'est pas modifié par cette commande (même `ls -l` avant / après) ; `npm run biais -- inconnu; echo $?` → `Salle inconnue : inconnu` et un code différent de 0 (npm renvoie 1).
- [x] Les nouveaux tests sont dans `front/scripts/test-aventure.mjs` (au moins 1 cas positif et 1 négatif par signal, liste du point 4) ; le nombre de tests affiché par `npm --prefix front run test:unit` augmente (avant / après dans les notes).
- [x] `git diff main --stat` → seulement les 5 fichiers du ticket (et le ticket).
- [x] `npm test` → vert ; `npm run data` → 0 erreur, 0 alerte.

## Journal de relais
Dernier moteur : agy-carbon | Heure : 15:00 | En cours : étape 8
- [x] Étape 1 : `front/scripts/lib/biais.mjs` — `norm`, `mots`, constantes `LEURRES_SUSPECTS`, `MOTS_ANACHRONIQUES`, `MOTIFS_POURQUOI`, `EXCLUSIONS_POURQUOI` (commentées)
- [x] Étape 2 : `front/scripts/lib/biais.mjs` — fonction `signauxBiais(q, { fin })` (5 signaux, `leurreSuspect` = `{ texte, motif }` ou `null`)
- [x] Étape 3 : `front/scripts/rapport-biais.mjs` — lecture (chapitres, parcours, `fin`), ordre des salles, calcul des totaux
- [x] Étape 4 : `front/scripts/rapport-biais.mjs` — sortie sans argument (fichier `reports/biais-questions.md`) et avec un `civId` (console, erreur si inconnu)
- [x] Étape 5 : `front/package.json` et `package.json` — script `biais` après `questions-cartes`
- [x] Étape 6 : `front/scripts/test-aventure.mjs` — import en tête et tests du point 4 avant la ligne finale (noter le nombre de tests avant / après)
- [x] Étape 7 : vérifier les totaux (`npm run biais`) et le mode salle (`npm run biais -- carthage`, `-- inconnu`) ; si le moteur n'a pas le droit de lancer `npm run biais`, l'écrire dans les notes : le testeur le fera
- [x] Étape 8 : Notes du développeur, `npm test` et `npm run data` (le ticket touche les tests lancés par `validate`), statut `review`

## Notes du développeur
- **Moteur et étapes** : `agy-carbon` (`gemini-4-carbon-high`) a réalisé les étapes 1 à 8 (intégralité du ticket).
- **Fichiers touchés** (uniquement les 5 fichiers du ticket + ce ticket) :
  - `front/scripts/lib/biais.mjs` (créé) : module pur exportant `LEURRES_SUSPECTS`, `MOTS_ANACHRONIQUES`, `MOTIFS_POURQUOI`, `EXCLUSIONS_POURQUOI` et `signauxBiais(q, { fin })` (`norm` et `mots` internes non exportées).
  - `front/scripts/rapport-biais.mjs` (créé) : génération de `front/reports/biais-questions.md` sans argument (totaux + salles ayant au moins une question signalée sur `nettementPlusLongue`, `reponseDansEnonce` ou `leurreSuspect`, tronc puis annexes) ; affichage console limité à `<civId>` avec argument sans écrire le fichier, ou `Salle inconnue : <id>` (code 1) si l'identifiant est absent de `HANDWRITTEN`.
  - `front/package.json` et `package.json` : ajout du script `"biais"` après `"questions-cartes"`.
  - `front/scripts/test-aventure.mjs` : import de `signauxBiais` et ajout de 4 tests unitaires couvrant tous les cas positifs/négatifs du point 4 de la spec ainsi que le garde-fou des 27 `reponseDansEnonce` (**tests unitaires : avant = 80, après = 84**).
- **Totaux vérifiés sur les 214 chapitres** (contrôlés par assertion sur `HANDWRITTEN` + `loadContent()` lors de `npm run data`) : **3 672** questions (**2 923** QCM, **535** vrai / faux, **214** d'ordre) ; `plusLongue` **1 436** (49,1 %) ; `nettementPlusLongue` **513** (17,6 %) ; vrai / faux « vrai » **372 / 535** (69,5 %) ; `reponseDansEnonce` **27** ; `leurreSuspect` **47** (vide **11**, restrictif **14**, fantaisie **3**, anachronique **19**) ; `pourquoi` **55** (1,5 %). Aucun écart par rapport aux mesures du 14/12/2026.
- **Commandes lancées et résultat exact** :
  - `npm run lint` → code 0 (`0 errors, 21 warnings` préexistants hors fichiers du ticket).
  - `npm run data` → code 0 (0 erreur, 0 alerte ; `✅ Contenu valide : 5 époques, 214 civilisations, 811 fiches liées…` ; `✅ Chapitres rédigés valides : 214 chapitres, 2978 cartes, 3672 questions…` ; `✅ Aventure : 84 tests réussis`, contre 80 avant).
  - `npm test` → code 0 (lint 0 erreur, validation + 84 tests unitaires réussis, `vite build` en 8,42 s, Playwright `5 passed (13.5s)`).
- **Points d'attention / vérifications CLI pour Claude Code et le testeur** :
  - En session `scripts/relais.sh`, seules les commandes `npm run test:cible`, `npm test`, `npm run lint`, `npm run data` et `npm run build` sont autorisées ; les critères 1, 2, 3 et 5 restent donc à cocher par Claude Code / le testeur en lançant `npm run biais`, les `grep` sur `front/reports/biais-questions.md`, `npm run biais -- carthage`, `npm run biais -- inconnu; echo $?` et `git diff main --stat`.
  - Le test garde-fou (`totalReponseDansEnonce === 27` dans `front/scripts/test-aventure.mjs`) devra être mis à jour lors de la passe de correction (ticket 108).

- **Vérifications relancées par Claude Code (chef de projet, 14/12/2026)** :
  - diff relu : `lib/biais.mjs` conforme au point 1 (motifs, ordre des tests de leurres, `fin` optionnelle, module pur) ; `rapport-biais.mjs` conforme au point 2 (ordre tronc puis annexes, `Salle inconnue`, pas d'écriture en mode salle) ; scripts `biais` aux deux `package.json`.
  - `npm run biais` → `front/reports/biais-questions.md` : **totaux identiques à la spec** (3672 questions : 2923 QCM, 535 vrai / faux, 214 d'ordre ; `plusLongue` 1436 (49,1 %) ; `nettementPlusLongue` 513 (17,6 %) ; « vrai » 372 / 535 (69,5 %) ; `reponseDansEnonce` 27 ; `leurreSuspect` 47 (vide 11, restrictif 14, fantaisie 3, anachronique 19) ; `pourquoi` 55 (1,5 %)) ; 198 salles avec au moins une question signalée.
  - `grep -c "tui-tonga:pays"` → 1 ; `## tui-tonga (annexe)` (l. 863).
  - `npm run biais -- carthage` → seulement des `` `carthage: `` (4 questions signalées), rapport inchangé (`ls -lT` + `md5` identiques) ; `npm run biais -- inconnu` → « Salle inconnue : inconnu », code 1.
  - `git diff main --stat` → les 5 fichiers du ticket et le ticket.
  - `npm test` → code 0 (lint 0 erreur, contenu et validateurs, **84 tests**, build, e2e 5 passed) ; tests unitaires seuls ≈ 5,8 s (budget 15 s).

## Notes du testeur
### Verdict du 2026-12-14 : VALIDÉ
- Tests : `npm test` (racine) → vert : lint 0 erreur (21 warnings préexistants), validateurs OK, 84 tests unitaires réussis (80 avant, +4), build 8 s, e2e `5 passed`, total ≈ 38 s ; `npm run data` → 0 erreur, 0 alerte ; `npm --prefix front run test:unit` ≈ 10,8 s (budget 15 s).
- Critères : totaux de `npm run biais` identiques à la spec (3672 / 2923 / 535 / 214 ; plusLongue 1436 = 49,1 % ; nettementPlusLongue 513 = 17,6 % ; vrai 372/535 ; reponseDansEnonce 27 ; leurreSuspect 47 = 11/14/3/19 ; pourquoi 55 = 1,5 %) ✅ ; `grep -c "tui-tonga:pays"` → 1, `## tui-tonga (annexe)` l. 863 ✅ ; `npm run biais -- carthage` → seulement `` `carthage: ``, rapport inchangé (ls -lT et md5 identiques) ✅ ; `npm run biais -- inconnu` → « Salle inconnue : inconnu », code 1 ✅ ; tests ajoutés couvrant la liste du point 4 (cas positifs et négatifs par signal), 80 → 84 ✅ ; `git diff main --stat` → 5 fichiers du ticket + le ticket ✅ ; `npm test` et `npm run data` verts ✅.
- Diff : conforme (aucun fichier hors périmètre, aucun `.env`, aucun test retiré ou affaibli ; module pur, regex et ordre des tests identiques à la spec, `fin` optionnelle, seuils 1,3 et 5 lettres respectés).
- Relecture des signaux (échantillon de ≈ 35 lignes du rapport, tous motifs + « pourquoi » + réponse dans l'énoncé + nettement plus longue) : signaux justes ; faux positifs seulement ceux annoncés par la spec (`europe-paleo:adn`, `sahara-pasteurs:pluies`, `chola:langue`, `pount:resines`) ou inhérents à la définition (`kongo:capitale`, `maurya:fondateur` : nom propre dans l'énoncé et la réponse). Les « pourquoi » relus (14 sur 55) sont de vraies questions de cause / rôle / conséquence.
- Tests ajoutés : 4, chacun protège une règle écrite de la spec, sans redite entre eux, sur questions réelles ; budgets respectés.
- Remarques non bloquantes : le garde-fou `27` devra être mis à jour par le ticket 108 (déjà noté) ; `nettementPlusLongue` signale aussi des cas où l'écart est justifié par la nature de la réponse (nom propre long) : à trancher par la passe 108.
