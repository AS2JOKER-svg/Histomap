---
id: 108d1
titre: Questions des Temps modernes, lot 1 — Europe de l’Ouest et du Nord (9 salles)
statut: done
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/espagne.js, front/src/data/revision/portugal.js, front/src/data/revision/italie-renaissance.js, front/src/data/revision/france-mod.js, front/src/data/revision/monarchie-habsbourg.js, front/src/data/revision/angleterre-mod.js, front/src/data/revision/provinces-unies.js, front/src/data/revision/suede-empire.js, front/src/data/revision/danemark-norvege.js]
---
## Contexte
Lot 1 sur 4 des Temps modernes (tickets 108 et 109, 35 salles). État au 28/12/2026 sur ces 9 salles (mêmes signaux que `npm run biais`) : 154 questions rédigées, dont 122 QCM ; bonne réponse la plus longue, ex æquo compris : 51,6 % des QCM, strictement 41,8 % ; strictement la plus courte : 10,7 % ; stratégie « écarter la plus longue et la plus courte » : 19,3 % ; **22 questions signalées** (dont 1 leurre(s) suspect(s) et 2 réponse(s) dans l'énoncé) ; vrai / faux : 16 « vrai » sur 23. Il manque environ 11 questions « pourquoi ».
Salles du tronc : `espagne`, `italie-renaissance`, `france-mod`. Les autres sont des annexes.
À faire après : 125a, 125b, 123. Modèles : tickets 108c6 à 108c8 (specs et notes), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

**Moteur** (décision du cadrage, sprint 008) : agent `redacteur` sur Opus directement, sans passer par `scripts/relais.sh`.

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
- **Relecture complète** : relire toutes les questions des 9 salles, y compris celles qui ne sont pas modifiées, et corriger toute erreur trouvée dans une question. Une erreur dans une **carte** est signalée dans les notes, pas corrigée.
- **Pièges qui ont fait renvoyer les lots du Moyen Âge** (sprint 007) :
  - leurre vrai en partie, ou défendable si on connaît le sujet ;
  - nom demandé ailleurs cité dans une liste d'ordre ;
  - réponse qui se déduit, mais que la carte n'écrit pas ;
  - superlatif (« le plus grand », « le premier ») plus large que ce que dit la carte ;
  - relier une question d'Approfondir à une carte de Découvrir la sort d'Approfondir : comparer `npm run eclairs` salle par salle avec `main`.
- **Sources en ligne** : client générique, sans se faire passer pour un navigateur ; un site qui refuse ou limite l'accès n'est pas relancé. Aucun texte copié.
- **Sujets sensibles du lot** : guerres de Religion et persécutions (Saint-Barthélemy, Inquisition, expulsions) : faits établis, sans jugement sur une religion ; traite et colonies citées pour le Portugal, l’Espagne, l’Angleterre et les Provinces-Unies : ne jamais les présenter comme un simple commerce.
- Cas normaux (nom propre long) : ils peuvent rester, listés avec leur raison dans les notes.
- **Aucun `id` renommé ni supprimé** ; chaque question garde une `carte` où sa réponse se lit ; `cards` et `recap` ne changent pas.
- Hors périmètre : cartes, fiches, autres salles, code.

## Critères d'acceptation
- [x] `npm run biais` : au plus 5 questions encore signalées sur les 9 salles, chacune justifiée dans les notes ; 0 leurre suspect ; 0 réponse dans l'énoncé.
- [x] Bonne réponse la plus longue (ex æquo compris) : moins de 30 % des QCM du lot (avant : 51,6 %).
- [x] Bonne réponse strictement la plus courte : au plus 30 % des QCM du lot, et pas plus de la moitié dans une salle.
- [x] Pas d'indice de longueur : écarter l'option la plus longue et la plus courte, puis tirer au sort, donne au plus 35 % de bonnes réponses sur les QCM du lot (chiffre et méthode dans les notes).
- [x] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [x] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [x] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [x] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [x] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : redacteur (Opus) | Heure : - | En cours : terminé
- [x] Étape 1 : `espagne.js`
- [x] Étape 2 : `portugal.js`
- [x] Étape 3 : `italie-renaissance.js`
- [x] Étape 4 : `france-mod.js`
- [x] Étape 5 : `monarchie-habsbourg.js`
- [x] Étape 6 : `angleterre-mod.js`
- [x] Étape 7 : `provinces-unies.js`
- [x] Étape 8 : `suede-empire.js`
- [x] Étape 9 : `danemark-norvege.js`
- [x] Étape 10 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens et réponses soufflées
- [x] Étape 11 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Agent** : `redacteur` (Opus). **Fichiers** : les 9 chapitres et ce ticket. `cards` et `recap` identiques à `main`. Les 9 salles ont été rédigées ensemble, puis mesurées et relues ensemble ; le journal de relais a donc été coché à la fin, pas étape par étape.

### Chiffres avant → après (lot)
- Questions : 154 → **165** (122 → 133 QCM, 23 vrai / faux, 9 questions d'ordre). Total du site : 3791 → 3802.
- Signalées par `biais` : 22 → **0** ; leurres suspects : 1 → **0** ; réponse dans l'énoncé : 2 → **0**. Aucune question à justifier.
- Bonne réponse la plus longue, ex æquo compris : 51,6 % → **19,5 %** ; strictement : 41,8 % → **12,0 %**.
- Bonne réponse strictement la plus courte : 10,7 % → **10,5 %** ; au plus 3 dans une salle (`provinces-unies` 3 sur 15, `danemark-norvege` 3 sur 14).
- Stratégie « écarter la plus longue et la plus courte, puis tirer au sort » : 19,3 % → **32,1 %**. Toutes les options de longueur maximale ou minimale sont écartées ; 25 % compté quand il ne reste rien (`lot.mjs`, scratchpad).
- Écart visible (au moins 4 caractères et 15 %) : 20 questions → **0**.
- Vrai / faux : 16 → **11 « vrai » sur 23 (48 %)**. Passées à « faux » : `espagne/inquisition`, `monarchie-habsbourg/karlowitz`, `angleterre-mod/marie-stuart`, `suede-empire/protestants`, `danemark-norvege/traite`.
- « Pourquoi » comptés par `biais` : 2 dans `espagne`, 2 dans `italie-renaissance`, 3 dans `france-mod` (dont `revocation`, en `tier: 2`), 1 dans chacune des 6 annexes. Le minimum est atteint partout avec des cartes `tier: 1`.

### `id` ajoutés (11 QCM), aucun retiré
`espagne/raison-deportation` (carte `argent`), `espagne/cause-succession` (`succession`), `portugal/consequence-aljubarrota` (`aljubarrota`), `italie-renaissance/mecenes` (`etats`), `italie-renaissance/pourquoi-naples` (`guerres`), `france-mod/noblesse-cour` (`absolutisme`), `france-mod/dette-royaume` (`crise`), `monarchie-habsbourg/cause-retraite` (`vienne1529`), `provinces-unies/cause-revolte` (`revolte`), `suede-empire/raison-breitenfeld` (`breitenfeld`), `danemark-norvege/cause-perte-norvege` (`kiel`).

### Champ `carte` changé (toutes en `tier: 1`, sauf `revocation`)
- `monarchie-habsbourg/defenestration` : `chronologie` → `trente` et `chronologie` (la première décrit l'événement, la seconde donne son nom) ; `ordre` → `trente`, `vienne1683`, `chronologie`.
- `portugal/ordre` → `chronologie`, `union`. `france-mod/religion-ordre` → `religion`, `revocation` (`renaissance` retirée ; `revocation`, en `tier: 2`, y était déjà).
- `suede-empire/ordre` → `breitenfeld`, `conquetes`, `poltava`, `charles12`. `danemark-norvege/ordre` → `chronologie`, `kiel`.
- `eclairs`, questions lisibles en Découvrir / Approfondir, `main` → branche : `espagne` 15/3 → 17/3, `portugal` 13/3 → 14/3, `italie-renaissance` 14/2 → 16/2, `france-mod` 12/5 → 14/5, `monarchie-habsbourg` 14/2 → 15/2, `angleterre-mod` 14/4 identique, `provinces-unies` 13/5 → 14/5, `suede-empire` 13/5 → 14/5, `danemark-norvege` 13/3 → 14/3. Aucune baisse.

### Même `id`, fait demandé différent (à regarder de près)
- `espagne/inquisition` : sa cible à la création, en 1478.
- `portugal/cour` : le Brésil, et non plus Rio de Janeiro.
- `france-mod/revocation` : la conséquence (l'exil des protestants) ; Louis XIV passe dans l'explication.
- `monarchie-habsbourg/mohacs` : même réponse, demandée par la mort de Louis II et non plus par l’avènement de Ferdinand Ier (« Bohême » donnait la réponse de `pays`).
- `provinces-unies/ruyter` : même réponse, mais le pays combattu, et non plus la flotte vaincue lors de ses « plus célèbres victoires ».
- `angleterre-mod/marie-stuart` : la succession d'Élisabeth ; l'exécution passe dans l'explication. `bill` : ce qu'il faut au roi pour lever des impôts.
- `danemark-norvege/pays` : la nature du lien (l'ancien énoncé et `capitale` se répondaient). `religion` : quelle forme de protestantisme. `rival` : qui bat le royaume en 1658.

### Réponses soufflées corrigées (principales)
- `espagne` : Grenade (`colomb`, `ordre`), l'Angleterre (`armada-vf`), l'échec de l'Armada (`ordre`).
- `portugal` : Henri (`navigue`), l'Inde et le séisme (`ordre`), la victoire d'Aljubarrota (énoncé).
- `france-mod` : les leurres de `saint-barthelemy` étaient les dates d'autres énoncés.
- `monarchie-habsbourg` : la Bohême (`mohacs`, `silesie`), les Ottomans (`karlowitz`), la défenestration (`ordre`).
- `angleterre-mod` : Charles Ier et l'Acte de suprématie (`ordre`). `provinces-unies` : le roi d'Espagne (`acte`).
- `suede-empire` : Stockholm (`christine`, `vasa-navire`), les traités de Westphalie et Nystad (`ordre`), le camp protestant (`richelieu`).
- `danemark-norvege` : la Suède (`glace`, `roskilde`), la Réforme luthérienne et Kiel (`ordre`).

### Leurres défendables retirés (principaux)
- `espagne/velazquez` : Picasso a peint une série des « Ménines ». `charles-quint` : les Valois (il en descend par la Bourgogne).
- `portugal/aljubarrota` : la France (des chevaliers français sont du côté castillan). `espagne` : le Brésil, qui a le même roi.
- `italie-renaissance/david` : Donatello, auteur d'un autre David à Florence.
- `france-mod/sept-ans` : « Les Antilles » (la France y perd quatre îles en 1763) ; la Guadeloupe, elle, lui est rendue.
- `monarchie-habsbourg/pays` : le Portugal (aux Habsbourg d'Espagne de 1580 à 1640). `capitale` : Budapest, qui n'existe pas encore sous ce nom.
- `angleterre-mod/armada` : le Portugal (sous le roi d'Espagne en 1588). `provinces-unies/huygens` : Galilée, qui a imaginé une horloge à pendule.
- `suede-empire/lion` : Charles XII, parfois surnommé ainsi. `danemark-norvege/kalmar` : la Finlande, qui part avec la Suède.

### Points moins sûrs
- `monarchie-habsbourg/capitale` : quatre autres énoncés nomment Vienne ; indice inévitable, déjà présent sur `main`.
- `espagne/escorial` : l'énoncé d'`armada` nomme Philippe II ; indice faible, déjà présent sur `main`.
- `espagne/velazquez` : la carte `siecle-or` cite « le Greco et Velázquez » pour Les Ménines ; Le Greco n'est pas dans les choix.
- `espagne/raison-deportation` : la question suit la carte ; à relire pour le ton et les leurres.
- `provinces-unies/ruyter` : Ruyter a aussi combattu la France, l'Espagne, le Portugal et la Suède (de mémoire) ; aucun de ces pays n'est dans les choix.

### Commandes
- `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3802 questions, 100 tests unitaires).
- `npm test` (avec `BROWSER=none`) → code 0 : lint 0 erreur et 19 avertissements, validateurs, 100 tests unitaires, build, e2e 6 réussis (relancé après les retouches : code 0, mêmes résultats).
- `biais`, `eclairs`, `questions-cartes` → code 0 ; 0 salle sous le seuil ; Découvrir 214 salles à 3 ; Approfondir : 30 salles à 5, 54 à 4, 67 à 3, 46 à 2, 14 à 1, 3 à 0 (comme `main`).
- Comparaison des `id`, `cards` et `recap` avec `main` : `lot.mjs`, « structure : OK ». Réponses soufflées : `souffle.mjs`, tri à la main.

### Sources
- Les cartes des 9 salles. Extraits lus sur Wikipédia en français (API, client générique) : « Charles XII », « Siège de Vienne (1529) », « Bataille de Breitenfeld (1631) », « Traité de Paris (1763) », « Ordonnance de Villers-Cotterêts ». Extraits filtrés par mots-clés, pas les articles entiers.
- Tout le reste (leurres, dates hors cartes, surnoms) est vérifié **de mémoire**.

### Cartes à corriger (signalé, non corrigé)
- `suede-empire`, carte `charles12` : « Roi à 15 ans ». Il a 14 ans à la mort de son père, en avril 1697 (article Wikipédia lu) ; écrire « Roi à 14 ans ».
- `espagne`, carte `siecle-or` : « le Greco et Velázquez peignent des chefs-d'œuvre comme Les Ménines » laisse croire que le tableau peut être du Greco ; préciser qu'il est de Velázquez.

### Retouches avant revue (demandées par le chef de projet)
Les chiffres et les listes ci-dessus sont à jour. Aucun `id` ni champ `carte` touché.
- `monarchie-habsbourg/mohacs` : « À quelle bataille le roi Louis II de Hongrie meurt-il en 1526 ? » (l'ancien énoncé disait plus que la carte, « une partie de la Hongrie »).
- `provinces-unies/new-york` : « La Nouvelle-Rotterdam », nom inventé contraire à nos règles, est remplacé par « La Nouvelle-Suède », vraie colonie suédoise d'Amérique du Nord (de mémoire).
- `provinces-unies/ruyter` : « Dans les guerres navales contre quel pays Michiel de Ruyter devient-il un héros ? » ; leurres : le Danemark, la Pologne, la Russie.
- `lot.mjs` → « structure : OK » ; `souffle.mjs` → rien sur ces trois questions ; `npm run data` → code 0, 0 erreur, 0 alerte ; `npm test` → code 0 ; `eclairs` et `questions-cartes` inchangés.

### Corrections après revue
5 questions changées, aucun `id` touché. Ces textes remplacent ceux des sections précédentes.
- **Demandées par le testeur (4), appliquées telles quelles** après relecture face à leur chapitre : `provinces-unies/voc`, `france-mod/religion-ordre`, `portugal/ordre`, `france-mod/ravaillac`.
- **Contrôle des 9 questions d'ordre : 1 autre cas corrigé.** `monarchie-habsbourg/ordre` citait deux fois Vienne, réponse de `capitale`. Nouvelle liste : « Début de la guerre de Trente Ans » (1618), « Traité de Karlowitz » (1699), « Avènement de Marie-Thérèse » (1740), « Naissance de l’Empire d’Autriche » (1804) ; cartes `trente`, `vienne1683`, `chronologie`, toutes en `tier: 1`. Les 5 autres listes ne citent aucune réponse.
- **Contrôle des leurres des 133 QCM** : aucun autre nom propre inventé repéré (relecture de mémoire).
- **Chiffres du lot** : inchangés (165 questions, 133 QCM, 0 signalée ; plus longue 19,5 %, strictement 12,0 % ; plus courte 10,5 % ; stratégie 32,1 % ; écart visible 0 ; 11 « vrai » sur 23).
- **Commandes** : `lot.mjs` → « structure : OK » ; `souffle.mjs` → aucune réponse citée dans une question d'ordre des 4 chapitres modifiés (il ne reste que « Marie », dans « Marie-Thérèse ») ; `npm run data` → code 0, 0 erreur, 0 alerte ; `npm test` (avec `BROWSER=none`) → code 0 : lint 0 erreur et 19 avertissements, 100 tests unitaires, build, e2e 6 réussis en 19,4 s ; `biais` → code 0 ; `eclairs` par salle et `questions-cartes` : mêmes chiffres qu'avant ces corrections.

## Notes du testeur
### Verdict du 2026-12-28 : RENVOYÉ (2 corrections bloquantes, chacune d'une ligne)
- Tests : `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3802 questions). `BROWSER=none npm test` → code 0 : lint 0 erreur et 19 avertissements, validateurs, 100 tests unitaires, build, e2e 6 réussis. `biais`, `eclairs`, `questions-cartes` → code 0.
- Critères :
  - `biais` ✅ 0 signalée sur les 9 salles, 0 leurre suspect, 0 réponse dans l'énoncé
  - longueurs ✅ (`lot.mjs` rejoué, puis second calcul par script) : plus longue 19,5 %, strictement 12,0 % ; strictement la plus courte 10,5 %, au plus 3 sur 14 dans une salle ; stratégie 32,1 % ; écart visible 0
  - vrai / faux ✅ 11 « vrai » sur 23 (48 %) ; « pourquoi » ✅ au moins 2 par salle du tronc et 1 par annexe, en `tier: 1`
  - `id`, `cards`, `recap` ✅ « structure : OK », 11 `id` ajoutés, conformes à la liste
  - `questions-cartes` ✅ 0 salle sous le seuil ; `eclairs` ✅ comparé à `main` salle par salle : aucune baisse (`angleterre-mod` identique, les 8 autres en hausse)
  - relecture factuelle ❌ 2 points ci-dessous
- Diff : conforme (questions des 9 chapitres et le ticket ; aucun code, aucun test, aucun `.env`).
- Relecture factuelle (contenu) : 165 questions relues face à leur carte ; 0 bonne réponse fausse, 0 explication fausse, 0 leurre défendable ; 1 question avec deux noms inventés, 1 réponse citée dans une question d'ordre. Sujets sensibles (`raison-deportation`, Inquisition, traite, guerres de Religion) : ton neutre, rien à reprendre.
- Corrections demandées (bloquantes) :
  1. `provinces-unies/voc` — « La Compagnie des marchands de Delft » et « La Compagnie du commerce d’Afrique », ajoutées par ce lot, semblent inventées (0 résultat pour les deux noms exacts sur Wikipédia en français) : même défaut que « La Nouvelle-Rotterdam », déjà retirée (`CLAUDE.md`, principe 1) — attendu, énoncé, `carte` et `answer` inchangés : `options: ['La Compagnie des Indes orientales', 'La Compagnie des Indes occidentales', 'La Compagnie de la Nouvelle-France', 'La Compagnie de la baie du Massachusetts']` (trois vraies compagnies du XVIIe siècle ; la bonne réponse reste la plus courte, d'un caractère).
  2. `france-mod/religion-ordre` — « Bataille de Marignan », seule bataille citée, est la réponse de `marignan` ; la spec interdit dans une liste d'ordre un nom demandé ailleurs (déjà le cas sur `main`) — attendu : `carte: ['religion', 'revocation']`, `items: ['Début des guerres de Religion', 'Massacre de la Saint-Barthélemy', 'Édit de Nantes', 'Révocation de l’édit de Nantes']` (1562, 1572, 1598, 1685).
- Retouches conseillées (non bloquantes, à faire dans le même passage) :
  1. `portugal/ordre` — « Indépendance du Brésil » cite la réponse de `cour` depuis que celle-ci est devenue « Au Brésil » ; l'indice est faible — `carte: ['chronologie', 'union']`, `items: ['Naissance du royaume', 'Bataille d’Aljubarrota', 'Voyage de Vasco de Gama', 'Bataille des Trois Rois']` (1139, 1385, 1498, 1578).
  2. `france-mod/ravaillac` — l'énoncé nomme Henri IV et le date de 1610, ce qui aide pour `nantes` (déjà le cas sur `main`) — prompt : `Le roi qui a signé l’édit de Nantes est assassiné par Ravaillac en 1610.` (toujours « vrai », `carte` inchangée).
- Les 4 textes ont été relus contre tout leur chapitre et simulés (rien d'écrit) : 0 signalée, chiffres du lot inchangés, mêmes comptes de questions Découvrir / Approfondir.
- Doutes tranchés, rien à changer :
  - `monarchie-habsbourg/capitale`, `espagne/escorial`, `suede-empire/lion` : noms cités dans d'autres énoncés, indices faibles ou inévitables.
  - `espagne/raison-deportation` : des esclaves ont aussi travaillé aux ports et aux chantiers navals (de mémoire), mais ce n'est pas la raison générale demandée ; une seule bonne réponse.
  - `espagne/charles-quint` : il a une aïeule Bourbon, mais il n'est pas « issu » de cette famille ; leurre correct.
  - `provinces-unies/ruyter` : il a combattu aux côtés du Danemark en 1659, pas contre lui ; leurres corrects.
  - Mêmes `id`, fait changé : tous justes et lisibles sur leur carte.
- Cartes hors périmètre :
  - `suede-empire/charles12`, « Roi à 15 ans » : vraie erreur, mineure. Né en juin 1682, il a 14 ans à la mort de son père, le 5 avril 1697 ; 15 ans est son âge à la fin de la régence, en novembre 1697, et au couronnement, en décembre. Écrire « Roi à 14 ans ».
  - `espagne/siecle-or` : pas une erreur, mais une phrase ambiguë (Le Greco est mort en 1614, Les Ménines datent de 1656). Écrire par exemple « le Greco peint de grands tableaux religieux et Velázquez réalise Les Ménines (1656) ».
- Sources : Wikipédia en français (API, client générique) pour Charles XII, Les Ménines, le traité de Roskilde, la Nouvelle-Suède, Ruyter, Charles VIII, la mère de Marie de Bourgogne, la Compagnie de la Nouvelle-France, la bataille des Trois Rois. La Compagnie de la baie du Massachusetts et tout le reste : de mémoire et face aux cartes.

### Verdict du 2026-12-28 (seconde revue, commit ece56c1) : VALIDÉ, sans réserve
- Tests : `npm run data` → code 0, 0 erreur, 0 alerte (3802 questions). `BROWSER=none npm test` → code 0 : lint 0 erreur et 19 avertissements, validateurs, 100 tests unitaires, build, e2e 6 réussis (16,1 s). `eclairs` → code 0. `biais` et `questions-cartes` non relancés : signaux recalculés par `lot.mjs`, seuils contrôlés par `npm run data`.
- Critères ✅ : `lot.mjs` → 0 signalée ; plus longue 19,5 % (strictement 12,0 %) ; plus courte 10,5 %, au plus 3 dans une salle ; stratégie 32,1 % ; « vrai » 11 sur 23 ; « pourquoi » au minimum demandé partout ; « structure : OK ». `eclairs` par salle : mêmes chiffres qu'à la première revue, aucune baisse face à `main`.
- Diff `c204d87..ece56c1` : conforme (5 questions dans 4 chapitres, et le ticket) ; aucun `id`, `cards` ni `recap` touché.
- Relecture factuelle : les 5 questions changées relues comme neuves face à tout leur chapitre, 0 erreur ; les 160 autres ont été relues à la première revue.
  - `provinces-unies/voc`, `france-mod/religion-ordre`, `france-mod/ravaillac`, `portugal/ordre` : textes attendus, appliqués tels quels ; dates sur les cartes indiquées, une seule bonne réponse, rien de soufflé.
  - `monarchie-habsbourg/ordre` (ajout du rédacteur) : 1618 sur `trente`, 1699 sur `vienne1683`, 1740 et 1804 sur `chronologie`, toutes en `tier: 1` ; un seul ordre possible ; ne cite plus Vienne ni aucune autre réponse du chapitre.
- Restent à traiter hors ticket : les cartes `suede-empire/charles12` et `espagne/siecle-or` (voir le premier verdict).
