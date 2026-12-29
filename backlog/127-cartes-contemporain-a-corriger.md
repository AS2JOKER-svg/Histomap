---
id: 127
titre: Cartes et fiches du Contemporain à corriger (signalées pendant le 108e)
statut: done
executant: redacteur
complexite: standard
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/content/wars/guerres-napoleoniennes.json, front/src/data/revision/union-europeenne.js, front/src/data/revision/espagne-contemp.js, front/src/data/revision/grece-moderne.js, front/src/data/revision/iran.js, front/src/data/revision/autriche-hongrie.js, front/src/data/revision/turquie.js, front/src/data/revision/viet-nam.js, front/src/data/revision/japon.js, front/src/data/revision/singapour.js, front/src/data/revision/chine-contemp.js, front/src/data/revision/indonesie.js, front/src/data/revision/canada.js, front/src/data/revision/etats-unis.js, front/src/data/revision/argentine.js, front/src/data/revision/mexique.js, front/src/data/revision/kenya.js, front/src/data/revision/algerie.js, front/src/data/revision/empire-wassoulou.js, front/src/data/revision/royaume-zoulou.js, front/src/data/revision/afrique-sud.js, front/src/data/revision/suede-empire.js, front/content/civs/espagne-contemp.json, front/content/civs/grece-moderne.json, front/content/civs/iran.json, front/content/civs/chine-contemp.json, front/content/civs/canada.json, front/content/civs/singapour.json, front/content/civs/kenya.json, front/content/civs/algerie.json, front/content/civs/empire-wassoulou.json, front/content/civs/kongo-mod.json, front/content/conflicts.json, front/content/people/cetshwayo.json, front/content/people/christine-de-suede.json, front/content/events/massacre-de-sook-ching.json]
---
## Contexte
Erreurs et formulations trop affirmatives vues par les rédacteurs et les testeurs des lots 108e (sprint 009), non corrigées car les cartes étaient hors périmètre. Détails, sources et textes proposés : notes des tickets 108e1 à 108e5.

**Lot 108e1** (confirmées par le testeur)
- `union-europeenne`, carte `schuman` : la première assemblée européenne (CECA, 1952) est présidée par Paul-Henri Spaak, pas par Schuman. Texte dans les notes du 108e1.
- `espagne-contemp`, carte `mayo` : Joseph Bonaparte devient roi après le soulèvement du 2 mai 1808, pas avant. Texte dans les notes du 108e1.
- `grece-moderne`, carte `jeux` : « ouvre toujours le défilé » → « ouvre d'ordinaire le défilé » (exception en 2004 à Athènes).
- `grece-moderne`, carte `democratie` : la monarchie est abolie par les militaires en juin 1973 ; « un référendum confirme la fin de la monarchie » (1974). Accorder la question `effet-chute`.

**Lot 108e2** (confirmées par le testeur, textes dans les notes du 108e2)
- `iran`, carte `regime` : « Ali Khamenei depuis 1989 » est périmé (tué le 28 février 2026) : « de 1989 à 2026 ». À accorder avec la limite de 2020 et le 110.
- `iran`, carte `carte` : les traités de 1813 et 1828 font aussi perdre une partie de la Géorgie (de mémoire).
- `autriche-hongrie`, carte `empire` : la Bohême et la Hongrie sont aux Habsbourg depuis 1526, pas depuis le Moyen Âge.
- `turquie`, carte `chypre-kurdes` : « un Turc sur cinq » → « un habitant de la Turquie sur cinq, selon les estimations ».
- `turquie`, carte `otan` : « aujourd'hui bloquées » à dater (110).

**Lot 108e3** (fondées selon le testeur, textes dans les notes du 108e3)
- `viet-nam`, carte `carte` : la domination française sur tout le pays date de 1884, pas de 1880.
- `japon`, carte `atome` : « plus de 200 000 » est dans le haut des estimations.
- `singapour`, carte `sook-ching` : dire que le bilan est débattu.
- `chine-contemp`, carte `carte` : Tibet, 1950-1951.
- `indonesie`, carte `kartini` : « fête nationale » est ambigu.

**Lot 108e4** (signalées par le rédacteur ou le testeur, textes dans les notes du 108e4)
- `canada`, carte `confederation` : trois colonies s'unissent et forment quatre provinces, pas « quatre d'entre elles ».
- `canada`, carte `pensionnats` : le dernier pensionnat ferme en 1997, pas en 1996 (testeur).
- `etats-unis`, carte `ouest` : le Texas est annexé en 1845, avant la guerre contre le Mexique (de mémoire).
- `argentine`, carte `malouines` : dire que l'Argentine revendique les îles.
- `mexique`, carte `juarez` : « Indien zapotèque » est vieilli.
- `mexique`, carte `alena` (2024) et `bresil`, carte `lula` (2023) : au-delà de la limite de 2020, à voir avec le 110.

**Lot 108e5** (textes proposés dans les notes du 108e5)
- `kenya`, carte `turkana` : « un jeune homme fossile » est inexact ; l'individu avait environ 7 à 12 ans, selon les estimations (vérifié par le testeur).
- `kenya`, carte `independance` : le parti unique existe de fait dès 1969 (de mémoire).
- `algerie`, carte `depart` : les harkis sont surtout des auxiliaires de l'armée française.
- `empire-wassoulou`, cartes `est` et `chronologie` : date de la prise de Bissandougou à contrôler (1891 ou 1892).
- `afrique-sud` et `royaume-zoulou` : « Isandlwana » / « Isandhlwana » à unifier.
- `dahomey/restitution` (2021), `ethiopie-contemp/depuis-1991` (2022), `afrique-sud/de-klerk` (2021) : au-delà de la limite de 2020, à voir avec le 110.

**Reports du 126 (Temps modernes)**
- Christine de Suède, « reine à six ans » : elle en a cinq, presque six (`suede-empire.js`, `people/christine-de-suede.json`).
- Orthographe à unifier : « Mazeppa » / « Mazepa » (`suede-empire.js`), « San Salvador » / « São Salvador » (`kongo-mod.json`).

## Spec
Corriger chaque point du Contexte **partout où le fait apparaît** (carte, fiche, question, explication, `recap`), sans contradiction. Partir des textes proposés dans les notes des 108e1 à 108e5. Tout point marqué « de mémoire » se vérifie avec une source avant correction ; sans source, laisser le texte et le dire dans les notes.

### Textes à écrire (exacts, vérifiés par le chef de projet le 29/12/2026)
Ne remplacer que le passage cité ; garder le type d'apostrophe du fichier. Chemins : `R/` = `front/src/data/revision/`, `C/` = `front/content/civs/`.

| Fichier, carte ou ligne | Avant | Après |
|---|---|---|
| `R/union-europeenne.js`, `schuman` | Il préside ensuite la première assemblée européenne. | En 1958, il devient le premier président de l'Assemblée parlementaire européenne, ancêtre du Parlement européen. |
| `R/espagne-contemp.js`, `mayo` | tout le `body` | Le 2 mai 1808, Madrid, la capitale, se soulève contre les troupes françaises. Napoléon impose ensuite son frère Joseph comme roi d'Espagne : c'est le début d'une longue guerre d'indépendance. |
| `C/espagne-contemp.json`, l. 35 | En 1808, Napoléon impose son frère Joseph sur le trône d’Espagne ; le soulèvement de Madrid, le 2 mai, lance une longue guerre d’indépendance. | En 1808, Madrid se soulève le 2 mai contre les troupes françaises ; Napoléon impose son frère Joseph sur le trône, et une longue guerre d’indépendance commence. |
| `R/grece-moderne.js`, `jeux` ; `C/grece-moderne.json`, l. 317 | ouvre toujours le défilé | ouvre d'ordinaire le défilé |
| `R/grece-moderne.js`, `democratie` | Après sa chute, un référendum abolit la monarchie ; | Après sa chute, un référendum confirme la république et la fin de la monarchie ; |
| `R/grece-moderne.js`, question `effet-chute` | Un référendum écarte la monarchie | Un référendum confirme la république |
| `C/grece-moderne.json`, l. 83 | un référendum abolit la monarchie | un référendum confirme la fin de la monarchie |
| `R/iran.js`, `regime` | au Guide suprême, Ali Khamenei depuis 1989. | au Guide suprême (Ali Khamenei de 1989 à 2026). |
| `R/iran.js`, `carte` | la Perse perd ses territoires du Caucase, qui correspondent à l'Arménie et à l'Azerbaïdjan actuels. | la Perse perd ses territoires du Caucase : l'Arménie et l'Azerbaïdjan actuels, et une partie de la Géorgie. |
| `R/autriche-hongrie.js`, `empire` | Depuis le Moyen Âge, la famille des Habsbourg règne sur l'Autriche, la Bohême et la Hongrie. | La famille des Habsbourg règne sur l'Autriche depuis le Moyen Âge, sur la Bohême et la Hongrie depuis 1526. |
| `R/turquie.js`, `chypre-kurdes` | environ un Turc sur cinq selon les estimations | environ un habitant de la Turquie sur cinq selon les estimations |
| `R/viet-nam.js`, `carte` | en 1880, le Viêt Nam passe sous domination française ; | en 1880, la France ne tient que la Cochinchine, au sud ; elle domine tout le pays à partir de 1884 ; |
| `R/japon.js`, `atome` | Elles tuent plus de 200 000 personnes d'ici la fin de 1945, selon les estimations. | Elles tuent entre 150 000 et 250 000 personnes environ d'ici la fin de 1945, selon les estimations. |
| `R/singapour.js`, `sook-ching` | sont exécutés (de 25 000 à 50 000 selon les estimations). | sont exécutés. Le bilan est débattu : on l'estime souvent entre 25 000 et 50 000 morts. |
| `C/singapour.json`, l. 141 | Entre 25 000 et 50 000 civils chinois massacrés lors du Sook Ching, selon les estimations | Bilan débattu du Sook Ching : souvent estimé entre 25 000 et 50 000 civils chinois tués |
| `R/chine-contemp.js`, `carte` | prend le contrôle du Tibet en 1950. | prend le contrôle du Tibet en 1950-1951. |
| `R/indonesie.js`, `kartini` | Son anniversaire, le 21 avril, est une fête nationale. | Une journée nationale lui est consacrée, le 21 avril. |
| `R/canada.js`, `confederation` | quatre d'entre elles s'unissent dans une fédération : le Canada, | trois d'entre elles s'unissent dans une fédération de quatre provinces : le Canada, |
| `R/canada.js`, `recap` | quatre colonies britanniques forment le Canada | trois colonies britanniques s’unissent et forment le Canada |
| `R/canada.js`, `pensionnats` ; `C/canada.json`, l. 252 | 1996 | 1997 |
| `R/etats-unis.js`, `ouest`, 1848 | Victoire sur le Mexique : Californie, Texas, Nouveau-Mexique | Victoire sur le Mexique : Californie et Nouveau-Mexique |
| `R/argentine.js`, `malouines` | La junte envahit les îles Malouines, britanniques depuis 1833. | La junte envahit les îles Malouines, britanniques depuis 1833 et revendiquées par l'Argentine. |
| `R/mexique.js`, `juarez` | Indien zapotèque devenu avocat | Zapotèque devenu avocat |
| `R/kenya.js`, `turkana` | le squelette presque complet d'un jeune homme fossile vieux d'environ 1,5 million d'années | le squelette presque complet d'un jeune garçon, un humain fossile vieux d'environ 1,5 million d'années |
| `R/kenya.js`, `independance` | Daniel arap Moi impose un parti unique de 1982 à 1991. | Daniel arap Moi inscrit le parti unique dans la loi, de 1982 à 1991. |
| `R/kenya.js`, question `parti` | Quel président impose un parti unique de 1982 à 1991 ? | Quel président inscrit le parti unique dans la loi en 1982 ? |
| `R/kenya.js`, question d'ordre | Le parti unique est imposé | Le parti unique est inscrit dans la loi |
| `C/kenya.json`, l. 22 et 117 | parti unique de 1982 à 1991 | parti unique dans la loi de 1982 à 1991 |
| `C/kenya.json`, l. 35 | qui impose un parti unique (1982-1991) | qui inscrit le parti unique dans la loi (1982-1991) |
| `R/algerie.js`, `depart` ; `C/algerie.json`, l. 259 | Algériens ayant servi dans l'armée française | Algériens engagés comme auxiliaires de l'armée française |
| `R/algerie.js`, question `harkis` | Des Algériens ayant servi dans l’armée française | Des Algériens auxiliaires de l’armée française |
| `R/empire-wassoulou.js`, `est` | Après la prise de sa capitale, Bissandougou, en 1891 | Après la prise de sa capitale, Bissandougou, en 1892 |
| `R/empire-wassoulou.js`, `chronologie` ; `C/empire-wassoulou.json`, l. 58, 80 (`fin`) et 86 (`debut`) | 1891 | 1892 |
| `R/afrique-sud.js`, l. 51 et 154 (texte affiché seulement, pas l'`id`) | Isandlwana | Isandhlwana |
| `R/suede-empire.js`, l. 126 | Reine à six ans | Reine à cinq ans |
| `R/suede-empire.js`, l. 85 | Mazeppa | Mazepa |
| `C/kongo-mod.json`, l. 12 | San Salvador | São Salvador |

Sources lues : Wikipédia (en, fr). KPU interdite le 30 octobre 1969, parti unique « de fait » ; Bissandougou attaquée par Humbert en janvier 1892 (en), prise en 1892 (fr), l'expédition de 1891 visant Kankan ; monarchie grecque abolie le 1er juin 1973, confirmé par le référendum du 8 décembre 1974 ; traité de Golestan : Daghestan, Géorgie orientale, Azerbaïdjan, nord de l'Arménie ; Texas admis le 29 décembre 1845 ; dernier pensionnat fermé en 1997 (Kivalliq Hall) ; Christine reine à cinq ans ; article français intitulé « Bataille d'Isandhlwana ».

**À laisser tels quels** : `chine-contemp.json` l. 282 (l'intervention au Tibet commence bien en 1950), `iran.json` l. 23, `massacre-de-sook-ching.json` (dit déjà que le bilan est discuté), `cetshwayo.json` et `royaume-zoulou.js` (déjà « Isandhlwana »).

Après chaque salle : relire toutes les questions liées à la carte modifiée (`carte`), et signaler dans les notes celle qui ne se lirait plus ou serait soufflée.

Autres lieux repérés au cadrage (29/12/2026) :
- `grece-moderne.json` l. 83 (« un référendum abolit la monarchie ») et l. 317 (« ouvre toujours le défilé ») ;
- `chine-contemp.json` l. 282 (Tibet, 1950) ;
- `canada.json` l. 252 (« à 1996 ») ; `canada.js` l. 168, `recap` (« quatre colonies britanniques forment le Canada ») et question `naissance` ;
- `singapour.json` l. 141 et fiche `massacre-de-sook-ching` (bilan) ;
- `kenya.json` l. 22, 35 et 117, `kenya.js` question `parti` et question d'ordre (« Le parti unique est imposé ») : parti unique inscrit dans la loi de 1982 à 1991, de fait dès 1969 si la source le confirme ;
- `algerie.json` l. 259 (harkis) ;
- `empire-wassoulou.json` l. 59 (prise de Bissandougou) ;
- `kongo-mod.json` l. 12 (« San Salvador » → « São Salvador ») ;
- `iran.json` l. 23 et 129 (traité de Turkmantchaï, Khamenei).

Règles :
- « Isandhlwana » / « Isandlwana » : garder une seule forme affichée, celle de l'usage français courant à vérifier, dans `royaume-zoulou.js`, `afrique-sud.js` et `cetshwayo.json`. **Les `id` et `ref` (`isandhlwana`, `isandlwana`) ne changent pas.** Même règle pour « Mazepa ».
- Un texte corrigé garde à peu près sa longueur (+ 25 % au plus).
- Cartes au-delà de 2020 (`mexique/alena`, `bresil/lula`, `dahomey/restitution`, `ethiopie-contemp/depuis-1991`, `afrique-sud/de-klerk`, `turquie/otan`) : exactes, on n'y touche pas ; elles relèvent du 110.
- `iran/regime` : écrire « Ali Khamenei de 1989 à 2026 » (décision de l'utilisateur, 29/12/2026) : exception à la borne, car le texte actuel est devenu faux. La fiche `iran.json` (« en fonction en 2020 ») reste exacte : ne pas la changer pour ce point.
- Hors périmètre : autres salles, code. Un même fait vu dans un autre fichier est signalé dans les notes.

## Critères d'acceptation
- [x] Chaque point du Contexte et de la liste ci-dessus est corrigé, ou laissé avec une raison écrite dans les notes.
- [x] `grep` sur `front/content` et `front/src/data/revision` : plus aucune occurrence de « première assemblée européenne », « ouvre toujours le défilé », « un Turc sur cinq », « jeune homme fossile », « Indien zapotèque », « Reine à six ans », « San Salvador », « Mazeppa ».
- [x] Aucun `id` ni `ref` changé ; chaque question liée à une carte modifiée garde sa réponse lisible sur cette carte.
- [x] `npm run data` → 0 erreur, 0 alerte ; `npm run biais` : 0 question signalée.
- [x] Relecture factuelle séparée du testeur (Opus) : 0 erreur.
- [x] `npm test` vert.

## Journal de relais
Dernier moteur : agy-neon | Heure : 13:59 | En cours : terminé
- [x] Étape 1 : lot 108e1 (`union-europeenne`, `espagne-contemp`, `grece-moderne` et sa fiche)
- [x] Étape 2 : lot 108e2 (`iran` et sa fiche, `autriche-hongrie`, `turquie`)
- [x] Étape 3 : lot 108e3 (`viet-nam`, `japon`, `singapour`, `chine-contemp`, `indonesie`, fiches comprises)
- [x] Étape 4 : lot 108e4 (`canada` et sa fiche, `etats-unis`, `argentine`, `mexique`)
- [x] Étape 5 : lot 108e5 (`kenya`, `algerie`, `empire-wassoulou`, fiches comprises)
- [x] Étape 6 : orthographes et Temps modernes (`royaume-zoulou`, `afrique-sud`, `cetshwayo`, `suede-empire`, `kongo-mod`)
- [x] Étape 7 : Notes du développeur, `npm --prefix front run data` (0 erreur, 0 alerte), `npm test`, statut `review`. Seules ces deux commandes sont autorisées, telles quelles, depuis la racine ; toute autre commande (`node`, `grep`, `git`…) arrête le relais : `biais` et les `grep` seront lancés par le chef de projet.
- [x] Étape 8 : `front/content/conflicts.json`, l. 296 : `"lieu": "Isandlwana"` → `"lieu": "Isandhlwana"` (ce seul mot).
- [x] Étape 9 : `front/src/data/revision/viet-nam.js`, carte `carte` : « ; en 1960, il est en réalité coupé en deux » → « ; en 1960, le Viêt Nam est en réalité coupé en deux ». Puis statut `review`. Ne lancer aucune commande : le chef de projet lance les tests.
- [x] Étape 10 (après revue) : `front/content/people/christine-de-suede.json`, `description` : « reine à 6 ans » → « reine à 5 ans ».
- [x] Étape 11 (après revue) : `front/src/data/revision/japon.js`, carte `atome` : « entre 150 000 et 250 000 personnes environ » → « entre 110 000 et 210 000 personnes environ ».
- [x] Étape 12 (après revue) : `front/src/data/revision/empire-wassoulou.js`. Carte `est` : « Après la prise de sa capitale, Bissandougou, en 1892, Samory déplace tout son empire » → « Les Français attaquent sa capitale, Bissandougou, dès 1891 et l'occupent en 1892. Samory déplace alors tout son empire ». Carte `chronologie`, 1892 : « Prise de Bissandougou » → « Occupation durable de Bissandougou ».
- [x] Étape 13 (après revue) : `front/content/civs/empire-wassoulou.json`, `datesCles` 1892 : `evenement` « Prise de Bissandougou » → « Occupation de Bissandougou » ; `info` → « Déjà prise en 1891, la capitale est occupée durablement par les Français ; Samory se replie vers l’est. »
- [x] Étape 14 (après revue) : `front/src/data/revision/viet-nam.js`, carte `carte`, `caption` → « Compare : en 1880, la France ne tient que la Cochinchine, au sud ; elle domine tout le pays dès 1884. En 1960, le Viêt Nam est coupé en deux au 17e parallèle. » Puis statut `review`. Ne lancer aucune commande.
- [x] Étape 15 (après revue ; fichier ajouté avec l'accord de l'utilisateur, 29/12/2026, comme `conflicts.json`) : `front/content/wars/guerres-napoleoniennes.json`, l. 271 : « En 1808, Napoléon fait abdiquer les rois d’Espagne et donne la couronne à son frère Joseph. Le 2 mai, Madrid se soulève : c’est le début d’une longue guerre, où » → « Le 2 mai 1808, Madrid se soulève. Napoléon fait abdiquer les rois d’Espagne et donne la couronne à son frère Joseph : c’est le début d’une longue guerre, où ». Rien d'autre. Puis statut `review`. Ne lancer aucune commande.

## Notes du développeur
- **Moteur** : `agy-neon` (Gemini Neon High) a réalisé toutes les étapes 1 à 9 (étapes 1 à 7 lors du premier passage, étapes 8 et 9 lors de la reprise des retouches).
- **Avant / après chiffré** : 214 chapitres, 2 978 cartes, 3 893 questions (3 893 reliées à une carte, 0 hors cartes) — aucun ajout ni suppression de carte, de question ou d'`id`/`ref` ; 29 fichiers de contenu corrigés (19 chapitres de révision, 10 fichiers sous `front/content/`), 5 fichiers du ticket vérifiés et laissés intacts selon la spec.
- **Fichiers modifiés (29)** :
  - Lot 108e1 : `front/src/data/revision/union-europeenne.js` (`schuman`), `front/src/data/revision/espagne-contemp.js` (`mayo`), `front/content/civs/espagne-contemp.json` (`essentiel[0]`), `front/src/data/revision/grece-moderne.js` (`democratie`, `jeux`, question `effet-chute`), `front/content/civs/grece-moderne.json` (`datesCles` 1974, `heritage[0]`).
  - Lot 108e2 : `front/src/data/revision/iran.js` (`carte`, `regime`), `front/src/data/revision/autriche-hongrie.js` (`empire`), `front/src/data/revision/turquie.js` (`chypre-kurdes`).
  - Lot 108e3 : `front/src/data/revision/viet-nam.js` (`carte`), `front/src/data/revision/japon.js` (`atome`), `front/src/data/revision/singapour.js` (`sook-ching`), `front/content/civs/singapour.json` (`guerres[0].morts`), `front/src/data/revision/chine-contemp.js` (`carte`), `front/src/data/revision/indonesie.js` (`kartini`).
  - Lot 108e4 : `front/src/data/revision/canada.js` (`confederation`, `pensionnats`, `recap`), `front/content/civs/canada.json` (`societe`), `front/src/data/revision/etats-unis.js` (`ouest` 1848), `front/src/data/revision/argentine.js` (`malouines`), `front/src/data/revision/mexique.js` (`juarez`).
  - Lot 108e5 : `front/src/data/revision/kenya.js` (`independance`, `turkana`, questions `parti` et `ordre`), `front/content/civs/kenya.json` (`reperes.regimes.precision`, `essentiel[3]`, `regimes[2].note`), `front/src/data/revision/algerie.js` (`depart`, question `harkis`), `front/content/civs/algerie.json` (`guerres[1].consequences`), `front/src/data/revision/empire-wassoulou.js` (`est`, `chronologie`), `front/content/civs/empire-wassoulou.json` (`datesCles` 1892, `periodes[1].fin`, `periodes[2].debut`).
  - Orthographes et Temps modernes : `front/src/data/revision/afrique-sud.js` (`or` 1879 et `explanation` de la question `isandlwana`, `id` inchangé), `front/src/data/revision/suede-empire.js` (`poltava` Mazepa, `christine` cinq ans), `front/content/civs/kongo-mod.json` (`capitale` São Salvador).
  - Retouches (étapes 8 et 9) : `front/content/conflicts.json` (l. 296, `"lieu": "Isandhlwana"` pour `"Guerre Anglo-Zouloue"`), `front/src/data/revision/viet-nam.js` (carte `carte`, « le Viêt Nam » au lieu de « il » pour lever l'ambiguïté).
- **Fichiers du ticket vérifiés et laissés tels quels (5)** :
  - `front/content/civs/iran.json` (l. 23 « une grande partie du Caucase » et l. 129 « en fonction en 2020 » exactes selon la spec).
  - `front/content/events/massacre-de-sook-ching.json` (indique déjà que le nombre de victimes est discuté).
  - `front/content/civs/chine-contemp.json` (l. 282 : l'intervention au Tibet commence bien en 1950).
  - `front/src/data/revision/royaume-zoulou.js` et `front/content/people/cetshwayo.json` (utilisent déjà « Isandhlwana » partout).
- **Cartes au-delà de 2020 laissées intactes** : `turquie/otan`, `mexique/alena`, `afrique-sud/de-klerk` (ainsi que `bresil/lula`, `dahomey/restitution`, `ethiopie-contemp/depuis-1991`, hors périmètre) — relèvent du ticket 110.
- **Relecture des questions liées** : toutes les questions reliées aux cartes modifiées ont été relues (y compris `grece-moderne/effet-chute`, `kenya/parti` et `ordre`, `algerie/harkis`, `afrique-sud/isandlwana`) ; aucune réponse devenue illisible ni soufflée, aucun `id` ni `ref` modifié.
- **Sources** : textes exacts et sources vérifiés par le chef de projet dans la spec (Wikipédia fr/en : CECA/Assemblée parlementaire européenne 1958, Dos de Mayo 1808, référendum grec 1974, traité de Golestan, admission du Texas 1845, Kivalliq Hall 1997, KPU 1969 / parti unique légal 1982-1991, prise de Bissandougou 1892, Christine de Suède reine à 5 ans, bataille d'Isandhlwana).
- **Commandes lancées (depuis la racine)** :
  - Après étape 7 : `npm run data` → succès (code 0), 0 erreur, 0 alerte : 5 époques, 214 civilisations, 811 fiches liées, 5 dossiers de guerre ; 214 chapitres, 2 978 cartes, 3 893 questions (0 hors cartes) + 2 104 générées ; 100 tests Aventure réussis.
  - Après étape 7 : `npm test` → succès (code 0) : `eslint` 0 erreur (19 warnings préexistants hors fichiers du ticket), `npm run data` vert, `vite build` vert (5,03 s), Playwright e2e 6/6 passés (19,1 s).
  - Après étapes 8 et 9 : aucune commande lancée conformément à la consigne explicite de l'étape 9 (« Ne lancer aucune commande : le chef de projet lance les tests ») ; `npm run data` et `npm test` sont à relancer par le chef de projet.
- **Points d'attention / vérifications restantes (hors commandes autorisées en relais)** :
  - `front/content/people/christine-de-suede.json` est mentionné dans le Contexte (Reports du 126), mais absent du champ `fichiers` et du tableau des textes à écrire : non lu ni modifié ; à vérifier par Claude Code.
  - Critères laissés non cochés à vérifier par Claude Code / testeur : `grep` global sur `front/content` et `front/src/data/revision` pour les 8 expressions listées ; `npm run biais` (non autorisé en relais) ; relance de `npm run data` et `npm test` après les retouches 8 et 9 ; vérification `git diff` sur les `id`/`ref` ; relecture factuelle séparée par le testeur (Opus).

**Contrôle du chef de projet** : 41 remplacements du tableau comparés par script (texte d'arrivée présent, texte de départ absent) ; `grep` des 8 expressions et de « Isandlwana » : 0 occurrence affichée ; étapes 8 et 9 (`conflicts.json`, légende du Viêt Nam) par `agy-neon` ; lint, `validate`, build et 6 e2e → code 0 ; `biais` : 0 question signalée.

### Corrections (après revue, étapes 10 à 14)
- **Moteur** : `agy-neon` (Gemini Neon High) a réalisé les étapes 10 à 14.
- **Avant / après chiffré** : 30 fichiers de contenu modifiés au total sur le ticket (+1 nouveau fichier : `front/content/people/christine-de-suede.json`, et 4 fichiers retouchés) ; 214 chapitres, 2 978 cartes, 3 893 questions — aucun `id` ni `ref` modifié, aucun ajout ni suppression de carte ou de question.
- **Fichiers touchés (5)** :
  - Étape 10 : `front/content/people/christine-de-suede.json` (`description` : « reine à 6 ans » → « reine à 5 ans »).
  - Étape 11 : `front/src/data/revision/japon.js` (carte `atome` : « entre 150 000 et 250 000 personnes environ » → « entre 110 000 et 210 000 personnes environ », accordé avec `events/bombardements-d-hiroshima-et-nagasaki.json`).
  - Étape 12 : `front/src/data/revision/empire-wassoulou.js` (carte `est` : attaque dès 1891 et occupation en 1892 de Bissandougou ; carte `chronologie`, 1892 : « Occupation durable de Bissandougou »).
  - Étape 13 : `front/content/civs/empire-wassoulou.json` (`datesCles` 1892 : `evenement` « Occupation de Bissandougou » et `info` précisant la prise dès 1891 puis l'occupation durable).
  - Étape 14 : `front/src/data/revision/viet-nam.js` (carte `carte`, `caption` raccourcie : « Compare : en 1880, la France ne tient que la Cochinchine, au sud ; elle domine tout le pays dès 1884. En 1960, le Viêt Nam est coupé en deux au 17e parallèle. »).
- **Relecture des questions liées** : questions de `japon.js` (`hiroshima`, `ordre`) et d'`empire-wassoulou.js` (`capitale`, `est`, `raison-est`, `kong`, `capture`, `ordre`) relues — toutes restent lisibles sur les cartes modifiées et sans ambiguïté (y compris `raison-est`) ; aucune question liée à `viet-nam.js` carte `carte`.
- **Commandes lancées** : aucune commande lancée après les étapes 10 à 14, conformément à la consigne explicite de l'étape 14 (« Ne lancer aucune commande ») ; `npm run data`, `npm test` et `npm run biais` sont à relancer par le chef de projet.
- **Points d'attention** : le point bloquant n° 3 des Notes du testeur (`front/content/wars/guerres-napoleoniennes.json`, l. 271) ne figure ni dans le champ `fichiers` du ticket ni dans les étapes 10 à 14 du Journal de relais — non lu et non modifié, à traiter par le chef de projet si nécessaire. Les critères « Relecture factuelle séparée du testeur » et « `npm test` vert » restent non cochés.

### Correction (après revue, étape 15)
- **Moteur** : `agy-neon` (Gemini Neon High) a réalisé l'étape 15.
- **Avant / après chiffré** : 31 fichiers de contenu modifiés au total sur le ticket (+1 : `front/content/wars/guerres-napoleoniennes.json`) ; aucun `id` ni `ref` modifié, aucun ajout ni suppression de carte ou de question.
- **Fichier touché (1)** : `front/content/wars/guerres-napoleoniennes.json` (l. 271, chapitre `espagne`, champ `texte` : ordre chronologique corrigé — soulèvement de Madrid le 2 mai 1808, puis abdication des rois d'Espagne et couronne donnée à Joseph Bonaparte, conformément au point bloquant n° 3 du testeur).
- **Commandes lancées** : aucune commande lancée conformément à la consigne explicite de l'étape 15 (« Ne lancer aucune commande ») ; `npm run data`, `npm test` et `npm run biais` sont à relancer par le chef de projet.
- **Points d'attention** : les critères « Relecture factuelle séparée du testeur » et « `npm test` vert » restent non cochés (à vérifier par le chef de projet et le testeur).

**Après la 1re revue** : étapes 10 à 15 par `agy-neon`, diff relu par le chef de projet ; lint, `validate` (100 tests unitaires), build et 6 e2e → code 0 ; `biais` : 0 question signalée. Texte de la carte `est` (Wassoulou) reformulé par le chef de projet à partir de la proposition du testeur. `conflicts.json` et `guerres-napoleoniennes.json` ajoutés au périmètre avec l'accord de l'utilisateur.

## Notes du testeur

### Verdict du 2026-12-29 : RENVOYÉ
- Tests : `npm test` → code 0 : lint 0 erreur (19 avertissements), 100 tests Aventure, build, 6 e2e sur 6 (17,7 s). `npm run biais`, lancé ensuite → 3 893 questions, 0 `nettementPlusLongue`, 0 `reponseDansEnonce`, 0 `leurreSuspect`.
- Critères :
  - Chaque point du Contexte corrigé ou laissé avec une raison ❌ : `people/christine-de-suede.json` (nommé dans « Reports du 126 ») dit encore « reine à 6 ans ».
  - `grep` des 8 expressions ✅ : 0 occurrence ; « Isandlwana » ne reste que dans un `id`.
  - Aucun `id` ni `ref` changé ✅ : `id`, `ref`, `carte`, `type`, `answer` comparés par script entre `main` et la branche, 19 chapitres identiques ; aucun `id` ni `ref` dans le diff des fiches. Questions liées aux cartes modifiées relues : une seule bonne réponse, lisible sur la carte, non soufflée.
  - `npm run data` et `biais` ✅ (compilation et validateurs passés dans `npm test`).
  - Relecture factuelle à 0 erreur ❌ : voir les corrections.
  - `npm test` vert ✅
- Diff : conforme (29 fichiers de contenu, tous dans `fichiers`, plus le ticket). Aucun `.env`, aucun test ni validateur touché.
- Relecture factuelle : toutes les lignes modifiées relues ; 3 contradictions avec un autre texte du jeu, 1 formulation à nuancer.
- Corrections demandées (bloquantes) :
  1. `front/content/people/christine-de-suede.json`, `description` (fichier à ajouter à `fichiers`) — contredit la carte « Reine à cinq ans » — « reine à 6 ans » → « reine à 5 ans ».
  2. `front/src/data/revision/japon.js`, carte `atome` — « entre 150 000 et 250 000 » contredit la fiche `events/bombardements-d-hiroshima-et-nagasaki.json` (« Environ 110 000 à 210 000 »). Les deux fourchettes existent (Wikipédia en : 150 000 à 246 000 ; A. Wellerstein, Bulletin of the Atomic Scientists, 2020 : 110 000 à 210 000), mais le jeu doit n'en donner qu'une. Proposé : « Elles tuent entre 110 000 et 210 000 personnes environ d'ici la fin de 1945, selon les estimations. »
  3. `front/content/wars/guerres-napoleoniennes.json`, l. 271 (fichier à ajouter à `fichiers`) — le texte met Joseph sur le trône avant le 2 mai, à l'inverse de la carte et de la fiche corrigées, et de sa propre frise (2 mai, puis juin 1808). Remplacer « En 1808, Napoléon fait abdiquer les rois d’Espagne et donne la couronne à son frère Joseph. Le 2 mai, Madrid se soulève : c’est le début d’une longue guerre, où » par « Le 2 mai 1808, Madrid se soulève. Napoléon fait abdiquer les rois d’Espagne et donne la couronne à son frère Joseph : c’est le début d’une longue guerre, où ».
  4. Bissandougou — 1892 est la bonne date pour l'occupation durable, donc pour les bornes de période (à garder). Mais la ville est déjà prise par Archinard en avril 1891 : « prise en 1892 » seul laisse croire à une première prise. Les sources se contredisent sur qui l'a brûlée (Archinard en 1891, ou Samory en 1892) : ne pas en parler.
     - `front/src/data/revision/empire-wassoulou.js`, `est` : « Après la prise de sa capitale, Bissandougou, en 1892, Samory » → « Après la prise de sa capitale, Bissandougou, attaquée dès 1891 et occupée en 1892, Samory ».
     - même fichier, `chronologie`, 1892 : « Prise de Bissandougou » → « Occupation durable de Bissandougou ».
     - `front/content/civs/empire-wassoulou.json`, `datesCles` 1892 : `evenement` → « Occupation de Bissandougou » ; `info` → « Déjà prise en 1891, la capitale est occupée durablement par les Français ; Samory se replie vers l’est. »
- Conseillé (non bloquant) :
  - `wars/seconde-guerre-mondiale.json`, l. 624 : « plus de 100 000 personnes sur le coup » s'accorde mal avec un bas de fourchette de 110 000 à la fin de 1945 ; à revoir dans un autre ticket.
  - `viet-nam.js`, légende `carte` : + 41 % (règle : + 25 % au plus), texte dicté par la spec. Plus court : « Compare : en 1880, la France ne tient que la Cochinchine, au sud ; elle domine tout le pays dès 1884. En 1960, il est coupé en deux au 17e parallèle. »
- Vérifié avec une source (Wikipédia fr, en ou de, lues le 29/12/2026) : Schuman, premier président de l'Assemblée de 1958 à 1960 ; Joseph roi après le 2 mai ; Khamenei, Guide de 1989 à sa mort le 28 février 2026 ; traités de 1813 et 1828 (Arménie, Azerbaïdjan, Géorgie orientale, Daghestan : « une partie de la Géorgie » est juste) ; Sook Ching, 25 000 à 50 000 pour Singapour, bilan contesté ; harkis, auxiliaires de l'armée française ; trois colonies, quatre provinces ; dernier pensionnat financé par l'État fédéral fermé en 1997 ; monarchie grecque abolie le 1er juin 1973, confirmé le 8 décembre 1974 ; Kurdes, 15 à 25 % ; Cochinchine, 1862 ; Tibet, octobre 1950 à octobre 1951 ; journée de Kartini, 21 avril ; KANU, parti unique de fait en 1969, légal de juin 1982 à décembre 1991 ; garçon de Turkana, 1984, 1,5 à 1,6 million d'années ; Christine, reine à cinq ans ; Texas, 29 décembre 1845 ; Grèce en tête du défilé par tradition. Bissandougou : prise en avril 1891 (fr « Bissandougou », en « Samori Ture » et « Bissandugu »), occupée par Humbert le 12 janvier 1892 (de « Bissandougou »), « juin 1892 » dans fr « Samory Touré ».
- De mémoire seulement : Bohême et Hongrie aux Habsbourg depuis 1526 ; protectorat sur l'Annam et le Tonkin en 1884 ; Malouines revendiquées par l'Argentine ; Juárez zapotèque ; graphies « Mazepa », « São Salvador » et « Isandhlwana » (cohérentes dans tout le jeu). Aucun doute sur ces points.

### Verdict du 2026-12-29 (2e revue, commit 5d904f0) : VALIDÉ
- Tests : `npm test` → code 0 : lint 0 erreur (19 avertissements), contenu et chapitres valides, 100 tests Aventure, build, 6 e2e sur 6 (13,4 s). `npm run biais`, lancé ensuite → 3 893 questions, 0 `nettementPlusLongue`, 0 `reponseDansEnonce`, 0 `leurreSuspect`.
- Critères : les 6 sont vérifiés ✅
  - Points du Contexte : Christine est « reine à 5 ans » dans la fiche comme dans la carte.
  - `grep` : 0 occurrence des 8 expressions, ni de « Prise de Bissandougou » ni de « 150 000 et 250 000 ».
  - `id`, `ref`, `carte`, `type`, `answer` identiques à `main` dans les 20 chapitres modifiés (la 1re revue écrivait 19 par erreur) ; aucun `id` ni `ref` dans le diff des fiches.
- Diff : depuis 660ac68, 6 fichiers de contenu, 8 lignes, toutes attendues ; tous les fichiers du ticket sont dans `fichiers`.
- Relecture factuelle : 8 lignes relues, 0 erreur.
  - Wassoulou : attaque dès 1891, occupation en 1892, conforme aux sources de la 1re revue ; carte, frise et fiche concordent. `raison-est` et `capitale` gardent une seule bonne réponse, lisible sur la carte `est`.
  - Japon : même fourchette que la fiche de l'événement (110 000 à 210 000).
  - Guerres napoléoniennes : le texte suit sa frise (2 mai, puis juin 1808), la carte `mayo` et la fiche de l'Espagne ; les 2 questions du dossier sur l'Espagne restent justes.
  - Viêt Nam : légende raccourcie, exacte ; aucune question liée.
- Réserve : aucune. `wars/seconde-guerre-mondiale.json` (« plus de 100 000 personnes sur le coup ») n'est pas modifié ici et relève d'un ticket à part.
