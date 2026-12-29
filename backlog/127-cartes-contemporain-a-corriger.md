---
id: 127
titre: Cartes et fiches du Contemporain à corriger (signalées pendant le 108e)
statut: ready
executant: redacteur
complexite: standard
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/union-europeenne.js, front/src/data/revision/espagne-contemp.js, front/src/data/revision/grece-moderne.js, front/src/data/revision/iran.js, front/src/data/revision/autriche-hongrie.js, front/src/data/revision/turquie.js, front/src/data/revision/viet-nam.js, front/src/data/revision/japon.js, front/src/data/revision/singapour.js, front/src/data/revision/chine-contemp.js, front/src/data/revision/indonesie.js, front/src/data/revision/canada.js, front/src/data/revision/etats-unis.js, front/src/data/revision/argentine.js, front/src/data/revision/mexique.js, front/src/data/revision/kenya.js, front/src/data/revision/algerie.js, front/src/data/revision/empire-wassoulou.js, front/src/data/revision/royaume-zoulou.js, front/src/data/revision/afrique-sud.js, front/src/data/revision/suede-empire.js, front/content/civs/grece-moderne.json, front/content/civs/iran.json, front/content/civs/chine-contemp.json, front/content/civs/canada.json, front/content/civs/singapour.json, front/content/civs/kenya.json, front/content/civs/algerie.json, front/content/civs/empire-wassoulou.json, front/content/civs/kongo-mod.json, front/content/people/cetshwayo.json, front/content/events/massacre-de-sook-ching.json]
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
- [ ] Chaque point du Contexte et de la liste ci-dessus est corrigé, ou laissé avec une raison écrite dans les notes (tableau : point, fichier, avant, après, source).
- [ ] `grep` sur `front/content` et `front/src/data/revision` : plus aucune occurrence de « première assemblée européenne », « ouvre toujours le défilé », « un Turc sur cinq », « jeune homme fossile », « Indien zapotèque », « Reine à six ans », « San Salvador », « Mazeppa ».
- [ ] Aucun `id` ni `ref` changé ; chaque question liée à une carte modifiée garde sa réponse lisible sur cette carte.
- [ ] `npm run data` → 0 erreur, 0 alerte ; `npm run biais` : 0 question signalée.
- [ ] Relecture factuelle séparée du testeur (Opus) : 0 erreur.
- [ ] `npm test` vert.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : lot 108e1 (`union-europeenne`, `espagne-contemp`, `grece-moderne` et sa fiche)
- [ ] Étape 2 : lot 108e2 (`iran` et sa fiche, `autriche-hongrie`, `turquie`)
- [ ] Étape 3 : lot 108e3 (`viet-nam`, `japon`, `singapour`, `chine-contemp`, `indonesie`, fiches comprises)
- [ ] Étape 4 : lot 108e4 (`canada` et sa fiche, `etats-unis`, `argentine`, `mexique`)
- [ ] Étape 5 : lot 108e5 (`kenya`, `algerie`, `empire-wassoulou`, fiches comprises)
- [ ] Étape 6 : orthographes et Temps modernes (`royaume-zoulou`, `afrique-sud`, `cetshwayo`, `suede-empire`, `kongo-mod`)
- [ ] Étape 7 : Notes du développeur, `npm run data` (0 erreur, 0 alerte), `npm test`, statut `review`

## Notes du développeur

## Notes du testeur
