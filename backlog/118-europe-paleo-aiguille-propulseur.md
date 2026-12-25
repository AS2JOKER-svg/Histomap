---
id: 118
titre: Aiguille à chas et propulseur mal datés dans la fiche Europe paléolithique (et finitions après le 108a)
statut: done
executant: redacteur
complexite: standard
ux: non
contenu: oui
taille: S
phase: 1
fichiers: [front/content/civs/europe-paleo.json, front/src/data/revision/aborigenes-australie.js, front/src/data/revision/mesopotamie-prehist.js, front/src/data/revision/sahara-pasteurs.js, front/src/data/revision/gobekli-tepe.js, front/src/data/revision/chine-neo.js]
---
## Contexte
Repéré par le rédacteur et le testeur du ticket 108a (sprint 005, 25/12/2026), hors de son périmètre.
- `front/content/civs/europe-paleo.json`, champ `sciences` : l'aiguille à chas est présentée comme inventée par Sapiens « à son arrivée » en Europe, alors qu'elle y apparaît bien plus tard (environ 20 000 ans en Europe de l'Ouest ; les plus anciennes connues, 40 000 à 45 000 ans, viennent de Sibérie et de Chine). Même remarque à vérifier pour le propulseur, cité dans la même phrase. Un `resume` de la même fiche dit aussi que Sapiens les « invente ».
- Questions préexistantes, non bloquantes : `aborigenes-australie/cook` (« revendique ») et `uluru` (« Anangu ») emploient un mot absent de la carte citée ; `mesopotamie-prehist/ordre` écrit « Village de Jarmo », ce qui aide pour la question `jarmo`.
- Leurres encore anachroniques, donc faciles : `sahara-pasteurs/harpon`, `mesopotamie-prehist/halaf`, `gobekli-tepe/debat`, `chine-neo/yangshao`.
## Spec
- `front/content/civs/europe-paleo.json` : dans `sciences` et dans le `resume` du Paléolithique supérieur, ne plus dire que Sapiens invente le propulseur et l'aiguille à chas « à son arrivée ». Dire qu'ils apparaissent en Europe de l'Ouest bien plus tard (vers 20 000 ans pour l'aiguille ; date du propulseur à vérifier, prudente) et que l'aiguille est connue plus tôt ailleurs (Sibérie). Ne changer que ces deux passages.
- `aborigenes-australie` : `cook` et `uluru` n'emploient plus de mot absent de la carte citée (« revendique », « Anangu »).
- `mesopotamie-prehist/ordre` : « Village de Jarmo » ne trahit plus la réponse de `jarmo` (écrire « Jarmo »).
- Leurres anachroniques, donc faciles, à remplacer par des leurres de la même époque et du même type, faux sans ambiguïté : `sahara-pasteurs/harpon`, `mesopotamie-prehist/halaf`, `gobekli-tepe/debat`, `chine-neo/yangshao`.
- Aucun `id` renommé, supprimé ni ajouté ; cartes inchangées. Hors périmètre : tout le reste.

## Critères d'acceptation
- [x] Les deux passages de la fiche ne lient plus ces inventions à l'arrivée de Sapiens en Europe.
- [x] `npm run biais` : toujours 0 question signalée dans la Préhistoire.
- [x] `id`, `cards` et `recap` identiques à `main` dans les 5 chapitres (script de comparaison cité).
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [x] Relecture factuelle séparée du testeur (Opus) : 0 erreur.

## Journal de relais
Dernier moteur : agy-neon | Heure : 19:23 | En cours : terminé
- [x] Étape 1 : fiche `europe-paleo.json`
- [x] Étape 2 : `aborigenes-australie.js`
- [x] Étape 3 : `mesopotamie-prehist.js`
- [x] Étape 4 : `sahara-pasteurs.js`, `gobekli-tepe.js`, `chine-neo.js`
- [x] Étape 5 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Relais** : `agy-neon` a réalisé les étapes 1 à 5.
- **Fichiers touchés** :
  - `front/content/civs/europe-paleo.json` : réécriture uniquement de `sciences` et de `periodes[2].resume` (Paléolithique supérieur) pour dissocier aiguille à chas et propulseur de l’arrivée d’Homo sapiens en Europe, indiquer leur apparition bien plus tardive en Europe de l’Ouest (environ 20 000 ans pour l’aiguille, connue plus tôt notamment en Sibérie ; environ 20 000 à 18 000 ans pour les plus anciens propulseurs conservés, avant leur large diffusion au Magdalénien).
  - `front/src/data/revision/aborigenes-australie.js` : reformulation de `uluru` (suppression de « Anangu » et « rocher », sans mentionner « le Rêve » afin de ne pas souffler la question `reve` voisine) et de `cook` (suppression de « revendique » et « Grande-Bretagne » pour coller à la carte `chronologie` : « longe la côte est »).
  - `front/src/data/revision/mesopotamie-prehist.js` : `ordre` remplace « Village de Jarmo » par « Jarmo » ; `halaf` remplace ses 3 leurres anachroniques par des productions néolithiques fausses sans ambiguïté (« Ses grands piliers sculptés », « Ses villages bâtis sur pilotis », « Ses cercles de pierres dressées »).
  - `front/src/data/revision/sahara-pasteurs.js` : `harpon` remplace ses 3 leurres métalliques par des outils de pêche préhistoriques sans métal et absents du Sahara vert (« Des harpons en bois de renne », « Des hameçons en silex », « Des tridents en pierre »).
  - `front/src/data/revision/gobekli-tepe.js` : `debat` remplace ses 3 leurres anachroniques par des structures néolithiques absentes du site précéramique (« Des fours de potiers et des bols d’argile peinte », « Des remparts en terre damée et de larges fossés », « Des canaux d’irrigation et des bassins fluviaux »).
  - `front/src/data/revision/chine-neo.js` : `yangshao` remplace ses 3 leurres anachroniques par des traits d’autres cultures néolithiques chinoises (« Ses maisons sur pilotis », « Ses grands jades rituels », « Ses barrages en terre »).
- **Avant / après chiffré** : 5 chapitres de révision (cartes et `recap` inchangés ; 0 `id` ajouté, supprimé ou renommé ; 7 questions modifiées : `uluru`, `cook`, `ordre`, `halaf`, `harpon`, `debat`, `yangshao`), 1 fiche civ (2 champs modifiés). Total validateur : 214 chapitres, 2978 cartes, 3672 questions (3672 reliées à une carte, 0 hors cartes).
- **Commandes lancées et résultat exact** :
  - `npm run data` → code 0 : `Contenu valide` (5 époques, 214 civs, 811 fiches liées, 5 dossiers de guerre), `Chapitres rédigés valides` (0 erreur, 0 alerte), `Aventure : 98 tests réussis`.
  - `npm test` → code 0 : `eslint` 0 erreur (21 warnings préexistants dans des `.jsx` hors périmètre), `npm run data` vert, `vite build` réussi en 9,60 s, Playwright `6 passed (34.5s)`.
- **Sources principales** : synthèses archéologiques sur le Solutréen et le Magdalénien (crochet de propulseur de Combe-Saunière, P. Cattelain ; aiguilles à chas solutréennes et grotte de Denisova en Sibérie), Sahara holocène / « aqualithique » (Gobero, Takarkori), Néolithique précéramique d’Anatolie (Göbekli Tepe) et Néolithique chinois (Yangshao, Hemudu, Liangzhu).
- **Points d'attention / incertains** :
  - Propulseur : formulation volontairement prudente (« plus anciens exemplaires conservés remontent à environ 20 000 à 18 000 ans ») car des propulseurs en bois antérieurs ont pu ne pas se conserver et la pièce de Combe-Saunière reste fragmentaire.
  - `sahara-pasteurs/harpon` : hameçons en os et filets ont été écartés des leurres car ils sont attestés archéologiquement dans le Sahara vert (notamment à Gobero).
- **Reste à vérifier par Claude Code / le testeur (commandes non autorisées en relais)** :
  - `npm run biais` (critère « 0 question signalée dans la Préhistoire » laissé non coché).
  - Script de comparaison `id` / `cards` / `recap` contre `main` et `git diff main` (critère laissé non coché ; vérification manuelle sur les 5 fichiers : seules les lignes des 7 questions citées ont été modifiées).
  - Rapports éventuels (`npm --prefix front run questions-cartes`, `eclairs`, `links`) et relecture factuelle séparée du testeur (Opus).
- **Vérifié par le chef de projet** : `npm test` code 0 (98 tests unitaires, 6 e2e) ; `npm run biais` : 0 question signalée dans la Préhistoire ; script de comparaison avec `main` sur les 10 salles : `id`, `carte`, `type`, `cards` et `recap` identiques.

### Corrections (après la revue du 2026-12-25)
- Corrections 1, 2 et 3 du testeur appliquées avec ses textes, sans changement :
  1. `sahara-pasteurs/harpon` : « Des hameçons en silex » → « Des hameçons en ivoire de morse ».
  2. `gobekli-tepe/debat` : « Des canaux d’irrigation et des bassins fluviaux » → « Des étables à moutons et des champs de blé irrigués ».
  3. `europe-paleo.json` : `sciences` (à partir de la troisième phrase) et `periodes[2].resume` allégés.
- Remarque facultative appliquée : `aborigenes-australie/uluru` → « Lequel de ces lieux est sacré pour un peuple aborigène d’Australie ? ».
- Vérifications :
  - Script `verif.sh` du chef de projet (mêmes étapes que `npm test`, en parallèle) → code 0 en 49 s : lint 0 erreur (21 avertissements), `Contenu valide` (214 civs, 811 fiches), `Chapitres rédigés valides` (2978 cartes, 3672 questions, 0 hors cartes), 0 alerte, 98 tests unitaires réussis, build réussi, e2e `6 passed (28.8s)`. `npm test` lui-même n'a pas été relancé.
  - `npm --prefix front run biais` : aucune des 10 salles de la Préhistoire n'a de question signalée.
  - Comparaison avec `main` par script (5 chapitres) : `cards`, `recap`, et `id`, `carte`, `type`, `answer` des questions identiques ; toujours 7 questions modifiées au total.
- Point incertain : la date du propulseur (« environ 20 000 ans ») reste un ordre de grandeur, qui repose surtout sur la pièce fragmentaire de Combe-Saunière.

## Notes du testeur

### Verdict du 2026-12-25 : RENVOYÉ
- Tests : `npm test` → code 0 en 56 s : lint 0 erreur (21 avertissements), `Contenu valide` (214 civs, 811 fiches), `Chapitres rédigés valides` (2978 cartes, 3672 questions, 0 hors cartes), 98 tests unitaires réussis, build réussi, e2e `6 passed (27.5s)`. `npm --prefix front run biais` → aucune des 10 salles de la Préhistoire n'a de question signalée.
- Critères :
  - Les deux passages ne lient plus ces inventions à l'arrivée de Sapiens ✅ (diff lu : « bien après l'arrivée »)
  - `npm run biais` : 0 question signalée dans la Préhistoire ✅ (rapport et contrôle des 10 salles par script)
  - `id`, `cards`, `recap` identiques à `main` dans les 5 chapitres ✅ (script : 0 `id` ajouté ou retiré, `carte` et `type` inchangés, 7 questions modifiées)
  - `npm run data` 0 erreur, 0 alerte ; `npm test` vert ✅ (`npm run data` inclus dans `npm test`)
  - Relecture factuelle : 0 erreur ❌ (1 leurre défendable, 1 leurre mal formulé)
- Diff : conforme (6 fichiers du champ `fichiers` et le ticket ; aucun test ni validateur touché).
- Relecture factuelle (contenu) : 9 éléments relus (7 questions, 2 passages de fiche) ; 2 erreurs (corrections 1 et 2), 1 texte à alléger (correction 3). `uluru`, `cook`, `ordre`, `halaf` et `yangshao` : bonne réponse lisible sur la carte citée, leurres faux.
- Corrections demandées :
  1. **Bloquant** : `front/src/data/revision/sahara-pasteurs.js`, `harpon` — le leurre « Des hameçons en silex » est défendable : Théodore Monod décrit au Sahara occidental une pêche « avec des harpons en os et des hameçons de pierre ou d'os » (*La Terre et la Vie*, 1935, 5-11, p. 183-187 ; passage repris par Vaufrey, *BSPF*, 1936, 33-11). Attendu : le remplacer par « Des hameçons en ivoire de morse » (animal arctique, absent d'Afrique). Ne pas mettre d'hameçon en os ni en pierre, ni de filet.
  2. **Bloquant** : `front/src/data/revision/gobekli-tepe.js`, `debat` — « Des canaux d’irrigation et des bassins fluviaux » : un bassin fluvial est la région drainée par un fleuve, pas un vestige que des fouilles révèlent ; et canaux plus bassins ressemblent trop aux citernes d'eau de pluie de la bonne réponse. Attendu : « Des étables à moutons et des champs de blé irrigués » (faux d'après la carte `chasseurs` : ni plantes cultivées ni animaux domestiques).
  3. Non bloquant seul, à faire dans la même passe : `front/content/civs/europe-paleo.json` — dates correctes et prudentes, mais la troisième phrase de `sciences` est trop chargée pour un joueur de 13 ans (deux longues parenthèses), et dans le `resume` « son arrivée » n'a pas d'antécédent clair. Attendu :
     - `sciences`, à partir de la troisième phrase (les deux premières inchangées) : « Bien après l'arrivée de Sapiens, deux outils marquants apparaissent en Europe de l'Ouest. L'aiguille à chas en os, il y a environ 20 000 ans, sert à coudre des vêtements ajustés en peau ; elle était déjà connue bien plus tôt en Sibérie. Le propulseur, dont les plus anciens exemplaires conservés ont eux aussi environ 20 000 ans, permet de lancer des sagaies plus loin ; il se répand ensuite au Magdalénien. »
     - `periodes[2].resume` : « Plusieurs cultures d’Homo sapiens se succèdent, de l’Aurignacien au Magdalénien, avec les parures et l’art des grottes. Il y a environ 20 000 ans, bien après l’arrivée de Sapiens, l’aiguille à chas (déjà connue en Sibérie) et les plus anciens propulseurs attestés apparaissent en Europe de l’Ouest. »
- Remarques facultatives : `aborigenes-australie/uluru`, « Lequel de ces lieux est un lieu sacré » se répète ; « Lequel de ces lieux est sacré pour un peuple aborigène d’Australie ? » est plus léger. La fiche et le chapitre europe-paleo sont cohérents entre eux (aiguille : environ 20 000 ans des deux côtés ; carte `propulseur` sans date).

### Verdict du 2026-12-25 (deuxième revue, commit 952300b) : VALIDÉ
- Tests : `npm test` → code 0 en 49 s : lint 0 erreur (21 avertissements), `Contenu valide` (214 civs, 811 fiches), `Chapitres rédigés valides` (2978 cartes, 3672 questions, 0 hors cartes), 0 alerte, 98 tests unitaires réussis, build réussi, e2e `6 passed (21.1s)`. `npm --prefix front run biais` → code 0, aucune des 10 salles de la Préhistoire dans les questions signalées.
- Critères :
  - Les deux passages ne lient plus ces inventions à l'arrivée de Sapiens ✅ (« Bien après l'arrivée de Sapiens » dans les deux textes)
  - `npm run biais` : 0 question signalée dans la Préhistoire ✅
  - `id`, `cards`, `recap` identiques à `main` dans les 5 chapitres ✅ (script ; ordre des `id`, `carte`, `type` et `answer` identiques aussi ; 7 questions modifiées)
  - `npm run data` 0 erreur, 0 alerte ; `npm test` vert ✅ (`npm run data` inclus dans `npm test`)
  - Relecture factuelle : 0 erreur ✅
- Diff : conforme. `838ed2e..HEAD` ne touche que `sahara-pasteurs/harpon`, `gobekli-tepe/debat`, `aborigenes-australie/uluru`, les deux passages de `europe-paleo.json` et le ticket ; aucun test ni validateur touché.
- Relecture factuelle (contenu) : 5 passages corrigés relus (3 questions, 2 textes de fiche), 0 erreur.
  - `harpon` : l'ivoire de morse est absent d'Afrique, une seule bonne réponse, lisible sur la carte `pecheurs`.
  - `debat` : étables et champs irrigués faux d'après la carte `chasseurs` ; bonne réponse sur la carte `debat`, pas plus longue que les leurres.
  - `uluru` : bonne réponse sur la carte `reve`, énoncé allégé.
  - Fiche : phrases courtes, dates prudentes ; « environ 20 000 ans » pour le propulseur est un ordre de grandeur acceptable (pièce solutréenne de Combe-Saunière un peu plus ancienne, autres exemplaires vers 19 000 – 18 000 ans).
- Corrections demandées : aucune.
