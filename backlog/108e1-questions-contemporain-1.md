---
id: 108e1
titre: Questions du Contemporain, lot 1 — Europe de l'Ouest et du Nord (8 salles)
statut: done
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/france-contemp.js, front/src/data/revision/royaume-uni.js, front/src/data/revision/allemagne.js, front/src/data/revision/union-europeenne.js, front/src/data/revision/pays-nordiques.js, front/src/data/revision/italie-contemp.js, front/src/data/revision/espagne-contemp.js, front/src/data/revision/grece-moderne.js]
---
## Contexte
Lot 1 sur 5 du Contemporain (tickets 108 et 109, 45 salles), dernière époque de la passe. État au 28/12/2026 sur ces 8 salles (mêmes signaux que `npm run biais`) : 141 questions rédigées, dont 112 QCM ; bonne réponse la plus longue, ex æquo compris : 52,7 % des QCM, strictement 25,0 % ; strictement la plus courte : 9,8 % ; stratégie « écarter la plus longue et la plus courte » : 23,0 % ; **11 questions signalées** (dont 1 leurre(s) suspect(s) et 1 réponse(s) dans l'énoncé) ; vrai / faux : 17 « vrai » sur 21. Il manque environ 12 questions « pourquoi ».
Salles du tronc : `france-contemp`, `royaume-uni`, `allemagne`, `union-europeenne`. Les autres sont des annexes.
À faire après : 108d4. Modèles : tickets 108d3 et 108d4 (specs et notes), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

**Moteur** (décision du cadrage, sprint 009) : agent `redacteur` sur Opus directement, sans passer par `scripts/relais.sh`.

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
- **Relecture complète** : relire toutes les questions des 8 salles, y compris celles qui ne sont pas modifiées, et corriger toute erreur trouvée dans une question. Une erreur dans une **carte** est signalée dans les notes, pas corrigée.
- **Pièges qui ont fait renvoyer les lots du Moyen Âge** (sprint 007) :
  - leurre vrai en partie, ou défendable si on connaît le sujet ;
  - nom demandé ailleurs cité dans une liste d'ordre ;
  - réponse qui se déduit, mais que la carte n'écrit pas ;
  - superlatif (« le plus grand », « le premier ») plus large que ce que dit la carte ;
  - relier une question d'Approfondir à une carte de Découvrir la sort d'Approfondir : comparer `npm run eclairs` salle par salle avec `main`.
- **Pièges trouvés au lot 108d1** :
  - nom propre inventé comme leurre (compagnie, ville, traité) : tout leurre est un vrai nom, faux pour la question ;
  - élément d'une liste d'ordre qui cite la réponse d'une autre question du chapitre, même si `main` le faisait déjà : contrôler chaque liste ;
  - question plus affirmative que la carte (« roi de Hongrie » pour « d'une partie de la Hongrie », « ses plus célèbres victoires »).
- **Pièges trouvés au lot 108d2** :
  - élément d'une liste d'ordre qui s'est produit plusieurs fois à des dates différentes (deux batailles du même lieu, ville prise deux fois) : préciser lequel, ou en choisir un autre ;
  - traduction ou surnom dont un leurre est un second sens réel ;
  - mot ambigu (« religion » pour une branche de l'islam).
- **Pièges trouvés au lot 108d3** :
  - nom d'un élément d'ordre qui désigne deux événements ou deux objets d'époques différentes (« navires noirs », « traité de Ganghwa ») ;
  - traité ou accord cité comme leurre alors qu'il porte sur le même sujet la même année ;
  - explication qui généralise (« des marchands enlèvent » quand la carte dit « certains »).
- **Pièges trouvés au lot 108d4** : pays ou ville qui a vraiment tenu ce rôle à un autre moment (autre colonisateur, ancienne capitale) : dater l'énoncé ou changer le leurre.
- **Sources en ligne** : client générique, sans se faire passer pour un navigateur ; un site qui refuse ou limite l'accès n'est pas relancé. Aucun texte copié.
- **Limite de 2020** (décision du cadrage) : les cartes et les fiches s'arrêtent en 2020. Aucune question ne doit être fausse ou périmée aujourd'hui : pas de « actuel », « aujourd'hui », « toujours au pouvoir », « le dernier », « le plus récent » pour un fait qui a pu changer depuis ; dater l'énoncé (« en 2020 », « en 1990 »). Vaut aussi pour les « record », « seul » et « premier » contemporains. Ne rien ajouter sur la période 2021-2025 (ticket 110).
- **Sujets sensibles** (décision du cadrage), dans ce lot : Shoah et nazisme, Vichy et collaboration, colonisation et décolonisation, guerre civile et franquisme, fascisme, dictature des colonels, Brexit et construction européenne (aucun jugement).
  - aucun leurre fantaisiste ou humoristique sur un massacre, un génocide, l'esclavage ou une dictature ;
  - aucun « faux » (vrai / faux) ni leurre qui reprend une thèse négationniste, raciste ou de propagande ;
  - aucun bilan humain débattu sans « selon les estimations », et pas de question sur un chiffre débattu ;
  - aucun camp désigné comme seul responsable quand la carte ne le dit pas ; mots neutres ;
  - personnes vivantes : seulement des faits établis et écrits sur la carte ; aucun leurre qui leur prête un crime ou une faute.
- Cas normaux (nom propre long) : ils peuvent rester, listés avec leur raison dans les notes.
- **Aucun `id` renommé ni supprimé** ; chaque question garde une `carte` où sa réponse se lit ; `cards` et `recap` ne changent pas.
- Hors périmètre : cartes, fiches, autres salles, code.

## Critères d'acceptation
- [x] `npm run biais` : au plus 5 questions encore signalées sur les 8 salles, chacune justifiée dans les notes ; 0 leurre suspect ; 0 réponse dans l'énoncé.
- [x] Bonne réponse la plus longue (ex æquo compris) : moins de 30 % des QCM du lot (avant : 52,7 %).
- [x] Bonne réponse strictement la plus courte : au plus 30 % des QCM du lot, et pas plus de la moitié dans une salle.
- [x] Pas d'indice de longueur : écarter l'option la plus longue et la plus courte, puis tirer au sort, donne au plus 35 % de bonnes réponses sur les QCM du lot (chiffre et méthode dans les notes).
- [x] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [x] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [x] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [x] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [x] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : agent redacteur (Opus) | Heure : - | En cours : terminé
- [x] Étape 1 : `france-contemp.js`
- [x] Étape 2 : `royaume-uni.js`
- [x] Étape 3 : `allemagne.js`
- [x] Étape 4 : `union-europeenne.js`
- [x] Étape 5 : `pays-nordiques.js`
- [x] Étape 6 : `italie-contemp.js`
- [x] Étape 7 : `espagne-contemp.js`
- [x] Étape 8 : `grece-moderne.js`
- [x] Étape 9 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens, réponses soufflées, limite de 2020, sujets sensibles
- [x] Étape 10 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Agent** : `redacteur` (Opus). **Fichiers** : les 8 chapitres et ce ticket. `cards` et `recap` identiques à `main`. Un commit `wip` après la première rédaction des 8 salles, puis relecture des 153 questions et retouches.

### Chiffres avant → après (lot)
- Questions : 141 → **153** (112 → 124 QCM, 21 vrai / faux, 8 questions d'ordre). Total du site : 3834 → 3846.
- Signalées par `biais` : 11 → **0** ; leurres suspects : 1 → **0** ; réponse dans l'énoncé : 1 → **0**. Aucune question à justifier.
- Bonne réponse la plus longue, ex æquo compris : 52,7 % → **27,4 %** (20 des 34 sont des égalités, surtout des dates à 4 chiffres) ; strictement : 25,0 % → **11,3 %**.
- Bonne réponse strictement la plus courte : 9,8 % → **12,9 %** ; au plus 4 sur 16 dans une salle (`france-contemp`).
- Stratégie « écarter la plus longue et la plus courte, puis tirer au sort » : 23,0 % → **29,4 %**. Toutes les options de longueur maximale ou minimale sont écartées ; 25 % compté quand il ne reste rien (`lot.mjs`, scratchpad).
- Écart visible (au moins 4 caractères et 15 %) : 13 → **0**.
- Vrai / faux : 17 → **11 « vrai » sur 21 (52,4 %)**. Passées à « faux » : `france-contemp/louis-xvi` et `ve-republique`, `royaume-uni/gouverne`, `union-europeenne/nobel`, `espagne-contemp/philippines`, `grece-moderne/civile`.
- « Pourquoi » : 0 → **12** (2 par salle du tronc, 1 par annexe), toutes sur des cartes `tier: 1`.

### `id` ajoutés (12 QCM), aucun retiré
`france-contemp/effet-1815` (carte `napoleon`) et `raison-appel` (`seconde`), `royaume-uni/effet-waterloo` (`waterloo`) et `raison-familles` (`victoria`), `allemagne/cause-unite` (`unification`) et `cause-crise` (`weimar`), `union-europeenne/role-commission` (`institutions`) et `effet-schengen` (`marche`), `pays-nordiques/effet-hiver` (`hiver`), `italie-contemp/cause-emigration` (`emigration`), `espagne-contemp/effet-exil` (`guerre-civile`), `grece-moderne/effet-chute` (`democratie`).

### Champ `carte` changé (toutes des cartes de Découvrir)
- `allemagne/unification` : `bismarck` → `unification` (l'année y est écrite en clair).
- `royaume-uni/ordre` : `waterloo`, `victoria`, `guerres`, `brexit` → `union`, `waterloo`, `guerres`, `brexit`. `espagne-contemp/ordre` : `chronologie` → `independance`, `chronologie`.
- `eclairs`, questions lisibles en Découvrir, `main` → branche : `france-contemp` 15 → 17, `royaume-uni` 13 → 15, `allemagne` 16 → 18, `union-europeenne` 16 → 18, `pays-nordiques` 12 → 13, `italie-contemp` 13 → 14, `espagne-contemp` 16 → 17, `grece-moderne` 13 → 14. Approfondir identique partout.

### Même `id`, fait demandé différent (à regarder de près)
- `allemagne/shoah` : ne demande plus le nombre de victimes mais le sens du mot. Les leurres « 600 000 » et « 1 million » minimisaient le génocide ; le chiffre reste dans l'explication et sur la carte.
- `allemagne/auschwitz` : « le plus grand » retiré, la carte ne le dit pas ; un autre camp comme leurre aurait été défendable, d'où des lieux liés au nazisme ou à l'après-guerre.
- `france-contemp/ddhc` : le texte adopté le 26 août 1789, au lieu du sens du sigle (leurres inventés). `louis-xvi` : ordre des faits, au lieu de l'année. `regimes-ordre` : « Ve République » n'était pas sur la carte `regimes` ; remplacée, avec la IIIe, par la Restauration et la IIe République.
- `union-europeenne/nobel` : quel prix, au lieu de l'année. `espagne-contemp/guerilla` : la « petite guerre » n'était pas sur la carte ; la question demande le nom des attaques. `pays-nordiques/nobel` : l'invention de 1867, au lieu de l'origine de sa fortune.
- `grece-moderne/colonels` : le surnom des militaires, car « dictature » était dans l'énoncé et la réponse. `capitale` : datée de 1896.

### Réponses soufflées corrigées (principales)
- `allemagne` : 1933 (énoncé de `weimar`, explication de `coup`). `union-europeenne` : 1979 (`veil`), les noms des traités (`ordre`), le nombre 27 (`six`).
- `italie-contemp` : 1861 (`rome`), la marche sur Rome et le référendum (`ordre`, `marche`), les chemises rouges et noires (`chemises`, `garibaldi`, `falcone`).
- `espagne-contemp` : Madrid et les Philippines (`ordre`), Franco (`aide`). `grece-moderne` : Athènes et les colonels (`ordre`). `royaume-uni` : la bataille d'Angleterre et Victoria (`ordre`). `pays-nordiques` : la constitution (`ordre`), les dates qui désignaient la réponse (`femmes`).

### Limite de 2020
- Datées : `union-europeenne/membres` et `euro-tous` (« en 2020 »). `effet-schengen` dit « en principe », car des contrôles peuvent être rétablis.
- Au présent, car encore vrais : la capitale et le régime de l'Espagne, le siège et le rôle de la Commission, les fêtes nationales.
- `royaume-uni/elisabeth` (70 ans de règne) dépasse 2020, mais la carte le dit et le fait ne changera plus. Question inchangée.

### Leurres écartés parce que défendables (principaux)
- `royaume-uni/turing` : Lorenz, chiffre allemand auquel Turing a travaillé (source lue). `churchill` : Chamberlain, encore Premier ministre début 1940.
- `grece-moderne/capitale` : Nauplie, première capitale officielle (source lue). `othon` : l'Autriche, il est né à Salzbourg (source lue).
- `france-contemp/zola` : Clemenceau, dont le journal publie le texte. `espagne-contemp/aide` : le Portugal, qui soutient Franco. `italie-contemp/risorgimento` : « La Renaissance », traduction donnée par la carte.

### Points moins sûrs
- `grece-moderne/capitale` : aucune carte n'écrit « capitale » ; la carte `chronologie` cite seulement les Jeux d'Athènes de 1896. Déjà le cas sur `main`.
- `grece-moderne/effet-chute` : de mémoire, le régime militaire avait déjà proclamé la république en 1973 ; le référendum de 1974 tranche. La question suit la carte.
- `espagne-contemp/effet-exil` : beaucoup de réfugiés sont rentrés ensuite ; la question porte sur 1939.
- `royaume-uni/esclavage` : loi de 1833, appliquée à partir de 1834 ; la question suit la carte. Le leurre 1807 est la date de la traite, sur la même carte.
- `royaume-uni/trafalgar` : le leurre Navarin (1827) est une victoire alliée, pas seulement britannique ; la date de 1805 l'écarte.
- `pays-nordiques/pays` : la Finlande est citée dans d'autres énoncés, l'indice est inévitable.

### Commandes (sur le texte final)
- `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3846 questions, 100 tests unitaires).
- `npm run lint` et `npm run test:e2e` (les deux parties de `npm test`, lancées en même temps, `BROWSER=none`) → codes 0 et 0 : 0 erreur et 19 avertissements, build, e2e 6 réussis (18,7 s).
- `biais`, `questions-cartes`, `eclairs` → code 0 ; aucune des 8 salles dans les listes de `biais` ; 0 salle sous le seuil ; rapports comparés à ceux de `main` (copie séparée), aucune baisse.
- `id`, `cards`, `recap` : `lot.mjs`, « structure : OK ». Réponses soufflées : `souffle-e1.mjs` (scratchpad), tri à la main.

### Sources
- Les cartes des 8 salles. Phrases filtrées par mots-clés (Wikipédia, API, client générique, pas les articles entiers) : « Alan Turing », « President of the European Parliament », « Paul-Henri Spaak », « Robert Schuman », « Dos de Mayo Uprising », « Joseph Bonaparte », « Nafplio », « Otto of Greece », « Winter War », « European Commission », « Enlargement of the eurozone », « Saint Helena », « Women's suffrage », et en français la loi de 1905.
- Tout le reste (leurres, dates hors cartes) est vérifié **de mémoire**.

### Cartes à corriger plus tard (signalé, non corrigé)
- `union-europeenne/schuman` : « Il préside ensuite la première assemblée européenne » est inexact. La première, celle de la CECA (1952), est présidée par Paul-Henri Spaak ; Schuman est le premier président de l'Assemblée parlementaire européenne, qui lui succède (sources lues ; 1958, de mémoire). Texte proposé : « En 1958, il devient le premier président de l'Assemblée parlementaire européenne, ancêtre du Parlement. »
- `espagne-contemp/mayo` : l'ordre des phrases fait croire que Joseph est déjà roi le 2 mai 1808 ; il le devient après le soulèvement (source lue). Texte proposé : « Le 2 mai 1808, Madrid, la capitale, se soulève contre les troupes françaises. Napoléon impose ensuite son frère Joseph comme roi d'Espagne : c'est le début d'une longue guerre d'indépendance. »
- `grece-moderne/jeux` : « la délégation grecque ouvre toujours le défilé » : de mémoire, exception à Athènes en 2004, à vérifier. Aucune question ne porte dessus.

### Corrections après revue
Ces textes et ces chiffres remplacent ceux des sections précédentes. Aucun `id` ajouté ni retiré.
- Les 4 corrections du testeur, texte pour texte : `grece-moderne/capitale` (demande maintenant l'année de la reconnaissance de l'indépendance ; même `id`, même carte, fait différent), `grece-moderne/effet-chute`, `italie-contemp/ordre`, `allemagne/cristal`.
- **Réponse non écrite sur sa carte**, cherchée dans les 153 questions (`lisible-e1.mjs`, scratchpad, puis tri à la main) : aucun autre cas. Les écarts restants sont des reformulations (« chômage de masse » pour « millions de chômeurs »).
- **Élément d'ordre à double sens**, cherché dans les 8 listes : 1 autre cas net, corrigé. `pays-nordiques/ordre` : « Indépendance de la Norvège » vaut pour 1905, mais aussi pour la tentative de 1814 (source lue), qui changerait l'ordre. Remplacée par « Première remise des prix Nobel » (1901) ; champ `carte` : `chronologie` → `chronologie`, `nobel` (deux cartes `tier: 1`).
  - Gardés, car l'ordre ne change pas : la bataille de la Somme (1916, 1918, 1940), la guerre des Duchés (1848 et 1864). « Naissance de la République italienne » est gardée aussi : c'est le titre de la carte, malgré l'État napoléonien du même nom (1802).
- **Chiffres du lot** : 153 questions, 124 QCM, 0 signalée ; plus longue 28,2 % (strictement 11,3 %) ; strictement la plus courte 12,9 % ; stratégie 29,2 % ; écart visible 0 ; 11 « vrai » sur 21 ; « structure : OK ».
- **Commandes** : `npm run data` → code 0, 0 erreur, 0 alerte ; `biais`, `eclairs`, `questions-cartes` → code 0, 0 salle sous le seuil, `eclairs` identique à celui d'avant les corrections ; `npm run lint` et `npm run test:e2e` lancés ensemble (`BROWSER=none`) → codes 0 et 0 : 0 erreur et 19 avertissements, 6 e2e réussis (24,0 s).
- **Source ajoutée** (phrases filtrées, Wikipédia en anglais) : « Norway in 1814 ».

## Notes du testeur
### Verdict du 2026-12-28 : RENVOYÉ
- Tests : `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3846 questions, 100 tests unitaires). `npm run lint` et `npm run test:e2e` lancés ensemble (équivalent de `npm test`) → codes 0 et 0 : 0 erreur, 19 avertissements, build, 6 e2e réussis (22,7 s). `biais`, `questions-cartes`, `eclairs` → code 0.
- Critères :
  - `biais` ✅ (0 signalée, 0 leurre suspect, 0 réponse dans l'énoncé sur les 8 salles)
  - Bonne réponse la plus longue ✅ (34 / 124 = 27,4 %, recalculé par un script séparé ; strictement 11,3 %)
  - Strictement la plus courte ✅ (16 / 124 = 12,9 % ; au plus 4 sur 16, `france-contemp`)
  - Stratégie « écarter les extrêmes » ✅ (29,4 %, recalculé)
  - Vrai / faux ✅ (11 « vrai » sur 21, 52,4 %)
  - « Pourquoi » ✅ (2 par salle du tronc, 1 par annexe, cartes `tier: 1`)
  - `id`, `cards`, `recap` ✅ (tout sauf `quiz` identique à `main`, 0 `id` perdu, 12 ajoutés, 0 doublon)
  - `questions-cartes` et `eclairs` ✅ (comparés à une copie de `main` : 0 salle sous le seuil, aucune baisse, Approfondir identique)
  - Relecture factuelle ❌ (une réponse ne se lit pas sur sa carte, voir correction 1)
- Diff : conforme (8 chapitres et le ticket ; aucun code, aucun test touché).
- Relecture factuelle (contenu) : 153 questions relues face à leur carte, 1 bloquante, 3 retouches. Sources lues (Wikipédia, API, client générique) : référendums grecs de 1973 et 1974, protocole de Londres de 1830, prise de Rome et siège de 1849, putsch de Munich, Shoah, Robert Schuman, Joseph Bonaparte, défilé de 2004, Turing et Enigma. Tout le reste est vérifié de mémoire.
- Corrections demandées :
  1. **Bloquante** — `grece-moderne/capitale` — la carte `chronologie` cite les Jeux d'Athènes, jamais le mot « capitale » : la réponse demande une connaissance extérieure (principe 3, guide « Relier les questions aux cartes »). Le défaut existait sur `main`, mais la spec demande une carte où la réponse se lit. Même `id`, même carte, texte proposé : `prompt: 'En quelle année l’indépendance de la Grèce est-elle reconnue ?', options: ['1830', '1815', '1848', '1878'], answer: 0`. Aucun autre énoncé, élément d'ordre ou explication du chapitre ne donne 1830.
- Retouches non bloquantes, à faire dans le même passage :
  2. `grece-moderne/effet-chute` — les militaires ont aboli la monarchie en juin 1973 ; le référendum de décembre 1974 confirme (sources lues). « abolit » est l'usage courant et suit la carte, une seule réponse reste possible. Plus exact, même longueur : `'Un référendum écarte la monarchie'`.
  3. `italie-contemp/ordre` — « Prise de Rome » désigne d'ordinaire 1870, mais la ville est aussi prise en 1849 et en 1944, et 1944 changerait l'ordre. Remplacer par `'Rome devient la capitale du royaume'` (carte `etapes`).
  4. `allemagne/cristal` — le leurre « La Saint-Barthélemy » (1572) n'est pas de la même époque. Remplacer par `'Le putsch de Munich'` (1923).
- Les 4 textes ont été essayés dans une copie : `data`, `biais`, `eclairs`, `questions-cartes` → code 0, 0 signalée sur les 8 salles, plus longue 28,2 %, plus courte 12,9 %, stratégie 29,2 %, `eclairs` inchangé.
- Points tranchés, à garder tels quels : `royaume-uni/elisabeth` (règne terminé, la carte le dit, le fait ne changera plus) ; `allemagne/shoah` (définition exacte, leurres réels et distincts, rien de négationniste ; le chiffre est dans l'explication) ; `allemagne/auschwitz` (aucun des trois autres lieux n'a été un centre de mise à mort ; retirer « le plus grand » est justifié).
- Cartes à corriger dans un autre ticket :
  - `union-europeenne/schuman` : confirmé, Schuman est de 1958 à 1960 le premier président de l'Assemblée parlementaire européenne ; le texte proposé par le développeur convient.
  - `espagne-contemp/mayo` : confirmé, Joseph devient roi après le 2 mai 1808 ; le texte proposé convient.
  - `grece-moderne/jeux` : confirmé, « toujours » est faux : à Athènes en 2004, l'équipe grecque est entrée la dernière, seul son porte-drapeau ouvrait le défilé. Proposé : « la délégation grecque ouvre d'ordinaire le défilé ».
  - `grece-moderne/democratie` : « un référendum abolit la monarchie » → « un référendum confirme la fin de la monarchie ».

### Verdict du 2026-12-28 (2e revue, commit a2a9cfb) : VALIDÉ
- Tests : `npm run data` → code 0, 0 erreur, 0 alerte, 100 tests unitaires. `biais`, `eclairs`, `questions-cartes` → code 0, 0 salle sous le seuil. `npm run lint` et `npm run test:e2e` lancés ensemble (équivalent de `npm test`) → codes 0 et 0 : 0 erreur, 19 avertissements, build, 6 e2e réussis (23,8 s).
- Critères, tous ✅ (recalculés par un script séparé) : 0 question signalée sur les 8 salles ; plus longue 35 / 124 = 28,2 % ; strictement la plus courte 12,9 % (au plus 4 sur 16) ; stratégie 29,2 % ; 11 « vrai » sur 21 ; « pourquoi » 2 par salle du tronc, 1 par annexe ; hors `quiz`, chapitres identiques à `main`, 0 `id` perdu, 12 ajoutés.
- Diff : conforme. Depuis la 1re revue (8405056), seules 5 questions ont changé.
- Relecture factuelle (contenu) : 5 questions relues avec leur chapitre, 0 erreur ; les 148 autres sont inchangées depuis la 1re revue.
  - `grece-moderne/capitale` et `effet-chute`, `italie-contemp/ordre`, `allemagne/cristal` : textes demandés, appliqués mot pour mot.
  - `pays-nordiques/ordre` : 1901 se lit sur la carte `nobel`, les trois autres dates sur `chronologie` (deux cartes de Découvrir). Ordre unique : 1864, 1901, 1917, 1944 ; il tient aussi avec la guerre de 1848 et la souveraineté islandaise de 1918. Aucune réponse du chapitre soufflée.
- Corrections demandées : aucune. Les 4 cartes signalées à la 1re revue restent à corriger dans un autre ticket.
