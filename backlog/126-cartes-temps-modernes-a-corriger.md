---
id: 126
titre: Cartes et fiches des Temps modernes à corriger (signalées pendant le 108d)
statut: idee
executant: redacteur
complexite: standard
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/nouvelle-espagne.js, front/content/civs/nouvelle-espagne.json, front/src/data/revision/kongo-mod.js, front/src/data/revision/royaume-merina.js, front/src/data/revision/hetmanat-cosaque.js, front/src/data/revision/suede-empire.js, front/src/data/revision/empire-durrani.js, front/src/data/revision/songhai-mod.js, front/src/data/revision/azteque.js, front/src/data/revision/ottomans.js, front/src/data/revision/espagne.js, front/src/data/revision/joseon.js, front/src/data/revision/bresil-colonial.js, front/content/civs/chavin.json, front/src/data/revision/chavin.js]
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

## Spec (à compléter au cadrage)
Vérifier aussi les fiches (`front/content/civs/`) qui répètent ces faits, et les questions rattachées aux cartes modifiées.
## Critères d'acceptation
## Journal de relais
## Notes du développeur
## Notes du testeur
