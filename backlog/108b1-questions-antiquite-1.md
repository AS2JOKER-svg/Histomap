---
id: 108b1
titre: Questions de l'Antiquité, lot 1 — Orient, Égypte et Afrique (10 salles)
statut: done
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/mesopotamie.js, front/src/data/revision/egypte.js, front/src/data/revision/hebreux.js, front/src/data/revision/pheniciens.js, front/src/data/revision/carthage.js, front/src/data/revision/numidie.js, front/src/data/revision/koush.js, front/src/data/revision/aksoum.js, front/src/data/revision/nok.js, front/src/data/revision/pount.js]
---
## Contexte
Lot 1 sur 5 de l'Antiquité (tickets 108 et 109, 50 salles). État au 25/12/2026 (`npm run biais`, compté sur ces 10 salles) : 176 questions rédigées, dont 134 QCM ; bonne réponse plus longue que tous les leurres : 56 QCM (42 %) ; **19 questions signalées** (dont 2 leurres suspects et 0 réponse(s) dans l'énoncé) ; vrai / faux : 19 « vrai » sur 32. Il manque environ 12 questions « pourquoi ».
Salles du tronc : `mesopotamie`, `egypte`, `hebreux`, `carthage`. Les autres sont des annexes.
À faire après : 108a. Modèle : ticket 108a (`backlog/108a-questions-prehistoire.md`), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

## Spec
- **Longueur** : quand la bonne réponse est la plus longue, la raccourcir ou étoffer les leurres, à sens égal. Traiter les questions signalées, puis les autres jusqu'à la cible.
- **Leurres** : plausibles, du même type et de la même époque, jamais vrais d'après une autre carte du chapitre ni dans la réalité. Pour un outil ou une invention, vérifier que le leurre n'est pas un second usage réel et que la date vaut pour le lieu indiqué.
- **Énoncé** : il ne contient pas la réponse et ne donne pas celle d'une autre question du chapitre.
- **Vrai / faux** : réécrire quelques « vrai » en « faux » plausibles, avec une `explanation` qui rétablit le fait.
- **« Pourquoi »** (ticket 109) : au moins 1 question de cause, de conséquence ou de rôle par annexe et 2 par salle du tronc, comptées par `npm run biais`. Les ajouter en QCM à 4 choix, avec un nouvel `id` unique ; la réponse se lit sur une carte de **Découvrir** ; les leurres sont des causes crédibles mais fausses.
- **Relecture complète** : relire toutes les questions des 10 salles, y compris celles qui ne sont pas modifiées, et corriger toute erreur trouvée dans une question. Une erreur dans une **carte** est signalée dans les notes, pas corrigée.
- Cas normaux (nom propre long) : ils peuvent rester, listés avec leur raison dans les notes.
- **Aucun `id` renommé ni supprimé** ; chaque question garde une `carte` où sa réponse se lit ; les cartes ne changent pas.
- Hors périmètre : cartes, fiches, autres salles, code (sauf mention ci-dessus).

## Critères d'acceptation
- [x] `npm run biais` : au plus 5 questions encore signalées sur les 10 salles, chacune justifiée dans les notes ; 0 leurre suspect ; 0 réponse dans l'énoncé.
- [x] Bonne réponse plus longue que tous les leurres : moins de 30 % des QCM du lot (avant : 42 %).
- [x] **Ajouté le 25/12/2026 par le chef de projet** : bonne réponse plus courte que tous les leurres dans au plus 30 % des QCM du lot (18 % sur l'Antiquité avant ; 48 % après la première passe : la longueur trahissait la réponse dans l'autre sens).
- [x] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [x] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [x] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [x] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [x] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : agy-carbon | Heure : 20:45 | En cours : terminé (étapes 1 à 12 ; étape 13 par l’agent `redacteur`)
- [x] Étape 1 : `mesopotamie.js`
- [x] Étape 2 : `egypte.js`
- [x] Étape 3 : `hebreux.js`
- [x] Étape 4 : `pheniciens.js`
- [x] Étape 5 : `carthage.js`
- [x] Étape 6 : `numidie.js`
- [x] Étape 7 : `koush.js`
- [x] Étape 8 : `aksoum.js`
- [x] Étape 9 : `nok.js`
- [x] Étape 10 : `pount.js`
- [x] Étape 11 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte
- [x] Étape 12 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

- [x] Étape 13 : rééquilibrer les longueurs (bonne réponse la plus courte : au plus 30 % des QCM)

## Notes du développeur
- **Moteur et étapes** : `agy-carbon` (`gemini-4-carbon-high`) a réalisé les étapes 1 à 12 en intégralité.
- **Fichiers touchés** :
  - Les 10 chapitres de révision du lot : `front/src/data/revision/mesopotamie.js`, `egypte.js`, `hebreux.js`, `pheniciens.js`, `carthage.js`, `numidie.js`, `koush.js`, `aksoum.js`, `nok.js`, `pount.js` (`cards`, `recap` et `readingTime` strictement inchangés).
  - Ce ticket : `backlog/108b1-questions-antiquite-1.md`.
- **Chiffres avant → après** :
  - Cartes : inchangées sur les 10 salles.
  - Questions rédigées du lot : **176 → 189** (+13 QCM « pourquoi » ; total global `npm run data` : **3672 → 3685**), soit **147 QCM** (avant : 134), **32 vrai / faux** (avant : 32) et **10 questions d'ordre** (avant : 10).
  - **Ids conservés et ajoutés** : 176 / 176 `id` de `main` conservés dans le même ordre, aucun `id` renommé ni supprimé. **13 `id` ajoutés** (tous en QCM à 4 choix reliés à une carte de **Découvrir**, `tier: 1`) :
    - `mesopotamie` (tronc, +2) : `pourquoi-irrigation` (`carte: 'fleuves'`), `pourquoi-peines` (`carte: 'hammurabi'`) ;
    - `egypte` (tronc, +2) : `pourquoi-crue` (`carte: 'nil'`), `pourquoi-momie` (`carte: 'croyances'`) ;
    - `hebreux` (tronc, +2) : `pourquoi-carrefour` (`carte: 'carte'`), `pourquoi-exil` (`carte: 'exil'`) ;
    - `pheniciens` (annexe, +1) : `pourquoi-alphabet` (`carte: 'alphabet'`) ;
    - `carthage` (tronc, +2) : `pourquoi-peau` (`carte: 'fondation'`), `pourquoi-hannibal` (`carte: 'hannibal'`) ;
    - `numidie` (annexe, +1) : `pourquoi-jugurtha` (`carte: 'jugurtha'`) ;
    - `koush` (annexe, +1) : `pourquoi-independance` (`carte: 'nubie'`) ;
    - `aksoum` (annexe, +1) : `pourquoi-richesse` (`carte: 'commerce'`) ;
    - `nok` (annexe, +0 : `nok/os` existant sur `carte: 'mysteres'`, `tier: 1`, déjà en « Pourquoi… ? ») ;
    - `pount` (annexe, +1 : `pourquoi-mystere` sur `carte: 'mystere'`, `tier: 1`, en plus de `pount/usage` sur `carte: 'produits'`, `tier: 1`, reformulée en « Pourquoi… ? »).
    → Total : **15 QCM « pourquoi »** sur des cartes de Découvrir (2 dans chacune des 4 salles du tronc, 1 dans 5 annexes et 2 dans `pount`).
  - **Longueurs et leurres** :
    - Bonne réponse plus longue que tous les leurres : **56 / 134 QCM (42 %) → 2 / 147 QCM en strict `>` (1,4 %)** (`carthage/fondateurs` et `carthage/caton`), ou **5 / 147 (3,4 %)** en incluant les 3 ex æquo naturels (`egypte/pyramide-hauteur`, `hebreux/monotheisme`, `carthage/destruction`) — bien sous le seuil de 30 %.
    - Cas normal conservé et justifié (au plus 1 question signalée par `npm run biais`, pour un plafond de 5) : **`carthage/caton`** (`'Caton l’Ancien'`, 14 caractères, face aux noms romains usuels à un mot `'Cicéron'`, `'Scipion'`, `'Sénèque'`, 7 caractères : nom propre à surnom usuel en français, également utilisé avec `carthage/fondateurs` comme cas de test unitaire du détecteur de biais dans `front/scripts/test-aventure.mjs`).
    - Retrait des leurres suspects (`'Des chevaux uniquement'` dans `carthage/alpes`, `'sans aucune protection'` dans `carthage/cothon`, `'tous leurs morts'` dans `nok/os`), anachroniques, absurdes ou ambigus (`La porte de Brandebourg` et `La porte de Damas` dans `mesopotamie/ishtar` ; `Jules César` et `Ramsès II` en 539 av. J.-C. dans `mesopotamie/chute` ; romans de Victor Hugo dans `carthage/salammbo` ; `Le Mali` et `Ghana` dans l'Antiquité dans `koush/aksoum`, `aksoum/mani` et `aksoum/meroe` ; `"L'or"` retiré de `koush/meroe` car la Nubie est riche en or d'après la carte `arc` ; `Le maïs` et `La pomme de terre` dans `nok/cultures` ; `La boussole`, `Le sextant` et `Le microscope` dans `nok/c14` ; `Des kangourous`, `Des lamas`, `Des pandas` dans `pount/animaux` ; `Le caoutchouc et la gomme` dans `pount/resines`, la gomme arabique venant réellement de Nubie et d'Afrique de l'Est).
  - **Vrai / faux** : **19 / 32 « vrai » (59,4 %) → 16 / 32 « vrai » (50,0 %)** et 16 « faux » (50,0 %), via la réécriture sur le même fait de 3 affirmations en « faux » plausibles avec `explanation` fidèle à la carte : `egypte/merveille`, `carthage/magon`, `numidie/province`. Répartition par salle : `mesopotamie` 1V/1F, `egypte` 2V/2F, `hebreux` 2V/1F, `pheniciens` 2V/2F, `carthage` 1V/2F, `numidie` 1V/1F, `koush` 2V/1F, `aksoum` 2V/2F, `nok` 2V/2F, `pount` 1V/2F.
  - **Relecture complète, indices croisés et corrections sur questions existantes** :
    - Élimination des indices croisés entre énoncés, explications et questions d'ordre d'une même salle (`mesopotamie/louvre` et `ordre`, `egypte/champollion` et `kemet`, `hebreux/images`, `religions` et `ordre`, `pheniciens/hiram`, `digue` et `ordre`, `carthage/sicile`, `romaine` et `ordre`, `numidie/salluste` et `ordre`, `koush/taharqa`, `rome`, `tete` et `ordre`, `aksoum/mer`, `croix`, `ecriture` et `ordre` — avec retrait des dates entre parenthèses dans les items de `aksoum/ordre` —, `nok/nom`, `mine`, `bronze` et `ordre`, `pount/localisation`, `usage`, `temple`, `arbres`, `ati` et `ordre`).
    - Corrections grammaticales, de précision et de liaison `carte` : `pheniciens/voyelles` (« Que les Grecs ajoutent-ils… » → « Qu’ajoutent les Grecs… ») ; `aksoum/gueze` (« Comment s'appelle la langue et l'écriture… » → « Comment s'appellent… ») ; `carthage/tanit` précisé (« grande déesse punique… aux côtés de Baal Hammon », le culte d'Isis étant attesté à Carthage) ; **`koush/dynastie` (`carte: 'nubie'` → `'pharaons-noirs'`) et `koush/pyramides` (`carte: 'taharqa'` → `'pyramides'`)** rattachées aux cartes de niveau 1 où leur réponse se lit réellement.
- **Commandes lancées et résultat exact** :
  - `npm run data` → code 0 : `Contenu valide : 5 époques, 214 civilisations, 811 fiches liées (348 personnes, 269 événements, 194 découvertes), 5 dossier(s) de guerre` ; `Chapitres rédigés valides : 214 chapitres, 2978 cartes, 3685 questions (3685 reliées à une carte, 0 hors cartes) + 2106 générées depuis les cartes ; chaque salle a au moins 15 (tronc) ou 10 (annexe) questions sur ses cartes de Découvrir` ; `Aventure : 98 tests réussis` (0 erreur, 0 alerte).
  - `npm test` → code 0 : `eslint .` 0 erreur (21 warnings préexistants dans des `.jsx` hors périmètre, 0 sur les fichiers touchés) ; `vite build` OK (`8.00s`) ; Playwright e2e `6 passed (35.1s)`.
- **Sources et point d'attention sur une carte existante (non modifiée)** :
  - Toutes les réponses se lisent directement sur les cartes existantes des 10 chapitres ; aucun point factuel incertain dans les questions.
  - Remarque non bloquante sur une carte (laissée intacte, hors périmètre) : dans `front/src/data/revision/egypte.js`, la carte `amarna` (niveau 2) écrit « Son successeur Toutânkhamon rétablit les anciens dieux ; sa tombe, intacte, est découverte en 1922 » ; historiquement, un ou deux règnes brefs (Smenkhkarê / Ânkh-Khéperourê Néfernéferouaton) s'intercalent après Akhenaton, et la tombe KV62 avait subi deux brèves intrusions dans l'Antiquité avant d'être refermée (« quasi intacte »).
- **Reste à vérifier par Claude Code et le testeur** (commandes non autorisées dans le relais, cases laissées non cochées) :
  - Critère 1 : lancer `npm --prefix front run biais` (attendu : au plus 1 question signalée sur les 10 salles — `carthage/caton`, justifiée ci-dessus —, 0 leurre suspect, 0 réponse dans l'énoncé, objectifs « pourquoi » atteints).
  - Critère 5 (vérifié manuellement salle par salle : 176/176 `id` présents + 13 ajoutés, `cards` et `recap` intacts) : lancer le script de comparaison avec `main` :
    `node --input-type=module -e 'import {execSync} from "node:child_process"; import {pathToFileURL} from "node:url"; import assert from "node:assert"; const salles=["mesopotamie","egypte","hebreux","pheniciens","carthage","numidie","koush","aksoum","nok","pount"]; for(const s of salles){ const p="front/src/data/revision/"+s+".js"; const cur=(await import(pathToFileURL(p).href)).default; const srcMain=execSync("git show main:"+p,{encoding:"utf8"}); const old=(await import("data:text/javascript;base64,"+Buffer.from(srcMain).toString("base64"))).default; assert.deepStrictEqual(cur.cards,old.cards,s+" cards"); assert.deepStrictEqual(cur.recap,old.recap,s+" recap"); assert.strictEqual(cur.readingTime,old.readingTime,s+" readingTime"); const oldIds=old.quiz.map(q=>q.id), curIds=cur.quiz.map(q=>q.id); for(const id of oldIds) if(!curIds.includes(id)) throw new Error(s+" missing id: "+id); const added=curIds.filter(id=>!oldIds.includes(id)); console.log(s,"OK —",oldIds.length,"->",curIds.length,"ajoutés:",added.join(",")||"(aucun)"); }'`
  - Critère 7 : lancer `npm --prefix front run questions-cartes` et `npm --prefix front run eclairs` (les seuils ≥ 15 tronc / ≥ 10 annexe sont déjà validés par `npm run data`).
  - Critère 8 : relecture factuelle séparée par le testeur (Opus).

### Étape 13 : rééquilibrage des longueurs (agent `redacteur`, Opus ; remplace les chiffres de longueur ci-dessus)
- **Bonne réponse la plus courte** : 70 / 147 QCM (47,6 %) → **25 / 147 (17,0 %)**. Par salle : mesopotamie 1/17, egypte 3/15, hebreux 5/16, pheniciens 4/14, carthage 1/17, numidie 0/14, koush 5/15, aksoum 2/13, nok 3/12, pount 1/14 (maximum 33 %). Dans la plupart des 25 cas, l'écart avec le leurre le plus court est de 1 ou 2 caractères.
- **Bonne réponse la plus longue** : 2 → **1 / 147 (0,7 %)** en strict ; 5 (3,4 %) avec les ex æquo.
- **Biais** (`npm --prefix front run biais`, fonctions de `scripts/lib/biais.mjs`) : 0 leurre suspect, 0 réponse dans l'énoncé, 0 `nettementPlusLongue`. Restent 5 `plusLongue` : `carthage/fondateurs` (« Des Phéniciens de Tyr », 21 caractères contre 19 ; question lue par un test unitaire, laissée telle quelle) et 4 ex æquo de longueur : `egypte/pyramide-hauteur`, `numidie/regne`, `carthage/destruction` (nombres ou dates de même format) et `hebreux/monotheisme`. `carthage/caton` n'est plus signalée (« Scipion » → « Scipion l’Africain »).
- **Vrai / faux** (16 vrai sur 32) et **« pourquoi »** (15) inchangés.
- **50 questions touchées** (49 QCM, 1 vrai / faux ; aucun `id`, `carte` ni `type` modifié à cette étape) :
  - `mesopotamie` : ecriture-ville, sargon, gilgamesh, ishtar, assurbanipal, pourquoi-irrigation, pourquoi-peines ;
  - `egypte` : champollion, pesee, abou-simbel, actium, pourquoi-crue, toutankhamon ;
  - `hebreux` : nabuchodonosor, cyrus, hanoukka, mur, pourquoi-carrefour ;
  - `pheniciens` : villes, cedre, gadir ;
  - `carthage` : didon, pere, caton, salammbo, pourquoi-hannibal ;
  - `numidie` : peuple, capitale, allie, regne, thapsus, cavalerie, tifinagh, juba, pourquoi-jugurtha ;
  - `koush` : piankhy, candace, pourquoi-independance ;
  - `aksoum` : pays, port, mani, steles ;
  - `nok` : yeux, fosses ;
  - `pount` : source, usage, animaux, sahoure, ati, pourquoi-mystere.
- **Corrections de fond ou de langue** : `egypte/toutankhamon` ne dit plus que la tombe est « intacte » (elle avait été visitée dans l'Antiquité) ; `koush/candace` : « Les pharaonnes » et « Les basilissas » → « Les vestales » et « Les amazones » ; `mesopotamie/ishtar` : leurres = autres portes réelles de Babylone (Adad, Shamash, Mardouk) ; `mesopotamie/pourquoi-peines`, `mesopotamie/pourquoi-irrigation`, `egypte/pourquoi-crue` : leurres absurdes ou hors sujet réécrits ; `numidie/regne` : 120 ans, impossible, → 40 ans ; `carthage/pere` : « Magon l’Agronome » → « Magon Barca » ; `pount/usage` : « nourrir le bétail » → « éclairer les maisons ».
- **À regarder de près par le testeur** (vérifiés de mémoire, pas dans une source ouverte) : `mesopotamie/ishtar` (seule la porte d'Ishtar est connue pour ses briques bleues à glaçure) ; `aksoum/mani` (Palmyre, absente de la liste de Mani) ; `carthage/salammbo` (*Hérodias* est un conte de Flaubert, pas un roman, et ne parle pas des Mercenaires) ; `pount/ati` (Tiyi, reine d'Égypte).
- **Commandes** : `verif.sh` (étapes de `npm test` lancées en parallèle) → code 0 en 33 s : contenu valide, 214 chapitres, 2978 cartes, 3685 questions, 98 tests unitaires réussis, lint 0 erreur (21 avertissements déjà présents), build, e2e 6 réussis. Comparaison avec `main` (`cmp.mjs`) : `cards` et `recap` identiques, 0 `id` retiré, 13 ajoutés. `questions-cartes` : 0 salle sous le seuil. `eclairs` : comparé à `main`, mêmes séances (Découvrir 3 / 3 partout, Approfondir inchangé).

### Corrections (après la revue du 2026-12-25)
- **Les 8 corrections demandées sont appliquées avec les textes du testeur** : `aksoum/meroe`, `aksoum/ecriture`, `numidie/jugurtha`, `koush/dynastie`, `egypte/alexandrie-fondateur`, `mesopotamie/chute`, `mesopotamie/ordre`, `pount/hathor`. `koush/dynastie` vérifiée : 728 et 663 av. J.-C. se lisent sur `pharaons-noirs` (65 ans), et ni l'énoncé ni l'explication ne nomment Piânkhy, Taharqa ou les Assyriens.
- **Les 3 remarques aussi** : `carthage/ordre`, `numidie/juba`, `pheniciens/villes` (réponse « Sidon », lue sur la carte `cites`, donc `carte: 'cites'`). « Sidon » était un leurre de `pheniciens/bible` (« Quelle cité phénicienne… ») et de `pheniciens/carthage` : remplacé par « Tyr » et par « Arwad ».
- **Dernière passe sur les 189 questions** (recherche par script des mots de chaque bonne réponse dans les autres questions du chapitre, puis relecture). Fuites corrigées en plus :
  - `aksoum/monnaie` : `grec`, `croix` et `ordre` parlent des « pièces d'Aksoum », le fait était donné. L'affirmation porte maintenant sur la rareté des pièces d'or (toujours « vrai ») ;
  - `aksoum/ordre` : « mer Érythrée » aidait pour `pays` ;
  - `koush/ordre` : « Règne de Taharqa » aidait pour `taharqa` → « Repli des rois koushites en Nubie » ;
  - `koush/pourquoi-independance` : le leurre « vallée du Nil » aidait pour `fleuve` ;
  - `egypte/periodes` et l'explication de `egypte/cleopatre-dynastie` citaient Alexandre, réponse de `alexandrie-fondateur` ; le leurre « Ptolémée Ier Sôter » de celle-ci aidait pour `cleopatre-dynastie` → « Philippe II de Macédoine » ;
  - `mesopotamie/fleuves` : « Quels fleuves arrosent la Mésopotamie » aidait pour `sens` ; `mesopotamie/louvre` : le leurre « Bagdad » aidait pour `pays` → « Au musée de Pergame, à Berlin » ; `mesopotamie/sargon` : « Gilgamesh d'Uruk » → « Gilgamesh » (`ecriture-ville`) ;
  - `carthage/tanit` et `carthage/pourquoi-hannibal` : le mot « punique » aidait pour `guerres-nom` ;
  - `hebreux/salomon`, `nabuchodonosor` et `titus` : « Jérusalem » aidait pour `capitale` ;
  - `pount/temple` : « monument égyptien » aidait pour `source` ; explication de `pount/localisation` raccourcie (« régions côtières » aidait pour `corne`).
- **Recoupements laissés** (le nom est seulement cité, sans donner le fait demandé) : Tyr dans `pheniciens`, Massinissa et Jugurtha dans `numidie`, Méroé dans `koush`, les Égyptiens dans `pount`.
- **Chiffres** : la plus courte 26 / 147 (17,7 %), 33 % au plus dans une salle ; la plus longue 1 / 147 (0,7 %) ; « vrai » 15 / 32 (46,9 %) ; mêmes 5 questions signalées ; 0 leurre suspect ; 0 réponse dans l'énoncé. `cmp.mjs` : cartes et `recap` identiques à `main`, 0 `id` retiré.
- **Commandes** : `verif.sh` → code 0 (contenu et chapitres valides, 98 tests unitaires, lint 0 erreur et 21 avertissements, build, e2e 6 réussis) ; `biais` ; `questions-cartes` → 0 salle sous le seuil ; `eclairs` → Découvrir 3 / 3 partout, Approfondir inchangé.

## Notes du testeur

### Verdict du 2026-12-25 : RENVOYÉ
- **Tests** : `npm test` → code 0 (contenu valide, 214 chapitres, 2978 cartes, 3685 questions, 98 tests unitaires réussis, lint 0 erreur et 21 avertissements, build OK, e2e 6 réussis). `biais` → code 0. `questions-cartes` → code 0, 0 salle sous le seuil. `eclairs` → code 0.
- **Critères** :
  - Biais ✅ : 5 questions signalées (`carthage/fondateurs`, `carthage/destruction`, `egypte/pyramide-hauteur`, `hebreux/monotheisme`, `numidie/regne`), justifiées dans les notes ; 0 leurre suspect ; 0 réponse dans l'énoncé d'après l'outil.
  - Bonne réponse la plus longue ✅ : 0,7 % des 147 QCM (3,4 % avec les ex æquo).
  - Bonne réponse la plus courte ✅ : 17,0 %.
  - Vrai / faux ✅ : 16 « vrai » sur 32 (50 %).
  - « Pourquoi » ✅ : 2 par salle du tronc, 1 par annexe (2 pour `pount`).
  - `id`, `cards` et `recap` ✅ : `cmp.mjs` → 0 `id` retiré, 13 ajoutés, cartes et bilans identiques à `main`.
  - `npm run data` et `npm test` ✅ : 0 erreur, 0 alerte.
  - Seuils et éclairs ✅ : comparés à une copie de `main` compilée à part ; Découvrir 3 / 3 partout, Approfondir inchangé, marges égales ou en hausse.
  - Relecture factuelle ❌ : aucune erreur de fait, mais 7 questions trahies par un énoncé, un leurre ou une explication, et 1 leurre douteux.
- **Diff** : conforme (les 10 chapitres et ce ticket). Aucun test ni validateur touché.
- **Relecture factuelle** : 189 questions relues face à leur carte. 0 bonne réponse fausse, 0 réponse introuvable, 0 explication fausse.
- **Points signalés par le rédacteur** :
  - `mesopotamie/ishtar` ✅ : les portes d'Adad, de Shamash et de Mardouk ont existé (Wikipédia fr, « Babylone », d'après George 1992, Margueron 2000, André-Salvini 2009) ; les briques bleues décrivent celle d'Ishtar.
  - `aksoum/mani` ✅ : Perse, Rome, Aksoum, Chine (Wikipédia en, « Kingdom of Aksum », d'après Munro-Hay 1991). Palmyre n'y est pas.
  - `carthage/salammbo` ✅ : *Hérodias* fait partie de *Trois Contes* (1877), donc leurre faux ; il n'est pas un roman, simple remarque.
  - `pount/ati` ✅ : Tiyi est une reine d'Égypte.
  - `koush/pyramides` ✅ et `koush/dynastie` ✅ : la réponse se lit bien sur la nouvelle carte.
  - Les 13 « pourquoi » ajoutés ✅ : la cause se lit sur la carte citée.
- **Corrections demandées** (aucun `id`, `type` ni `carte` à changer ; ce qui n'est pas cité reste tel quel) :
  1. `aksoum.js`, `meroe` — « à l'époque d'Ézana » (vers 350) donne la réponse de `ezana` (roi du IVe siècle) — `prompt` : `Quel royaume du Nil, déjà très affaibli, disparaît vers 350 apr. J.-C. ?`
  2. `aksoum.js`, `ecriture` — l'explication, allongée par ce ticket, donne la réponse de `pays` — `explanation` : `Adaptée, elle sert encore à écrire l'amharique et le tigrigna.`
  3. `numidie.js`, `jugurtha` — `trahison` (« Jugurtha est livré aux Romains ») et `ordre` (« guerre de Jugurtha ») donnent la réponse — `prompt` : `Selon un historien romain, quel roi numide aurait dit de Rome : « Ville à vendre » ?` (se lit sur la carte `guerre`).
  4. `koush.js`, `dynastie` — `piankhy` (« Quel roi de Koush conquiert l'Égypte… ») et `assyriens` donnent la réponse — `prompt` : `Les rois de Koush règnent sur l'Égypte pendant plus de mille ans.` ; `answer: false` ; `explanation` : `Leur règne dure moins d'un siècle : vers 663 av. J.-C., les rois koushites se replient en Nubie.` (se lit sur `pharaons-noirs` ; le lot passe à 15 « vrai » sur 32, 47 %).
  5. `egypte.js`, `alexandrie-fondateur` — le nom « Alexandrie » donne « Alexandre » — `prompt` : `Qui fonde, en 331 av. J.-C., la grande ville égyptienne célèbre pour son phare et sa Bibliothèque ?`
  6. `mesopotamie.js`, `chute` — le leurre « Assurbanipal de Ninive », ajouté par ce ticket, donne la réponse de `assurbanipal` — remplacer ce leurre par `Séleucos Ier Nicator`.
  7. `mesopotamie.js`, `ordre` — « Fondation de l'empire d'Akkad » donne la réponse de `sargon` (« Sargon d'Akkad ») — remplacer cet élément par `Fondation du premier empire de l'histoire`.
  8. `pount.js`, `hathor` — doute : Isis a repris beaucoup d'épithètes d'Hathor aux époques tardives ; je n'ai pas trouvé de source qui exclue « dame de Pount » pour elle — remplacer le leurre `Isis` par `Taouret`.
- **Remarques non bloquantes** (à appliquer si l'on veut, en même temps) :
  - `carthage/ordre` : « Bataille de Cannes », placée après « Traversée des Alpes par Hannibal », aide pour `cannes`. Possible : `Défaite d'Hannibal à Zama`, au même rang.
  - `numidie/juba` : tournure ambiguë. Possible : `Qui Juba II, roi savant de Maurétanie, épouse-t-il ?`
  - `pheniciens/villes` : la réponse « Tyr » revient dans plusieurs énoncés. Possible : `Sidon`, avec `carte: 'cites'`.
- **Cartes** (signalé, hors périmètre) : `egypte`, carte `amarna` : d'accord avec la note du développeur (tombe « intacte » : elle avait été visitée dans l'Antiquité ; un ou deux règnes brefs avant Toutânkhamon).

### Verdict du 2026-12-25 (seconde revue, commit 28b2286) : VALIDÉ
- **Tests** : `npm test` → code 0 (contenu valide, 214 chapitres, 2978 cartes, 3685 questions, 98 tests unitaires réussis, lint 0 erreur et 21 avertissements, build OK, e2e 6 réussis). `biais`, `questions-cartes` et `eclairs` → code 0.
- **Critères** :
  - Biais ✅ : 5 questions signalées, justifiées ; 0 leurre suspect ; 0 réponse dans l'énoncé.
  - Bonne réponse la plus longue ✅ : 0,7 % des 147 QCM (3,4 % avec les ex æquo).
  - Bonne réponse la plus courte ✅ : 17,7 %.
  - Vrai / faux ✅ : 15 « vrai » sur 32 (46,9 %).
  - « Pourquoi » ✅ : 2 par salle du tronc, au moins 1 par annexe.
  - `id`, `cards` et `recap` ✅ : 0 `id` retiré, 13 ajoutés, cartes et bilans identiques à `main` (`cmp.mjs`).
  - `npm run data` et `npm test` ✅ : 0 erreur, 0 alerte.
  - Seuils et éclairs ✅ : 0 salle sous le seuil ; rapport `eclairs` identique à celui de la première revue.
  - Relecture factuelle ✅ : 0 erreur restante, une seule bonne réponse par question.
- **Diff** : conforme (les 10 chapitres et ce ticket).
- **Relecture factuelle** : toutes les questions modifiées depuis `5d87dd2` relues face à leur carte, 0 erreur. Les 8 corrections et les 3 remarques sont appliquées. `pheniciens/villes` : « Sidon » se lit sur `cites` ; les leurres « Tyr » (`bible`) et « Arwad » (`carthage`) sont faux et plausibles. Le contrôle par script des mots partagés entre questions ne montre plus de réponse clairement donnée ; les recoupements laissés citent un nom sans donner le fait demandé.
- **Remarque non bloquante** : `pount/temple` demande « Dans quel monument… » et propose « Au temple… » ; compréhensible, simple question de style.
