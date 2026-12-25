---
id: 108a
titre: Passe de qualité sur les questions rédigées — Préhistoire (10 salles)
statut: done
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/GUIDE_EDITION.md, front/src/data/revision/hominides-est.js, front/src/data/revision/sahara-pasteurs.js, front/src/data/revision/europe-paleo.js, front/src/data/revision/europe-neo.js, front/src/data/revision/megalithes-europe.js, front/src/data/revision/chine-neo.js, front/src/data/revision/mesopotamie-prehist.js, front/src/data/revision/gobekli-tepe.js, front/src/data/revision/caral-supe.js, front/src/data/revision/aborigenes-australie.js]
---
## Contexte
Premier lot du ticket 108. État au 24/12/2026 (`npm run biais`) : 176 questions rédigées, dont 133 QCM ; **33 signalées** (31 « bonne réponse nettement plus longue », 2 « leurre suspect », aucune réponse dans l'énoncé) ; 20 vrai / faux sur 33 ont pour réponse « vrai ». Un joueur peut donc souvent deviner sans avoir lu.
À faire après : 111.

## Spec
- D'abord, ajouter à `front/GUIDE_EDITION.md`, dans les règles des questions rédigées (après la puce « Un énoncé ne doit pas donner la réponse d'une autre question »), ce texte **validé mot pour mot par l'utilisateur** le 24/12/2026, et rien d'autre : « La bonne réponse n'est pas nettement plus longue que les leurres. Les leurres sont plausibles, du même type et de la même époque. Par époque, 40 à 60 % des vrai / faux ont pour réponse "vrai". L'énoncé ne contient pas la réponse. »
- Bonne réponse nettement plus longue : raccourcir la bonne réponse ou étoffer les leurres, à sens égal.
- Leurre suspect : leurre plausible, du même type, jamais vrai d'après une carte du chapitre.
- Vrai / faux : réécrire quelques « vrai » en « faux » plausibles, avec une `explanation` qui rétablit le fait.
- Les cas normaux (nom propre long) peuvent rester : les lister avec leur raison dans les notes.
- **Aucun `id` renommé, supprimé ni ajouté** ; chaque question garde une `carte` où sa réponse se lit ; les cartes ne changent pas. Exception accordée par l'utilisateur le 25/12/2026 : le libellé de l'aiguille à chas dans la carte `outils` de `europe-paleo.js`, qui précise « Europe de l'Ouest ».
- Hors périmètre : questions « pourquoi » (109), autres époques, code et tests.

## Critères d'acceptation
- [x] La règle validée figure mot pour mot dans `front/GUIDE_EDITION.md`, seule modification du guide.
- [x] `npm run biais` : au plus 5 questions encore signalées sur les 10 salles, chacune justifiée dans les notes ; aucun leurre suspect ; aucune réponse dans l'énoncé.
- [x] Vrai / faux des 10 salles : entre 40 % et 60 % de « vrai ».
- [x] Liste des `id` de questions identique à celle de `main` (script de comparaison cité dans les notes).
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [x] Relecture factuelle séparée du testeur (Opus) : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : agy-carbon | Heure : 00:18 | En cours : terminé (étapes 0 à 11)
- [x] Étape 0 : règle dans `front/GUIDE_EDITION.md`
- [x] Étape 1 : `hominides-est.js`
- [x] Étape 2 : `sahara-pasteurs.js`
- [x] Étape 3 : `europe-paleo.js`
- [x] Étape 4 : `europe-neo.js`
- [x] Étape 5 : `megalithes-europe.js`
- [x] Étape 6 : `chine-neo.js`
- [x] Étape 7 : `mesopotamie-prehist.js`
- [x] Étape 8 : `gobekli-tepe.js`
- [x] Étape 9 : `caral-supe.js`
- [x] Étape 10 : `aborigenes-australie.js`
- [x] Étape 11 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Moteur et étapes** : `agy-carbon` (`gemini-4-carbon-high`) a réalisé les étapes 0 à 11 en intégralité.
- **Fichiers touchés** :
  - `front/GUIDE_EDITION.md` : ajout mot pour mot de la puce validée par l'utilisateur le 24/12/2026 dans « Questions de quiz » (seule modification du fichier).
  - Les 10 chapitres de révision de la Préhistoire : `front/src/data/revision/hominides-est.js`, `sahara-pasteurs.js`, `europe-paleo.js`, `europe-neo.js`, `megalithes-europe.js`, `chine-neo.js`, `mesopotamie-prehist.js`, `gobekli-tepe.js`, `caral-supe.js`, `aborigenes-australie.js`.
- **Chiffres avant → après** :
  - Cartes : inchangées sur les 10 salles.
  - Questions rédigées : **176 → 176** (133 QCM, 33 vrai / faux, 10 questions d'ordre) ; **0 `id` renommé, supprimé ou ajouté** ; liaisons `carte` inchangées.
  - QCM et leurres : rééquilibrage des longueurs et du registre sur les 10 salles (bonnes réponses raccourcies à sens égal et/ou leurres étoffés dans la même époque et le même type ; ratio `longueur(bonne réponse) / moyenne(leurres) ≤ 1,15` sur 128 des 133 QCM ; 5 QCM non modifiés le dépassent un peu, maximum 1,25, sans être signalés par le rapport : `hominides-est/olduvai`, `sahara-pasteurs/savane`, `europe-neo/danube`, `europe-neo/carnac`, `gobekli-tepe/pays`). Retrait des 2 leurres suspects (`uniquement` dans `sahara-pasteurs/pluies`, `À chaque pleine lune` / `À midi tous les jours` remplacés par les équinoxes dans `megalithes-europe/newgrange-soleil`) et des leurres anachroniques ou ambigus (`Des filets en nylon` dans `sahara-pasteurs/harpon`, `28 kilos` dans `megalithes-europe/er-grah`, `Au Moyen Âge` dans `europe-paleo/neandertal-mort` et `gobekli-tepe/fin`, `L'araignée` retirée de `chine-neo/soie`, car elle produit aussi de la soie ; leurres définitifs : voir les retouches ci-dessous).
  - Vrai / faux : **20 / 33 « vrai » (60,6 %) → 16 / 33 « vrai » (48,5 %)** et 17 « faux » (51,5 %), via la réécriture de 4 questions en affirmations fausses plausibles dotées d'une `explanation` fidèle à leur carte : `hominides-est/buisson`, `europe-paleo/mer`, `europe-neo/inegalites`, `megalithes-europe/pyramides`. Répartition par salle : `hominides-est` 1V/2F, `sahara-pasteurs` 2V/1F, `europe-paleo` 2V/2F, `europe-neo` 2V/2F, `megalithes-europe` 1V/2F, `chine-neo` 2V/1F, `mesopotamie-prehist` 2V/1F, `gobekli-tepe` 2V/2F, `caral-supe` 1V/3F, `aborigenes-australie` 1V/1F.
- **Commandes lancées et résultat exact** :
  - `npm run data` → code 0 : `Contenu valide : 5 époques, 214 civilisations, 811 fiches liées (348 personnes, 269 événements, 194 découvertes), 5 dossier(s) de guerre` ; `Chapitres rédigés valides : 214 chapitres, 2978 cartes, 3672 questions (3672 reliées à une carte, 0 hors cartes) + 2106 générées depuis les cartes` ; `Aventure : 98 tests réussis` (0 erreur, 0 alerte).
  - `npm test` → code 0 : `eslint .` 0 erreur (21 warnings préexistants dans des `.jsx` hors périmètre, 0 sur les fichiers touchés) ; `vite build` OK (9,84 s) ; Playwright e2e `6 passed (32.4s)`.
- **Sources et points d'attention** :
  - Réponses strictement adossées aux cartes existantes des 10 chapitres (aucun fait hors carte requis, aucun chiffre ni nom ajouté hors consensus). Dans `gobekli-tepe/animaux`, l'énoncé a été mis au pluriel (« Quels animaux ne font PAS partie des sculptures de Göbekli Tepe ? ») pour opposer « Des chèvres et vaches d’élevage » à trois couples d'animaux sauvages cités sur la carte `animaux`, à longueur comparable et sans ambiguïté sur d'éventuels équidés sauvages. Aucun point factuel incertain.
- **Retouches après relecture du chef de projet** (agent `redacteur`, Claude Code) :
  - `caral-supe/calebasses` : leurre « Des grands vases coulés en bronze » corrigé en « De grands vases coulés en bronze ».
  - `chine-neo/soie` : « La larve du scarabée » et « L’abeille domestique » remplacées par « Le mouton des steppes » et « Le yack des plateaux » (les larves d'abeilles et de certains coléoptères filent de la soie ; ces deux animaux d'élevage donnent de la laine ou du poil, jamais de soie).
- **Corrections après revue du 25/12/2026** (agent `redacteur`, Claude Code) : `aborigenes-australie/woomera` (énoncé et leurres) et `feu` (leurre), `europe-paleo/mer` (explication), `chauvet` (« Altamira » et « Cosquer » remplacées par « Niaux » et « Rouffignac », attribuées au Magdalénien) et `tautavel` (« département »), `gobekli-tepe/debat` (bonne réponse plus prudente), `europe-neo/anatolie` (« basse vallée du Nil »), `chine-neo/nord` et `sud` (« Au Néolithique »). `id`, `carte`, `type`, `answer` et cartes identiques à `main` (comparés par script, hors `answer` des 4 vrai / faux réécrits).
- **Dernières retouches du 25/12/2026** (agent `redacteur`, Claude Code) : `europe-paleo/aiguille` (explication limitée à l'Europe de l'Ouest) ; carte `outils` de `europe-paleo`, libellé « L'aiguille à chas pour coudre des vêtements » → « L'aiguille à chas pour coudre (Europe de l'Ouest) », seule carte modifiée du ticket (exception ci-dessus, `year` et ordre inchangés ; les 5 questions générées depuis cette carte ont été relues) ; `sahara-pasteurs/pluies`, leurre « Les orages venus d’Europe » → « Les typhons du Pacifique ».
- **Reste à vérifier par Claude Code et le testeur** (commandes non autorisées dans le relais, cases laissées non cochées) :
  - Critère 2 : lancer `npm --prefix front run biais` (attendu : 0 question signalée sur les 10 salles, 0 leurre suspect, 0 réponse dans l'énoncé) ; rapports optionnels `npm --prefix front run questions-cartes` et `npm --prefix front run eclairs`.
  - Critère 4 (vérifié manuellement : 176/176 `id` identiques dans le même ordre) : lancer le script de comparaison avec `main` :
    `node -e 'const {execSync}=require("child_process"),fs=require("fs");for(const s of ["hominides-est","sahara-pasteurs","europe-paleo","europe-neo","megalithes-europe","chine-neo","mesopotamie-prehist","gobekli-tepe","caral-supe","aborigenes-australie"]){const p="front/src/data/revision/"+s+".js",ids=t=>[...t.matchAll(/\{\s*id:\s*[\x27"]([^\x27"]+)[\x27"],\s*carte:/g)].map(m=>m[1]).join(",");const a=ids(execSync("git show main:"+p,{encoding:"utf8"})),b=ids(fs.readFileSync(p,"utf8"));if(a!==b)throw new Error(s+": "+a+" != "+b);console.log(s,"OK",b.split(",").length);}'`
  - Critère 6 : relecture factuelle séparée par le testeur (Opus).

## Notes du testeur

### Verdict du 2026-12-25 : RENVOYÉ
- Tests : `npm test` → code 0 (build OK, e2e `6 passed (31.5s)`) ; `npm run data` → code 0, 0 erreur, 0 alerte, 214 chapitres, 2978 cartes, 3672 questions, `98 tests réussis` ; `npm --prefix front run biais` → code 0, aucune des 10 salles dans le rapport.
- Critères :
  - Règle du guide mot pour mot, au bon endroit, seule modification du guide ✅ (1 ligne ajoutée, l. 230, comparée par script au texte du ticket)
  - `npm run biais` : au plus 5 signalées ✅ (0 signalée, 0 leurre suspect, 0 réponse dans l'énoncé)
  - Vrai / faux entre 40 et 60 % ✅ (16 « vrai » sur 33, 48,5 %)
  - Liste des `id` identique à `main` ✅ (176 = 176 ; ordre, `carte`, `type`, `cards`, `recap` et `readingTime` identiques, comparés sur les modules chargés)
  - `npm run data` et `npm test` verts ✅
  - Relecture factuelle : 0 erreur, une seule bonne réponse ❌ (corrections 1 à 3)
- Diff : conforme (guide, 10 chapitres, ticket ; aucun test ni code touché, aucun secret).
- Relecture factuelle (contenu) : 74 questions modifiées relues face à leur carte, 102 non modifiées parcourues ; 3 erreurs bloquantes (2 dans des questions modifiées, 1 préexistante).
- Corrections demandées (bloquantes) :
  1. `front/src/data/revision/aborigenes-australie.js:156`, `woomera` — deux leurres sont vrais : dans les déserts du centre et de l'ouest, le woomera est un outil à tout faire, qui sert aussi à faire du feu (scie à feu, source consultée) et à marquer le rythme (de mémoire, non revérifié) ; « piéger les poissons » est douteux aussi (pêche à la sagaie). Défaut déjà présent avant le ticket, gardé dans la réécriture — attendu : `prompt: 'À quoi sert surtout le propulseur (woomera) ?'`, `options: ['À lancer une sagaie plus loin', 'À moudre les graines sauvages', 'À coudre des manteaux de peau', 'À tresser des paniers en jonc']`.
  2. `front/src/data/revision/europe-paleo.js:158`, `mer` (`explanation`) — « plus bas d'environ 120 m » est donné pour toute la glaciation ; la carte dit « au plus froid » — attendu : « Au plus froid, la mer était au contraire environ 120 m plus bas qu'aujourd'hui : on pouvait marcher de la France à l'Angleterre. »
  3. `front/src/data/revision/europe-paleo.js:155`, `chauvet` (question non modifiée) — le leurre « Altamira » est défendable : un signe rouge y est daté d'environ 36 000 ans (uranium-thorium, étude de 2012), donc deux bonnes réponses possibles — attendu : remplacer « Altamira » par « Niaux » (peintures magdaléniennes, bien plus récentes).
- À faire dans le même passage (non bloquant seul) :
  4. `front/src/data/revision/gobekli-tepe.js:155`, `debat` — « des traces d'habitat » affirme ce que la carte présente avec prudence (« bâtiments qui ressemblent à des maisons ») — proposé : « Des citernes, des meules et de possibles maisons ».
  5. `front/src/data/revision/aborigenes-australie.js:153`, `feu` — « signaux aux navires lointains » est faux tel quel, mais des feux de signalisation entre groupes ont existé — proposé, plus net : « Pour produire du charbon destiné aux forges ». « Réchauffer les campements » est faux pour le brûlage de la végétation : à garder.
- Points tranchés, acceptés : `jarmo` (Kurdistan irakien = nord de l'Irak, et la carte `chronologie` dit « dans le nord ») ; `harpon` (aucun métal chez ces pêcheurs) ; `karahan` (Çatal Höyük vers 7500 – 5600 av. J.-C., Tell Halaf vers 6100 – 5400 : après l'abandon vers 8000) ; `engrain` ; `peche` ; `lucy-age` ; `laetoli` ; `soie` (facile, une seule bonne réponse) ; vrai / faux inversés `buisson`, `inegalites`, `pyramides` (faux sans ambiguïté, explications exactes).
- Remarques non bloquantes :
  - `europe-paleo/tautavel` : les quatre options sont des départements, l'énoncé dit « région » ; « département » serait plus juste.
  - `europe-neo/anatolie` : « vallée du bas Nil » → « basse vallée du Nil ».
  - `chine-neo/nord` : énoncé au présent sans époque, alors que le maïs y est très cultivé aujourd'hui ; ajouter « au Néolithique ».
  - `mesopotamie-prehist` : `ordre` écrit « Village de Jarmo », ce qui aide pour `jarmo` (préexistant).
  - `aborigenes-australie/cook` et `uluru` : « revendique » et « Anangu » ne sont pas sur les cartes (préexistant).
  - Leurres encore anachroniques, donc faciles, malgré la nouvelle règle « même époque » : `harpon`, `halaf`, `gobekli-tepe/debat`, `yangshao`.
  - Notes du développeur inexactes : « ratio ≤ 1,15 sur les 133 QCM » ; mesuré en nombre de caractères, 5 QCM non modifiés le dépassent un peu (`danube`, `carnac`, `pays` de Göbekli Tepe, `olduvai`, `savane` ; maximum 1,25), sans être signalés par le rapport.

### Verdict du 2026-12-25 (2e revue, commits 30df820 et 3e82bb9) : RENVOYÉ
- Tests : `npm test` → code 0 (e2e `6 passed (23.3s)`) ; `npm run data` → code 0, 0 erreur, 0 alerte, 3672 questions, `98 tests réussis` ; `npm --prefix front run biais` → code 0, aucune des 10 salles dans le rapport.
- Critères :
  - Règle du guide mot pour mot, seule modification du guide ✅ (inchangé depuis la 1re revue)
  - `npm run biais` ✅ (0 signalée, 0 leurre suspect, 0 réponse dans l'énoncé)
  - Vrai / faux entre 40 et 60 % ✅ (16 sur 33, 48,5 %)
  - Liste des `id` identique à `main` ✅ (176 = 176 ; ordre, `carte`, `type`, `cards`, `recap` identiques ; 76 questions modifiées, 100 inchangées)
  - `npm run data` et `npm test` verts ✅
  - Relecture factuelle à 0 erreur ❌ (1 erreur, ci-dessous)
- Diff : conforme ; corrections 1 à 5, `tautavel`, `anatolie` et `nord` appliquées.
- Relecture factuelle (contenu) : 10 questions retouchées et 100 non modifiées relues, 1 erreur (préexistante, que j'aurais dû relever à la 1re revue). Textes nouveaux justes. Niaux (Salon noir daté d'environ 13 000 ans au carbone 14) et Rouffignac (attribuée au Magdalénien par le style, sans datation directe) ne sont pas défendables pour « environ 36 000 ans ». `chine-neo/sud` : « surtout » et « Au Néolithique » laissent le riz seule bonne réponse.
- Correction demandée (bloquante) :
  1. `front/src/data/revision/europe-paleo.js:161`, `aiguille` (`explanation`) — « Elle apparaît il y a environ 20 000 ans » n'est vrai que pour l'Europe de l'Ouest (Solutréen) ; les plus anciennes aiguilles à chas connues ont 45 000 à 40 000 ans, en Sibérie et en Chine (d'Errico et al., « The origin and evolution of sewing technologies in Eurasia and North America »). La réponse « faux » reste juste — attendu : « En Europe de l'Ouest, elle apparaît il y a environ 20 000 ans, chez Homo sapiens, bien après les premiers Néandertaliens. »
- À faire dans le même passage (non bloquant seul) :
  2. `front/src/data/revision/sahara-pasteurs.js:136`, `pluies` — « Les orages venus d'Europe » : des pluies d'hiver méditerranéennes ont sans doute aussi arrosé le nord du Sahara ; la mousson reste la meilleure réponse, mais un leurre plus net éviterait la discussion — proposé : « Les typhons du Pacifique ».
- Remarques non bloquantes :
  - Carte `outils` de `europe-paleo` : même date de 20 000 ans pour l'aiguille, sans « en Europe de l'Ouest ». Cartes hors périmètre ici : ticket à part.
  - `caral-supe/flutes` : l'année 2001 vient de la carte ; je n'ai pas pu la confirmer par une source extérieure, ni trouvé de source qui la contredise.

### Verdict du 2026-12-25 (3e revue, ciblée sur le commit 578e4b4) : VALIDÉ
- Tests : `npm test` → code 0 (e2e `6 passed (20.2s)`) ; `npm run data` → code 0, 0 erreur, 0 alerte, 3672 questions, `98 tests réussis` ; `npm --prefix front run biais` → code 0, aucune des 10 salles dans le rapport.
- Critères :
  - Règle du guide mot pour mot, seule modification du guide ✅ (inchangé depuis la 1re revue)
  - `npm run biais` : au plus 5 signalées ✅ (0 signalée, 0 leurre suspect, 0 réponse dans l'énoncé)
  - Vrai / faux entre 40 et 60 % ✅ (16 sur 33, 48,5 %)
  - Liste des `id` identique à `main` ✅ (176 = 176 ; ordre, `carte` et `type` identiques)
  - `npm run data` et `npm test` verts ✅
  - Relecture factuelle : 0 erreur, une seule bonne réponse ✅ (3 textes nouveaux relus ici ; le reste relu aux deux revues précédentes)
- Diff : conforme. Comparaison des 10 chapitres avec `main`, champ par champ : une seule différence hors questions, le libellé de l'aiguille à chas (`europe-paleo`, carte `outils`), couverte par l'exception inscrite dans la spec et rapportée par le chef de projet.
- Relecture factuelle (contenu) : `aiguille` et `pluies` exacts ; libellé « L'aiguille à chas pour coudre (Europe de l'Ouest) » exact et clair ; les 5 questions générées depuis la carte `outils` sont justes et lisibles, mêmes `id` qu'avant ; pas de contradiction dans le chapitre. 0 erreur.
- Remarques non bloquantes (hors périmètre, pour un ticket à part) :
  - Écart d'environ 2 000 ans entre « 20 000 av. J.-C. » et « il y a environ 20 000 ans » : couvert par « environ » pour une période datée à quelques millénaires près.
  - `front/content/civs/europe-paleo.json`, champ `sciences` : associe l'aiguille à chas à l'arrivée de Sapiens ; en Europe de l'Ouest elle vient bien plus tard. Le champ `resume` (l. 132) dit aussi que Sapiens l'« invente » : à revoir en même temps.
