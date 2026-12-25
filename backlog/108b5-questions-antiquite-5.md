---
id: 108b5
titre: Questions de l'Antiquité, lot 5 — Corée, Japon, Amériques et Océanie (10 salles)
statut: done
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/gojoseon.js, front/src/data/revision/trois-royaumes-coree.js, front/src/data/revision/japon-ancien.js, front/src/data/revision/olmeques.js, front/src/data/revision/zapoteques.js, front/src/data/revision/teotihuacan.js, front/src/data/revision/chavin.js, front/src/data/revision/nazca.js, front/src/data/revision/mochicas.js, front/src/data/revision/lapita.js]
---
## Contexte
Lot 5 sur 5 de l'Antiquité (tickets 108 et 109, 50 salles). État au 25/12/2026 (`npm run biais`, compté sur ces 10 salles) : 168 questions rédigées, dont 130 QCM ; bonne réponse plus longue que tous les leurres : 66 QCM (51 %) ; **33 questions signalées** (dont 5 leurres suspects et 0 réponse(s) dans l'énoncé) ; vrai / faux : 18 « vrai » sur 28. Il manque environ 6 questions « pourquoi ».
Salles du tronc : `olmeques`. Les autres sont des annexes.
À faire après : 108b4. Modèle : ticket 108a (`backlog/108a-questions-prehistoire.md`), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

## Spec
- **Longueur** : quand la bonne réponse est la plus longue, la raccourcir ou étoffer les leurres, à sens égal. Traiter les questions signalées, puis les autres jusqu'à la cible.
- **Longueur, équilibre** : la bonne réponse ne doit être reconnaissable à sa longueur dans aucun sens. Elle est strictement la plus longue dans 10 à 20 % des QCM et strictement la plus courte dans 10 à 20 %, toujours de peu (moins de 4 caractères ou de 15 % d'écart) ; pour le reste, égalités ou longueur intermédiaire. (Lot 1 : 48 % de réponses les plus courtes après la première passe. Lot 2 : 0 % dans les deux sens, donc toujours « au milieu » : écarter la plus longue et la plus courte donnait 51 % de réussite, à reprendre.) Ne jamais forcer une tournure bancale pour un chiffre.
- **Leurres** : plausibles, du même type et de la même époque, jamais vrais d'après une autre carte du chapitre ni dans la réalité. Pour un outil ou une invention, vérifier que le leurre n'est pas un second usage réel et que la date vaut pour le lieu indiqué.
- **Pièges des lots 1 à 3** (chacun renvoyé une fois) : leurre défendable par un historien (homonymes, prédécesseurs, faits attestés ailleurs) ; « premier », « seul », « jusqu'à » contestables ou contredits par une autre salle du jeu ; fait présent dans la fiche mais pas sur la carte indiquée ; date d'un voyage confondue avec celle de sa publication ; cause anachronique ; leurre d'une autre époque.
- **Pièges du lot 4** : un vrai / faux ou une question ajoutée qui écarte un leurre d'une autre question, ou dont l'explication en donne la réponse (vérifier dans les deux sens) ; élément d'ordre assez vague pour désigner deux événements.
- **Énoncé** : il ne contient pas la réponse et ne donne pas celle d'une autre question du chapitre.
- **Réponses soufflées** : dans chaque chapitre, vérifier qu'aucun énoncé, leurre, explication ou élément de la question d'ordre ne donne la réponse d'une autre question (lot 1 : « Alexandrie » donnait « Alexandre », « empire d'Akkad » donnait « Sargon d'Akkad »). Les listes d'ordre citent des faits sans le nom demandé ailleurs.
- **Vrai / faux** : réécrire quelques « vrai » en « faux » plausibles, avec une `explanation` qui rétablit le fait.
- **« Pourquoi »** (ticket 109) : au moins 1 question de cause, de conséquence ou de rôle par annexe et 2 par salle du tronc, comptées par `npm run biais`. Les ajouter en QCM à 4 choix, avec un nouvel `id` unique ; la réponse se lit sur une carte de **Découvrir** ; les leurres sont des causes crédibles mais fausses.
- **Relecture complète** : relire toutes les questions des 10 salles, y compris celles qui ne sont pas modifiées, et corriger toute erreur trouvée dans une question. Une erreur dans une **carte** est signalée dans les notes, pas corrigée.
- Cas normaux (nom propre long) : ils peuvent rester, listés avec leur raison dans les notes.
- **Aucun `id` renommé ni supprimé** ; chaque question garde une `carte` où sa réponse se lit ; les cartes ne changent pas.
- Hors périmètre : cartes, fiches, autres salles, code (sauf mention ci-dessus).

## Critères d'acceptation
- [x] `npm run biais` : au plus 5 questions encore signalées sur les 10 salles, chacune justifiée dans les notes ; 0 leurre suspect ; 0 réponse dans l'énoncé.
- [x] Bonne réponse plus longue que tous les leurres : moins de 30 % des QCM du lot (avant : 51 %).
- [x] Bonne réponse plus courte que tous les leurres : au plus 30 % des QCM du lot, et pas plus de la moitié dans une salle.
- [x] Pas d'indice de longueur : écarter l'option la plus longue et la plus courte, puis tirer au sort, donne au plus 35 % de bonnes réponses sur les QCM du lot (chiffre et méthode dans les notes).
- [x] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [x] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [x] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [x] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [x] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : agent `redacteur` (Opus) | En cours : terminé, en revue
- [x] Étape 1 : `gojoseon.js`
- [x] Étape 2 : `trois-royaumes-coree.js`
- [x] Étape 3 : `japon-ancien.js`
- [x] Étape 4 : `olmeques.js`
- [x] Étape 5 : `zapoteques.js`
- [x] Étape 6 : `teotihuacan.js`
- [x] Étape 7 : `chavin.js`
- [x] Étape 8 : `nazca.js`
- [x] Étape 9 : `mochicas.js`
- [x] Étape 10 : `lapita.js`
- [x] Étape 11 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens et réponses soufflées
- [x] Étape 12 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Agent** : `redacteur` (Opus). **Fichiers** : les 10 chapitres et ce ticket. `cards` et `recap` identiques à `main` ; garde-fou `reponseDansEnonce` inchangé (24).

### Chiffres avant → après (lot)
- Questions : 168 → **175** (130 → 137 QCM, 28 vrai / faux, 10 questions d'ordre). 156 questions existantes modifiées. Total du site : 3716 → 3723.
- Signalées par `biais` : 33 → **0** ; leurres suspects : 5 → **0** ; réponse dans l'énoncé : 0 → **0**. Aucune question à justifier.
- Bonne réponse la plus longue, ex æquo compris : 66 / 130 (50,8 %) → **33 / 137 (24,1 %)** ; strictement : 41,5 % → **11,7 %**.
- Bonne réponse strictement la plus courte : 9,2 % → **11,7 %** ; au plus 3 QCM sur 14 dans une salle (`gojoseon`, `japon-ancien`, 21 %).
- Stratégie « écarter la plus longue et la plus courte, puis tirer au sort » (`visible.mjs`, scratchpad ; 25 % compté quand il ne reste aucune option) : **31 %** (avant : 22 %, parce que la bonne réponse était souvent la plus longue).
- Écart visible (au moins 4 caractères et 15 %) : 0 % dans les deux sens.
- Vrai / faux : 18 → **14 « vrai » sur 28 (50 %)**. Passées à « faux » : `gojoseon/ugeo`, `trois-royaumes-coree/reines`, `japon-ancien/plan`, `zapoteques/langue`, `lapita/vierges`, `lapita/hokulea`. Passées à « vrai » : `gojoseon/preuve`, `olmeques/roue`.
- « Pourquoi » comptés par `biais` : `olmeques` 3, les autres 1. Tous se lisent sur une carte `tier: 1`.

### `id` ajoutés (7 QCM), aucun retiré
`gojoseon/role-poignard` (carte `poignard`), `trois-royaumes-coree/consequence-echecs` (`sui`), `japon-ancien/consequence-defaite` (`baekgang`), `olmeques/role-miroirs` (`jade`), `zapoteques/consequence-declin` (`mitla`), `teotihuacan/consequence-arrivee` (`tikal`), `mochicas/pourquoi-vases` (`vases`).
Pas d'ajout dans trois annexes : `chavin/role` et `nazca/conservation` existaient ; `lapita/poterie` demande maintenant à quoi servent les poteries aux archéologues (même fait, même `id`).

### Champ `carte` changé (6 questions)
- `ordre` de `japon-ancien`, `olmeques`, `chavin`, `lapita` : éléments remplacés, chaque date se lit sur les cartes citées (`chavin` citait l'essor de Caral, sans date sur ses cartes).
- `teotihuacan/taille` : `population` → `naissance` (« la plus grande cité des Amériques » y est écrit) ; `lapita/vierges` : `chronologie` → `expansion` (« personne n'avait jamais vécu »).

### Réponses soufflées corrigées (principales)
- `gojoseon` : Dangun dans quatre énoncés et dans `ordre`, 2333 dans `preuve`, l'ourse dans `aliments`, les Han dans `fin`, Wiman et Lelang dans `ordre`.
- `trois-royaumes-coree` : les Tang dans `unification`, Gwanggaeto et Goryeo dans `ordre`, « rang » dans `os`.
- `japon-ancien` : la Chine dans `plan`, Nara et Heian dans `ordre`.
- `olmeques` : le Mexique dans `cote` (quatre golfes au choix), les têtes colossales dans `basalte` et `nombre` (`tetes` demande maintenant qui elles représentent), les Aztèques dans l'explication de `nom`, les deux capitales dans `ordre`.
- `zapoteques` : Monte Albán dans cinq questions, Oaxaca et les Espagnols dans `espagnols` et `ordre`, le Mexique dans `juarez` et `vallee`.
- `teotihuacan` : la pyramide du Soleil, Tikal et l'incendie dans `ordre`.
- `chavin` : le Lanzón dans `lanzon-place`, les Andes dans `tello` et `mere`, le pèlerinage dans l'explication de `armee`, Tello et Caral dans `ordre`.
- `nazca` : le désert dans `lignes`, Cahuachi dans `adobe` et `ordre`, Maria Reiche dans `ordre`.
- `mochicas` : le désert dans `canaux`, le Pérou dans `successeurs`, les vases dans `sacrifices`, le Seigneur de Sipán dans `ordre`.
- `lapita` : Tonga et Samoa dans `vierges`, `triangle` et `ordre`, la pirogue dans `animaux` et `hokulea`, le Vanuatu dans `ordre`.
- Laissés : des noms repris comme leurres d'une question voisine (Dangun / Wiman, Nara / Kyoto, Sui / Tang), sans dire lequel est juste.

### Leurres défendables retirés ou évités (principaux)
- `gojoseon/dangun` : Gija, autre fondateur de légende. `gojoseon/fete` : 15 août, date de la fondation de la République de Corée.
- `trois-royaumes-coree/unification` : pas de 668, date parfois donnée. `japon-ancien/forme` : le cercle, car il existe des kofun ronds.
- `zapoteques/danseurs` : ni prêtres, ni joueurs, ni malades (interprétations proposées). `teotihuacan/fin` : pas de séisme (hypothèse récente).
- `teotihuacan/serpent` : l'énoncé porte sur les têtes sculptées, sans parler de l'autre dieu, dont l'identité est discutée.
- `nazca/technique` : pas de tranchées ; `nazca/figures` : aucun animal attesté dans les géoglyphes connus.
- `mochicas/successeurs` : pas d'Incas ni de Huari. `lapita/origine` : ni Philippines ni Indonésie (étapes de la migration).
- Leurres d'une autre époque ou absurdes remplacés (Vikings, pyramides en verre, dynamite, GPS, imprimantes, aluminium).

### Commandes
- `npm run biais` → code 0. `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3723 questions).
- `npm run questions-cartes` → code 0, 0 salle sous le seuil. `npm run eclairs` → code 0, Découvrir 3 / 3 partout. Comparés à `main` : aucun total en baisse pour les 10 salles.
- `npm test` → code 0 (lint 0 erreur et 21 avertissements, 98 tests unitaires, build, e2e 6 réussis en 12,7 s).
- Comparaison des `id`, `cards` et `recap` : `cmp.mjs` (scratchpad), aucun doublon.
- **Sources** : les cartes des 10 salles ; leurres vérifiés de mémoire, sans source ouverte.

### À regarder de près par le testeur
- Même `id`, énoncé tourné autrement : `olmeques/tetes` (qui elles représentent), `olmeques/la-venta` (le site au milieu des marais, seul fait lisible sur sa carte), `teotihuacan/serpent`, `lapita/triangle` (une île du triangle : la carte ne dit pas lesquelles en sont les pointes), `chavin/mere` (comparaison avec Caral).
- `trois-royaumes-coree/trois` : Gaya sert de leurre ; la carte `carte` la dit « confédération », à côté des trois royaumes.
- `gojoseon/lelang` : Xuantu et Liaodong sont de vraies commanderies, mais pas près de Pyongyang.
- `trois-royaumes-coree/consequence-echecs` : la carte dit « contribuent à la chute » ; la réponse est « La chute d'une dynastie ».
- `zapoteques/danseurs` : l'énoncé garde le « sans doute » de la carte.
- `olmeques/fin` : la bonne réponse reste « La cause reste inconnue » ; les leurres ne reprennent aucune hypothèse de la carte.

### Cartes à revoir (signalé, non corrigé)
- `olmeques`, carte `caoutchouc` : « la sève de l'hévéa » est inexact ; le caoutchouc de Mésoamérique vient du latex d'un autre arbre, *Castilla elastica* (l'hévéa est amazonien).
- `japon-ancien`, carte `nara` : « première capitale fixe » est discutable ; Fujiwara-kyō (694 – 710) la précède.
- `chavin`, cartes `fin` et `chronologie` : le déclin commence « entre 500 et 200 », mais l'apogée est placé vers 400 av. J.-C.
- `gojoseon`, carte `mythe-histoire` : le mythe « n'est connu que par » le Samguk yusa ; le Jewang ungi (1287) le raconte aussi.
- `gojoseon` et `trois-royaumes-coree` : le même royaume s'écrit « Goguryeo » dans l'une et « Koguryo » dans l'autre.
- `trois-royaumes-coree`, carte `seondeok` : la fonction d'observatoire de Cheomseongdae est encore discutée.
- Fiche `olmeques` (`front/content/civs/olmeques.json`) : même erreur que la carte `caoutchouc`, « le latex de l'hévéa » (signalé par le testeur).

### Correction après revue (2026-12-26)
- **Points bloquants** (10 questions, textes du testeur repris) :
  - `teotihuacan/consequence-arrivee` : sans « en 378 ». `teotihuacan/rois` : explication « … n'est connu avec certitude ».
  - `mochicas/ordre` : « Enterrement de la Dame de Cao ». `mochicas/cao` : « Qui était sans doute la Dame de Cao ? »
  - `japon-ancien/ordre` : « La flotte venue aider Paekche est détruite » ; ne dit ni qui la détruit (`baekgang`), ni la suite (`consequence-defaite`).
  - `japon-ancien/consequence-defaite` : leurres « Il supprime les impôts », « Il ferme ses temples » ; « Il interdit la pêche » devient « Il interdit la pêche en mer » (longueur).
  - `trois-royaumes-coree/consequence-echecs` : « À quelle conséquence… contribuent-ils en Chine ? » → « À la chute d'une dynastie », leurres accordés.
  - `trois-royaumes-coree/cheomseongdae` : « À quoi servait sans doute la tour… ? » → « À observer le ciel ».
  - `zapoteques/capitale` : « Tula » → « Monte Alto ».
  - `olmeques/ordre` : « Abandon de la seconde capitale » ; la carte `centres` (« Deux grandes capitales ») cite San Lorenzo puis La Venta.
- **Retouches facultatives faites** : `trois-royaumes-coree/allie` (Wei à la place de Sui), `lapita/ordre` (deux éléments devenus des événements), `mochicas/vases` (« Ils sont en verre soufflé » → « Ils pèsent plus d'une tonne »).
- Les 7 chapitres touchés sont relus d'un bloc, réponses soufflées cherchées dans les deux sens : rien à signaler.
- **Chiffres du lot** : 175 questions, 137 QCM ; 0 signalée ; la plus longue 32 / 137 (23,4 %), strictement 10,9 % ; strictement la plus courte 11,7 % ; stratégie 31 % ; 14 « vrai » sur 28 ; `trois-royaumes-coree` 2 « pourquoi » (`cheomseongdae` compte maintenant). `id`, `carte`, `cards` et `recap` : rien de changé depuis la revue.
- **Commandes** : `biais`, `data` (0 erreur, 0 alerte, 3723 questions), `questions-cartes` et `eclairs` (0 salle sous le seuil, aucun total en baisse) → code 0 ; `npm test` → code 0 (lint 0 erreur et 21 avertissements, 98 tests unitaires, build, e2e 6 réussis en 13,9 s).

## Notes du testeur
### Verdict du 2026-12-25 : RENVOYÉ
Lot solide : critères chiffrés atteints, aucun fait faux relevé. Renvoi pour 10 retouches de texte (nuance, élément d'ordre ambigu, réponse soufflée). Aucune carte à changer.
- Tests : `npm test` → code 0 (lint 0 erreur et 21 avertissements, 98 tests unitaires, build, e2e 6 réussis en 12,0 s). `npm run data` → code 0 (214 chapitres, 2978 cartes, 3723 questions). `biais`, `questions-cartes`, `eclairs` → code 0.
- Critères :
  - `biais` ✅ (10 salles : 0 signalée, 0 leurre suspect, 0 réponse dans l'énoncé ; total du site `reponseDansEnonce` = 24, code inchangé)
  - Bonne réponse la plus longue ✅ (24,1 % ex æquo compris, 11,7 % strictement)
  - Bonne réponse la plus courte ✅ (11,7 % ; au plus 21,4 % dans une salle)
  - Indice de longueur ✅ (31 %, `visible.mjs`)
  - Vrai / faux ✅ (14 « vrai » sur 28)
  - « Pourquoi » ✅ (`olmeques` 3, les autres 1)
  - `id`, `cards`, `recap` ✅ (`cmp.mjs` : 0 retiré, 7 ajoutés, 0 doublon, `cards` et `recap` identiques à `main`)
  - `data` et `npm test` ✅
  - `questions-cartes` et `eclairs` ✅ (0 salle sous le seuil ; Découvrir 3 / 3 partout ; aucun total de questions en baisse dans les 10 salles)
  - Relecture factuelle ❌ (10 corrections ci-dessous)
- Diff : conforme (10 chapitres et le ticket).
- Relecture factuelle (contenu) : 175 questions relues face aux cartes, au chapitre et aux fiches ; 10 à corriger. Faits vérifiés de mémoire, sans source ouverte.
- Champ `carte` : les 6 changements sont justifiés. Même `id`, énoncé tourné autrement : `olmeques/tetes`, `olmeques/la-venta`, `teotihuacan/serpent`, `lapita/triangle`, `lapita/poterie`, `chavin/mere` acceptés.
- Corrections demandées :
  1. `teotihuacan/consequence-arrivee` — « en 378 » porte sur la conséquence, alors que le nouveau roi est installé en 379 (carte `siyaj`, fiche) — retirer la date : « Quelle conséquence l’arrivée de Siyaj K’ak’ a-t-elle chez les Mayas ? »
  2. `teotihuacan/rois` — explication trop absolue : des spécialistes voient dans le seigneur « Hibou lanceur de javelots » (carte `siyaj`) un souverain de la ville — « Aucun nom de souverain n’est connu avec certitude. »
  3. `mochicas/ordre` — « Tombe de la Dame de Cao » peut désigner l'enterrement (vers 450) ou la découverte (2006, carte `cao`), ce qui change l'ordre — « Enterrement de la Dame de Cao ».
  4. `mochicas/cao` — statut affirmé sans nuance, alors que la fiche dit « sans doute une dirigeante » — « Qui était sans doute la Dame de Cao ? » (options inchangées).
  5. `japon-ancien/ordre` — « Une flotte japonaise est détruite près de la Corée » désigne aussi des batailles de 1592 – 1598 — « La flotte venue aider Paekche est détruite ».
  6. `japon-ancien/consequence-defaite` — les leurres « Il paie tribut à Silla » et « Il envahit la Chine » nomment les deux vainqueurs demandés par `baekgang` — par exemple « Il supprime les impôts » et « Il ferme ses temples » (pas de changement de capitale : elle est déplacée en 667).
  7. `trois-royaumes-coree/consequence-echecs` — la carte dit « contribuent à la chute » ; l'énoncé en fait la conséquence directe — « À quelle conséquence les échecs face à Koguryo contribuent-ils en Chine ? » → « À la chute d’une dynastie », leurres accordés (« À l’abandon du bouddhisme »…). Garder le mot « conséquence » : sans lui, `biais` ne compte plus la question comme « pourquoi ».
  8. `trois-royaumes-coree/cheomseongdae` — fonction encore discutée, donnée comme sûre — « À quoi servait sans doute la tour de Cheomseongdae, à Silla ? » → « À observer le ciel » / « À défendre la ville » / « À guider les navires » / « À stocker le grain ».
  9. `zapoteques/capitale` — `montagne` dit que la ville est au sommet d'une montagne, et Monte Albán est la seule option en « Monte » — remplacer « Tula » par « Monte Alto » (site du Guatemala, non zapotèque).
  10. `olmeques/ordre` — « Abandon de la dernière capitale » : Tres Zapotes, encore occupé après La Venta, est souvent cité comme troisième grand centre — « Abandon de la seconde capitale » (la carte `centres` en compte deux).
  - Après retouche : relancer `cmp.mjs`, `court.mjs`, `visible.mjs`, `npm run data` et `npm test`, et relire les questions voisines (réponses soufflées).
- Points laissés à mon jugement, acceptés : `trois-royaumes-coree/trois` (les Trois Royaumes sont une appellation fixe, Gaya est une confédération) ; `gojoseon/lelang` (Xuantu et Liaodong n'étaient pas près de Pyongyang).
- Remarques facultatives (non bloquantes) :
  - `trois-royaumes-coree/allie` : Silla a aussi demandé l'aide des Sui contre Koguryo ; « La Chine des Wei » serait plus sûr.
  - `lapita/ordre` : « Les Lapita dans l’archipel Bismarck » et « Cimetière de Teouma » ne sont pas des événements ; « Les Lapita apparaissent dans l’archipel Bismarck », « Des morts sont enterrés à Teouma ».
  - `mochicas/vases` : la bonne réponse est la seule qui ne parle pas d'une matière.
- Erreurs de cartes (hors périmètre) : la liste du développeur est fondée. À ajouter : la fiche `olmeques` parle aussi de « latex de l’hévéa ».

### Verdict du 2026-12-26 (seconde revue, commit 3b24cd6) : VALIDÉ
- Tests : `npm test` → code 0 (lint 0 erreur et 21 avertissements, 98 tests unitaires, build, e2e 6 réussis en 17,1 s). `npm run data` → code 0 (214 chapitres, 2978 cartes, 3723 questions, 0 erreur, 0 alerte). `biais`, `questions-cartes`, `eclairs` → code 0.
- Changements depuis la première revue (a4a395d) : 13 questions dans 7 chapitres, plus le ticket ; `gojoseon`, `chavin` et `nazca` inchangés.
- Critères :
  - `biais` ✅ (10 salles : 0 signalée, 0 leurre suspect, 0 réponse dans l'énoncé ; total du site `reponseDansEnonce` = 24, code inchangé)
  - Bonne réponse la plus longue ✅ (23,4 % ex æquo compris, 10,9 % strictement)
  - Bonne réponse la plus courte ✅ (11,7 % ; au plus 21,4 % dans une salle)
  - Indice de longueur ✅ (31 %, `visible.mjs`)
  - Vrai / faux ✅ (14 « vrai » sur 28)
  - « Pourquoi » ✅ (`olmeques` 3, `trois-royaumes-coree` 2, les autres 1)
  - `id`, `cards`, `recap` ✅ (`cmp.mjs` : 0 retiré, 7 ajoutés, 0 doublon, `cards` et `recap` identiques à `main`)
  - `data` et `npm test` ✅
  - `questions-cartes` et `eclairs` ✅ (0 salle sous le seuil ; Découvrir 3 / 3 partout ; aucun total de questions en baisse dans les 10 salles)
  - Relecture factuelle ✅ (0 erreur, une seule bonne réponse par question)
- Diff : conforme (10 chapitres et le ticket).
- Relecture factuelle (contenu) : les 10 points bloquants sont corrigés, les 3 remarques facultatives aussi. Les 13 questions changées et les 7 chapitres touchés sont relus : réponses lisibles sur leur carte, aucun leurre défendable, aucune réponse soufflée. Leurres nouveaux du rédacteur (« Il interdit la pêche en mer », « Ils pèsent plus d’une tonne ») : faux sans ambiguïté. Faits vérifiés de mémoire, sans source ouverte.
- Corrections demandées : aucune.
