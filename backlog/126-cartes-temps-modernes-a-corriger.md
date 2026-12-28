---
id: 126
titre: Cartes et fiches des Temps modernes à corriger (signalées pendant le 108d)
statut: en-cours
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
- [ ] Chaque point du Contexte est corrigé, ou noté avec la raison de ne pas le faire ; source ou « de mémoire » indiquée pour chacun.
- [ ] `grep` cités dans les notes : plus de « Roi à 15 ans », « Roi de Suède à 15 ans », « jusqu'en 1651 » (apostrophe droite ou courbe), « baptême du premier roi », « l'Espagne reconnaît en 1821 », « Les Sikhs prennent Lahore », « Plus que Paris » dans `front/content` et `front/src/data/revision`.
- [ ] Questions rattachées aux cartes modifiées relues : réponse toujours lisible sur la carte, une seule bonne réponse, aucune réponse soufflée.
- [ ] Aucun `id` renommé, ajouté ni supprimé (script de comparaison avec `main` cité).
- [ ] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [ ] Relecture factuelle séparée du testeur (Opus) : 0 erreur, aucune contradiction entre fiche et carte.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `nouvelle-espagne` (chapitre et fiche)
- [ ] Étape 2 : `kongo-mod`, `royaume-merina`
- [ ] Étape 3 : `hetmanat-cosaque` (chapitre, fiche, événement), `suede-empire` et `people/charles-xii.json`
- [ ] Étape 4 : `empire-durrani` (chapitre et fiche), `songhai-mod`, `ottomans`
- [ ] Étape 5 : `azteque`, `espagne`, `bresil-colonial`, `joseon`
- [ ] Étape 6 : `chavin` (chapitre et fiche)
- [ ] Étape 7 : relecture des questions rattachées, comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur

## Notes du testeur
