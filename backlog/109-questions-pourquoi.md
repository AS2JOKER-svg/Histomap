---
id: 109
titre: Au moins une question « pourquoi » par salle (cause, conséquence, rôle)
statut: done
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: S
phase: 1
fichiers: [front/src/data/revision/europe-paleo.js, front/src/data/revision/gobekli-tepe.js, front/src/data/revision/hominides-est.js, front/src/data/revision/mesopotamie-prehist.js, front/src/data/revision/caral-supe.js, front/src/data/revision/chine-neo.js, front/src/data/revision/megalithes-europe.js]
---
## Contexte
≈ 1 % des questions rédigées portent sur une cause, une conséquence ou un rôle (33 « pourquoi » sur 3 672) : le quiz vérifie des détails plutôt que la compréhension (`docs/ETAT_DES_LIEUX.md` §5.3). Les cartes contiennent souvent la cause (« Cette querelle de succession mène à la guerre de Cent Ans »). À faire après : 108 de la même époque (même découpage 109a à 109e, ou fusionné avec 108 au cadrage).

Antiquité : fait dans les lots 108b1 à 108b5 (sprint 006). Moyen Âge, Temps modernes et Contemporain : faits dans les lots 108c, 108d et 108e (sprints 007 à 009).

**Reste** (compté le 29/12/2026) : 7 salles de la Préhistoire, 10 questions. Tronc : `europe-paleo` (2), `gobekli-tepe` (2), `hominides-est` (2), `mesopotamie-prehist` (1). Annexes : `caral-supe` (1), `chine-neo` (1), `megalithes-europe` (1). Taille réelle : S.

## Spec
- Écrire 10 questions de cause, de conséquence ou de rôle : `europe-paleo` 2, `gobekli-tepe` 2, `hominides-est` 2, `mesopotamie-prehist` 1, `caral-supe` 1, `chine-neo` 1, `megalithes-europe` 1.
- QCM à 4 choix, format des questions existantes, réponse écrite sur une carte de **Découvrir** (`tier: 1`, champ `carte`). Si aucune carte de Découvrir ne donne de cause, le dire dans les notes au lieu d'inventer.
- Leurres du même type et de la même époque, faux d'après ce qu'on sait, sans deuxième bonne réponse possible ; bonne réponse pas plus longue que les leurres.
- Préhistoire : causes souvent débattues. Énoncé prudent si la carte l'est (« selon les chercheurs », « sans doute »).
- L'énoncé, les leurres et l'explication ne soufflent la réponse d'aucune autre question du chapitre, et réciproquement.
- `id` nouveaux et uniques ; aucun `id` existant renommé ni retiré.
- Hors périmètre : cartes, fiches, questions existantes (une erreur vue est signalée dans les notes), code, nouveaux types de questions (phase 2).

## Critères d'acceptation
- [x] `npm run biais` : au moins 2 « pourquoi » dans chaque salle du tronc de la liste et 1 dans chaque annexe ; 0 question signalée sur les 7 salles.
- [x] `git diff main` : seules des questions ajoutées dans les 7 fichiers, aucun `id` perdu, `cards` et `recap` inchangés.
- [x] `npm run data` → 0 erreur, 0 alerte ; `npm run eclairs` et `npm run questions-cartes` sans régression (avant / après dans les notes).
- [x] Relecture factuelle séparée du testeur (Opus) : 0 erreur.
- [x] `npm test` vert.

## Journal de relais
Dernier moteur : agy-carbon | Heure : 13:26 | En cours : étape 12
- [x] Étape 1 : `europe-paleo.js`
- [x] Étape 2 : `gobekli-tepe.js`
- [x] Étape 3 : `hominides-est.js`
- [x] Étape 4 : `mesopotamie-prehist.js`
- [x] Étape 5 : `caral-supe.js`
- [x] Étape 6 : `chine-neo.js`
- [x] Étape 7 : `megalithes-europe.js`
- [x] Étape 8 : corriger la longueur des réponses dans les 10 questions ajoutées. Aujourd'hui la bonne réponse est presque toujours la plus courte des quatre : raccourcir des leurres (ou étoffer un peu la bonne réponse) pour qu'elle soit strictement la plus courte dans **3 questions au plus sur 10**, et strictement la plus longue dans 3 au plus. Aucun `id` changé.
- [x] Étape 9 : `europe-paleo/neandertal-froid` : remplacer le leurre « Il passe l'hiver endormi dans les grottes » (une hypothèse d'hibernation a été publiée pour des ancêtres de Néandertal : le leurre n'est pas sûrement faux). `caral-supe/abandon` : les Incas et les épidémies venues d'Europe sont anachroniques et s'éliminent seuls : en garder un au plus, l'autre remplacé par une cause crédible mais absente de la carte et non retenue par les chercheurs.
- [x] Étape 10 (faite par le chef de projet) : Notes du développeur (tableau des 10 questions avec la carte et la phrase qui donne la réponse), `npm --prefix front run data` (0 erreur, 0 alerte), `npm test`, statut `review`. Commandes autorisées : seulement `npm --prefix front run data`, `npm --prefix front run questions-cartes` et `npm test`, lancées telles quelles depuis la racine ; toute autre commande (`node`, `grep`, `wc`, `git`…) arrête le relais. `biais` et `eclairs` seront lancés par le chef de projet.

- [x] Étape 11 (correction après revue) : `megalithes-europe.js`, question `territoire` : 3e choix « Il protégeait le village des crues de la mer » → « Il servait à cuire les poteries du village » ; dans l'énoncé, « selon les archéologues » → « selon des archéologues ». Rien d'autre.
- [x] Étape 12 (correction après revue) : `mesopotamie-prehist.js`, question `jetons-ecriture` : bonne réponse → « Ils sont sans doute de lointains ancêtres de l'écriture » (garder le type d'apostrophe du fichier). Rien d'autre. Ne lancer aucune commande ; laisser le statut : le chef de projet lance les tests.

## Notes du développeur
**Qui a fait quoi** : questions et corrections de longueur par `agy-claude` (Opus, deux passages, arrêtés tous les deux par une commande non autorisée avant l'étape 10) ; notes et vérifications par le chef de projet (Claude Code) ; étapes 11 et 12 (corrections après revue) par `agy-carbon`.

| Question | Carte (Découvrir) | Phrase qui donne la réponse |
|---|---|---|
| `europe-paleo/feu-role` | `feu` | « Le feu réchauffe, éclaire, éloigne les bêtes sauvages » |
| `europe-paleo/neandertal-froid` | `neandertal` | « Trapu et adapté au froid » |
| `gobekli-tepe/cimetiere` | `decouverte` | « d'abord été pris pour un simple cimetière médiéval » |
| `gobekli-tepe/rassemblements` | `temple-ville` | « des groupes dispersés se réunissaient pour des fêtes et des rituels » |
| `hominides-est/fossiles` | `berceau` | « Volcans, lacs et rivières y ont enfoui et protégé des fossiles » |
| `hominides-est/mains` | `bipedie` | « Les mains libérées pourront ensuite porter et fabriquer des objets » |
| `mesopotamie-prehist/jetons-ecriture` | `jetons` | « lointains ancêtres des signes de l'écriture » |
| `caral-supe/abandon` | `fin` | « plusieurs causes possibles : séismes, sécheresses… » |
| `chine-neo/poterie-usage` | `poterie` | « sans doute pour cuire des aliments » |
| `megalithes-europe/territoire` | `tombes` | « montrer que le territoire appartenait à la communauté » |

- Questions : 3 883 → 3 893 (10 `id` ajoutés, aucun retiré, aucune question existante modifiée). « Pourquoi » : 287 → 297.
- Sur les 10 : bonne réponse strictement la plus courte dans 3, strictement la plus longue dans 1.
- `npm test` → code 0 (0 erreur de lint, contenu valide, 100 tests unitaires, build, 6 e2e). `biais`, `eclairs`, `questions-cartes` → code 0 : 0 question signalée ; 214 salles à 3 questions éclair dans Découvrir (le maximum) ; 0 salle sous le seuil.
- À contrôler par le testeur : les faits et les leurres n'ont pas été vérifiés avec une source extérieure, seulement face aux cartes.

### Corrections (étapes 11 et 12 — `agy-carbon`)
- Fichiers modifiés : `front/src/data/revision/megalithes-europe.js` (question `territoire` : énoncé « selon des archéologues » ; 3e choix « Il servait à cuire les poteries du village »), `front/src/data/revision/mesopotamie-prehist.js` (question `jetons-ecriture` : bonne réponse « Ils sont sans doute de lointains ancêtres de l'écriture » avec apostrophe droite du fichier), `backlog/109-questions-pourquoi.md`.
- Longueurs après corrections : sur les 10 questions ajoutées, la bonne réponse est strictement la plus courte dans 2 (au lieu de 3) et strictement la plus longue dans 2 (au lieu de 1). Aucun `id` modifié.
- Commandes et statut : aucune commande lancée et `statut: en-cours` conservé conformément à la consigne de l'étape 12 (le chef de projet relance les tests, rapports `biais` / `eclairs` / `questions-cartes` et passe en `review`). Critère « Relecture factuelle séparée du testeur (Opus) » laissé non coché.

**Corrections après la 1re revue** (`agy-carbon`) : les deux textes des étapes 11 et 12. La retouche conseillée sur `neandertal-froid` n'est pas reprise : l'énoncé dit déjà « selon les chercheurs ». Sur les 10 questions : bonne réponse strictement la plus courte dans 2, strictement la plus longue dans 2. `npm test` → code 0 (100 tests unitaires, 6 e2e).

## Notes du testeur

### Verdict du 2026-12-29 : RENVOYÉ
Une seule correction bloquante, sur un leurre de `megalithes-europe`. Tout le reste est conforme.

- Tests : `npm test` → code 0 (lint, contenu et chapitres valides, 100 tests Aventure réussis, build, 6 e2e passés). `npm run data` → code 0, 0 erreur, 0 alerte. `biais`, `eclairs`, `questions-cartes` lancés ensuite, un par un → code 0.
- Critères :
  - « Pourquoi » par salle ✅ (`npm run biais -- <salle>` : 2 pour `europe-paleo`, `gobekli-tepe`, `hominides-est`, `mesopotamie-prehist` ; 1 pour `caral-supe`, `chine-neo`, `megalithes-europe` ; 0 question signalée dans les 7)
  - Seulement des ajouts ✅ (les chapitres comparés à `main` par script : 10 questions ajoutées, 0 ligne retirée, 0 question modifiée, 0 `id` perdu ou en double, tout ce qui est hors `quiz` identique)
  - `data`, `eclairs`, `questions-cartes` sans régression ✅ (rapports relancés sur une copie de `main`, car l'« avant » de ces deux rapports manquait dans les notes : 3 883 → 3 893 questions ; 214 salles à 3 questions éclair, avant et après ; 0 salle sous le seuil, avant et après ; marge 4 à 19, médiane 12, inchangée)
  - Relecture factuelle : 0 erreur ❌ (1 leurre à remplacer, ci-dessous)
  - `npm test` vert ✅
- Diff : conforme (7 chapitres + le ticket ; aucun `.env`, code ou test touché). Les 10 questions citent une carte de Découvrir (`tier: 1`) où la réponse se lit.
- Longueurs recomptées : bonne réponse strictement la plus courte dans 3, la plus longue dans 1.
- Relecture factuelle : 10 questions relues avec toutes les cartes et questions des 7 chapitres, 1 à corriger. Aucune question n'en souffle une autre, dans un sens ou dans l'autre ; seul lien, faible et accepté : « fêtes et rituels » (`rassemblements`) et « D'abord le temple… » (`formule`).

**Corrections demandées (bloquant)**
1. `front/src/data/revision/megalithes-europe.js`, id `territoire`, 3e choix « Il protégeait le village des crues de la mer » — deux problèmes : (a) français incorrect, une crue est celle d'un cours d'eau ; (b) leurre pas sûrement faux : une étude sur des murs de granite submergés près de l'île de Sein (Bretagne, vers 5800 – 5300 av. J.-C.) juge certains d'entre eux « possibly protective » (International Journal of Nautical Archaeology, doi 10.1080/10572414.2025.2604685, résumé lu). Ces murs précèdent les mégalithes d'environ 500 ans et n'en sont pas au sens strict, mais l'idée est trop proche pour un leurre — attendu : « On y cuisait les poteries de tout le village » (44 caractères ; la bonne réponse, 43, ne devient ni la plus courte ni la plus longue).

**Conseillé (non bloquant, à faire ou non dans la même passe)**
- `megalithes-europe/territoire`, énoncé : « selon des archéologues » plutôt que « selon les archéologues » (c'est une interprétation, pas un fait établi).
- `europe-paleo/neandertal-froid`, bonne réponse : « Son corps trapu est sans doute adapté au froid ». L'adaptation au froid est l'explication classique, mais les membres courts sont aussi expliqués par la course. La carte, elle, est affirmative.
- `mesopotamie-prehist/jetons-ecriture`, bonne réponse : « Ils sont sans doute de lointains ancêtres de l'écriture », plus proche de la carte ; elle deviendrait la plus longue des quatre (55 contre 53), et `neandertal-froid` aussi (46 contre 44) : avec les deux retouches, la limite de 3 sur 10 est atteinte, pas dépassée.
- `gobekli-tepe/cimetiere` : « forteresse romaine » et « camp militaire » font presque doublon ; acceptable tel quel.
- `chine-neo/poterie-usage` : les trois leurres (Empereur jaune, métal, écriture) sont très postérieurs à 20 000 ans et s'éliminent facilement. Ils sont faux sans doute possible ; pas de remplacement proposé.

**Vérifié avec une source** (résumés d'articles ou Wikipédia, consultés le 29/12/2026)
- Poterie de Xianrendong : 20 000 à 19 000 ans, « may have served as cooking devices » (Science 2012, doi 10.1126/science.1218643).
- Göbekli Tepe : festins et rassemblements défendus par l'équipe de fouille (Antiquity 2012, doi 10.1017/s0003598x00047840) ; Benedict a pris le haut des piliers pour des pierres tombales et signalé un cimetière, sans doute une des raisons du désintérêt (Wikipédia en et de).
- Feu : chaleur, lumière, protection contre les prédateurs (Wikipédia en).
- Bipédie : mains libérées pour porter. Débattu comme cause de la bipédie, mais la question en parle comme d'une conséquence (Wikipédia en).
- Jetons : origine comptable de l'écriture largement acceptée, critiques surtout sur les jetons complexes (Wikipédia en, qui cite Englund 1998).
- Caral : sécheresse mise en avant en 2025 ; aucune trace de guerre, donc le leurre « guerre perdue » est bon (Wikipédia en).
- Mégalithes : « marqueurs territoriaux » (Wikipédia fr). Rift : région très riche en fossiles (Wikipédia en).

**De mémoire, sans source retrouvée**
- Göbekli Tepe : le mot « médiéval » pour le cimetière (les sources lues disent « musulman » ou parlent de pierres tombales). Il vient de la carte, hors périmètre.
- Caral : séismes parmi les causes proposées, et absence de mines d'or.
- Rift : enfouissement par les lacs et rivières.
- Fausseté des autres leurres (élevage de rennes, laine, cuivre, briques, premiers bijoux, etc.) et du leurre proposé en correction (poteries cuites dans un mégalithe).

### Verdict du 2026-12-29 (2e revue) : VALIDÉ
- Tests : `npm test` → code 0 (lint, contenu et chapitres valides, 100 tests Aventure réussis, build, 6 e2e passés). Ensuite, un par un : `npm run data` → code 0, 0 erreur, 0 alerte ; `biais`, `eclairs`, `questions-cartes`.
- Critères :
  - « Pourquoi » par salle ✅ (relancé sur les 2 salles modifiées : `mesopotamie-prehist` 2, `megalithes-europe` 1, 0 question signalée ; les 5 autres n'ont pas changé depuis la 1re revue ; total 297, 0 signalée)
  - Seulement des ajouts ✅ (script de comparaison avec `main` relancé : 10 questions ajoutées, 0 ligne retirée, `cards`, `recap`, `id` et questions existantes identiques)
  - `data`, `eclairs`, `questions-cartes` ✅ (214 salles à 3 questions éclair, 0 salle sous le seuil, comme avant)
  - Relecture factuelle ✅ (0 erreur)
  - `npm test` vert ✅
- Diff depuis la 1re revue : 2 lignes de contenu, `megalithes-europe/territoire` et `mesopotamie-prehist/jetons-ecriture`, plus le ticket.
- Relecture factuelle : 2 questions modifiées relues avec tout leur chapitre, 0 erreur.
  - `territoire` : « Il servait à cuire les poteries du village » est faux (de mémoire : aucun usage de ce genre connu), sans lien avec une autre question ; une seule bonne réponse ; « selon des archéologues » convient à une interprétation.
  - `jetons-ecriture` : « de lointains ancêtres » suit la carte ; une seule bonne réponse ; ne souffle pas `jetons` (« À compter des biens »).
- Longueurs : bonne réponse strictement la plus courte dans 2 questions sur 10, la plus longue dans 2 (limite : 3).
- `neandertal-froid` non repris : accepté, l'énoncé attribue déjà l'explication aux chercheurs.
- Deux faits notés « de mémoire » en 1re revue ont maintenant une source : séismes, El Niño et sable à Caral (PNAS 2009, doi 10.1073/pnas.0812645106, résumé lu) ; Rift comblé par des sédiments favorables à la conservation des fossiles (Wikipédia en, « East African Rift »).
