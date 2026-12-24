---
id: 108a
titre: Passe de qualité sur les questions rédigées — Préhistoire (10 salles)
statut: review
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
- **Aucun `id` renommé, supprimé ni ajouté** ; chaque question garde une `carte` où sa réponse se lit ; les cartes ne changent pas.
- Hors périmètre : questions « pourquoi » (109), autres époques, code et tests.

## Critères d'acceptation
- [x] La règle validée figure mot pour mot dans `front/GUIDE_EDITION.md`, seule modification du guide.
- [ ] `npm run biais` : au plus 5 questions encore signalées sur les 10 salles, chacune justifiée dans les notes ; aucun leurre suspect ; aucune réponse dans l'énoncé.
- [x] Vrai / faux des 10 salles : entre 40 % et 60 % de « vrai ».
- [ ] Liste des `id` de questions identique à celle de `main` (script de comparaison cité dans les notes).
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [ ] Relecture factuelle séparée du testeur (Opus) : 0 erreur, une seule bonne réponse possible par question.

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
  - QCM et leurres : rééquilibrage des longueurs et du registre sur les 10 salles (bonnes réponses raccourcies à sens égal et/ou leurres étoffés dans la même époque et le même type ; ratio `longueur(bonne réponse) / moyenne(leurres) ≤ 1,15` sur les 133 QCM, aucune exception restante à justifier). Retrait des 2 leurres suspects (`uniquement` dans `sahara-pasteurs/pluies`, `À chaque pleine lune` / `À midi tous les jours` remplacés par les équinoxes dans `megalithes-europe/newgrange-soleil`) et des leurres anachroniques ou ambigus (`Des filets en nylon` dans `sahara-pasteurs/harpon`, `28 kilos` dans `megalithes-europe/er-grah`, `Au Moyen Âge` dans `europe-paleo/neandertal-mort` et `gobekli-tepe/fin`, `L'araignée` retirée de `chine-neo/soie`, car elle produit aussi de la soie ; leurres définitifs : voir les retouches ci-dessous).
  - Vrai / faux : **20 / 33 « vrai » (60,6 %) → 16 / 33 « vrai » (48,5 %)** et 17 « faux » (51,5 %), via la réécriture de 4 questions en affirmations fausses plausibles dotées d'une `explanation` fidèle à leur carte : `hominides-est/buisson`, `europe-paleo/mer`, `europe-neo/inegalites`, `megalithes-europe/pyramides`. Répartition par salle : `hominides-est` 1V/2F, `sahara-pasteurs` 2V/1F, `europe-paleo` 2V/2F, `europe-neo` 2V/2F, `megalithes-europe` 1V/2F, `chine-neo` 2V/1F, `mesopotamie-prehist` 2V/1F, `gobekli-tepe` 2V/2F, `caral-supe` 1V/3F, `aborigenes-australie` 1V/1F.
- **Commandes lancées et résultat exact** :
  - `npm run data` → code 0 : `Contenu valide : 5 époques, 214 civilisations, 811 fiches liées (348 personnes, 269 événements, 194 découvertes), 5 dossier(s) de guerre` ; `Chapitres rédigés valides : 214 chapitres, 2978 cartes, 3672 questions (3672 reliées à une carte, 0 hors cartes) + 2106 générées depuis les cartes` ; `Aventure : 98 tests réussis` (0 erreur, 0 alerte).
  - `npm test` → code 0 : `eslint .` 0 erreur (21 warnings préexistants dans des `.jsx` hors périmètre, 0 sur les fichiers touchés) ; `vite build` OK (9,84 s) ; Playwright e2e `6 passed (32.4s)`.
- **Sources et points d'attention** :
  - Réponses strictement adossées aux cartes existantes des 10 chapitres (aucun fait hors carte requis, aucun chiffre ni nom ajouté hors consensus). Dans `gobekli-tepe/animaux`, l'énoncé a été mis au pluriel (« Quels animaux ne font PAS partie des sculptures de Göbekli Tepe ? ») pour opposer « Des chèvres et vaches d’élevage » à trois couples d'animaux sauvages cités sur la carte `animaux`, à longueur comparable et sans ambiguïté sur d'éventuels équidés sauvages. Aucun point factuel incertain.
- **Retouches après relecture du chef de projet** (agent `redacteur`, Claude Code) :
  - `caral-supe/calebasses` : leurre « Des grands vases coulés en bronze » corrigé en « De grands vases coulés en bronze ».
  - `chine-neo/soie` : « La larve du scarabée » et « L’abeille domestique » remplacées par « Le mouton des steppes » et « Le yack des plateaux » (les larves d'abeilles et de certains coléoptères filent de la soie ; ces deux animaux d'élevage donnent de la laine ou du poil, jamais de soie).
- **Reste à vérifier par Claude Code et le testeur** (commandes non autorisées dans le relais, cases laissées non cochées) :
  - Critère 2 : lancer `npm --prefix front run biais` (attendu : 0 question signalée sur les 10 salles, 0 leurre suspect, 0 réponse dans l'énoncé) ; rapports optionnels `npm --prefix front run questions-cartes` et `npm --prefix front run eclairs`.
  - Critère 4 (vérifié manuellement : 176/176 `id` identiques dans le même ordre) : lancer le script de comparaison avec `main` :
    `node -e 'const {execSync}=require("child_process"),fs=require("fs");for(const s of ["hominides-est","sahara-pasteurs","europe-paleo","europe-neo","megalithes-europe","chine-neo","mesopotamie-prehist","gobekli-tepe","caral-supe","aborigenes-australie"]){const p="front/src/data/revision/"+s+".js",ids=t=>[...t.matchAll(/\{\s*id:\s*[\x27"]([^\x27"]+)[\x27"],\s*carte:/g)].map(m=>m[1]).join(",");const a=ids(execSync("git show main:"+p,{encoding:"utf8"})),b=ids(fs.readFileSync(p,"utf8"));if(a!==b)throw new Error(s+": "+a+" != "+b);console.log(s,"OK",b.split(",").length);}'`
  - Critère 6 : relecture factuelle séparée par le testeur (Opus).

## Notes du testeur
