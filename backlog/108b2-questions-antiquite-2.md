---
id: 108b2
titre: Questions de l'Antiquité, lot 2 — Grèce, Rome et Europe (10 salles)
statut: review
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/minoen-mycenien.js, front/src/data/revision/grece.js, front/src/data/revision/etrusques.js, front/src/data/revision/rome.js, front/src/data/revision/celtes.js, front/src/data/revision/germains.js, front/src/data/revision/thraces.js, front/src/data/revision/daces.js, front/src/data/revision/iberes.js, front/src/data/revision/illyriens.js]
---
## Contexte
Lot 2 sur 5 de l'Antiquité (tickets 108 et 109, 50 salles). État au 25/12/2026 (`npm run biais`, compté sur ces 10 salles) : 175 questions rédigées, dont 133 QCM ; bonne réponse plus longue que tous les leurres : 64 QCM (48 %) ; **23 questions signalées** (dont 0 leurres suspects et 0 réponse(s) dans l'énoncé) ; vrai / faux : 18 « vrai » sur 32. Il manque environ 10 questions « pourquoi ».
Salles du tronc : `grece`, `rome`, `celtes`. Les autres sont des annexes.
À faire après : 108b1. Modèle : ticket 108a (`backlog/108a-questions-prehistoire.md`), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

## Spec
- **Longueur** : quand la bonne réponse est la plus longue, la raccourcir ou étoffer les leurres, à sens égal. Traiter les questions signalées, puis les autres jusqu'à la cible.
- **Longueur, dans l'autre sens** : la bonne réponse ne doit pas devenir la plus courte. L'idéal : un leurre aussi court ou plus court qu'elle, et un aussi long. (Lot 1 : 48 % de bonnes réponses les plus courtes après la première passe, à reprendre.)
- **Leurres** : plausibles, du même type et de la même époque, jamais vrais d'après une autre carte du chapitre ni dans la réalité. Pour un outil ou une invention, vérifier que le leurre n'est pas un second usage réel et que la date vaut pour le lieu indiqué.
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
- [x] Bonne réponse plus longue que tous les leurres : moins de 30 % des QCM du lot (avant : 48 %).
- [x] Bonne réponse plus courte que tous les leurres : au plus 30 % des QCM du lot, et pas plus de la moitié dans une salle.
- [x] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [x] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [x] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [x] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [ ] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : agent `redacteur` | Heure : - | En cours : terminé (étapes 1 à 12)
- [x] Étape 1 : `minoen-mycenien.js`
- [x] Étape 2 : `grece.js`
- [x] Étape 3 : `etrusques.js`
- [x] Étape 4 : `rome.js`
- [x] Étape 5 : `celtes.js`
- [x] Étape 6 : `germains.js`
- [x] Étape 7 : `thraces.js`
- [x] Étape 8 : `daces.js`
- [x] Étape 9 : `iberes.js`
- [x] Étape 10 : `illyriens.js`
- [x] Étape 11 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens et réponses soufflées
- [x] Étape 12 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Agent** : `redacteur` (Opus), étapes 1 à 12. **Fichiers** : les 10 chapitres du champ `fichiers` et ce ticket. `cards` et `recap` identiques à `main`.
- **Chiffres avant → après (lot)** :
  - Questions : 175 → **187** (133 → 145 QCM, 32 vrai / faux, 10 questions d'ordre). 133 questions existantes modifiées. Total du site : 3685 → 3697.
  - Bonne réponse la plus longue : 64 / 133 QCM (48,1 %, ex æquo compris) → **0 / 145**.
  - Bonne réponse la plus courte (strictement) : 14 / 133 (10,5 %) → **0 / 145**, dans toutes les salles. Chaque QCM a au moins un leurre plus court ou égal et au moins un leurre plus long.
  - Signalées par `biais` : 23 → **0** (0 leurre suspect, 0 réponse dans l'énoncé). Aucun cas normal à justifier.
  - Vrai / faux : 18 → **15 « vrai » sur 32 (46,9 %)**. Passées de vrai à faux : `rome/zama`, `celtes/oral`, `germains/vandalisme`, `daces/or`. De faux à vrai : `rome/orient`.
  - « Pourquoi » (compté par `biais.mjs`, tous sur une carte `tier: 1`, seule valeur prise par Découvrir dans `src/lib/revision.js`) : grece 2, rome 2, celtes 2 ; minoen-mycenien 2, illyriens 2, les autres annexes 1.
- **12 `id` ajoutés** (QCM à 4 choix) : `minoen-mycenien/pourquoi-deesses` (carte `taureau`), `grece/pourquoi-treve` (`jeux`), `grece/pourquoi-declin` (`peloponnese`), `etrusques/pourquoi-chute` (`fin`), `rome/pourquoi-senat` (`republique`), `rome/pourquoi-mer` (`carte`), `celtes/pourquoi-rancon` (`brennus`), `celtes/pourquoi-reddition` (`alesia`), `thraces/pourquoi-mort` (`croyances`), `daces/pourquoi-piliers` (`sarmizegetusa`), `iberes/pourquoi-echanges` (`contacts`), `illyriens/pourquoi-navires` (`guerre`). `germains` : pas d'ajout ; `huns` demande maintenant la cause (« Qu'est-ce qui pousse les Goths… »).
- **Champ `carte` changé sur 5 questions** : `grece/mediques-ordre` (la mort d'Alexandre se lit sur `alexandre`, pas sur `philosophes`), `iberes/celtiberes` (Numance n'est pas sur `peuples` mais sur `numance`), et `etrusques/ordre`, `celtes/ordre`, `daces/ordre` (éléments remplacés).
- **Réponses soufflées corrigées** (principales) :
  - `minoen-mycenien` : la Crète dans `nom` et `ordre`, Knossos dans `labyrinthe`, `knossos-myc` et `ordre`, Schliemann dans `masque`, « dieux grecs » dans `dieux` ;
  - `etrusques` : Tarquin et Véies dans `ordre`, Rome partout pour `fin` (qui demande maintenant ce que deviennent les Étrusques) ;
  - `rome` : Auguste dans l'explication de `ides`, Hannibal dans `zama` et dans des leurres ;
  - `celtes` : César dans `oral`, `gergovie` et `alesia`, Hallstatt et Alésia dans `ordre` ;
  - `germains` : fin de l'Empire dans `ordre` ;
  - `thraces` : Philippe II dans `plovdiv` et `ordre`, Spartacus dans `ordre`, les Odryses dans `teres`, la Bulgarie dans `tresor`, Seuthès dans le nom Seuthopolis ;
  - `daces` : Burebista et Décébale dans `ordre`, `cesar` et `domitien`, Trajan dans `decebale` et `colonne` ;
  - `iberes` : les Grecs et Sagonte dans `ordre`, la côte dans `celtiberes` ;
  - `illyriens` : Teuta dans `polybe` et `ordre`, Philippe II et Genthios dans `ordre`, l'Adriatique dans `premiere`.
- **Leurres vrais ou défendables retirés** : `grece/alexandre-limite` (Danube, atteint par Alexandre), `grece/eratosthene` (distance Terre-Lune et durée de l'année, qui lui sont parfois attribuées), `rome/romulus` (Énée, fondateur chez certains auteurs grecs), `rome/rubicon` (Tibre), `illyriens/pays` (Hongrie), `celtes/vix` (char : la tombe en contenait un). Leurres absurdes ou d'une autre époque remplacés aussi (Versailles, porte de Brandebourg, katana, drakkar, boussole, papier, feuilles de thé, faux sens de SPQR).
- **Recoupements laissés** (mot cité sans donner le fait demandé) : « spartiate » et « Sparte » dans `grece` ; Tarquin / Tarquinia dans `etrusques` (noms voisins) ; Teutobourg / Teutons dans `germains` ; `etrusques/empire` (« chaque cité a son propre chef ») prépare `pourquoi-chute` sans donner la division face à Rome.
- **Commandes** : `npm run biais` → 0 question signalée sur le lot ; `npm run data` → 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3697 questions) ; `npm run questions-cartes` → 0 salle sous le seuil ; `npm run eclairs` → Découvrir 3 / 3 dans les 214 salles, Approfondir inchangé sauf une salle qui passe de 2 à 3 questions (comparé à une copie de `main`) ; `npm test` → code 0 (lint 0 erreur et 21 avertissements, 98 tests unitaires, build, e2e 6 réussis). Comparaison : `cmp.mjs` (scratchpad) → 0 `id` retiré, 12 ajoutés, aucun doublon.
- **Sources** : les cartes des chapitres ; les leurres sont vérifiés de mémoire, sans source ouverte.
- **À regarder de près par le testeur** :
  - `rome/pourquoi-senat` : le leurre « Élire les consuls » est faux (ce sont les assemblées du peuple), mais la carte ne dit pas qui les élit ;
  - `rome/pourquoi-mer` : la cause se déduit de la légende et des cartes de `carte`, elle n'est pas écrite mot pour mot ;
  - `daces/colonne` : l'arc de Constantin réemploie des reliefs de Trajan, donc « un arc » a été évité comme leurre ;
  - `illyriens/polybe` (Arrien), `iberes/hamilcar` (Hannon le Grand, Maharbal, Magon Barca), `thraces/tresor` (Nagyszentmiklós, Boscoreale), `thraces/seuthopolis` (Lysimaque).
- **Cartes à revoir** (signalé, non corrigé) :
  - `celtes`, carte `carte` : « avant d'être soumis par Rome au Ier siècle av. J.-C. » est trop général (la Bretagne est conquise au Ier siècle apr. J.-C. et la carte `heritage` dit que l'Irlande ne l'a jamais été) ;
  - `germains`, carte `origines` : Goths, Francs et Saxons sont cités pour « vers −500 », alors que ces noms ne sont attestés que bien plus tard.

## Notes du testeur
