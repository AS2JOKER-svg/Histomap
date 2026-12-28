---
id: 108d3
titre: Questions des Temps modernes, lot 3 — Asie de l’Est et Afrique (9 salles)
statut: done
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/chine-mod.js, front/src/data/revision/japon-mod.js, front/src/data/revision/joseon.js, front/src/data/revision/songhai-mod.js, front/src/data/revision/maroc-saadiens-alaouites.js, front/src/data/revision/ashanti.js, front/src/data/revision/kongo-mod.js, front/src/data/revision/oyo.js, front/src/data/revision/royaume-merina.js]
---
## Contexte
Lot 3 sur 4 des Temps modernes (tickets 108 et 109, 35 salles). État au 28/12/2026 sur ces 9 salles (mêmes signaux que `npm run biais`) : 159 questions rédigées, dont 125 QCM ; bonne réponse la plus longue, ex æquo compris : 52,0 % des QCM, strictement 24,8 % ; strictement la plus courte : 11,2 % ; stratégie « écarter la plus longue et la plus courte » : 19,6 % ; **14 questions signalées** (dont 1 leurre(s) suspect(s) et 1 réponse(s) dans l'énoncé) ; vrai / faux : 18 « vrai » sur 25. Il manque environ 10 questions « pourquoi ».
Salles du tronc : `chine-mod`, `japon-mod`, `songhai-mod`. Les autres sont des annexes.
À faire après : 108d2. Modèles : tickets 108c6 à 108c8 (specs et notes), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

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
- **Pièges trouvés au lot 108d2** :
  - élément d'une liste d'ordre qui s'est produit plusieurs fois à des dates différentes (deux batailles du même lieu, ville prise deux fois) : préciser lequel, ou en choisir un autre ;
  - traduction ou surnom dont un leurre est un second sens réel ;
  - mot ambigu (« religion » pour une branche de l'islam).
- **Sources en ligne** : client générique, sans se faire passer pour un navigateur ; un site qui refuse ou limite l'accès n'est pas relancé. Aucun texte copié.
- **Sujets sensibles du lot** : traite et esclavage (Ashanti, Kongo, Oyo, Merina, Maroc) : dire ce que dit la carte, sans minimiser la demande européenne ni réduire ces royaumes à la traite ; guerres d’Imjin (Japon, Corée, Chine) : ton neutre dans les trois salles.
- Cas normaux (nom propre long) : ils peuvent rester, listés avec leur raison dans les notes.
- **Aucun `id` renommé ni supprimé** ; chaque question garde une `carte` où sa réponse se lit ; `cards` et `recap` ne changent pas.
- Hors périmètre : cartes, fiches, autres salles, code.

## Critères d'acceptation
- [x] `npm run biais` : au plus 5 questions encore signalées sur les 9 salles, chacune justifiée dans les notes ; 0 leurre suspect ; 0 réponse dans l'énoncé.
- [x] Bonne réponse la plus longue (ex æquo compris) : moins de 30 % des QCM du lot (avant : 52,0 %).
- [x] Bonne réponse strictement la plus courte : au plus 30 % des QCM du lot, et pas plus de la moitié dans une salle.
- [x] Pas d'indice de longueur : écarter l'option la plus longue et la plus courte, puis tirer au sort, donne au plus 35 % de bonnes réponses sur les QCM du lot (chiffre et méthode dans les notes).
- [x] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [x] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [x] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [x] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [x] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : redacteur (Opus) | En cours : terminé
- [x] Étape 1 : `chine-mod.js`
- [x] Étape 2 : `japon-mod.js`
- [x] Étape 3 : `joseon.js`
- [x] Étape 4 : `songhai-mod.js`
- [x] Étape 5 : `maroc-saadiens-alaouites.js`
- [x] Étape 6 : `ashanti.js`
- [x] Étape 7 : `kongo-mod.js`
- [x] Étape 8 : `oyo.js`
- [x] Étape 9 : `royaume-merina.js`
- [x] Étape 10 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens et réponses soufflées
- [x] Étape 11 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Agent** : `redacteur` (Opus). **Fichiers** : les 9 chapitres et ce ticket. `cards` et `recap` identiques à `main`. Trois commits `wip` (salles 1 à 3, 4 à 6, 7 à 9), puis relecture à froid des 171 questions.

### Chiffres avant → après (lot)
- Questions : 159 → **171** (125 → 137 QCM, 25 vrai / faux, 9 questions d'ordre). Total du site : 3814 → 3826.
- Signalées par `biais` : 14 → **0** ; leurres suspects : 1 → **0** ; réponse dans l'énoncé : 1 → **0**. Aucune question à justifier.
- Bonne réponse la plus longue, ex æquo compris : 52,0 % → **25,5 %** ; strictement : 24,8 % → **9,5 %**.
- Bonne réponse strictement la plus courte : 11,2 % → **8,0 %** ; au plus 3 sur 14 dans une salle (`ashanti`).
- Ces deux derniers chiffres sont un peu sous la fourchette de 10 à 20 % de la spec : je n'ai pas allongé ni raccourci de réponse pour l'atteindre.
- Stratégie « écarter la plus longue et la plus courte, puis tirer au sort » : 19,6 % → **31,8 %**. Toutes les options de longueur maximale ou minimale sont écartées ; 25 % compté quand il ne reste rien (`lot.mjs`, scratchpad).
- Écart visible (au moins 4 caractères et 15 %) : 16 questions → **0**.
- Vrai / faux : 18 → **12 « vrai » sur 25 (48 %)**. Passées à « faux » : `joseon/chinois`, `maroc/ottomans`, `ashanti/poids`, `ashanti/aujourdhui`, `kongo-mod/jagas`, `royaume-merina/conversion`.
- « Pourquoi » comptés par `biais` : 2 dans `chine-mod`, `japon-mod`, `songhai-mod`, `maroc-saadiens-alaouites` et `oyo` (dont `ogboni`, carte `tier: 2`), 1 dans les 4 autres annexes. Chaque salle atteint son minimum avec des cartes `tier: 1`.

### `id` ajoutés (12 QCM), aucun retiré
`chine-mod/fin-expeditions` (carte `zheng-he`), `chine-mod/cause-population` (`population`), `japon-mod/raison-sankin` (`sankin`), `japon-mod/samourais-paix` (`societe`), `joseon/raison-alphabet` (`hangeul`), `songhai-mod/utilite-calife` (`pelerinage`), `songhai-mod/effet-tombouctou` (`fin`), `maroc-saadiens-alaouites/consequence-protectorat` (`protectorat`), `ashanti/effet-victoire` (`feyiase`), `kongo-mod/cause-condamnation` (`kimpa-vita`), `oyo/role-shango` (`shango`), `royaume-merina/effet-1895` (`conquete`).

### Champ `carte` changé
- `japon-mod/sankin` → `sankin`, `paix`. `songhai-mod` : `fondateur` → `askia`, `coup` ; `date` : `askia` → `coup` ; `tondibi` → `tondibi`, `fin`. `maroc/pays` : `independance` → `protectorat`. `ashanti/aujourdhui` : `kente` → `heritage`.
- Questions `ordre` : `chine-mod` → `hongwu`, `cite-interdite`, `qing` ; `japon-mod` → `unification`, `sakoku`, `fin` ; `songhai-mod` → `coup`, `chronologie`, `fin` ; `maroc` → `chronologie`, `protectorat` ; `kongo-mod` → `christianisme`, `henrique`, `jagas`, `mbwila` ; `royaume-merina` → `chronologie`, `radama`, `conquete`.
- `eclairs`, questions lisibles en Découvrir / Approfondir, `main` → branche : `chine-mod` 15/4 → 17/4, `japon-mod` 12/5 → 14/5, `joseon` 14/4 → 15/4, `songhai-mod` 15/3 → 17/3, `maroc` 13/3 → 14/3, `ashanti` 14/3 → 15/3, `kongo-mod` 13/4 → 14/4, `oyo` 15/3 → 16/3, `royaume-merina` 14/2 → 15/2. Aucune baisse.

### Erreurs de `main` corrigées dans des questions
- `ashanti/aujourdhui` était reliée à la carte `kente`, qui ne parle pas du roi actuel.
- `ashanti/trone` : l'explication disait que le trône « contient l'âme » ; la carte dit « contiendrait ».
- `chine-mod/zheng-he` : Vasco de Gama, amiral lui aussi allé en Afrique de l'Est, était un leurre défendable.
- `japon-mod/haiku` : « le grand maître du haïku » → « un maître du haïku », au XVIIe siècle.
- `joseon/imjin-qui` : Hideyoshi « lance l'invasion » ; « envahit » laissait croire qu'il était en Corée.
- `songhai-mod/poids` : « pour faciliter le commerce » n'est pas sur la carte. `leon` : date de 1510 retirée (voyage, pas récit).
- `maroc/ismail` : la carte dit « ville impériale », pas « capitale ». `mansour` : Tombouctou n'est pas sur la carte indiquée.
- `royaume-merina/alphabet` : « années 1820 » n'est pas sur la carte.

### Même `id`, fait demandé différent (à regarder de près)
- `maroc/pays` : « De quel pays parle cette fiche ? » avait sa réponse partout. Elle demande maintenant quel pays obtient des zones au Maroc en 1912. `maroc/mansour` : le surnom, même réponse.
- `kongo-mod/religion` : le christianisme est nommé dans plusieurs questions ; elle porte sur les saints et les esprits. `titre` : le sens de « manikongo » (l'ancien énoncé contenait « Kongo »). `partenaire` : le pays où étudie le futur évêque (même réponse).
- `oyo/cheval` : à qui Oyo achète ses chevaux, car `tsetse` parle de la cavalerie. `royaume-merina/ile` : où vivent les Merina, car plusieurs questions citent Madagascar.
- `royaume-merina/phrase` : le projet du roi, car l'ancienne réponse (« ma rizière ») soufflait `riz`.

### Réponses soufflées corrigées (principales)
- `chine-mod` : les Mandchous et la Russie (`ordre`), Pékin (`chute-ming`, `ricci`). `japon-mod` : Edo (`sankin`, `empereur`, `bas`), Sekigahara et Shimabara (`ordre`), le christianisme (`shimabara`, `sankin`).
- `joseon` : le hangeul et les Qing (`ordre`). `songhai-mod` : 1493, Askia Mohammed, Tondibi (`anfao`, `armes`, `ordre`), le Maroc (`armes`, `or`, `teghazza`, `ahmed-baba`).
- `maroc` : les Portugais (`sebastien`), le traité de Fès (`ordre`). `ashanti` : 1701 (`feyiase`), Osei Tutu (`opoku`, `ordre`), Kumasi et le titre (`aujourdhui`), le Ghana (`cote`).
- `kongo-mod` : Afonso Ier (`henrique`, `lettres`), Mbwila et les Jagas (`ordre`). `oyo` : l'alaafin (trois énoncés), Gaa (`abiodun`, `ordre`), les Nupe et le Dahomey (`ordre`), les Yoruba (`heritage`).
- `royaume-merina` : le nom du roi (`phrase`, `ordre`), les Britanniques et la France (`ordre`, `maladies`).

### Sujets sensibles
- Traite : `kongo-mod/lettres` nomme les marchands qui enlèvent des habitants, et son explication précise « portugais » ; `ashanti/echange` et `oyo/ports` nomment les acheteurs européens. Les autres questions de ces salles portent sur l'État, les croyances, la guerre et les arts.
- `joseon/nobi` : réponse raccourcie ; le caractère héréditaire et l'abolition (1894) sont dans l'explication.
- Guerres d'Imjin : traitées seulement dans `joseon`, sans jugement. Dans `japon-mod`, un leurre (`raison-sankin`) cite « la conquête de la Chine ».

### Leurres écartés parce que défendables (principaux)
- `chine-mod` : tirage au sort pour les mandarins (il servait à répartir des postes), vaccin contre la variole pour la population. `japon-mod/samourais-paix` : « le commerce les a ruinés ».
- `joseon/ming` : le Siam et les Mandchous (ils ont proposé leur aide). `maroc/portugais` : les Espagnols. `maroc/consequence-protectorat` : l'exil.
- `ashanti/monnaie` : les cauris. `kongo-mod/bresil` : le Mexique et le Pérou. `oyo/shango` : tous les leurres sont les domaines d'autres orisha.

### Points moins sûrs
- `kongo-mod/partenaire` : d'autres énoncés citent le roi du Portugal ; l'indice est inévitable.
- `chine-mod/fin-expeditions` : la carte dit « arrête ces voyages coûteux », sans écrire « parce que » ; d'autres raisons sont discutées par les historiens, aucune n'est un leurre.
- `japon-mod/tokyo` et `capitale` : le nom d'Edo est aussi celui de l'époque.
- `oyo/gaa` : réponse de 3 lettres, leurres de 6 et 7. `royaume-merina/derniere` : le numéro « III » aide.
- `royaume-merina/premier-ministre` : Rainijohary est bien un ministre de Ranavalona Ire ; son titre exact est de mémoire.

### Commandes
- `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3826 questions, 100 tests unitaires).
- `npm test` (avec `BROWSER=none`) → code 0 : lint 0 erreur et 19 avertissements, validateurs, 100 tests unitaires, build, e2e 6 réussis.
- `biais`, `eclairs`, `questions-cartes` → code 0 ; 0 salle sous le seuil ; Approfondir : 30 salles à 5, 54 à 4, 67 à 3, 46 à 2, 14 à 1, 3 à 0 (comme au lot précédent).
- Comparaison des `id`, `cards` et `recap` avec `main` : `lot.mjs`, « structure : OK ». Réponses soufflées : `souffle.mjs`, tri à la main.

### Sources
- Les cartes des 9 salles. Phrases filtrées par mots-clés (Wikipédia en anglais, API, client générique, pas les articles entiers) : « Michele Ruggieri », « Giulio Aleni », « Shakushain's revolt », « Sankin-kōtai », « Sonni Ali », « Askia Musa », « Ajagbo », « Oyo Empire », « Rainivoninahitriniony ».
- « Rainijohary » : pas d'article. « Choe Yeong » et « Kingdom of Kongo » : accès limité par le site, non relancé.
- Tout le reste (leurres, dates hors cartes, noms absents des cartes) est vérifié **de mémoire**.

### Cartes à corriger plus tard (signalé, non corrigé, de mémoire)
- `kongo-mod/christianisme` : « baptême du premier roi du Kongo » se lit comme le premier souverain du royaume. Écrire « premier baptême d'un roi du Kongo » (Nzinga a Nkuwu).
- `songhai-mod/sankore` : « Vers 1510, le voyageur Léon l'Africain note » : il visite la ville vers 1510, mais écrit son livre dans les années 1520.
- `royaume-merina/reines` : « Après 1861, trois reines se succèdent » oublie Radama II, roi de 1861 à 1863. Écrire « Après 1863 ».
- `joseon/carte` : « pendant cinq siècles, les frontières changent très peu » ; le royaume s'étend vers le nord au XVe siècle, sous Sejong. À nuancer.

### Retouche avant revue (demandée par le chef de projet)
Une seule question changée, aucun `id` ni champ `carte` touché. Les chiffres du lot restent les mêmes.
- `maroc-saadiens-alaouites/fes` : même énoncé, même réponse ; leurres « Le traité de Tanger », « Le traité du Bardo », « Le traité de Francfort ».
- « Le traité de Madrid » retiré : la convention franco-espagnole signée à Madrid en novembre 1912 établit la zone espagnole. « Le traité de Paris » retiré aussi : un accord franco-espagnol sur le Maroc y est signé en 1904.
- « Tanger » gardé : ce traité de 1844 met fin à la guerre franco-marocaine, sans protectorat. « Bardo » (1881) concerne la Tunisie, « Francfort » (1871) la France et l'Allemagne. Dates vérifiées de mémoire.
- `lot.mjs` → « structure : OK », 0 signalée ; `npm run data` → code 0, 0 erreur, 0 alerte ; `npm test` (avec `BROWSER=none`) → code 0 : lint 0 erreur et 19 avertissements, 100 tests unitaires, build, e2e 6 réussis (21,2 s).

### Corrections après revue
5 questions changées, aucun `id` ni champ `carte` touché. Ces textes remplacent ceux des sections précédentes.
- **Demandées par le testeur (4), relues face à leur chapitre et appliquées telles quelles** : `japon-mod/ordre` (« Signature du traité de Kanagawa »), `ashanti/monnaie` (« Le cacao en fèves »), `kongo-mod/lettres` (explication : « certains enlèvent même des habitants libres »), `japon-mod/samourais-paix` (« Les moines l’exigent »).
- **Même défaut cherché dans les 8 autres listes d'ordre, 1 autre cas corrigé** : `joseon/ordre`, « Traité de Ganghwa » → « Ouverture forcée des ports coréens » (1876, même carte `fin`). La paix de 1627 avec les Mandchous a aussi été jurée à Ganghwa, avant la soumission de 1637 : l'ordre pouvait changer (de mémoire). « Forcée » écarte l'ouverture de ports aux Japonais au XVe siècle. Le pays demandé par `ganghwa` n'est pas nommé.
- **Examinés et gardés**, car l'autre date laisserait le même ordre (de mémoire) : « Fondation de Joseon » (l'ancien Joseon est bien antérieur), « Soumission du roi Injo » (accord de 1627), « Début de la dynastie Qing » (proclamée en 1636), « Soumission du Dagbon », « Réunification de l’Imerina » (déjà réunie au XVIIe siècle), « Traité d’alliance de Radama Ier » (renouvelé en 1820).
- « Les Saadiens prennent Fès » gardé : ils la reprennent en 1554, avant 1578. La ville change encore de mains entre princes saadiens après 1603, mais l'élément reprend le libellé exact de la carte `chronologie`, daté de 1549.
- `japon-mod/perry` gardé : la date de 1853 écarte les navires portugais du XVIe siècle.
- **Chiffres du lot** : inchangés (171 questions, 137 QCM, 0 signalée ; plus longue 25,5 %, strictement 9,5 % ; plus courte 8,0 % ; stratégie 31,8 % ; écart visible 0 ; 12 « vrai » sur 25).
- **Commandes** : `lot.mjs` → « structure : OK » ; `souffle.mjs` → rien de nouveau à corriger dans les questions changées ; `npm run data` → code 0, 0 erreur, 0 alerte ; `npm test` (avec `BROWSER=none`) → code 0 : lint 0 erreur et 19 avertissements, 100 tests unitaires, build, e2e 6 réussis (18,7 s). `eclairs`, `biais` et `questions-cartes` non relancés : aucune carte liée n'a changé.
- **Cartes à corriger plus tard, avec l'avis du testeur** (remplace la liste plus haut) :
  - `kongo-mod/christianisme` : vraie erreur de formulation. Écrire « premier baptême d'un roi du Kongo » ; Nzinga a Nkuwu, baptisé le 3 mai 1491, n'est pas le premier roi.
  - `royaume-merina/reines` : vraie erreur. Écrire « Après 1863 » ; Radama II règne de 1861 à 1863.
  - `songhai-mod/sankore` : date imprécise. Vers 1510 est la visite de Léon l'Africain ; le livre est daté de 1526 et publié en 1550.
  - `joseon/carte` : remarque. « Cinq siècles » est trop large, la frontière nord se fixe au XVe siècle ; les cartes montrées (1600 et 1880) restent justes.
  - `kongo-mod/ambassade` : l'ambassadeur part vers 1604 et arrive à Rome en 1608 (de mémoire). La question `rome` reste juste.

## Notes du testeur

### Verdict du 2026-12-28 : RENVOYÉ
- Tests : `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3826 questions) ; `npm test` → code 0 : lint 0 erreur et 19 avertissements, 100 tests unitaires, build, e2e 6 réussis (19,0 s) ; `biais`, `eclairs`, `questions-cartes` → code 0.
- Critères :
  - Signalées, leurres suspects, réponse dans l'énoncé ✅ (0 / 0 / 0, `lot.mjs` ; les 9 salles absentes des listes de `biais`)
  - Plus longue, ex æquo compris ✅ (35 / 137 = 25,5 %, calcul séparé)
  - Strictement la plus courte ✅ (11 / 137 = 8,0 % ; au plus 3 / 14, `ashanti`)
  - Stratégie « écarter les extrêmes » ✅ (31,8 %, calcul séparé)
  - Vrai / faux ✅ (12 « vrai » sur 25)
  - « Pourquoi » ✅ (2 par salle du tronc, au moins 1 par annexe, toutes avec une carte `tier: 1`)
  - `id`, `cards`, `recap` ✅ (« structure : OK », 12 ajouts, aucun retrait)
  - `data` et `npm test` ✅
  - `eclairs`, `questions-cartes` ✅ (rapports comparés ligne à ligne à `main` : seules les 9 salles changent, toutes en hausse en Découvrir, Approfondir identique, 0 salle sous le seuil)
  - Relecture factuelle ❌ (1 élément d'ordre à corriger)
- Longueur : 9,5 % et 8,0 % sous la fourchette de rédaction ; pas d'indice exploitable vu, écarts toujours faibles.
- Diff : conforme (9 chapitres et ce ticket).
- Relecture factuelle (contenu) : 171 questions relues face à leur carte, 1 erreur bloquante, 3 remarques.
- Corrections demandées :
  1. `japon-mod/ordre` — « Arrivée des « navires noirs » » — au Japon, ce nom désigne aussi les navires portugais du XVIe siècle, venus avant l'unification de 1590 ; la carte `unification`, liée à la question, cite les Portugais de 1543. L'élément peut donc se placer en tête de liste (règle « événement survenu plusieurs fois »). `main` précisait « de Perry » — attendu : « Signature du traité de Kanagawa » (1854, carte `fin` déjà liée, un seul événement, place inchangée, ne nomme pas le pays demandé par `perry`).
- Remarques non bloquantes, à prendre dans le même passage :
  1. `ashanti/monnaie` — « Le fer en lingots » : selon Reindorf (1895), des morceaux de fer servaient de monnaie dans la région avant l'or, donc avant l'empire. Le leurre reste faux pour l'empire, mais il est proche du vrai. Proposé : « Le cacao en fèves » (17 caractères, comme l'actuel).
  2. `kongo-mod/lettres`, explication — la carte dit que « certains » marchands enlèvent des habitants. Proposé : « Des marchands portugais achètent de plus en plus de captifs, et certains enlèvent même des habitants libres. »
  3. `japon-mod/samourais-paix` — le leurre « Les Hollandais l’exigent » rappelle la réponse de `dejima`. Proposé : « Les moines l’exigent ».
- Cartes signalées (hors périmètre, à traiter dans un autre ticket) :
  - `kongo-mod/christianisme` : vraie erreur de formulation. Nzinga a Nkuwu, baptisé le 3 mai 1491, n'est pas le premier roi. Écrire « premier baptême d'un roi du Kongo ».
  - `royaume-merina/reines` : vraie erreur. Radama II règne de 1861 à 1863. Écrire « Après 1863 ».
  - `songhai-mod/sankore` : date imprécise à corriger. Vers 1510 est la visite ; le livre est daté de 1526 et publié en 1550.
  - `joseon/carte` : remarque. « Cinq siècles » est trop large, la frontière nord se fixe au XVe siècle ; les cartes montrées (1600 et 1880) restent justes.
  - En plus, `kongo-mod/ambassade` : l'ambassadeur part vers 1604 et arrive à Rome en 1608 (de mémoire). La question `rome` reste juste.
- Sources : vérifié en ligne (Wikipédia en anglais, API, phrases filtrées) : navires noirs, Léon l'Africain, Radama II, baptême de 1491, Mbwila, Askia Mohammed et Anfao, forts de Ouidah, conquête du Bono. Monnaie de fer : texte de Reindorf sur archive.org. Wikipédia a ensuite limité l'accès et Britannica n'a pas répondu : non relancés. Tout le reste est vérifié de mémoire et face aux cartes.

### Verdict du 2026-12-28 (2e revue) : VALIDÉ
- Tests : `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3826 questions) ; `npm test` → code 0 : lint 0 erreur et 19 avertissements, 100 tests unitaires, build, e2e 6 réussis (20,6 s). `biais`, `eclairs` et `questions-cartes` non relancés : aucun `id` ni champ `carte` n'a changé depuis la 1re revue.
- Critères : tous ✅. Chiffres recalculés, inchangés : 0 signalée ; plus longue 25,5 % ; strictement la plus courte 8,0 % (au plus 3 / 14) ; stratégie 31,8 % ; 12 « vrai » sur 25 ; « structure : OK ».
- Diff `5d96a90..3e46349` : conforme, 5 textes dans 4 chapitres, et ce ticket.
- Relecture factuelle (contenu) : 5 textes relus face à leur carte et à leur chapitre entier, 0 erreur, aucune réponse soufflée. Avec la 1re revue, les 171 questions sont relues.
  - `japon-mod/ordre` : Kanagawa, 1854, sur la carte `fin` ; un seul ordre possible. `ashanti/monnaie`, `kongo-mod/lettres` et `japon-mod/samourais-paix` : conformes.
  - `joseon/ordre` : « Ouverture forcée des ports coréens », 1876, sur la carte `fin` ; bon changement, un seul ordre possible, le pays demandé par `ganghwa` n'est pas nommé. Paix de 1627 à Ganghwa : de mémoire.
  - `maroc-saadiens-alaouites/ordre`, « Les Saadiens prennent Fès » : pas de problème. C'est le libellé de la carte, daté de 1549 ; la reprise de 1554 ne change pas l'ordre, et les luttes d'après 1603 opposent des princes saadiens entre eux (de mémoire).
- Corrections demandées : aucune. Les cartes signalées restent à traiter dans un autre ticket.
