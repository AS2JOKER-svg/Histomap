---
id: 108d2
titre: Questions des Temps modernes, lot 2 — Europe de l’Est, Ottomans, Perse et Inde (9 salles)
statut: done
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/prusse.js, front/src/data/revision/pologne-lituanie.js, front/src/data/revision/russie-tsars.js, front/src/data/revision/hetmanat-cosaque.js, front/src/data/revision/ottomans.js, front/src/data/revision/safavides.js, front/src/data/revision/empire-durrani.js, front/src/data/revision/moghols.js, front/src/data/revision/empire-marathe.js]
---
## Contexte
Lot 2 sur 4 des Temps modernes (tickets 108 et 109, 35 salles). État au 28/12/2026 sur ces 9 salles (mêmes signaux que `npm run biais`) : 160 questions rédigées, dont 128 QCM ; bonne réponse la plus longue, ex æquo compris : 46,9 % des QCM, strictement 33,6 % ; strictement la plus courte : 10,9 % ; stratégie « écarter la plus longue et la plus courte » : 24,8 % ; **24 questions signalées** (dont 4 leurre(s) suspect(s) et 1 réponse(s) dans l'énoncé) ; vrai / faux : 19 « vrai » sur 23. Il manque environ 11 questions « pourquoi ».
Salles du tronc : `russie-tsars`, `ottomans`, `moghols`. Les autres sont des annexes.
À faire après : 108d1. Modèles : tickets 108c6 à 108c8 (specs et notes), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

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
- **Pièges trouvés au lot 108d1** :
  - nom propre inventé comme leurre (compagnie, ville, traité) : tout leurre est un vrai nom, faux pour la question ;
  - élément d'une liste d'ordre qui cite la réponse d'une autre question du chapitre, même si `main` le faisait déjà : contrôler chaque liste ;
  - question plus affirmative que la carte (« roi de Hongrie » pour « d'une partie de la Hongrie », « ses plus célèbres victoires »).
- **Sources en ligne** : client générique, sans se faire passer pour un navigateur ; un site qui refuse ou limite l'accès n'est pas relancé. Aucun texte copié.
- **Sujets sensibles du lot** : Hetmanat cosaque, Pologne et Russie : récits nationaux opposés (Khmelnytsky et les massacres de Juifs, Pereïaslav, Mazepa) ; aucune question ne prend parti ni n’applique une nationalité moderne à l’époque. Partages de la Pologne, sunnites et chiites, hindous et musulmans : même neutralité.
- Cas normaux (nom propre long) : ils peuvent rester, listés avec leur raison dans les notes.
- **Aucun `id` renommé ni supprimé** ; chaque question garde une `carte` où sa réponse se lit ; `cards` et `recap` ne changent pas.
- Hors périmètre : cartes, fiches, autres salles, code.

## Critères d'acceptation
- [x] `npm run biais` : au plus 5 questions encore signalées sur les 9 salles, chacune justifiée dans les notes ; 0 leurre suspect ; 0 réponse dans l'énoncé.
- [x] Bonne réponse la plus longue (ex æquo compris) : moins de 30 % des QCM du lot (avant : 46,9 %).
- [x] Bonne réponse strictement la plus courte : au plus 30 % des QCM du lot, et pas plus de la moitié dans une salle.
- [x] Pas d'indice de longueur : écarter l'option la plus longue et la plus courte, puis tirer au sort, donne au plus 35 % de bonnes réponses sur les QCM du lot (chiffre et méthode dans les notes).
- [x] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [x] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [x] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [x] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [x] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : redacteur (Opus) | Terminé
- [x] Étape 1 : `prusse.js`
- [x] Étape 2 : `pologne-lituanie.js`
- [x] Étape 3 : `russie-tsars.js`
- [x] Étape 4 : `hetmanat-cosaque.js`
- [x] Étape 5 : `ottomans.js`
- [x] Étape 6 : `safavides.js`
- [x] Étape 7 : `empire-durrani.js`
- [x] Étape 8 : `moghols.js`
- [x] Étape 9 : `empire-marathe.js`
- [x] Étape 10 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens et réponses soufflées
- [x] Étape 11 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Agent** : `redacteur` (Opus). **Fichiers** : les 9 chapitres et ce ticket. `cards` et `recap` identiques à `main`. Les 9 salles ont été rédigées puis mesurées ensemble (commit `wip` c5da41d), et relues ensuite question par question ; les étapes 1 à 9 ont donc été cochées d'un coup, pas au fur et à mesure.

### Chiffres avant → après (lot)
- Questions : 160 → **172** (128 → 140 QCM, 23 vrai / faux, 9 questions d'ordre). Total du site : 3802 → 3814.
- Signalées par `biais` : 24 → **0** ; leurres suspects : 4 → **0** ; réponse dans l'énoncé : 1 → **0**. Aucune question à justifier.
- Bonne réponse la plus longue, ex æquo compris : 46,9 % → **22,1 %** ; strictement : 33,6 % → **11,4 %**.
- Bonne réponse strictement la plus courte : 10,9 % → **10,7 %** ; au plus 4 sur 15 dans une salle (`russie-tsars`).
- Stratégie « écarter la plus longue et la plus courte, puis tirer au sort » : 24,8 % → **30,5 %**. Toutes les options de longueur maximale ou minimale sont écartées ; 25 % compté quand il ne reste rien (`lot.mjs`, scratchpad).
- Écart visible (au moins 4 caractères et 15 %) : 24 questions → **0**.
- Vrai / faux : 19 → **12 « vrai » sur 23 (52 %)**. Passées à « faux » : `pologne-lituanie/election` et `kosciuszko`, `russie-tsars/serfs`, `hetmanat-cosaque/radas`, `ottomans/byzance`, `safavides/chiite`, `moghols/impot`.
- « Pourquoi » comptés par `biais` : 2 dans `russie-tsars`, `ottomans` et `moghols`, 3 dans `safavides`, 1 dans chacune des 5 autres annexes, toutes sur des cartes `tier: 1`.

### `id` ajoutés (12 QCM), aucun retiré
`prusse/accord-empereur` (carte `couronnement`), `pologne-lituanie/consequence-deluge` (`deluge`), `russie-tsars/pourquoi-petersbourg` (`petersbourg`), `russie-tsars/cause-troubles` (`troubles`), `hetmanat-cosaque/sens-pereiaslav` (`pereiaslav`), `ottomans/raison-alliance` (`soliman`), `ottomans/juifs-espagne` (`tolerance`), `safavides/cause-capitulation` (`chute`), `empire-durrani/fragilite-roi` (`tribus`), `moghols/role-rajputs` (`religions`), `moghols/source-richesse` (`population`), `empire-marathe/raison-marine` (`forts`).

### Champ `carte` changé
- `pologne-lituanie/election` : `sobieski` → `liberte-doree`. `hetmanat-cosaque/pays` : `chronologie` → `cosaques`.
- Questions `ordre` : `prusse` → `frederic2`, `etapes` ; `hetmanat-cosaque` → `khmelnytsky`, `chronologie` ; `empire-durrani` → `chronologie`, `panipat`, `fin` ; `pologne-lituanie` : `vienne` → `sobieski` ; `russie-tsars` → `troubles`, `chronologie` ; `ottomans` : `lepante` → `tulipes` (`tier: 2` toutes les deux, la question reste donc dans Approfondir) ; `moghols` → `etapes`, `taj` ; `empire-marathe` → `chronologie`, `peshwas`, `britanniques`.
- `eclairs`, questions lisibles en Découvrir / Approfondir, `main` → branche : `prusse` 15/4 → 16/4, `pologne-lituanie` 14/4 → 15/4, `russie-tsars` 14/2 → 16/2, `hetmanat-cosaque` 14/2 → 15/2, `ottomans` 13/4 → 15/4, `safavides` 16/4 → 17/4, `empire-durrani` 15/3 → 16/3, `moghols` 14/5 → 16/5, `empire-marathe` 13/3 → 14/3. Aucune baisse.

### Erreurs de `main` corrigées dans des questions
- `moghols/fin` : l'exil du dernier empereur était daté de 1857 ; la carte dit « après la révolte de 1857 » et l'exil date de 1858 (de mémoire). La question demande maintenant l'année de la révolte.
- `russie-tsars/lumieres` : la réponse (Voltaire) n'est sur aucune carte. Nouvelle réponse : les philosophes des Lumières.
- `russie-tsars/barbe` : l'impôt n'est pas sur la carte indiquée (`pierre`) ; la question porte sur l'ordre de se raser. `kazan` : date de 1552 retirée, absente de la carte.
- `prusse/capitale` : aucune carte n'écrit que Berlin est la capitale ; la question porte sur le cœur du Brandebourg. `prusse/kant` : « toute sa vie » était plus affirmatif que la carte (« presque »).

### Même `id`, fait demandé différent (à regarder de près)
- `prusse/capitale`, `prusse/kant` (la devise), `russie-tsars/barbe`, `russie-tsars/lumieres`, `moghols/fin` : voir ci-dessus.
- `hetmanat-cosaque/partage` : à qui Kiev est attribuée en 1667, et non plus le fleuve (même réponse que `fleuve`).
- `safavides/moitie` : le surnom d'Ispahan, et non plus la ville (même réponse que `capitale`).
- `empire-durrani/baba` : le sens du surnom. `empire-marathe/fin` : à qui se rend le dernier Premier ministre.

### Réponses soufflées corrigées (principales)
- `prusse` : la Silésie (`sept-ans`, `ordre`), la date de 1701 (`couronnement`), Königsberg (`kant`). `pologne-lituanie` : Vienne (`ordre`), l'élection du roi (`valois`), le liberum veto (`constitution`).
- `russie-tsars` : Ivan IV, les Romanov et la Crimée (`ordre`), « le Terrible » (`pougatchev`). `hetmanat-cosaque` : le mot « hetman » (quatre énoncés), l'Ukraine (`partage`), Khmelnytsky et Poltava (`ordre`).
- `ottomans` : Lépante (`ordre`). `safavides` : Ismaïl (`tabriz`, `qizilbash`), les Ottomans (`tchaldiran-arme`), Ispahan (`afghans`), Ismaïl, Tabriz et les Afghans (`ordre`).
- `empire-durrani` : l'élection du roi et Kaboul (`ordre`, `fin`), les Pachtounes (`poete`). `moghols` : Babur (trois énoncés), Panipat et Nader Shah (`ordre`), Shah Jahan (`taj-pourquoi`).
- `empire-marathe` : Shivaji (`couronnement`, `titre`, `agra`, `ordre`), Aurangzeb (`aurangzeb`, `ordre`), les peshwas (`pune`, `bajirao`, `fin`, `ordre`).

### Sujets sensibles
- `hetmanat-cosaque/pereiaslav` garde les mots de la carte (« sous la protection ») ; `sens-pereiaslav` donne les deux lectures sans trancher ; `partage` dit « attribuée », pas « revient ». `victimes` est inchangée. Aucune question ne juge Mazepa.
- `safavides/chiite` et `religion`, `empire-durrani/temple`, `moghols/impot`, `role-rajputs` et `marathes` : faits de la carte, sans jugement.

### Leurres écartés parce que défendables (principaux)
- `russie-tsars/catherine` : « Polonaise » (née à Stettin, aujourd'hui en Pologne). `charpentier` : forgeron, imprimeur (il s'est essayé à plusieurs métiers).
- `ottomans/raison-alliance` : une dette du roi (François Ier a demandé de l'argent à Soliman). `allie` : Henri II, lui aussi allié de Soliman.
- `hetmanat-cosaque/chef` : l'ataman. `pays` : la Roumanie (des Zaporogues s'installent sur le Danube après 1775). `mazepa` : un roi de Pologne.
- `safavides/polo` : la lutte et le tir à l'arc. `moghols/marathes` : les Rajputs, eux aussi révoltés.

### Points moins sûrs
- `pologne-lituanie/union` : d'autres énoncés nomment la Pologne ; les 4 choix la contiennent donc tous.
- `hetmanat-cosaque` : le titre de la salle contient presque « hetman » ; indice inévitable pour `chef`.
- `pologne-lituanie/constitution` : réponse formulée sans « liberum veto », car `veto` demande ce nom.
- `empire-durrani/fragilite-roi` : « fragile » résume la carte (« doit sans cesse ménager les grandes familles, qui se disputent le pouvoir »), mais le mot n'y est pas.
- `ottomans/mohacs` : en 1526, la Serbie et la Bulgarie ne sont plus des royaumes indépendants ; leurres faux, mais plus faciles à écarter.
- `empire-durrani/fin` : les Saddozaï sont le clan des rois durrani (de mémoire) ; bon leurre, nom absent des cartes.

### Commandes
- `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3814 questions, 100 tests unitaires).
- `npm test` (avec `BROWSER=none`) → code 0 : lint 0 erreur et 19 avertissements, validateurs, 100 tests unitaires, build, e2e 6 réussis (20,6 s).
- `biais`, `eclairs`, `questions-cartes` → code 0 ; 0 salle sous le seuil ; Approfondir : 30 salles à 5, 54 à 4, 67 à 3, 46 à 2, 14 à 1, 3 à 0 (comme `main`).
- Comparaison des `id`, `cards` et `recap` avec `main` : `lot.mjs`, « structure : OK ». Réponses soufflées : `souffle.mjs`, tri à la main.

### Sources
- Les cartes des 9 salles. Extraits lus sur Wikipédia en français (API, client générique, phrases filtrées par mots-clés, pas les articles entiers) : « Bahâdur II », « Royaume de Prusse », « Alliance franco-ottomane », « Constitution polonaise du 3 mai 1791 », « Soulèvement de Khmelnytsky », « Cosaques zaporogues », « Catherine II », « Troisième bataille de Panipat ».
- Cherchés sans résultat utile : accord de Pereïaslav, khanat de Crimée (alliance de 1648), Timur Shah, Mehmed Agha, Saddozaï.
- Tout le reste (leurres, dates hors cartes, noms absents des cartes) est vérifié **de mémoire**.

### Cartes à corriger plus tard (signalé, non corrigé)
- `hetmanat-cosaque`, carte `soulevement` : « Khanat de Crimée (jusqu’en 1651) » est une erreur. Écrire « par moments » : les Tatars combattent encore avec les Cosaques en 1652, et l'union n'est rompue par traité qu'en 1654 (vérifié en ligne par le testeur).
- `empire-durrani`, carte `chronologie` : 1799, « Les Sikhs prennent Lahore » → « Ranjit Singh prend Lahore » ; des chefs sikhs tenaient déjà la ville depuis 1765 (vérifié en ligne par le testeur).
- `ottomans`, carte `selim` : le titre de calife est à présenter « selon la tradition ». La question `calife` suit la carte.

### Retouche avant revue (demandée par le chef de projet)
Les chiffres ci-dessus sont à jour. Une seule question changée, aucun `id` ni champ `carte` touché.
- `empire-durrani/fragilite-roi` : même énoncé, même réponse ; les trois leurres sont remplacés par « Il est nommé par l’empereur moghol », « Il doit obéir au tsar de Russie » et « Il doit céder le trône à cinquante ans ». Tous trois sont faux de 1747 à 1826 (de mémoire).
- Raisons : « Il n’a pas d’armée à lui » est défendable (contingents des tribus) ; « Il verse un tribut au roi de Perse » l'est aussi, car Hérat a payé un tribut à la Perse au début du XIXe siècle (de mémoire) ; « Il n’est élu que pour dix ans » est faux, mais soufflait la réponse de `jirga` (roi élu).
- « Il gouverne depuis l’Inde », proposé, n'est pas retenu : les rois passaient l'hiver à Peshawar, alors aux portes de l'Inde (de mémoire).
- `lot.mjs` → « structure : OK », 0 signalée ; `npm run data` → code 0, 0 erreur, 0 alerte ; `npm test` (avec `BROWSER=none`) → code 0 : lint 0 erreur et 19 avertissements, 100 tests unitaires, build, e2e 6 réussis (20,4 s).

### Corrections après revue
8 questions changées, aucun `id` touché. Ces textes remplacent ceux des sections précédentes.
- **Demandées par le testeur (6), relues face à leur chapitre et appliquées telles quelles** : `empire-durrani/ordre` (dernier élément « Fin de l’empire durrani », cartes `chronologie`, `panipat`, `fin`), `empire-durrani/baba` (« Le juste »), `empire-marathe/ordre` (« Un Premier ministre marathe atteint Delhi »), `safavides/chiite` (« la forme de l’islam »), `prusse/ordre` (« Avènement de Frédéric II », cartes `frederic2`, `etapes`), `safavides/armeniens` (« près de sa capitale »).
- **Mêmes défauts cherchés dans les 9 salles, 3 autres cas corrigés**, tous dans des listes d'ordre :
  - `ottomans/ordre` : « Bataille de Mohács » → « Victoire ottomane de Mohács ». Une autre bataille de Mohács, en 1687, est une défaite ottomane, et elle suit le second siège de Vienne (1683) : l'ordre pouvait changer (vérifié en ligne).
  - `empire-durrani/ordre` : « Bataille de Panipat » → « Troisième bataille de Panipat », nom exact de la carte (les deux premières datent de 1526 et 1556).
  - `hetmanat-cosaque/ordre` : « Grand soulèvement des Cosaques » → « Fondation de l’État cosaque », cartes `khmelnytsky`, `chronologie` ; il y a eu plusieurs soulèvements cosaques.
- **Examinés et gardés** : « Prise de Constantinople » (aussi en 1204), « Accord de Pereïaslav » (un autre en 1659), « Changement de capitale » de l'empire durrani (repli sur Hérat vers 1818), de mémoire : l'autre date laisserait le même ordre. Traductions et surnoms (`chah`, `durrani`, `legislateur`, `surnom`, `moitie`, `qizilbash`, `titre`, `chef`) : aucun autre leurre n'est un second sens connu. « Religion » : aucun autre emploi pour une branche de l'islam.
- **Chiffres du lot** : inchangés (172 questions, 140 QCM, 0 signalée ; plus longue 22,1 %, strictement 11,4 % ; plus courte 10,7 % ; stratégie 30,5 % ; écart visible 0 ; 12 « vrai » sur 23).
- **Commandes** : `lot.mjs` → « structure : OK » ; `souffle.mjs` → rien de nouveau à corriger dans les questions changées ; `npm run data` → code 0, 0 erreur, 0 alerte ; `npm test` (avec `BROWSER=none`) → code 0 : lint 0 erreur et 19 avertissements, 100 tests unitaires, build, e2e 6 réussis (17,2 s) ; `biais`, `eclairs`, `questions-cartes` → code 0, 0 salle sous le seuil ; `eclairs` par salle : mêmes chiffres qu'à la première revue, aucune baisse face à `main`.
- **Source ouverte en plus** : introductions de « Bataille de Mohács », « Bataille de Mohács (1687) » et « Deuxième bataille de Panipat » (Wikipédia en français, API, client générique).

## Notes du testeur

### Verdict du 2026-12-28 : RENVOYÉ
- Tests : `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3814 questions) ; `npm test` (`BROWSER=none`) → code 0 : lint 0 erreur et 19 avertissements, 100 tests unitaires, build, e2e 6 réussis, 34 s ; `biais`, `eclairs`, `questions-cartes` → code 0.
- Critères : `biais` sur les 9 salles : 0 signalée, 0 leurre suspect, 0 réponse dans l'énoncé ✅ ; bonne réponse la plus longue 22,1 % (strictement 11,4 %) ✅ ; strictement la plus courte 10,7 %, au plus 4 sur 15 dans une salle ✅ ; stratégie 30,5 % ✅ ; « vrai » 12 sur 23 (52 %) ✅ ; « pourquoi » 2 par salle du tronc, au moins 1 par annexe ✅ ; `id`, `cards`, `recap` identiques à `main`, 12 `id` ajoutés ✅ (`lot.mjs`, « structure : OK » ; longueurs et vrai / faux recalculés par un second script) ; aucune salle sous le seuil, Découvrir en hausse et Approfondir inchangé dans les 9 salles ✅ ; relecture factuelle ❌ (4 questions).
- Diff : conforme (les 9 chapitres et le ticket).
- Relecture factuelle (contenu) : 172 questions relues face à leur carte, 4 à corriger.
- Corrections demandées (bloquantes) :
  1. `empire-durrani/ordre` — « Les Sikhs prennent Lahore » peut désigner deux événements : des chefs sikhs prennent la ville dès avril 1765, donc avant le changement de capitale (1776) ; en 1799, Ranjit Singh la prend à d'autres Sikhs, les Bhangi (vérifié en ligne, Wikipédia en anglais « Bhangi Misl » et « Lahore »). Déjà dans `main` — attendu : remplacer cet élément par « Fin de l’empire durrani », en dernier, et `carte: ['chronologie', 'panipat', 'fin']`.
  2. `empire-durrani/baba` — le leurre « Le sage » est défendable : « baba » veut dire père, grand-père, mais aussi vieil homme sage (vérifié en ligne, Wikipédia en anglais « Baba (honorific) ») — attendu : « Le juste » à la place de « Le sage ».
  3. `empire-marathe/ordre` — « Arrivée de cavaliers marathes à Delhi » peut désigner 1737 ou février 1771, après Panipat (1761) (1771 vérifié en ligne, « Capture of Delhi (1771) ») — attendu : « Un Premier ministre marathe atteint Delhi », même place, champ `carte` inchangé.
  4. `safavides/chiite` — « suivent déjà la religion qu’elle va imposer » : sunnites et chiites sont tous musulmans, la phrase peut donc être jugée vraie, et elle présente le chiisme comme une religion à part — attendu : « Avant la dynastie safavide, la plupart des habitants de l’Iran suivent déjà la forme de l’islam qu’elle va imposer. », réponse FAUX, explication inchangée.
- Contrôle des textes proposés : lisibles sur les cartes indiquées, aucune réponse d'une autre question du chapitre soufflée ; « Le juste » laisse les chiffres de longueur du lot inchangés.
- Remarques non bloquantes :
  - `prusse/ordre` : « Frédéric II attaque l’Autriche » désigne d'abord 1740, mais il entre aussi en Bohême en 1778, après le premier partage (vérifié en ligne). Plus net : « Avènement de Frédéric II », avec `carte: ['frederic2', 'etapes']`.
  - `ottomans/ordre` : une autre bataille a lieu près de Mohács en 1687 (de mémoire) ; le nom seul désigne couramment celle de 1526, on peut garder.
  - `safavides/armeniens` : « près d’Ispahan » aide pour `capitale`. Possible : « Quels chrétiens Abbas Ier déporte-t-il, puis installe-t-il près de sa capitale ? ».
  - `empire-durrani/fragilite-roi` : validée. Réponse fidèle à la carte, trois leurres faux et sans réponse soufflée ; « à cinquante ans » est le moins crédible des trois.
- Avis sur les cartes (hors périmètre, à traiter par un ticket) :
  - `hetmanat-cosaque/soulevement` : **vraie erreur**. Les Tatars de Crimée combattent encore avec les Cosaques à Batih en juin 1652, et l'union n'est rompue par traité qu'en juin 1654 (vérifié en ligne). « Khanat de Crimée (par moments) » convient. Aucune question du lot n'en dépend.
  - `ottomans/selim` : **remarque**. Le titre est parfois employé dès Selim Ier, mais sa transmission en 1517 relève d'une tradition tardive, mise en doute (vérifié en ligne) ; « selon la tradition » serait plus prudent. La question `calife` garde une seule bonne réponse.
  - `empire-durrani/chronologie`, signalée ici : « 1799 : Les Sikhs prennent Lahore » est inexact pour la raison du point 1 ; « Ranjit Singh prend Lahore » serait juste.
- Limites : en ligne, seuls les points marqués « vérifié en ligne » (Wikipédia, API, client générique) ; tout le reste est vérifié face aux cartes et de mémoire.

### Verdict du 2026-12-28 (2e revue, commit `8975c56`) : VALIDÉ
- Tests : `npm run data` → code 0, 0 erreur, 0 alerte ; `npm test` (`BROWSER=none`) → code 0 : lint 0 erreur et 19 avertissements, 100 tests unitaires, build, e2e 6 réussis ; `eclairs`, `biais`, `questions-cartes` → code 0.
- Critères : tous ✅. Chiffres du lot inchangés (172 questions, 140 QCM, 0 signalée ; plus longue 22,1 %, strictement 11,4 % ; strictement plus courte 10,7 % ; stratégie 30,5 % ; 12 « vrai » sur 23), « structure : OK » ; `eclairs` : aucune baisse face à `main` dans les 9 salles ; 0 salle sous le seuil.
- Diff `2390da9..8975c56` : conforme, 8 questions changées dans 6 chapitres, plus le ticket ; aucun `id`, aucune carte, aucun récapitulatif touché.
- Relecture factuelle (contenu) : les 8 questions changées relues face à leur chapitre entier, 0 erreur ; les 164 autres l'ont été à la première revue, et aucune n'est touchée par les nouveaux textes.
  - Les 4 corrections bloquantes et les 2 remarques reprises sont appliquées mot pour mot.
  - `ottomans/ordre` : « Victoire ottomane de Mohács » exclut 1687 ; le royaume vaincu, demandé par `mohacs`, n'est pas nommé.
  - `hetmanat-cosaque/ordre` : la carte `khmelnytsky` place la fondation de l'État à partir de 1648, donc avant l'accord de 1654 ; un seul ordre possible, aucune réponse soufflée.
  - `empire-durrani/ordre` : 1747, 1761, 1776, 1826, dates lisibles sur les trois cartes ; un seul ordre possible.
- Hors périmètre, à traiter par un ticket : les trois cartes listées dans les notes (`soulevement`, `chronologie` de l'empire durrani, `selim`).
- Limite : pas de nouvelle recherche en ligne à cette revue ; les faits ajoutés sont vérifiés face aux cartes et de mémoire.
