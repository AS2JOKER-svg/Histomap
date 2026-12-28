---
id: 126
titre: Cartes et fiches des Temps modernes à corriger (signalées pendant le 108d)
statut: done
executant: redacteur
complexite: standard
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/nouvelle-espagne.js, front/content/civs/nouvelle-espagne.json, front/src/data/revision/kongo-mod.js, front/src/data/revision/royaume-merina.js, front/src/data/revision/hetmanat-cosaque.js, front/src/data/revision/suede-empire.js, front/src/data/revision/empire-durrani.js, front/src/data/revision/songhai-mod.js, front/src/data/revision/azteque.js, front/src/data/revision/ottomans.js, front/src/data/revision/espagne.js, front/src/data/revision/joseon.js, front/src/data/revision/bresil-colonial.js, front/content/civs/chavin.json, front/src/data/revision/chavin.js, front/content/civs/hetmanat-cosaque.json, front/content/civs/empire-durrani.json, front/content/civs/songhai-mod.json, front/content/civs/royaume-merina.json, front/content/civs/kongo-mod.json, front/content/civs/suede-empire.json, front/content/civs/ottomans.json, front/content/people/charles-xii.json, front/content/events/soulevement-de-khmelnytsky.json]
---
## Contexte
Erreurs et formulations trop affirmatives vues par les rédacteurs et les testeurs des lots 108d et du 123 (sprint 008), non corrigées car les cartes étaient hors périmètre. Une partie est signalée de mémoire : à vérifier avec une source avant de corriger. Détails et raisons : notes des tickets 108d1 à 108d4 et 123.

**Vraies erreurs selon le testeur, à corriger en premier**
- `nouvelle-espagne`, carte `independance` : l'Espagne ne reconnaît l'indépendance du Mexique qu'en 1836. Texte proposé : « Après onze ans de guerre, le Mexique devient indépendant en 1821 ; l'Espagne ne le reconnaît qu'en 1836. » Vérifier aussi la fiche (traité de Córdoba).
- `nouvelle-espagne`, carte `imprimerie` et fiche (`sciences`) : université fondée en 1551, ouverte en 1553.
- `kongo-mod`, carte `christianisme` : « baptême du premier roi du Kongo » → « premier baptême d'un roi du Kongo ».
- `royaume-merina`, carte `reines` : Radama II (1861-1863) est oublié ; les trois reines se succèdent après 1863.
- `hetmanat-cosaque`, carte `soulevement` : alliance de Crimée « jusqu'en 1651 » → « par moments » (elle combat encore en 1652, rupture en 1654).
- `suede-empire`, carte `charles12` : « Roi à 15 ans » → « Roi à 14 ans » (avril 1697).

**À préciser**
- `empire-durrani`, carte `chronologie`, 1799 : « Les Sikhs prennent Lahore » → « Ranjit Singh prend Lahore » (des Sikhs la prennent dès 1765).
- `songhai-mod`, carte `sankore` : Léon l'Africain visite Tombouctou vers 1510, son livre date de 1526.
- `kongo-mod`, carte `ambassade` : départ vers 1604, arrivée à Rome en 1608.
- `azteque`, carte `tenochtitlan` : « Plus que Paris ou Séville » → « Bien plus que Séville ».
- `azteque`, carte `epidemie` : « Plus que les chevaux et les armes à feu… » trop affirmatif.
- `ottomans`, carte `selim` : titre de calife dès Selim Ier, « selon la tradition ».
- `espagne`, carte `siecle-or` : phrase qui laisse croire que Les Ménines peuvent être du Greco.
- `chavin`, fiche (date clé −200) et cartes : date approximative ; apogée « vers −500 » et déclin « entre 500 et 200 av. J.-C. » se touchent.
- `joseon`, carte `carte` : date des frontières (simple remarque).
- `bresil-colonial`, question `ordre` : ajouter `cabral` au champ `carte`.

**Vérifié par le chef de projet le 28/12/2026** (Wikipédia en anglais, API) : Charles XII, né le 17 juin 1682, monte sur le trône en avril 1697 (14 ans), déclaré majeur en novembre (15 ans) ; Radama II règne d'août 1861 à mai 1863 ; Lahore est tenue par trois chefs sikhs depuis 1765 quand Ranjit Singh la prend en 1799 ; le traité de Córdoba est rejeté par Madrid en février 1822 ; livre de Léon l'Africain daté de 1526, imprimé en 1550 ; la cession du califat à Selim est une « tradition postérieure ». Restent à vérifier par l'exécutant : l'alliance de Crimée après 1651, l'ambassade du Kongo (1604-1608), l'université de Mexico (1551, 1553), la reconnaissance de 1836.

## Spec
Corriger **partout où le fait apparaît** (carte, fiche, fiche liée, question, explication, `recap`), sans contradiction entre eux. Lieux déjà repérés en plus des cartes citées ci-dessus :
- `nouvelle-espagne.json` : date clé 1821 (« Par le traité de Córdoba, l'Espagne reconnaît… ») et `sciences` (université). Écrire par exemple : « Le traité de Córdoba, signé par le représentant de l'Espagne, prévoit l'indépendance ; Madrid le rejette et ne reconnaît le Mexique qu'en 1836. »
- `people/charles-xii.json` : « Roi de Suède à 15 ans » → 14 ans.
- `hetmanat-cosaque.json` : allié « Khanat de Crimée (jusqu'en 1651) » → « (par moments) » ; garder la défaite de 1651 (abandon des Tatars à Berestetchko). `events/soulevement-de-khmelnytsky.json` : à accorder si besoin.
- `empire-durrani.json` : « Lahore aux Sikhs » et « Les Sikhs prennent Lahore » → Ranjit Singh ; la question `sikhs` demande ce nom : la carte `chronologie` peut le citer, mais aucun énoncé ni élément d'ordre du chapitre ne doit le souffler.
- `songhai-mod` : la carte garde la visite « vers 1510 » et date le livre de 1526 ; la fiche (`quotidien`) reste compatible.
- `royaume-merina` : la carte `reines` cite le court règne de Radama II (1861-1863), puis trois reines ; la fiche (« quatre reines » avec Ranavalona Ire) est juste.
- `ottomans/selim` : titre « Selim Ier, calife » et texte. La fiche dit déjà que la transmission du titre en 1517 est jugée douteuse et que les sultans se présentent comme califes surtout à partir du XVIIIe siècle : accorder la carte à la fiche, puis vérifier que les questions `selim` et `calife` restent justes et lisibles sur la carte.
- `kongo-mod/christianisme` : « premier baptême d'un roi du Kongo » (Nzinga a Nkuwu, 1491) ; `ambassade` : départ vers 1604, arrivée à Rome en janvier 1608, mort peu après.
- `azteque/epidemie` : par exemple « Avec les combats et le siège, les maladies venues d'Europe ravagent les Aztèques. » `azteque/tenochtitlan` : « Bien plus que Séville à la même époque ! » ; vérifier la question `taille`.
- `espagne/siecle-or` : attribuer Les Ménines (1656) à Velázquez seul.
- `chavin` : fiche et cartes d'accord entre elles : apogée « vers −500 », puis déclin progressif, fin « vers −200 (date approximative) » ; ne pas trancher la chronologie discutée.
- `joseon/carte` : ne rien changer si aucune source ne contredit le texte ; le noter.
- `bresil-colonial/ordre` : `carte: ['cabral', 'chronologie']`.
Un point invérifiable n'est pas corrigé : il est noté. Textes courts, au plus la longueur d'aujourd'hui + 25 %. Client générique pour les sources, aucun texte copié. Aucun `id` renommé, ajouté ni supprimé.
Hors périmètre : autres salles, autres questions, code. Un même fait vu dans un autre fichier est signalé dans les notes.

## Critères d'acceptation
- [x] Chaque point du Contexte est corrigé, ou noté avec la raison de ne pas le faire ; source ou « de mémoire » indiquée pour chacun.
- [x] `grep` cités dans les notes : plus de « Roi à 15 ans », « Roi de Suède à 15 ans », « jusqu'en 1651 » (apostrophe droite ou courbe), « baptême du premier roi », « l'Espagne reconnaît en 1821 », « Les Sikhs prennent Lahore », « Plus que Paris » dans `front/content` et `front/src/data/revision`.
- [x] Questions rattachées aux cartes modifiées relues : réponse toujours lisible sur la carte, une seule bonne réponse, aucune réponse soufflée.
- [x] Aucun `id` renommé, ajouté ni supprimé (script de comparaison avec `main` cité).
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [x] Relecture factuelle séparée du testeur (Opus) : 0 erreur, aucune contradiction entre fiche et carte.

## Journal de relais
Dernier moteur : agy-neon | Heure : 23:16 | En cours : terminé (statut review)
- [x] Étape 1 : `nouvelle-espagne` (chapitre et fiche)
- [x] Étape 2 : `kongo-mod`, `royaume-merina`
- [x] Étape 3 : `hetmanat-cosaque` (chapitre, fiche, événement), `suede-empire` et `people/charles-xii.json`
- [x] Étape 4 : `empire-durrani` (chapitre et fiche), `songhai-mod`, `ottomans`
- [x] Étape 5 : `azteque`, `espagne`, `bresil-colonial`, `joseon`
- [x] Étape 6 : `chavin` (chapitre et fiche)
- [x] Étape 7 : relecture des questions rattachées, comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
### Relais
- **agy-neon** : étapes 1 à 7 réalisées en entier.

### Fichiers modifiés (18 fichiers de contenu + le ticket)
- `front/src/data/revision/nouvelle-espagne.js` : cartes `independance` (indépendance 1821, reconnaissance espagnole en 1836) et `imprimerie` (université fondée en 1551, ouverte en 1553).
- `front/content/civs/nouvelle-espagne.json` : date clé 1821 (traité de Córdoba rejeté par Madrid, reconnaissance en 1836), `sciences` (université fondée en 1551, ouverte en 1553), note sur le vice-roi Luis de Velasco (« fonde » → « inaugure l’université de Mexico »).
- `front/src/data/revision/kongo-mod.js` : cartes `christianisme` (« premier baptême d’un roi du Kongo ») et `ambassade` (envoyé vers 1604, arrivée auprès du pape en janvier 1608, mort à Rome peu après).
- `front/src/data/revision/royaume-merina.js` : carte `reines` (ajout du court règne de Radama II, 1861-1863, avant les trois reines).
- `front/src/data/revision/hetmanat-cosaque.js` : carte `soulevement` (`Khanat de Crimée (par moments)`).
- `front/content/civs/hetmanat-cosaque.json` : guerre `Soulèvement de Khmelnytsky` (`Khanat de Crimée (par moments)`) ; date clé 1651 (Berestetchko) conservée.
- `front/content/events/soulevement-de-khmelnytsky.json` : `description` accordée (« par moments » au lieu de « au début »).
- `front/src/data/revision/suede-empire.js` : carte `charles12` (« Roi à 14 ans »).
- `front/content/people/charles-xii.json` : `description` (« Roi de Suède à 14 ans »).
- `front/src/data/revision/empire-durrani.js` : carte `chronologie` (1799 : `Ranjit Singh prend Lahore`).
- `front/content/civs/empire-durrani.json` : `datesCles` (1799) et `periodes` (1799) → `Ranjit Singh prend Lahore`.
- `front/src/data/revision/songhai-mod.js` : carte `sankore` (visite vers 1510, livre de 1526).
- `front/src/data/revision/ottomans.js` : carte `selim` (titre `Selim Ier et les villes saintes`, texte accordé à la fiche : tradition plus tardive, revendiqué surtout à partir du XVIIIe siècle) ; question `calife` accordée (`Quel titre religieux une tradition attribue-t-elle aux sultans ottomans depuis Selim Ier ?`).
- `front/src/data/revision/azteque.js` : cartes `tenochtitlan` (« Bien plus que Séville à la même époque ! ») et `epidemie` (« Avec les combats et le siège, les maladies venues d'Europe ravagent les Aztèques. »).
- `front/src/data/revision/espagne.js` : carte `siecle-or` (attribution sans ambiguïté des *Ménines* (1656) à Velázquez seul).
- `front/src/data/revision/bresil-colonial.js` : question `ordre` (`carte: ['cabral', 'chronologie']`).
- `front/src/data/revision/chavin.js` : carte `chronologie` (−200 « déclin progressif »), carte `fin` et `recap` (apogée vers 500 av. J.-C., puis déclin progressif jusque vers 200 av. J.-C., date approximative).
- `front/content/civs/chavin.json` : `datesCles` (−900, −500, −200 précisées `Vers −… (date approximative)`).

### Fichiers du ticket relus sans modification nécessaire (6)
- `front/src/data/revision/joseon.js` : carte `carte` non modifiée — les frontières nord (Yalu et Tumen) sont fixées dès les années 1430-1440 sous Sejong (quatre commanderies et six garnisons), puis restent quasi inchangées pendant plus de quatre siècles et demi ; la formule « pendant cinq siècles, les frontières de Joseon changent très peu » n’est pas contredite (la carte compare 1600 et 1880).
- `front/content/civs/kongo-mod.json`, `royaume-merina.json`, `suede-empire.json`, `songhai-mod.json`, `ottomans.json` : relus en entier, déjà cohérents avec les cartes corrigées.

### Sources par point du Contexte
- Reconnaissance du Mexique en 1836 : recherche web — traité Santa María–Calatrava du 28 décembre 1836 (Wikipédia / Ministerio de Cultura) + vérification chef de projet (rejet du traité de Córdoba en février 1822).
- Université de Mexico (1551 / 1553) : recherche web — décret royal de Charles Quint du 21 septembre 1551, ouverture des cours en 1553 (*Real y Pontificia Universidad de México*, Wikipédia / UNAM).
- Kongo `christianisme` : reformulation logique (Nzinga a Nkuwu en 1491 est le premier roi du Kongo baptisé, non le premier roi du royaume).
- Kongo `ambassade` (1604–1608) : recherche web — Antonio Manuel Nsaku ne Vunda, envoyé par Álvaro II en 1604, arrivé à Rome le 3 janvier 1608 et mort le 5 janvier 1608 (Wikipédia).
- Royaume merina `reines` : vérification chef de projet — Radama II règne d’août 1861 à mai 1863, suivi des trois reines.
- Hetmanat cosaque / Khanat de Crimée : recherche web — abandon à Berestetchko (juin 1651), reprise de l’alliance et victoire commune à Batih (juin 1652), nouvelle défection à Jvanets (fin 1653), rupture après Pereïaslav (1654) (Wikipédia / Encyclopedia of Ukraine).
- Charles XII (14 ans) : vérification chef de projet — né le 17 juin 1682, monte sur le trône en avril 1697 (14 ans), déclaré majeur en novembre 1697 (15 ans).
- Empire durrani / Lahore 1799 : vérification chef de projet — Lahore tenue par trois chefs sikhs depuis 1765 quand Ranjit Singh la prend en 1799.
- Songhaï / Léon l’Africain : vérification chef de projet — visite vers 1510, manuscrit daté de 1526 (imprimé en 1550).
- Aztèques (`tenochtitlan`, `epidemie`) : prudence historiographique (Paris ≈ 200 000 hab. vers 1500, donc comparaison limitée à Séville ; reformulation moins affirmative sur le rôle respectif des maladies, combats et siège).
- Ottomans (`selim`) : vérification chef de projet + fiche `ottomans.json` existante (cession du califat en 1517 jugée tradition postérieure, titre surtout mis en avant à partir du XVIIIe siècle).
- Espagne (`siecle-or`) : reformulation syntaxique (attribution sans ambiguïté des *Ménines* de 1656 à Velázquez seul).
- Chavín : recherche web (Wikipédia / World History / Smarthistory) + cohérence interne entre fiche et cartes (apogée vers −500, déclin progressif jusque vers −200, dates approximatives).
- Joseon (`carte`) : recherche web (frontières Yalu/Tumen fixées sous Sejong dans les années 1430-1440) — non modifié, voir ci-dessus.
- Brésil colonial (`ordre`) : alignement technique du champ `carte` (`['cabral', 'chronologie']`).

### Chiffres avant / après et relecture des questions
- Avant → après : 214 chapitres → 214, 2978 cartes → 2978, 3856 questions → 3856 (3856 reliées à une carte, 0 hors cartes). Aucun `id` ajouté, renommé ni supprimé.
- Toutes les questions rattachées aux cartes modifiées ont été relues : `nouvelle-espagne` (`hidalgo`, `independance`), `kongo-mod` (`religion`, `force`, `rome`, `ordre`), `royaume-merina` (`conversion`, `premier-ministre`), `hetmanat-cosaque` (`contre`, `victimes`), `suede-empire` (`narva`, `ordre`), `empire-durrani` (`kaboul`, `sikhs`, `ordre` — aucun énoncé ni item d’ordre ne souffle Ranjit Singh), `songhai-mod` (`sankore`, `leon`), `ottomans` (`selim`, `calife`), `azteque` (`taille`, `variole`), `espagne` (`cervantes`, `velazquez`, `escorial`), `bresil-colonial` (`ordre`), `chavin` (`date`, `ordre`, `relais`).

### Commandes lancées et résultat exact
- `npm run data` : succès (exit 0) — 0 erreur, 0 alerte ; 5 époques, 214 civilisations, 811 fiches liées, 214 chapitres, 2978 cartes, 3856 questions (3856 reliées à une carte, 0 hors cartes) + 2104 générées ; Aventure : 100 tests réussis.
- `npm test` : succès (exit 0) — `lint` : 0 erreur (19 warnings préexistants dans des `.jsx` non touchés) ; `data` + `build` : OK (`built in 5.28s`) ; `playwright test` : `6 passed (19.0s)`.

### Points d'attention / reste à vérifier (hors commandes autorisées en relais)
- **Critère `grep` laissé décoché** : les commandes `grep` étant interdites en relais (et la lecture limitée aux fichiers du ticket), Claude Code doit lancer les `grep` sur `front/content` et `front/src/data/revision` pour vérifier l’absence des 7 motifs (« Roi à 15 ans », « Roi de Suède à 15 ans », « jusqu'en 1651 » / « jusqu’en 1651 », « baptême du premier roi », « l'Espagne reconnaît en 1821 », « Les Sikhs prennent Lahore », « Plus que Paris ») et signaler d’éventuelles occurrences hors périmètre.
- **Critère comparaison des `id` laissé décoché** : Claude Code doit lancer le script de comparaison avec `main` (`git diff main | grep "^-.*id:"`) et, si besoin, les rapports (`questions-cartes`, `eclairs`, `links`).
- **Critère relecture factuelle laissé décoché** : à effectuer par le testeur Opus (notamment sur la formulation de `ottomans` carte `selim` + question `calife`, la note sur Luis de Velasco « inaugure l’université de Mexico » dans `nouvelle-espagne.json`, et le maintien de `joseon/carte`).

### Retouches avant revue (agent `redacteur`, Claude Code, après relecture du diff par le chef de projet)
Ces textes remplacent ceux décrits plus haut pour les mêmes endroits.
- `ottomans.js`, carte `selim` : le mot « calife » est de nouveau expliqué (« chef des musulmans sunnites »), prudence gardée (« selon une tradition plus tardive », « surtout à partir du XVIIIe siècle »).
- `chavin.json`, `datesCles` : textes d’origine rétablis, avec « (date approximative) » une seule fois à la fin de chacun.
- `chavin.js`, carte `fin` : phrase coupée en deux, « (date approximative) » retiré car « vers » suffit.
- `empire-durrani.json`, date clé 1799 : `info` récrite sans répéter le titre ; l’Empire sikh n’est plus daté de 1799 (Ranjit Singh proclamé maharaja en 1801, vérifié sur Wikipédia en anglais, « Ranjit Singh »). « Fait de la ville sa capitale » : de mémoire.
- Critères `grep` et `id` cochés : vérifiés par le chef de projet, relancés après les retouches (0 occurrence des 7 motifs dans `front/content` et `front/src/data/revision` ; `ids.mjs` : 18 fichiers, `id` identiques à `main`).
- Vérifications après retouches : `verif.sh` (équivalent complet de `npm test`) code 0 : lint 0 erreur (19 avertissements déjà connus), deux validateurs OK, 100 tests unitaires, build OK, 6 e2e réussis ; puis `npm run data` code 0, 0 erreur, 0 alerte. Chiffres inchangés : 214 chapitres, 2978 cartes, 3856 questions.
- Point à regarder par le testeur : la date d’installation des villageois sur les places de Chavín (« vers 200 av. J.-C. ») suit la fiche ; la chronologie de la fin du site reste discutée.

### Corrections après revue (agent `redacteur`, Claude Code)
Textes du testeur appliqués mot pour mot ; ils remplacent les précédents aux mêmes endroits.
- Bloquant 1, Chavín : `chavin.js` (carte `fin`, dernière ligne du `recap`) et `chavin.json` (date clé −200) ; la date d’installation des villageois est donnée comme discutée.
- Bloquant 2, `kongo-mod.json` : fondation de Luanda en 1576 (au lieu de 1575), comme la carte `chronologie` et la question `luanda`. Recherche par script dans `front/content` et `front/src/data/revision` : plus aucune fondation de Luanda en 1575. Le `resume` « colonie portugaise d’Angola, fondée en 1575 » est gardé, comme le testeur l’admet.
- Même passe : `songhai-mod.json` (`quotidien`), `empire-durrani.json` (date clé 1799), `ottomans.json` (`reperes.regimes.precision`). `kongo-mod.json`, `songhai-mod.json` et `ottomans.json`, notés plus haut « sans modification », sont donc maintenant modifiés.
- Vérifications : `ids.mjs` OK (21 fichiers) ; `verif.sh` code 0 (lint 0 erreur et 19 avertissements, deux validateurs OK, 100 tests unitaires, build OK, 6 e2e réussis) ; puis `npm run data` code 0, 0 erreur, 0 alerte. Chiffres inchangés : 214 chapitres, 2978 cartes, 3856 questions.
- Points « Autre ticket » du testeur : non traités (hors demande).

## Notes du testeur
### Verdict du 2026-12-28 : RENVOYÉ
- Tests : `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3856 questions) ; `verif.sh` → code 0 : lint 0 erreur (19 avertissements), deux validateurs OK, 100 tests unitaires, build OK, 6 e2e réussis. Script lu : mêmes étapes que `npm test` (`prebuild` = `npm run data`), donc `npm test` non relancé en plus.
- Critères :
  - Points du Contexte corrigés ou notés, avec source ❌ : tous faits, sauf Chavín, où la chronologie discutée est tranchée (correction 1).
  - Motifs interdits ✅ : recherche par script (apostrophes droite et courbe, sans tenir compte de la casse) dans 1251 fichiers, 0 occurrence ; « l'Espagne reconnaît » ne reste que pour les Pays-Bas, le Portugal et les Mapuches.
  - Questions rattachées ✅ : relues dans les 13 chapitres ; réponse lisible sur la carte, une seule bonne réponse, aucune réponse soufflée (Ranjit Singh compris).
  - `id` ✅ : `ids.mjs` OK sur 18 fichiers, plus un contrôle à part de tous les `id` (18 sur 18 identiques à `main`).
  - `npm run data` et tests ✅.
  - Relecture factuelle, 0 erreur et aucune contradiction fiche / carte ❌ : corrections 1 et 2.
- Diff : conforme, 18 fichiers de contenu, tous dans `fichiers` ; ni code, ni `.env`, ni test touché.
- Relecture factuelle : 18 fichiers modifiés, les 13 chapitres du ticket en entier (`joseon` compris) et les fiches `ottomans`, `kongo-mod`, `royaume-merina`, `suede-empire`, `songhai-mod` ; 2 erreurs bloquantes.
- Corrections demandées (bloquantes) :
  1. Chavín, installation des villageois. La carte `fin` affirme maintenant « Vers 200 av. J.-C., des villageois s'installent sur ses places », alors que `main` disait « Entre 500 et 200 av. J.-C. selon les estimations ». La date est discutée : Wikipédia en anglais (« Chavín de Huántar ») place le village sur la place circulaire au plus tard vers 500 av. J.-C. et la fin du rôle religieux avant 400 ; la chronologie de 1981 (« The Radiocarbon Evidence for the Temporal Priority of Chavin de Huantar », résumé Crossref) va jusqu'à 200. La spec demande de ne pas trancher. Textes proposés :
     - `front/src/data/revision/chavin.js`, carte `fin`, `body` : « Après son apogée, vers 500 av. J.-C., le temple perd peu à peu son prestige. Des villageois s'installent sur ses places, à une date discutée, au plus tard vers 200 av. J.-C. On ignore la cause exacte de ce déclin : crise religieuse, rivalités entre régions… Des cultures régionales prennent le relais, comme Paracas puis Nazca. »
     - `front/content/civs/chavin.json`, date clé −200, `info` : « Au terme d’un déclin progressif, le centre perd son rôle ; des maisons occupent les places du temple (date discutée). »
     - `chavin.js`, `recap`, dernière ligne (60 % plus longue qu'avant) : « Déclin progressif après 500 av. J.-C. ; relais pris par Paracas puis Nazca ».
     - Dates clés −900 et −500, carte `chronologie` et questions `date`, `ordre`, `relais` : rien à changer.
  2. `front/content/civs/kongo-mod.json:176` — la fiche date la fondation de Luanda de 1575, la carte `chronologie` et la question `luanda` de 1576 (écart déjà sur `main`, mais le critère exclut toute contradiction fiche / carte). Ville fondée le 25 janvier 1576 (Wikipédia en anglais, « Luanda »). Attendu : `{ "annee": 1576, "evenement": "Fondation de Luanda par les Portugais" }`. « Colonie portugaise d’Angola, fondée en 1575 » dans le `resume` peut rester (de mémoire : arrivée de Dias de Novais en 1575).
- Non bloquant, à faire dans la même passe si possible :
  - `songhai-mod.json`, `quotidien` : « les livres s’y vendent plus cher » n'est pas ce que dit la carte (« rapporte plus »). Proposé : « Selon Léon l’Africain, qui visite Tombouctou vers 1510, le commerce des livres y rapporte plus que toute autre marchandise. »
  - `empire-durrani.json`, date clé 1799 : texte juste, mais bien plus long que les + 25 % demandés (49 signes avant, 122 maintenant). Proposé, en 86 signes : « Ce chef sikh en fait sa capitale et bâtit un empire, en partie aux dépens des Afghans. »
  - `ottomans.json`, `reperes.regimes.precision` : « le sultan, aussi calife » est plus affirmatif que la carte et que `aSavoir`. Proposé : « le sultan gouverne avec le grand vizir et le Divan ».
- Autre ticket :
  - `suede-empire.js`, carte `christine`, et `people/christine-de-suede.json` : « reine à six ans » ; elle a cinq ans, presque six, à la mort de son père en novembre 1632 (Wikipédia en anglais).
  - `suede-empire.js`, carte `poltava` : « Mazeppa », écrit « Mazepa » partout ailleurs. `kongo-mod.json`, `capitale` : « San Salvador », écrit « São Salvador » ailleurs.
- Points à trancher, jugés justes :
  - `ottomans/selim` et question `calife` : accord avec la fiche et avec Wikipédia en anglais (« Ottoman Caliphate » : cérémonie connue par une tradition tardive, titre rare après Soliman, fréquent à partir de 1774) ; « Calife » est la seule bonne réponse.
  - Lahore : prise et capitale en 1799, couronnement en 1801 (Wikipédia en anglais, « Ranjit Singh » et « Sikh Empire »).
  - `kongo-mod/ambassade` : ambassade de 1604 à 1608, arrivée à Rome le 3 janvier 1608, mort deux jours après (Wikipédia en anglais).
  - `royaume-merina/reines` : juste, mariages compris (Wikipédia en anglais, « Rainilaiarivony »).
  - Luis de Velasco « inaugure l’université de Mexico » : le 25 janvier 1553 (Wikipédia en anglais).
  - Aussi vérifiés en ligne : reconnaissance du Mexique le 28 décembre 1836, université fondée le 21 septembre 1551, Tatars à Batih en juin 1652, livre de Léon l'Africain (1526).
  - `joseon/carte` laissée telle quelle : d'accord, de mémoire (frontière du nord fixée au XVe siècle, stable ensuite).
  - De mémoire aussi : Séville bien moins peuplée que Tenochtitlan, Les Ménines (1656).

### Verdict du 2026-12-28 (deuxième revue, commit 0a5db73) : VALIDÉ
- Tests : `npm run data` → code 0, 0 erreur, 0 alerte ; puis `verif.sh` (mêmes étapes que `npm test`) → code 0 : lint 0 erreur (19 avertissements), deux validateurs OK, 100 tests unitaires, build OK, 6 e2e réussis.
- Critères :
  - Corrections demandées ✅ : les 2 bloquantes et les 3 non bloquantes sont appliquées mot pour mot, rien d'autre n'est modifié dans `front/`.
  - Motifs interdits ✅ : 0 occurrence dans 1251 fichiers. `id` ✅ : 21 fichiers identiques à `main` (`ids.mjs` et contrôle à part).
  - Questions rattachées ✅ : toujours justes et lisibles sur leur carte.
  - Relecture factuelle ✅ : 0 erreur restante dans les points du ticket, aucune contradiction fiche / carte.
- Chavín ✅ : fiche, cartes, `recap` et questions `date`, `ordre`, `relais` d'accord : apogée vers −500, déclin progressif, fin vers −200 (date approximative), installation des villageois à une date discutée.
- Luanda ✅ : 1576 dans la fiche, la carte et la question. « Colonie d’Angola, fondée en 1575 » est compatible : charte royale et arrivée de Dias de Novais le 11 février 1575, ville fondée le 25 janvier 1576 (Wikipédia en anglais, « Paulo Dias de Novais », « Portuguese Angola », « Luanda » ; certains articles datent aussi la ville de 1575).
- Diff : conforme, 21 fichiers de contenu, tous dans `fichiers`.
- Pour un autre ticket (déjà signalé, hors spec) : âge de Christine de Suède, « Mazeppa », « San Salvador ».
