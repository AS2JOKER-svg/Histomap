---
id: 121
titre: Cartes et fiches de l'Antiquité à corriger (signalées pendant le 108b)
statut: done
executant: redacteur
complexite: standard
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/olmeques.js, front/src/data/revision/sassanides.js, front/src/data/revision/celtes.js, front/src/data/revision/germains.js, front/src/data/revision/xiongnu.js, front/src/data/revision/chavin.js, front/content/civs/chavin.json, front/src/data/revision/perse.js, front/src/data/revision/gojoseon.js, front/src/data/revision/goryeo.js, front/src/data/revision/trois-royaumes-coree.js, front/src/data/revision/egypte.js, front/src/data/revision/greco-bactriens.js, front/src/data/revision/chine-imperiale.js, front/src/data/revision/gupta.js, front/src/data/revision/maurya.js, front/src/data/revision/huns.js, front/src/data/revision/japon-ancien.js, front/content/civs/olmeques.json, front/content/civs/sassanides.json, front/content/civs/perse.json, front/content/civs/trois-royaumes-coree.json, front/content/events/bataille-d-edesse.json, front/content/people/aretas-iv.json, front/content/discoveries/petra.json]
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
- **Formulations retenues** (vérifiées par le chef de projet le 26/12/2026 ; reformuler avec tes mots, sans rien copier) :
  - `olmeques` : le latex vient d'un arbre de la région, le *Castilla elastica*, mélangé au jus d'une liane (Tarkanian et Hosler, *Latin American Antiquity*) ; écrire « le latex d'un arbre de la région » ; plus aucune mention de l'hévéa.
  - `sassanides`, bataille d'Édesse : « le **premier** empereur romain fait prisonnier par un ennemi étranger » (Romain IV l'est en 1071 à Manzikert ; World History Encyclopedia).
  - `perse` : « environ 2 500 km » partout (Livius, d'après Hérodote ; 2 700 km vient d'une autre estimation).
  - `chavin` : les sources placent l'apogée avant 500 et le début du déclin vers 500 – 400 av. J.-C. (datations de Burger ; chronologie encore discutée). Carte `chronologie` : l'apogée passe vers −500, au moment du Nouveau Temple, le déclin va « jusque vers −200 » ; carte `fin` : garder « selon les estimations ». Adapter aussi toute question ou fiche qui cite « vers 400 ».
  - `petra` : visite de Burckhardt en août 1812, récit publié en 1822, après sa mort en 1817 (Cambridge University Library).
  - `gojoseon` : le *Samguk yusa* est la plus ancienne source conservée ; le *Jewang ungi* (1287) raconte aussi le mythe. Écrire « Le plus ancien livre conservé qui raconte le mythe… », sans « n'est connu que par ».
  - `xiongnu` : l'absence d'écriture est discutée, et des lettres sont échangées avec la cour des Han. Écrire « Ils n'ont laissé presque aucun texte », ce qui s'accorde avec la carte `lettre`.
  - `germains` : vers −500, ne citer aucun peuple attesté plus tard. Les Cimbres sont connus à la fin du IIe siècle av. J.-C., les Francs et les Saxons à partir du IIIe siècle apr. J.-C. (de mémoire, non confirmé par une source ouverte). Exemple : « des dizaines de peuples souvent rivaux ; plus tard apparaîtront les Goths, les Francs, les Saxons… ».
  - `celtes` : Gaule soumise au Ier siècle av. J.-C., une grande partie de la Bretagne à partir de 43 apr. J.-C., l'Irlande jamais.
  - Pour les points « à nuancer », pas de source ouverte par le chef de projet : rester prudent. Un point douteux n'est pas corrigé, il est noté.
- **Orthographe du royaume coréen** : « Koguryo » partout (53 occurrences, contre 4 « Goguryeo » dans `gojoseon`, `goryeo` et la fiche `trois-royaumes-coree`). La fiche peut garder une fois « Koguryo (ou Goguryeo) ».
- **Dates et chiffres** : `chavin` (déclin et apogée compatibles entre les deux cartes) et `perse` (une seule longueur de route royale, avec « environ »).
- **À nuancer** : ajouter la nuance en quelques mots, sans alourdir (« presque intacte », « des visages très variés », « la plupart des Chinois »…).
- Après chaque carte corrigée, relire les questions du chapitre qui s'y rattachent (énoncé, réponse, leurres, explication) et les accorder si besoin.
- Hors périmètre : les autres salles, le code, les questions sans lien avec une carte corrigée.

## Critères d'acceptation
- [x] Les 20 salles et fiches du contexte sont traitées une par une dans les notes : texte avant, texte après, raison (ou « non corrigé » et pourquoi).
- [x] `grep -rn "hévéa" front/content/civs/olmeques.json front/src/data/revision/olmeques.js` → aucun résultat ; `grep -rn "Goguryeo" front/content front/src/data/revision` → au plus 1 ligne ; `grep -rn "seul empereur romain" front/content front/src/data/revision` → aucun résultat.
- [x] Tous les `id` (cartes et questions) identiques à `main` (script de comparaison cité).
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm run biais` : aucune question signalée en plus ; `npm test` vert.
- [x] Relecture factuelle séparée du testeur (Opus) : 0 erreur, aucune contradiction entre la carte, la fiche et les questions.

## Journal de relais
Dernier moteur : agy-neon | Heure : 13:34 | En cours : terminé (review)
- [x] Étape 1 : `olmeques`, `chavin`
- [x] Étape 2 : `sassanides` et bataille d'Édesse, `perse`, `greco-bactriens`
- [x] Étape 3 : `celtes`, `germains`, `huns`, `xiongnu`
- [x] Étape 4 : `gojoseon`, `goryeo`, `trois-royaumes-coree`, `japon-ancien`
- [x] Étape 5 : `egypte`, `chine-imperiale`, `gupta`, `maurya`
- [x] Étape 6 : fiches liées `aretas-iv` et `petra`
- [x] Étape 7 : relecture des questions rattachées, comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Moteur** : `agy-neon` (Gemini Neon High) — étapes 1 à 7 réalisées en totalité.
- **Avant / après chiffré** : 214 chapitres, 2 978 cartes, 3 723 questions (3 723 reliées à une carte, 0 hors cartes) avant et après ; aucune carte ni question ajoutée ou retirée, aucun `id` renommé ni supprimé.
- **Fichiers modifiés** (23 fichiers de contenu + ce ticket ; `front/content/civs/perse.json` vérifié sans modification nécessaire) :
  - `front/src/data/revision/olmeques.js`, `front/content/civs/olmeques.json`
  - `front/src/data/revision/chavin.js`
  - `front/src/data/revision/sassanides.js`, `front/content/civs/sassanides.json`, `front/content/events/bataille-d-edesse.json`
  - `front/src/data/revision/perse.js` (`front/content/civs/perse.json` vérifié, non modifié)
  - `front/src/data/revision/greco-bactriens.js`
  - `front/src/data/revision/celtes.js`
  - `front/src/data/revision/germains.js`
  - `front/src/data/revision/huns.js`
  - `front/src/data/revision/xiongnu.js`
  - `front/src/data/revision/gojoseon.js`
  - `front/src/data/revision/goryeo.js`
  - `front/src/data/revision/trois-royaumes-coree.js`, `front/content/civs/trois-royaumes-coree.json`
  - `front/src/data/revision/japon-ancien.js`
  - `front/src/data/revision/egypte.js`
  - `front/src/data/revision/chine-imperiale.js`
  - `front/src/data/revision/gupta.js`
  - `front/src/data/revision/maurya.js`
  - `front/content/people/aretas-iv.json`
  - `front/content/discoveries/petra.json`

### Détail des 20 salles et fiches traitées (avant → après, raison)
1. **`olmeques` (`olmeques.js`, carte `caoutchouc`)**
   - Avant : « Les habitants de la région savent transformer la sève de l'hévéa en caoutchouc. »
   - Après : « Les habitants savent transformer le latex d'un arbre de la région en caoutchouc, en le mêlant au jus d'une liane. »
   - Raison : le caoutchouc mésoaméricain provient de *Castilla elastica* mêlé au jus d'une liane, non de l'hévéa (Tarkanian & Hosler). Questions `caoutchouc` et `jeu` relues : aucune mention d'hévéa.
2. **`civs/olmeques.json` (`sciences`)**
   - Avant : « Ils fabriquent des balles en caoutchouc en mélangeant le latex de l’hévéa avec le jus d’une plante. »
   - Après : « Ils fabriquent des balles en caoutchouc en mélangeant le latex d’un arbre de la région (le Castilla elastica) avec le jus d’une liane. »
   - Raison : suppression de la mention erronée de l'hévéa, cohérence avec la carte.
3. **`chavin` (`chavin.js`, cartes `chronologie` et `fin`)**
   - Avant (`chronologie`) : 4 entrées dont `-500 : Agrandissement : le Nouveau Temple et son portail`, `-400 : Apogée de l'influence de Chavín`, `-200 : Déclin du centre religieux`.
   - Après (`chronologie`) : 3 entrées : `-900 : Construction du Vieux Temple (date approximative)`, `-500 : Nouveau Temple et apogée de l'influence de Chavín`, `-200 : Déclin progressif du centre religieux, jusque vers −200`. Carte `fin` inchangée (« Entre 500 et 200 av. J.-C. selon les estimations »).
   - Raison : accorder les deux cartes selon les datations de Burger (apogée vers −500, déclin entre 500 et 200 av. J.-C.). Questions (`date`, `ordre`, `relais`) et récap relus : aucune mention de « vers 400 ».
4. **`sassanides` (`sassanides.js`, carte `valerien`)**
   - Avant : « …l'empereur romain Valérien, le seul empereur romain fait prisonnier par un ennemi étranger. »
   - Après : « …l'empereur romain Valérien, le premier empereur romain fait prisonnier par un ennemi étranger. »
   - Raison : Romain IV Diogène est également capturé en 1071 à Manzikert (salles `byzance`, `seldjoukides`). Questions `valerien` et `valerien-seul` relues (`id` conservé, énoncé déjà exact).
5. **`civs/sassanides.json` (`guerres` / Bataille d'Édesse) et `events/bataille-d-edesse.json` (`sections[0].texte`)**
   - Avant : « c’est le seul empereur romain fait prisonnier par un ennemi étranger » / « Valérien est le seul empereur romain fait prisonnier par un ennemi étranger ».
   - Après : « c’est le premier empereur romain fait prisonnier par un ennemi étranger » / « Valérien est le premier empereur romain fait prisonnier par un ennemi étranger ».
   - Raison : cohérence avec la carte et avec Manzikert (1071).
6. **`perse` (`perse.js`, cartes `route` et `religion`) et `civs/perse.json`**
   - Avant (`perse.js`, `route`) : `value: '≈ 2 700 km'`.
   - Après (`perse.js`, `route`) : `value: '≈ 2 500 km'`.
   - Avant (`perse.js`, `religion`) : titre « Le zoroastrisme », « …Cette religion, fondée par le prophète Zarathoustra, influencera d'autres croyances. Les cultes locaux restent néanmoins tolérés. »
   - Après (`perse.js`, `religion`) : titre « Ahura Mazda et le zoroastrisme », « …Les historiens débattent encore de leur lien exact avec le zoroastrisme, attribué au prophète Zarathoustra. Les cultes locaux restent tolérés. »
   - `civs/perse.json` : **non modifié** (contient déjà « environ 2 500 km » dans `sciences` et nuance déjà le lien au zoroastrisme dans `croyancesText`).
   - Raison : harmonisation de la longueur de la route royale (Livius / Hérodote) et nuance sur le zoroastrisme achéménide. Questions `route`, `pourquoi-messagers`, `dieu`, `zarathoustra` relues : cohérentes.
7. **`greco-bactriens` (`greco-bactriens.js`, carte `monnaies`)**
   - Avant : `label: 'la plus grosse pièce d’or de l’Antiquité'`.
   - Après : `label: 'la plus grosse pièce d’or connue de l’Antiquité'`.
   - Raison : prudence factuelle et alignement avec la question `piece` (qui disait déjà « connue »).
8. **`celtes` (`celtes.js`, carte `carte`)**
   - Avant : « De l'Atlantique au Danube, les peuples celtes occupent une grande partie de l'Europe, avant d'être soumis par Rome au Ier siècle av. J.-C. »
   - Après : « De l'Atlantique au Danube, les peuples celtes occupent une grande partie de l'Europe : Rome soumet la Gaule au Ier siècle av. J.-C., une grande partie de la Bretagne à partir de 43 apr. J.-C., mais jamais l'Irlande. »
   - Raison : exactitude chronologique et géographique (cohérent avec la carte `heritage`).
9. **`germains` (`germains.js`, carte `origines`)**
   - Avant : « Ils ne forment pas un État, mais des dizaines de peuples souvent rivaux : Cimbres, Goths, Francs, Saxons… »
   - Après : « Ils ne forment pas un État, mais des dizaines de peuples souvent rivaux ; plus tard apparaîtront dans les sources les Cimbres, les Goths, les Francs ou les Saxons. »
   - Raison : éviter l'anachronisme consistant à citer pour vers −500 des peuples attestés bien plus tard. Questions `region` et `etat` relues : cohérentes.
10. **`huns` (`huns.js`, carte `legende`)**
    - Avant : « Les auteurs chrétiens surnomment Attila le « fléau de Dieu », envoyé pour punir les péchés. Il devient Etzel dans la Chanson des Nibelungen. Les Hongrois, arrivés bien plus tard, ne descendent pas des Huns, même si des légendes les y ont rattachés. »
    - Après : « Plus tard, des auteurs chrétiens surnomment Attila le « fléau de Dieu », envoyé pour punir les péchés. Il devient Etzel dans la Chanson des Nibelungen. Les Hongrois, arrivés bien plus tard, forment un peuple distinct, même si des légendes médiévales les ont rattachés aux Huns. »
    - Raison : l'épithète *flagellum Dei* appliquée à Attila est médiévale et non le fait de tous les auteurs chrétiens contemporains ; « peuple distinct » est plus prudent et factuel tout en restant cohérent avec la question `hongrie`.
11. **`xiongnu` (`xiongnu.js`, cartes `vie` et `lettre`)**
    - Avant (`vie`) : « Ils n'écrivent pas : presque tout ce que nous savons vient des textes chinois, surtout de Sima Qian. »
    - Après (`vie`) : « Ils n'ont laissé presque aucun texte : l'essentiel de ce que nous savons vient des chroniques chinoises, surtout de Sima Qian. »
    - Raison : accord avec la carte `lettre` (échanges épistolaires avec les Han) et prudence sur l'écriture des Xiongnu. Question `source` relue : cohérente.
12. **`gojoseon` (`gojoseon.js`, cartes `mythe-histoire`, `lelang` et question `ordre`)**
    - Avant (`mythe-histoire`) : « Le mythe de Dangun n'est connu que par un livre écrit vers 1281 apr. J.-C., le Samguk yusa du moine Iryeon, plus de 3 500 ans après la date qu'il donne. »
    - Après (`mythe-histoire`) : « Le plus ancien livre conservé qui raconte le mythe de Dangun est le Samguk yusa du moine Iryeon (vers 1281), suivi peu après par le Jewang ungi (1287) — soit plus de 3 500 ans après la date qu'il donne. »
    - Avant (`lelang` et `ordre`) : « Goguryeo » (2 occurrences) → Après : « Koguryo ».
    - Raison : le *Jewang ungi* (1287) rapporte aussi le mythe ; harmonisation orthographique vers « Koguryo ». Questions `preuve`, `samguk`, `fete`, `ordre` relues : cohérentes.
13. **`goryeo` (`goryeo.js`, carte `wang-geon`)**
    - Avant : « en référence à l'ancien royaume de Goguryeo. »
    - Après : « en référence à l'ancien royaume de Koguryo. »
    - Raison : harmonisation orthographique vers « Koguryo ».
14. **`trois-royaumes-coree` (`trois-royaumes-coree.js`, carte `seondeok`) et `civs/trois-royaumes-coree.json` (`sciences`)**
    - Avant (`trois-royaumes-coree.js`, `seondeok`) : « elle fait construire l'observatoire de Cheomseongdae »
    - Après (`trois-royaumes-coree.js`, `seondeok`) : « elle fait construire la tour de Cheomseongdae (qui servait sans doute à observer le ciel, même si son usage exact reste discuté) »
    - Avant (`civs/trois-royaumes-coree.json`, `sciences`) : « est l’un des plus anciens observatoires astronomiques d’Asie de l’Est encore debout. »
    - Après (`civs/trois-royaumes-coree.json`, `sciences`) : « est souvent présentée comme l’un des plus anciens observatoires astronomiques d’Asie de l’Est encore debout, même si son usage exact reste discuté. »
    - Raison : la fonction exacte de Cheomseongdae (observatoire astronomique, astrologique ou monument rituel) est débattue ; accord avec la question `cheomseongdae` (« À quoi servait sans doute… »). L'unique occurrence de « Goguryeo » laissée dans `trois-royaumes-coree.json` est l'URL Wikipédia `https://en.wikipedia.org/wiki/Goguryeo%E2%80%93Sui_War` (non modifiée pour ne pas casser le lien, ce qui respecte le seuil « au plus 1 ligne »).
15. **`japon-ancien` (`japon-ancien.js`, carte `nara`)**
    - Avant : titre « Nara, première capitale fixe », corps « En 710, la capitale s'installe à Nara… »
    - Après : titre « Nara, première grande capitale durable », corps « En 710, après Fujiwara-kyō, la capitale s'installe durablement à Nara… »
    - Raison : Fujiwara-kyō (694-710) a précédé Nara comme capitale fixe à plan en damier ; Nara est la première grande capitale durable. Questions `nara`, `plan`, `daibutsu` relues : cohérentes.
16. **`egypte` (`egypte.js`, carte `amarna`)**
    - Avant : « Son successeur Toutânkhamon rétablit les anciens dieux ; sa tombe, intacte, est découverte en 1922. »
    - Après : « Après de brefs règnes, Toutânkhamon rétablit les anciens dieux ; sa tombe, presque intacte, est découverte en 1922. »
    - Raison : règnes intermédiaires brefs entre Akhenaton et Toutânkhamon ; tombe déjà visitée dans l'Antiquité puis refermée (« presque intacte »). Questions `akhenaton`, `toutankhamon` relues : cohérentes.
17. **`chine-imperiale` (`chine-imperiale.js`, cartes `han`, `armee` et question `visages`)**
    - Avant (`han`) : « Les Chinois s'appellent encore aujourd'hui « Han ». »
    - Après (`han`) : « La plupart des Chinois (l'ethnie majoritaire) s'appellent encore aujourd'hui « Han ». »
    - Avant (`armee`) : « …des chevaux et des chars ; chaque visage est différent. »
    - Après (`armee`) : « …des chevaux et des chars, aux visages très variés. »
    - Avant (question `visages`, `explanation`) : « Chaque visage est différent. » → Après : « Les statues ont des visages très variés. »
    - Raison : nuance sur l'ethnie majoritaire Han et sur la fabrication modulaire avec finitions variées de l'armée de terre cuite ; accord de l'explication de `visages`. Autres questions (`liu-bang`, `han-nom`, `terre-cuite`, `xian`, `role-soldats`) relues : cohérentes.
18. **`gupta` (`gupta.js`, carte `chandragupta`)**
    - Avant : « et ses ports commercent avec le monde entier. »
    - Après : « et ses ports commercent de la Méditerranée à l'Asie du Sud-Est. »
    - Raison : éviter l'hyperbole anachronique « le monde entier ». Question `vikramaditya` relue : cohérente.
19. **`maurya` (`maurya.js`, carte `carte`)**
    - Avant : « À son apogée, l'empire couvre presque tout le sous-continent indien, de l'Afghanistan actuel jusqu'au sud du plateau du Deccan. Seule la pointe sud lui échappe. »
    - Après : « À son apogée, l'empire s'étend de l'Afghanistan actuel jusqu'au sud du plateau du Deccan, même si son contrôle y reste plus lâche que dans la vallée du Gange. La pointe sud lui échappe. »
    - Raison : nuance historiographique sur le contrôle maurya dans le Deccan (moins direct que dans le cœur gangétique). Question `pointe-sud` relue : toujours cohérente.
20. **`people/aretas-iv.json` (`description`) et `discoveries/petra.json` (`sections[1].texte`)**
    - Avant (`aretas-iv.json`) : « …il donne à Pétra ses plus beaux monuments et étend son royaume jusqu’à Hégra. »
    - Après (`aretas-iv.json`) : « …il donne à Pétra ses plus beaux monuments et règne sur un royaume qui s’étend au sud jusqu’à Hégra. »
    - Raison : Hégra relevait déjà de la sphère nabatéenne avant Arétas IV ; la nouvelle formulation évite d'attribuer sa conquête à Arétas IV.
    - Avant (`petra.json`) : « Abandonnée au Moyen Âge sauf par les Bédouins, elle est révélée aux Européens par l’explorateur Jean Louis Burckhardt en 1812. »
    - Après (`petra.json`) : « Abandonnée au Moyen Âge sauf par les Bédouins, elle est visitée en août 1812 par l’explorateur Jean Louis Burckhardt ; son récit, publié en 1822 après sa mort (1817), la fait connaître en Europe. »
    - Raison : distinguer la visite (août 1812) de la publication posthume (1822, après sa mort en 1817).

### Commandes lancées et résultat exact
- `npm run data` : OK (code 0) — 0 erreur, 0 alerte ; 5 époques, 214 civilisations, 811 fiches liées, 214 chapitres, 2 978 cartes, 3 723 questions (3 723 reliées à une carte, 0 hors cartes) + 2 103 générées ; Aventure : 99 tests réussis.
- `npm test` : OK (code 0, 43 s) — `eslint .` : 0 erreur (19 warnings préexistants hors périmètre) ; `npm run data` : OK ; `vite build` : built in 5.07s ; `playwright test` : 6 passed (25.7s).

### Sources principales
- Spec du ticket (vérifications du chef de projet du 26/12/2026) : Tarkanian & Hosler (*Latin American Antiquity*) pour *Castilla elastica* ; World History Encyclopedia (Valérien / Manzikert) ; Livius / Hérodote (route royale ~2 500 km) ; datations de Burger (Chavín) ; Cambridge University Library (Burckhardt, 1812 / 1817 / 1822) ; *Samguk yusa* et *Jewang ungi* (1287).

### Points d'attention / vérifications restantes (non cochées car commandes interdites ou hors rôle)
- **Claude Code** :
  - Lancer les 3 `grep` du critère 2 (`hévéa`, `Goguryeo`, `seul empereur romain`) sur l'ensemble de `front/content` et `front/src/data/revision` (dans les fichiers du ticket, 0 « hévéa », 0 « seul empereur romain », 1 seule ligne « Goguryeo » dans l'URL Wikipédia de `trois-royaumes-coree.json`).
  - Vérifier le diff des `id` contre `main` (critère 3) : aucun `id` modifié ni supprimé manuellement.
  - Lancer `npm run biais` (critère 4, commande non autorisée en relais) et les rapports éventuels (`questions-cartes`, `eclairs`, `links`).
- **Testeur (Opus)** :
  - Relecture factuelle séparée (critère 5), en particulier les points « à nuancer » sans source ouverte dans la spec : `huns` (`legende`), `maurya` (`carte` / Deccan), `japon-ancien` (`nara` / Fujiwara-kyō), `people/aretas-iv.json` (`Hégra`), `trois-royaumes-coree` (`seondeok` + fiche `sciences`), `gupta` (`chandragupta`), `egypte` (`amarna`), `chine-imperiale` (`han`, `armee` + `visages`), `perse` (`religion`).
### Vérifications du chef de projet (26/12/2026)
- Comparaison à `main` : 17 chapitres : id de cartes et de questions identiques ; `lot.mjs` : 315 questions avant et après, mêmes totaux de biais.
- `grep` : « hévéa » 0 ; « seul empereur romain » 0 ; « Goguryeo » 1 ligne (adresse web d'une source).
- Suite complète rejouée : lint 0 erreur, validateurs 0 erreur et 0 alerte, 99 tests unitaires, build, 6 e2e.
- Développement : `agy-neon`, étapes 1 à 7.

### Corrections après le premier verdict
Agent `redacteur` (Claude Code, Opus), 26/12/2026. « Avant » = texte du commit `1c4bd8a`. Les textes « Attendu » du testeur sont repris, sauf les écarts signalés (corrections 1 et 7).
1. **`chavin.js`, carte `chronologie`**
   - Avant : −500 « Nouveau Temple et apogée de l'influence de Chavín » ; −200 « Déclin progressif du centre religieux, jusque vers −200 ».
   - Après : −500 « Nouveau Temple et apogée de l'influence de Chavín (date approximative) » ; −200 « Fin du centre religieux, après un long déclin (date approximative) ».
   - Raison : dates discutées à signaler ; un libellé qui contient sa date est écarté des questions générées. **Écart** avec l'attendu (« Fin du déclin du centre religieux ») : « la fin du déclin » peut se lire comme une reprise, et ce libellé devient une réponse de question.
   - Questions générées depuis cette carte : 5 (`main`) → 2 (premier passage) → **4** (« vers 900 », « vers 500 », « vers 200 », ordre). Salle entière avec `carte-tello-qui` : 6 → 3 → 5. Seuil : 14 questions sur les cartes de Découvrir pour 10 demandées.
2. **`civs/chavin.json`**
   - Date clé −400 « Apogée du culte » : retirée, son texte passe dans la date clé −500.
   - Date clé −500 : « Le Nouveau Temple » → « Nouveau Temple et apogée » ; texte « Le temple est agrandi, sa porte ornée de colonnes et de rapaces sculptés ; le style de Chavín se diffuse dans une grande partie du Pérou. »
   - `reperes.apogee` : « Vers −500 à −250 » → « Vers −500 », précision « date discutée ».
   - Période −500 → −200 : « L'apogée » → « Le Nouveau Temple et le déclin » ; résumé complété par « puis le centre décline peu à peu ».
   - Raison : la fiche contredisait la carte. Fiche, cartes `chronologie` et `fin`, 17 questions rédigées et récap relus : plus aucune apogée après −500, aucun énoncé à changer.
   - Usages des dates clés vérifiés dans `front/scripts` et `front/src` : affichage de la fiche, points de la frise, index de recherche, liens entre fiches (cette date n'en portait pas) et chapitre automatique (seulement pour une salle sans chapitre rédigé, donc pas Chavín). Aucune question de la salle n'en dépend.
3. **`japon-ancien.js`, carte `nara`**
   - Avant : « Nara, première grande capitale durable » ; « En 710, après Fujiwara-kyō, la capitale s'installe durablement à Nara, dessinée en damier… »
   - Après : « Nara, première capitale durable » ; « En 710, la cour quitte Fujiwara-kyō, sa capitale depuis seulement seize ans, pour Nara, dessinée en damier… »
   - Raison : Fujiwara-kyō (694-710) était au moins aussi étendue ; le nom est maintenant expliqué. Questions `nara`, `plan`, `daibutsu` : cohérentes.
4. **`celtes.js`, carte `carte`**
   - Avant : « …une grande partie de l'Europe : Rome soumet la Gaule au Ier siècle av. J.-C., une grande partie de la Bretagne à partir de 43 apr. J.-C., mais jamais l'Irlande. »
   - Après : « …une grande partie de l'Europe. Rome soumet la Gaule au Ier siècle av. J.-C., puis une grande partie de l'île de Bretagne (l'actuelle Grande-Bretagne) à partir de 43 apr. J.-C., mais jamais l'Irlande. »
   - Raison : confusion possible avec la région française. Aucune question rattachée ; accord avec la carte `heritage`.
5. **`chine-imperiale.js`, carte `armee`**
   - Avant : « …compte des fantassins, des archers, des chevaux et des chars, aux visages très variés. »
   - Après : « …compte des fantassins et des archers aux visages très variés, des chevaux et des chars. »
   - Raison : les chars n'ont pas de visage. Questions `terre-cuite`, `xian`, `role-soldats`, `visages` : cohérentes.
6. **`egypte.js`, carte `amarna`**
   - Avant : « Après de brefs règnes, Toutânkhamon rétablit les anciens dieux… »
   - Après : « Après lui, un ou deux souverains règnent peu de temps, puis Toutânkhamon rétablit les anciens dieux… »
   - Raison : les règnes brefs semblaient être ceux de Toutânkhamon. Questions `akhenaton`, `toutankhamon` : cohérentes.
7. **`gojoseon.js`, carte `mythe-histoire`**
   - Avant : « …est le Samguk yusa du moine Iryeon (vers 1281), suivi peu après par le Jewang ungi (1287) — soit plus de 3 500 ans après la date qu'il donne. Les historiens le considèrent comme un récit fondateur, pas comme un fait prouvé. »
   - Après : « …le Samguk yusa du moine Iryeon, date d'environ 1281 apr. J.-C. : plus de 3 500 ans après la fondation qu'il raconte. Un autre livre, le Jewang ungi, rapporte aussi ce mythe en 1287. Les historiens y voient un récit fondateur, pas un fait prouvé. »
   - Raison : renvois peu clairs, ère manquante. **Écart** avec l'attendu (« le reprend en 1287 ») : « le » pouvait désigner le Samguk yusa, et « reprend » laissait croire à une copie ; la phrase suivante est raccourcie sans changer de sens. Questions `preuve`, `samguk`, `fete` : cohérentes (−2333 → 1281 : environ 3 600 ans).
8. **`perse.js`, carte `religion`**
   - Avant : « Les historiens débattent encore de leur lien exact avec le zoroastrisme, attribué au prophète Zarathoustra. »
   - Après : « Il est aussi le dieu du zoroastrisme, la religion attribuée au prophète Zarathoustra ; les historiens débattent encore du lien exact entre les rois et cette religion. »
   - Raison : « leur » renvoyait aux historiens ; le zoroastrisme est de nouveau présenté comme une religion. Questions `dieu`, `zarathoustra` et fiche : cohérentes.

Retouches de style :
- `chine-imperiale.js`, `han` : « La plupart des Chinois (l'ethnie majoritaire) s'appellent encore aujourd'hui « Han ». » → « La plupart des Chinois se disent encore aujourd'hui « Han ». » (parenthèse inutile ; `han-nom` cohérente).
- `trois-royaumes-coree.js`, `seondeok` : la parenthèse sur Cheomseongdae devient une phrase, placée après celle sur l'alliance avec la Chine (`seondeok`, `reines`, `cheomseongdae` cohérentes).
- `maurya.js`, `carte` : « même si son contrôle y reste plus lâche que dans la vallée du Gange » → « même s'il contrôle moins bien cette région que la vallée du Gange » (`pointe-sud` cohérente).
- `gupta.js`, `chandragupta` : « ses ports commercent de la Méditerranée à l'Asie du Sud-Est » → « ses ports commercent avec des pays lointains, de la Méditerranée à l'Asie du Sud-Est » (`vikramaditya` cohérente).

Vérifications (textes définitifs) :
- `verif.sh` : code 0 en 30 s ; lint 0 erreur (19 avertissements), validateurs code 0, 99 tests unitaires réussis, build OK, e2e 6 passed.
- `npm run data` : code 0, aucune erreur ni alerte ; 2 978 cartes, 3 723 questions rédigées (inchangé), 2 105 générées (2 103 avant ces corrections).
- `id` : 17 chapitres modifiés comparés à `main`, 550 `id` de cartes et de questions rédigées, 0 écart. Cette passe ne modifie aucun énoncé de question.
- `npm run biais` : rapport identique avant et après.

Points restants :
- Pas de nouvelle source consultée dans cette passe : faits vérifiés avec les sources du ticket, le verdict du testeur et mes connaissances.
- La fiche `chavin` garde « Le centre décline vers −200 » (`essentiel`) et la date clé −200 « Déclin de Chavín ». Compatible avec « Fin du centre religieux, après un long déclin », mais moins précis ; non demandé, donc non modifié.
- La question générée `carte-chronologie-annee--400` n'existe plus depuis le premier passage : son `id` vient de l'année, et la spec déplace l'apogée. À la lecture du code (non testé), un joueur qui n'aurait que cette question « à revoir » dans la salle ouvrirait une séance vide : `ARevoirPage.jsx` écarte les questions disparues, mais `quizzes.failed` les compte encore. Fragilité du code qui existait déjà, hors du ticket.

## Notes du testeur
### Verdict du 2026-12-26 : RENVOYÉ
- Tests : `verif.sh` (mêmes étapes que `npm test` et `npm run data`) → code 0 en 34 s : lint 0 erreur (19 avertissements), validateurs code 0, 99 tests unitaires réussis, build OK, e2e 6 passed. `npm run biais` → 3 723 questions ; énoncés et options des QCM et vrai / faux inchangés dans le diff, donc aucun signalement en plus.
- Critères :
  - 20 salles et fiches traitées dans les notes ✅ (avant, après, raison)
  - `grep` ✅ (« hévéa » 0 dans les fichiers olmèques, les 2 restants sont au Viêt Nam, à raison ; « Goguryeo » 1 ligne, une adresse web ; « seul empereur romain » 0)
  - `id` identiques à `main` ✅ (script : 550 cartes et questions, 17 chapitres, 0 écart)
  - données, biais et tests ✅
  - relecture factuelle ❌ (1 erreur, 1 contradiction carte / fiche, 1 libellé qui supprime des questions, 5 formulations trompeuses)
- Diff : conforme (23 fichiers de contenu de la liste et le ticket ; ni code, ni `.env`, ni test touché).
- Relecture factuelle (contenu) : 31 textes modifiés relus, avec toutes les questions des 8 chapitres signalés, les questions rattachées des 9 autres et les fiches liées ; 8 points à corriger, 4 retouches de style.
- Conformes : `olmeques` (carte et fiche), Valérien (3 textes), `germains`, `huns`, `xiongnu`, `goryeo`, `greco-bactriens`, `perse` (2 500 km), `petra`, `aretas-iv`, fiche `trois-royaumes-coree`, question `visages`.

- Corrections demandées :
  1. `chavin.js`, carte `chronologie` — le libellé « jusque vers −200 » contient sa propre date et −500 n'est plus signalé approximatif. Effet mesuré : les questions générées depuis les cartes passent de 5 à 2 (plus de question d'ordre, ni sur −200), et l'une demande « En quelle année » pour une date discutée. — Attendu : `-500` : « Nouveau Temple et apogée de l'influence de Chavín (date approximative) » ; `-200` : « Fin du déclin du centre religieux (date approximative) » (essayé : 4 questions, « vers 500 av. J.-C. »).
  2. `front/content/civs/chavin.json` (**à ajouter à `fichiers`** ; la spec demande d'adapter toute fiche qui cite « vers 400 ») — la fiche contredit la carte : « Apogée du culte » en −400, apogée « Vers −500 à −250 », période « L'apogée » de −500 à −200. — Attendu : retirer la date clé −400 ; date clé −500 : « Nouveau Temple et apogée », info « Le temple est agrandi, sa porte ornée de colonnes et de rapaces sculptés ; le style de Chavín se diffuse dans une grande partie du Pérou. » ; `reperes.apogee` : valeur « Vers −500 », précision « date discutée » ; période −500 → −200 : nom « Le Nouveau Temple et le déclin », résumé « Le temple s'agrandit ; ses images et son culte se diffusent de la côte aux hautes terres, puis le centre décline peu à peu. »
  3. `japon-ancien.js`, carte `nara` — « première **grande** capitale » est faux : Fujiwara-kyō (694-710), déjà bâtie en damier, était au moins aussi étendue que Nara d'après les fouilles. « Après Fujiwara-kyō » n'est pas expliqué. — Attendu : titre « Nara, première capitale durable » ; début du texte « En 710, la cour quitte Fujiwara-kyō, sa capitale depuis seulement seize ans, pour Nara, dessinée en damier sur le modèle de Chang'an, la capitale chinoise. » (suite inchangée).
  4. `celtes.js`, carte `carte` — « la Bretagne » sera lue comme la région française (c'est son sens partout ailleurs dans le jeu), et les deux-points n'introduisent pas une explication. — Attendu : « De l'Atlantique au Danube, les peuples celtes occupent une grande partie de l'Europe. Rome soumet la Gaule au Ier siècle av. J.-C., puis une grande partie de l'île de Bretagne (l'actuelle Grande-Bretagne) à partir de 43 apr. J.-C., mais jamais l'Irlande. »
  5. `chine-imperiale.js`, carte `armee` — « des chevaux et des chars, aux visages très variés » donne un visage aux chars. — Attendu : « …cette armée grandeur nature compte des fantassins et des archers aux visages très variés, des chevaux et des chars. »
  6. `egypte.js`, carte `amarna` — « Après de brefs règnes, Toutânkhamon… » se lit comme si ces règnes étaient les siens. — Attendu : « Après lui, un ou deux souverains règnent peu de temps, puis Toutânkhamon rétablit les anciens dieux ; sa tombe, presque intacte, est découverte en 1922. »
  7. `gojoseon.js`, carte `mythe-histoire` — « la date qu'il donne » et « le considèrent » ne renvoient plus clairement au mythe, « soit » n'enchaîne pas, et « 1281 » a perdu « apr. J.-C. » dans une salle datée av. J.-C. — Attendu : « Le plus ancien livre conservé qui raconte le mythe de Dangun, le Samguk yusa du moine Iryeon, date d'environ 1281 apr. J.-C. : plus de 3 500 ans après la fondation qu'il raconte. Un autre livre, le Jewang ungi, le reprend en 1287. Les historiens voient dans ce mythe un récit fondateur, pas un fait prouvé. » (fin inchangée).
  8. `perse.js`, carte `religion` — « leur lien » renvoie aux historiens, et le zoroastrisme n'est plus présenté comme une religion alors que la question `zarathoustra` porte dessus. — Attendu : « Les rois honorent Ahura Mazda, dieu de la lumière et de la vérité, en lutte contre le mal. Il est aussi le dieu du zoroastrisme, la religion attribuée au prophète Zarathoustra ; les historiens débattent encore du lien exact entre les rois et cette religion. Les cultes locaux restent tolérés. »
- Retouches de style (même passage, non bloquantes) :
  - `chine-imperiale.js`, `han` : « La plupart des Chinois se disent encore aujourd'hui « Han ». » (sans la parenthèse).
  - `trois-royaumes-coree.js`, `seondeok` : sortir la parenthèse : « Première femme à régner sur un royaume coréen, elle prépare l'alliance avec la Chine qui permettra l'unification. Elle fait construire la tour de Cheomseongdae, qui servait sans doute à observer le ciel, même si son usage exact reste discuté. Deux autres reines… »
  - `maurya.js`, `carte` : « même s'il contrôle moins bien cette région que la vallée du Gange » plutôt que « contrôle plus lâche ».
  - `gupta.js`, `chandragupta` : « ses ports commercent avec des pays lointains, de la Méditerranée à l'Asie du Sud-Est ».
- Même fait ailleurs, hors des fichiers du ticket (au chef de projet de décider) :
  - `discoveries/armee-de-terre-cuite.json` : « les visages sont tous différents » → « les visages sont très variés » (contredit la carte `armee` corrigée ; à ajouter de préférence à ce ticket).
  - `people/seondeok-de-silla.json` : « l'observatoire de Cheomseongdae » → « la tour de Cheomseongdae, sans doute un observatoire ».
  - `civs/xiongnu.json`, `reperes.langues` : « pas d'écriture » → « presque aucun texte conservé ».
  - `civs/egypte.json` : Toutânkhamon règne dès −1336, année de la mort d'Akhénaton : aucun règne bref entre les deux.
  - `celtes` : moissonneuse « tirée » (carte `artisans`) ou « poussée » (fiche) par un animal ; Pline la décrit poussée.
  - Sans contradiction : Pétra et Burckhardt, Hégra, route royale, Dangun, fléau de Dieu, Romain IV.

### Décision du chef de projet (26/12/2026)
- Corrections 1 à 8 et les 4 retouches de style : à faire, en une seule passe (`redacteur`, Opus).
- `front/content/civs/chavin.json` ajouté à `fichiers` : la spec validée demandait déjà d'adapter toute fiche qui cite « vers 400 », le fichier manquait à la liste.
- Les 5 points « hors des fichiers du ticket » restent hors périmètre : ils vont dans un ticket `idee` séparé.

### Contrôle du chef de projet après corrections (26/12/2026)
- Diff `60945f4` relu en entier : corrections 1 à 8 et 4 retouches présentes, les deux écarts du rédacteur sont acceptés.
- `nara` : recherche web ; l'étendue de Fujiwara-kyō repose sur une reconstitution discutée. Le texte corrigé n'affirme plus rien sur la taille, seulement les dates (694-710).
- Question générée `carte-chronologie-annee--400` (`chavin`) disparue avec la date retirée. Lu dans le code, non testé : un `id` disparu reste dans `quizzes.failed`, `ARevoirPage.jsx` l'écarte et peut ouvrir une séance vide. Défaut du code antérieur au ticket → ticket `idee` séparé.

### Verdict du 2026-12-26 (seconde revue) : VALIDÉ, sans réserve
- Tests : `verif.sh` → code 0 en 32 s (lint 0 erreur, 19 avertissements ; validateurs code 0 ; 99 tests unitaires réussis ; build OK ; e2e 6 passed). `npm run biais` : mêmes totaux qu'à la première revue.
- Critères :
  - 20 salles et fiches traitées dans les notes ✅ (avant, après, raison, corrections comprises)
  - `grep` ✅ (« hévéa » : seulement le Viêt Nam ; « Goguryeo » : 1 ligne, une adresse web ; « seul empereur romain » : 0)
  - `id` identiques à `main` ✅ (550 cartes et questions, 17 chapitres, 0 écart)
  - données, biais et tests ✅
  - relecture factuelle ✅ (0 erreur, aucune contradiction restante dans le périmètre)
- Diff : conforme (24 fichiers de contenu de la liste et le ticket).
- Relecture factuelle (contenu) : les 8 corrections et les 4 retouches sont en place ; textes réécrits relus comme neufs, avec leurs questions, et fiche `chavin` relue en entier ; 0 erreur.
- Écarts du rédacteur, acceptés tous les deux :
  - `chavin`, −200 : « Fin du centre religieux, après un long déclin » est plus clair que mon texte et s'accorde avec la carte `fin`. Questions générées depuis la carte : 4, toutes avec « vers ».
  - `gojoseon` : « rapporte aussi ce mythe en 1287 » évite de laisser croire à une copie.
- Fiche `chavin` : « Le centre décline vers −200 » et la date clé « Déclin de Chavín » sont compatibles avec les cartes : −200 est la fin de la fourchette, le texte de la date clé décrit un centre qui a déjà perdu son rôle, et la période dit « décline peu à peu ». Plus précis, à joindre au ticket `idee` : « Le centre décline peu à peu jusque vers −200 ».
- Points laissés au ticket `idee` : aucun n'empêche la validation.
  - Armée de terre cuite : « tous différents » est plus affirmatif que « très variés », sans le contredire (j'avais écrit « contredit », c'était trop fort) ; la question `visages` reste juste avec les deux.
  - Seondeok et Xiongnu : nuance absente de la fiche, aucune question faussée.
  - Égypte : la liste des pharaons est annoncée comme une sélection aux dates approximatives.
  - `celtes`, moissonneuse « tirée » : vraie erreur, mais antérieure, sur une carte que le ticket ne touche pas et sans question. À corriger en premier.
  - Question générée `carte-chronologie-annee--400` disparue : lu dans le code, non testé. Pas de progression perdue : `failed` est remplacé à l'épreuve suivante, `composerEpreuve` ignore les `id` absents, et la séance vide garde son bouton « Quitter ». Seul un joueur qui a raté cette question est concerné.
