---
id: 121
titre: Cartes et fiches de l'Antiquité à corriger (signalées pendant le 108b)
statut: ready
executant: redacteur
complexite: standard
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/olmeques.js, front/src/data/revision/sassanides.js, front/src/data/revision/celtes.js, front/src/data/revision/germains.js, front/src/data/revision/xiongnu.js, front/src/data/revision/chavin.js, front/src/data/revision/perse.js, front/src/data/revision/gojoseon.js, front/src/data/revision/goryeo.js, front/src/data/revision/trois-royaumes-coree.js, front/src/data/revision/egypte.js, front/src/data/revision/greco-bactriens.js, front/src/data/revision/chine-imperiale.js, front/src/data/revision/gupta.js, front/src/data/revision/maurya.js, front/src/data/revision/huns.js, front/src/data/revision/japon-ancien.js, front/content/civs/olmeques.json, front/content/civs/sassanides.json, front/content/civs/perse.json, front/content/civs/trois-royaumes-coree.json, front/content/events/bataille-d-edesse.json, front/content/people/aretas-iv.json, front/content/discoveries/petra.json]
---
## Contexte
Formulations inexactes ou trop affirmatives vues par les rédacteurs et les testeurs des lots 108b1 à 108b5 (sprint 006, 25-26/12/2026), non corrigées car les cartes étaient hors périmètre. Signalées de mémoire : à vérifier avec des sources avant de corriger.

**Inexact ou contredit par une autre salle**
- `olmeques`, carte `caoutchouc`, et fiche `civs/olmeques.json` : « hévéa » ; le caoutchouc de Mésoamérique vient de *Castilla elastica*.
- `sassanides`, carte `valerien`, `civs/sassanides.json`, `events/bataille-d-edesse.json` : « seul empereur romain fait prisonnier » ; Romain IV l'est en 1071 (salles `byzance`, `seldjoukides`).
- `celtes`, carte `carte` : « soumis par Rome au Ier siècle av. J.-C. » ; la Bretagne l'est plus tard, l'Irlande jamais.
- `germains`, carte `origines` : Goths, Francs et Saxons cités pour « vers −500 ».
- `xiongnu`, cartes `vie` (« n'écrivent pas ») et `lettre` (Modu écrit à l'impératrice Lü) : à accorder.
- `chavin`, cartes `fin` (déclin entre 500 et 200) et `chronologie` (apogée vers 400) : à accorder.
- `perse` : route royale, 2 700 km sur la carte, 2 500 km dans la fiche.
- `discoveries/petra.json` : « révélée aux Européens » en 1812 ; le récit de Burckhardt paraît en 1822.
- `gojoseon` et `trois-royaumes-coree` : « Goguryeo » et « Koguryo » pour le même royaume.

**À nuancer**
- `egypte`, carte `amarna` (tombe « intacte », règnes brefs omis) ; `perse`, carte `religion` (zoroastrisme des Achéménides débattu) ; `greco-bactriens`, carte `monnaies` (« connue ») ; `people/aretas-iv.json` (« jusqu'à Hégra »).
- `chine-imperiale`, cartes `han` (Han : l'ethnie majoritaire) et `armee` (« chaque visage est différent ») ; `gupta`, carte `chandragupta` (« le monde entier ») ; `maurya`, carte `carte` (Deccan) ; `huns`, carte `legende`.
- `japon-ancien`, carte `nara` (« première capitale fixe ») ; `gojoseon`, carte `mythe-histoire` (le Jewang ungi raconte aussi le mythe) ; `trois-royaumes-coree`, carte `seondeok` (observatoire discuté).

## Spec
Corriger les formulations du contexte dans les fichiers listés. Aucun `id` renommé, aucune carte ajoutée ni retirée, longueur des textes à peu près égale, joueur tutoyé.
- **Sources** : le chef de projet vérifie les points « inexacts » avec des sources ouvertes avant le lancement et ajoute ici la formulation retenue pour chacun. Reformuler, ne rien copier. Un point non confirmé n'est pas corrigé, il est noté.
- **Orthographe du royaume coréen** : « Koguryo » partout (53 occurrences, contre 4 « Goguryeo » dans `gojoseon`, `goryeo` et la fiche `trois-royaumes-coree`). La fiche peut garder une fois « Koguryo (ou Goguryeo) ».
- **Dates et chiffres** : `chavin` (déclin et apogée compatibles entre les deux cartes) et `perse` (une seule longueur de route royale, avec « environ »).
- **À nuancer** : ajouter la nuance en quelques mots, sans alourdir (« presque intacte », « des visages très variés », « la plupart des Chinois »…).
- Après chaque carte corrigée, relire les questions du chapitre qui s'y rattachent (énoncé, réponse, leurres, explication) et les accorder si besoin.
- Hors périmètre : les autres salles, le code, les questions sans lien avec une carte corrigée.

## Critères d'acceptation
- [ ] Les 20 salles et fiches du contexte sont traitées une par une dans les notes : texte avant, texte après, raison (ou « non corrigé » et pourquoi).
- [ ] `grep -rn "hévéa" front/content/civs/olmeques.json front/src/data/revision/olmeques.js` → aucun résultat ; `grep -rn "Goguryeo" front/content front/src/data/revision` → au plus 1 ligne ; `grep -rn "seul empereur romain" front/content front/src/data/revision` → aucun résultat.
- [ ] Tous les `id` (cartes et questions) identiques à `main` (script de comparaison cité).
- [ ] `npm run data` : 0 erreur, 0 alerte ; `npm run biais` : aucune question signalée en plus ; `npm test` vert.
- [ ] Relecture factuelle séparée du testeur (Opus) : 0 erreur, aucune contradiction entre la carte, la fiche et les questions.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `olmeques`, `chavin`
- [ ] Étape 2 : `sassanides` et bataille d'Édesse, `perse`, `greco-bactriens`
- [ ] Étape 3 : `celtes`, `germains`, `huns`, `xiongnu`
- [ ] Étape 4 : `gojoseon`, `goryeo`, `trois-royaumes-coree`, `japon-ancien`
- [ ] Étape 5 : `egypte`, `chine-imperiale`, `gupta`, `maurya`
- [ ] Étape 6 : fiches liées `aretas-iv` et `petra`
- [ ] Étape 7 : relecture des questions rattachées, comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
## Notes du testeur
