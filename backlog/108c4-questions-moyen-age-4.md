---
id: 108c4
titre: Questions du Moyen Âge, lot 4 — Steppes et Asie centrale (10 salles)
statut: done
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/mongols.js, front/src/data/revision/gokturks.js, front/src/data/revision/ouighours.js, front/src/data/revision/samanides.js, front/src/data/revision/khwarezm.js, front/src/data/revision/georgie-medievale.js, front/src/data/revision/timourides.js, front/src/data/revision/tibet-empire.js, front/src/data/revision/horde-d-or.js, front/src/data/revision/khanat-de-crimee.js]
---
## Contexte
Lot 4 sur 8 du Moyen Âge (tickets 108 et 109, 74 salles). État au 26/12/2026 sur ces 10 salles (mêmes signaux que `npm run biais`) : 164 questions rédigées, dont 130 QCM ; bonne réponse la plus longue, ex æquo compris : 69 QCM (53 %), strictement 37 % ; strictement la plus courte : 12 % ; **19 questions signalées** (dont 1 leurres suspects et 1 réponses dans l'énoncé) ; vrai / faux : 17 « vrai » sur 24. Il manque environ 8 questions « pourquoi ».
Salles du tronc : `mongols`. Les autres sont des annexes.
À faire après : 027, 108c3. Modèles : tickets 108b4 et 108b5 (specs et notes), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

**Moteur** (décision du cadrage, sprint 007) : agent `redacteur` sur Opus directement, sans passer par `scripts/relais.sh`.

## Spec
- **Longueur, équilibre** : la bonne réponse ne doit être reconnaissable à sa longueur dans aucun sens. Strictement la plus longue dans 10 à 20 % des QCM, strictement la plus courte dans 10 à 20 %, toujours de peu (moins de 4 caractères ou de 15 % d'écart) ; pour le reste, égalités ou longueur intermédiaire, sans qu'elle soit toujours « au milieu ». Raccourcir la bonne réponse ou étoffer les leurres, à sens égal. Ne jamais forcer une tournure bancale pour un chiffre.
- **Leurres** : plausibles, du même type et de la même époque, jamais vrais d'après une autre carte du chapitre ni dans la réalité. Pour un outil ou une invention, vérifier que le leurre n'est pas un second usage réel et que la date vaut pour le lieu indiqué.
- **Pièges qui ont fait renvoyer les lots de l'Antiquité** :
  - leurre défendable par un historien (homonymes, prédécesseurs, faits attestés ailleurs, hypothèse récente) ;
  - « premier », « seul », « jusqu'à » contestables ou contredits par une autre salle du jeu ;
  - fait présent dans la fiche mais pas sur la carte indiquée ; date d'un voyage confondue avec celle de sa publication ; cause anachronique ;
  - statut ou fonction discutés donnés comme sûrs : garder « sans doute », « selon la tradition » quand la carte le dit ;
  - élément d'ordre qui peut désigner deux événements (une tombe : l'enterrement ou la découverte ?).
- **Énoncé et réponses soufflées** : un énoncé ne contient pas sa réponse. Dans chaque chapitre, aucun énoncé, leurre, explication, vrai / faux ou élément de la question d'ordre ne donne la réponse d'une autre question (vérifier dans les deux sens). Les listes d'ordre citent des faits sans le nom demandé ailleurs.
- **Vrai / faux** : réécrire quelques « vrai » en « faux » plausibles, avec une `explanation` qui rétablit le fait.
- **« Pourquoi »** (ticket 109) : au moins 1 question de cause, de conséquence ou de rôle par annexe et 2 par salle du tronc, comptées par `npm run biais`. Les ajouter en QCM à 4 choix, avec un nouvel `id` unique ; la réponse se lit sur une carte de **Découvrir** (`tier: 1`) ; les leurres sont des causes crédibles mais fausses.
- **Relecture complète** : relire toutes les questions des 10 salles, y compris celles qui ne sont pas modifiées, et corriger toute erreur trouvée dans une question. Une erreur dans une **carte** est signalée dans les notes, pas corrigée.
- Cas normaux (nom propre long) : ils peuvent rester, listés avec leur raison dans les notes.
- **Aucun `id` renommé ni supprimé** ; chaque question garde une `carte` où sa réponse se lit ; `cards` et `recap` ne changent pas.
- Hors périmètre : cartes, fiches, autres salles, code.

## Critères d'acceptation
- [x] `npm run biais` : au plus 5 questions encore signalées sur les 10 salles, chacune justifiée dans les notes ; 0 leurre suspect ; 0 réponse dans l'énoncé.
- [x] Bonne réponse la plus longue (ex æquo compris) : moins de 30 % des QCM du lot (avant : 53 %).
- [x] Bonne réponse strictement la plus courte : au plus 30 % des QCM du lot, et pas plus de la moitié dans une salle.
- [x] Pas d'indice de longueur : écarter l'option la plus longue et la plus courte, puis tirer au sort, donne au plus 35 % de bonnes réponses sur les QCM du lot (chiffre et méthode dans les notes).
- [x] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [x] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [x] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [x] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [x] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : terminé
- [x] Étape 1 : `mongols.js`
- [x] Étape 2 : `gokturks.js`
- [x] Étape 3 : `ouighours.js`
- [x] Étape 4 : `samanides.js`
- [x] Étape 5 : `khwarezm.js`
- [x] Étape 6 : `georgie-medievale.js`
- [x] Étape 7 : `timourides.js`
- [x] Étape 8 : `tibet-empire.js`
- [x] Étape 9 : `horde-d-or.js`
- [x] Étape 10 : `khanat-de-crimee.js`
- [x] Étape 11 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens et réponses soufflées
- [x] Étape 12 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Agent** : `redacteur` (Opus). **Fichiers** : les 10 chapitres et ce ticket. `cards` et `recap` identiques à `main`.

### Chiffres avant → après (lot)
- Questions : 164 → **173** (130 → 139 QCM, 24 vrai / faux, 10 questions d'ordre). 152 questions existantes modifiées. Total du site : 3758 → 3767.
- Signalées par `biais` : 19 → **0** ; leurres suspects : 1 → **0** ; réponse dans l'énoncé : 1 → **0**. Aucune question à justifier.
- Bonne réponse la plus longue, ex æquo compris : 53,1 % → **26,6 %** ; strictement : 36,9 % → **12,9 %**.
- Bonne réponse strictement la plus courte : 12,3 % → **14,4 %** ; au plus 3 QCM par salle.
- Stratégie « écarter la plus longue et la plus courte, puis tirer au sort » : **31,8 %** (avant : 19,8 %, parce que la bonne réponse était souvent la plus longue). Toutes les options de longueur maximale ou minimale sont écartées ; 25 % compté quand il ne reste rien (`lot.mjs`, scratchpad).
- Écart visible (au moins 4 caractères et 15 %) : 25 questions → **0**.
- Vrai / faux : 17 → **11 « vrai » sur 24 (46 %)**. Passées à « faux » : `ouighours/unique`, `khwarezm/destructions`, `khwarezm/premiere`, `timourides/massacres`, `horde-d-or/division`, `khanat-de-crimee/cosaques`.
- « Pourquoi » comptés par `biais` : `mongols` 2, `timourides` 2 (dont `titre`, carte `tier: 2`), chaque autre annexe 1. Au moins un sur une carte `tier: 1` partout, les deux pour `mongols`.

### `id` ajoutés (9 QCM), aucun retiré
`mongols/pourquoi-routes` (carte `pax`), `gokturks/pourquoi-allie` (`soie`), `ouighours/affaiblissement` (`fin`), `samanides/pourquoi-chute` (`fin`), `georgie-medievale/consequence-didgori` (`didgori`), `timourides/consequence-ankara` (`ankara`), `tibet-empire/pourquoi-division` (`fin`), `horde-d-or/pourquoi-koulikovo` (`koulikovo`), `khanat-de-crimee/role-khanat` (`ottomans`).
- `khwarezm` : pas d'`id` ajouté. `otrar` devient le « pourquoi » de la salle (même fait, même carte) : une question de plus sur la cause de la guerre aurait donné sa réponse.

### Champ `carte` changé
- `tibet-empire/wencheng` : `chronologie` → `wencheng` (la `chronologie` ne dit pas que la princesse est chinoise). `horde-d-or/tribut` : `koulikovo` → `yarlyk` (le tribut y est expliqué).
- Questions d'ordre : `gokturks` ajoute `soie`, `samanides` ajoute `origines`, `khwarezm` ajoute `expansion`, `timourides` et `tibet-empire` ajoutent `fin`. Toutes en `tier: 1`.

### Même `id`, fait demandé différent (à regarder de près)
- `khwarezm/otrar` : pourquoi les Mongols envahissent le pays (avant : ce qui se passe à Otrar en 1218).
- `khwarezm/capitale` : le nom de l'ancienne capitale (avant : le nom actuel de ses ruines, Kounia-Ourguentch, trop érudit).
- `khwarezm/destructions` : le sort des villes qui résistent (nommer Boukhara et Samarcande donnait `villes`). `khwarezm/premiere` : l'Europe de l'Est n'est pas encore conquise en 1219.
- `timourides/fondateur` : qui est Tamerlan (son nom est dans la plupart des énoncés de la salle).
- `horde-d-or/lien` : de quel conquérant le fondateur est le petit-fils (l'énoncé donnait « Batu »).
- `khanat-de-crimee/capitale` : la ville du palais des khans (la carte ne dit pas « capitale »).
- Formulation seule : `mongols/yam` (à quoi il sert), `georgie-medievale/gelati` (où naît l'académie), `georgie-medievale/religion` (« christianisme », la carte ne dit pas « orthodoxe »), `gokturks/division` (la date de 600 est dans l'énoncé).

### Réponses soufflées corrigées (principales)
- `mongols` : Pékin dans `ordre`, « Yuan » dans `fin` et parmi les leurres de `horde`.
- `gokturks` : « khagan » dans `dieu`, `tonyukuk` et `ordre`, Bumin et Constantinople dans `ordre`, « contre la Perse » dans `ambassade`, « Turcs de l'Est » dans `tang`, la langue des stèles dans `alphabet`.
- `ouighours` : « manichéisme » dans `mani`, `unique`, `bogu` et `ordre`, Ordu-Baliq dans `portes`, les Tang et les Kirghiz dans `ordre`.
- `samanides` : Boukhara dans `ismail`, `fin` et `ordre`, « poésie persane » dans `roudaki`, le calife et Ferdowsi dans `ordre`.
- `khwarezm` : « chah » dans trois énoncés, Gengis Khan dans `premiere`, Jalal ad-Din dans `indus`, `parwan` et `ordre`, les Seldjoukides dans `seldjoukides` et `ordre`.
- `georgie-medievale` : Bagrat III et Tamerlan dans `ordre`, « monastère » dans `gelati`.
- `timourides` : Samarcande dans `pays`, `artisans`, `fin` et `ordre`, Delhi et les Ouzbeks dans `ordre`, « étoiles » avec le nom d'Ulugh Beg dans `etoiles`, Hérat dans `behzad`.
- `tibet-empire` : Lhassa dans `jokhang` et `traite`, Chang'an dans `occupation` et `ordre`, Songtsen Gampo dans `bhrikuti` et `ordre`, Langdarma dans `ordre`, Samye dans `debat`.
- `horde-d-or` : Batu dans `lien` et `ordre`, « tribut » dans l'explication d'`eglise`, la Crimée dans `division`, la « halte » dans `ordre`.
- `khanat-de-crimee` : Giray dans `ancetre` et `moscou`, les Ottomans, Moscou et la Russie dans `ordre`, Bakhtchissaraï dans `pouchkine`, le raid tatar dans `roxelane`.

### Leurres défendables évités (principaux)
- `mongols/demi-tour` : ni manque de pâturages, ni climat (hypothèses d'historiens). `pourquoi-routes` : pas de baisse des taxes, réelle sous les Mongols.
- `gokturks/pays` : pas de pays d'Asie centrale. `fin` : ni Basmyls ni Karlouks, alliés des Ouïghours.
- `ouighours/echange` : ni jade ni fourrures. `affaiblissement` : pas de guerre contre le Tibet. `xinjiang` : pas de Kazakhstan, où vit une minorité ouïghoure.
- `samanides/origine` : pas de « turque », hypothèse avancée. `religion` : pas d'islam chiite. `capitale` : pas de Samarcande, résidence des premiers émirs. `fin` : pas de Seldjoukides, mêlés à ces guerres.
- `khwarezm/titre` : pas de « sultan », titre aussi porté. `avant` : pas de Ghaznévides, maîtres de la région auparavant. `capitale` : ni Samarcande ni Merv.
- `georgie-medievale/tamar` : pas de « reine » ni d'« impératrice ». `didgori` : ni Croisés ni Kiptchaks, alliés de David IV.
- `timourides/delhi` : pas de Lahore ; Bombay, Calcutta et Madras retirées (anachronisme). `fin` : pas de Mongols, dont descendent les chefs ouzbeks. `herat` : ni Tabriz, ni Bagdad, ni Chiraz.
- `tibet-empire/jokhang` : pas de Potala, qui abrite aussi une statue attribuée à une des reines. `langdarma` : pas de Ralpachen, dont la mort violente est aussi racontée.
- `horde-d-or/fin` : ni le sultan ottoman (suzerain de la Crimée), ni Moscou (son alliée), ni la Pologne (alliée de la Horde).
- `khanat-de-crimee/molodi` : pas d'Ottomans, alliés du khan. `pouchkine` : pas de Mickiewicz. `deportation` : ni Sibérie ni Oural.

### Sujets sensibles
- Ouïghours d'aujourd'hui, Tibet et Chine, annexion de 1783, déportation de 1944 : faits des cartes seulement, sans lien ajouté avec l'actualité. `razzias` parle des « armées du khanat », non d'un peuple.
- Massacres des Mongols et de Tamerlan : aucun chiffre ; les pyramides de crânes sont attribuées aux chroniqueurs.

### Points moins sûrs
- `mongols/demi-tour` : la mort d'Ögödei comme cause du départ est discutée ; l'explication le dit.
- `khwarezm/premiere` : l'explication reprend la carte ; les Mongols ont pris le Qara Khitai (Asie centrale) dès 1218.
- `gokturks/nom` : le sens « Turcs célestes » (ou « bleus ») est discuté ; la question reprend la carte.
- `timourides/capitale` : juste d'après la carte ; aucun leurre ne cite Kesh (Shahrisabz), l'autre grande ville de Tamerlan.
- Leurres vérifiés de mémoire : `georgie-medievale/unification` (Héraclius II), `timourides/behzad` (Levni, Reza Abbasi), `tibet-empire/samye` (Ganden, Sera, Drepung), `khwarezm/seldjoukides` (Atsiz).

### Commandes
- `verif.sh` (scratchpad ; mêmes étapes que `npm test`, qui n'a pas été lancé lui-même) → code 0 : lint 0 erreur et 19 avertissements, validateurs, 99 tests unitaires, build, e2e 6 réussis en 39,6 s.
- `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3767 questions). `npm run biais` → code 0.
- `npm run questions-cartes` → code 0, 0 salle sous le seuil. `npm run eclairs` → code 0, Découvrir 3 / 3 partout, répartition d'Approfondir inchangée pour le site.
- Comparaison des `id`, `cards` et `recap` avec `main` : `lot.mjs` (scratchpad), « structure : OK », aucun doublon.
- **Sources** : les cartes et les fiches des 10 salles, les cartes des autres salles sur les mêmes sujets (`califat`, `mamelouks`, `rus-kiev`, `moscovie`, `chine-tang-song`, `seldjoukides`, `khazars`, `ukraine`) ; leurres vérifiés de mémoire, sans source ouverte.

### Cartes et fiches à corriger (signalé, non corrigé)
- `mongols`, carte `taille` : « Vers 1280, il s'étend de la Corée à la Hongrie ». La Hongrie est ravagée en 1241-1242, pas conservée ; « jusqu'aux portes de la Hongrie » serait plus juste.
- `mongols`, carte `japon` : des typhons détruisent les flottes « en 1274 puis en 1281 ». Pour 1274, c'est discuté, et `japon-feodal` dit seulement « repoussée ».
- `khwarezm`, carte `fin` : « première grande campagne de Gengis Khan hors de l'Asie de l'Est » ; le Qara Khitai est conquis en 1218. « L'une des premières » suffirait.
- `horde-d-or`, carte `koulikovo` : « Première grande victoire russe sur la Horde » ; Moscou a déjà battu une armée de la Horde sur la Voja en 1378.
- `khanat-de-crimee`, carte `roxelane` : « capturée lors d'un raid tatar » ; « selon la tradition » serait plus prudent, ses origines sont mal connues.
- Point relevé par le testeur (aucune question n'en devient fausse) : `khwarezm`, carte `carte` : « L'empire vers 1200 […] à la veille de l'invasion mongole » ; cette étendue est plutôt celle des années 1210, comme le dit le `recap` (« vers 1210 »).

### Vérifications du chef de projet (26/12/2026)
- `lot.mjs` et `verif.sh` rejoués : chiffres du rédacteur confirmés (173 questions, 139 QCM, 0 signalée, stratégie 31,8 %, « vrai » 11 sur 24), structure identique à `main`, code 0 (99 tests unitaires, 6 e2e).
- Rédaction coupée une fois par la limite d'usage après l'étape 10, reprise par le même agent sans perte.
- Lecture des 173 questions sans les cartes : aucune erreur nette ; points à regarder transmis au testeur.

### Corrections après le premier verdict (2026-12-26)
- **Points bloquants**
  - `khwarezm/premiere`, explication : « L'invasion du Khwarezm est l'une de leurs premières grandes campagnes hors de l'Asie de l'Est. » Écart : « L'invasion du Khwarezm » au lieu de « C' », qui pouvait renvoyer à l'Europe de l'Est, citée juste avant. Énoncé et réponse inchangés.
  - `mongols/horde` : « Le khanat de Sibérie » → « Le khanat d'Ögödei », texte attendu.
- **Retouches** : `horde-d-or/ordre` (« Campagne de l'Ougra ») et `samanides/ordre` (« Les petits-fils de Saman nommés gouverneurs »), textes attendus.
- **Contrôle des deux défauts dans les 10 chapitres**
  - Explication plus affirmative que sa carte, un autre cas : `ouighours/affaiblissement`, « querelles entre chefs » → « querelles internes » (la carte dit seulement « les querelles »). `ouighours/unique` garde « le seul État connu », qui est la nuance de la carte.
  - Leurre qui a existé au même endroit ou joué le rôle demandé, quatre autres cas :
    - `khwarezm/titre` : « Khan » → « Tsar » (les souverains de la région portent le titre de khan à partir du XVIe siècle).
    - `ouighours/capitale` : « Karakorum » → « Boukhara » (la capitale mongole est toute proche des ruines d'Ordu-Baliq, et un auteur persan lui donne aussi ce nom).
    - `horde-d-or/fleuve` : « L'Oural » → « L'Indus » (la Horde a sur l'Oural une ville nommée Saraïtchik, « petit Saraï »).
    - `samanides/calife` : « Le calife fatimide » → « Le calife omeyyade » (l'émir Nasr II se serait rapproché des Fatimides).
  - Laissés, car la date de l'énoncé les écarte : `ouighours/avant` (Xiongnu, Huns), `gokturks/fondateur` (Modu), `georgie-medievale/capitale` (Koutaïssi, capitale avant 1122).
- **Relecture** : `mongols`, `ouighours`, `samanides`, `khwarezm` et `horde-d-or` relus en entier, dans les deux sens. Ni `id`, ni `carte`, ni bonne réponse changés.
- **Moins sûr** : ces quatre leurres sont écartés de mémoire, sans source ouverte ; dans le doute, le leurre est changé.
- **Chiffres du lot** : 173 questions, 139 QCM, 0 signalée ; la plus longue 26,6 % (strictement 12,9 %) ; strictement la plus courte 14,4 % ; stratégie 31,7 % ; écart visible 0 ; 11 « vrai » sur 24.
- **Commandes** : `lot.mjs` → « structure : OK » ; `verif.sh` → code 0 (lint 0 erreur et 19 avertissements, validateurs, 99 tests unitaires, build, e2e 6 réussis en 22,8 s).

## Notes du testeur

### Verdict du 2026-12-26 : RENVOYÉ (3 petites corrections, le reste est bon)
- Tests : `verif.sh` (mêmes étapes que `npm test`, qui n'a pas été lancé lui-même) → code 0 : lint 0 erreur et 19 avertissements, validateurs code 0, 99 tests unitaires, build, e2e 6 réussis, 47 s. `npm run biais`, `questions-cartes` (0 salle sous le seuil) et `eclairs` (Découvrir 214 salles à 3) → code 0.
- Critères :
  - au plus 5 signalées, 0 leurre suspect, 0 réponse dans l'énoncé ✅ (0 / 0 / 0, `lot.mjs`)
  - bonne réponse la plus longue < 30 % ✅ (26,6 %)
  - strictement la plus courte ≤ 30 %, au plus la moitié par salle ✅ (14,4 % ; au plus 3 QCM par salle)
  - stratégie de longueur ≤ 35 % ✅ (31,8 %)
  - « vrai » entre 40 et 60 % ✅ (11 / 24, 46 %)
  - « pourquoi » ✅ (`mongols` 2, chaque annexe au moins 1 sur une carte `tier: 1`)
  - `id`, `cards`, `recap` ✅ (« structure : OK », 9 `id` ajoutés, conformes aux notes)
  - `npm run data` et tests ✅ (validateurs code 0, voir ci-dessus)
  - `questions-cartes`, `eclairs` ✅
  - relecture factuelle sans erreur ❌ (voir les corrections)
- Diff : conforme (10 chapitres et le ticket ; ni code, ni `.env`, ni test).
- Relecture factuelle (contenu) : 173 questions relues face à leur carte et comparées à `main` ; 1 explication à corriger, 1 leurre défendable, 1 réponse en partie soufflée. Faits douteux contrôlés dans des sources ouvertes (Qara Khitai, khanat de Sibérie, titres de Tamar, victoire de 1194, origine des Samanides, douze portes d'Ordu-Baliq, catalogue d'Ulugh Beg, déportation de 1944, Ougra, Behzad, Langdarma) ; les autres de mémoire et face aux cartes et aux fiches.
- Corrections demandées :
  1. **Bloquant** — `khwarezm/premiere`, explication — « C'est leur première grande campagne hors de l'Asie de l'Est » : contestable (les Mongols ont conquis le Qara Khitai, en Asie centrale, en 1218) et plus affirmatif que la carte, qui parle de Gengis Khan — attendu : « C'est l'une de leurs premières grandes campagnes hors de l'Asie de l'Est. » (énoncé et réponse inchangés).
  2. **Bloquant** — `mongols/horde`, leurre « Le khanat de Sibérie » — ce khanat a existé, issu de la Horde d'or, dans la Russie actuelle : un joueur peut le défendre — attendu : « Le khanat d'Ögödei » (Asie centrale).
  3. **Retouche conseillée** — `horde-d-or/ordre`, « Face-à-face sur l'Ougra » — suggère qu'il n'y a pas eu de bataille et écarte deux leurres de `ougra` — attendu : « Campagne de l'Ougra ».
- Style, facultatif : `samanides/ordre`, « Les petits-fils de Saman gouverneurs » → « Les petits-fils de Saman nommés gouverneurs ».
- Questions dont le fait a changé (7) : bonnes, sauf l'explication de `khwarezm/premiere` ; aucun fait important perdu. `khwarezm/otrar` en « pourquoi » : accepté.
- Points signalés, acceptés : `mongols/demi-tour` (l'explication dit que c'est discuté) ; `gokturks/nom` (conforme à la carte et à la fiche) ; `timourides/pays` et `fin` (rapprochement possible, mais aucun énoncé ne donne la réponse, et le couple Afghanistan / Afghans l'équilibre) ; `samanides/fin` (la liste d'ordre écarte un leurre sans donner la réponse) ; `khwarezm/seldjoukides`, `avant` et `ordre` (le nom des Seldjoukides n'y est plus soufflé).
- Faits partagés entre salles : pas de contradiction trouvée. Sujets sensibles (Ouïghours, Tibet, Crimée, esclavage, massacres) : neutres et exacts.
- Cartes à corriger : les 5 signalements du rédacteur sont fondés ; aucun ne rend une question fausse. À ajouter : `khwarezm`, carte `carte`, « L'empire vers 1200 […] à la veille de l'invasion mongole » : cette étendue est plutôt celle des années 1210 (le `recap` dit « vers 1210 »).

### Verdict du 2026-12-26 (seconde revue, commit 7d2c768) : VALIDÉ, sans réserve
- Tests : `verif.sh` (mêmes étapes que `npm test`, qui n'a pas été lancé lui-même) → code 0 : lint 0 erreur et 19 avertissements, validateurs, 99 tests unitaires, build, e2e 6 réussis, 34 s. `npm run biais` → code 0. `questions-cartes` et `eclairs` n'ont pas été relancés : ni `id`, ni `carte`, ni nombre de questions n'ont changé depuis la première revue.
- Critères : tous ✅. `lot.mjs` : 173 questions, 139 QCM, 0 signalée, la plus longue 26,6 %, strictement la plus courte 14,4 %, stratégie 31,7 %, 11 « vrai » sur 24, « structure : OK ». Relecture factuelle ✅ (ci-dessous).
- Diff : conforme (5 chapitres du lot et le ticket).
- Relecture factuelle (contenu) : les 9 questions changées relues comme neuves, avec les 5 chapitres en entier dans les deux sens ; 0 erreur.
  - Mes 2 points bloquants et mes 2 retouches sont faits. Écart de `khwarezm/premiere` accepté : nommer « L'invasion du Khwarezm » est plus clair que « C' », qui pouvait renvoyer à l'Europe de l'Est.
  - Les 5 autres changements sont bons. Leurres faux, une seule bonne réponse : `khwarezm/titre` (« Tsar »), `ouighours/capitale` (« Boukhara »), `horde-d-or/fleuve` (« L'Indus »), `samanides/calife` (« Le calife omeyyade »). `ouighours/affaiblissement` : « querelles internes » ne dit pas plus que la carte.
  - Aucune réponse soufflée par ces changements.
- Mon point sur la carte `carte` de `khwarezm` est bien dans « Cartes et fiches à corriger ».
