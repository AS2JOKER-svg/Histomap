---
id: 108e2
titre: Questions du Contemporain, lot 2 — Europe de l'Est et Moyen-Orient (9 salles)
statut: done
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/russie.js, front/src/data/revision/ukraine.js, front/src/data/revision/pologne-contemp.js, front/src/data/revision/autriche-hongrie.js, front/src/data/revision/turquie.js, front/src/data/revision/israel-palestine.js, front/src/data/revision/arabie-saoudite.js, front/src/data/revision/iran.js, front/src/data/revision/egypte-contemp.js]
---
## Contexte
Lot 2 sur 5 du Contemporain (tickets 108 et 109, 45 salles), dernière époque de la passe. État au 28/12/2026 sur ces 9 salles (mêmes signaux que `npm run biais`) : 156 questions rédigées, dont 127 QCM ; bonne réponse la plus longue, ex æquo compris : 48,8 % des QCM, strictement 28,3 % ; strictement la plus courte : 15,7 % ; stratégie « écarter la plus longue et la plus courte » : 20,1 % ; **14 questions signalées** (dont 0 leurre(s) suspect(s) et 0 réponse(s) dans l'énoncé) ; vrai / faux : 15 « vrai » sur 20. Il manque environ 10 questions « pourquoi ».
Salles du tronc : `russie`. Les autres sont des annexes.
À faire après : 108e1. Modèles : tickets 108d3 et 108d4 (specs et notes), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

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
- **Pièges trouvés au lot 108d3** :
  - nom d'un élément d'ordre qui désigne deux événements ou deux objets d'époques différentes (« navires noirs », « traité de Ganghwa ») ;
  - traité ou accord cité comme leurre alors qu'il porte sur le même sujet la même année ;
  - explication qui généralise (« des marchands enlèvent » quand la carte dit « certains »).
- **Pièges trouvés au lot 108d4** : pays ou ville qui a vraiment tenu ce rôle à un autre moment (autre colonisateur, ancienne capitale) : dater l'énoncé ou changer le leurre.
- **Pièges trouvés au lot 108e1** :
  - réponse qu'aucune carte n'écrit, même si elle est évidente (la capitale d'un pays) : garder l'`id` et demander un fait écrit sur la carte ;
  - élément d'une liste d'ordre qui peut désigner deux dates (« Prise de Rome », « Indépendance de la Norvège ») ;
  - leurre d'une tout autre époque (la Saint-Barthélemy pour 1938).
- **Sources en ligne** : client générique, sans se faire passer pour un navigateur ; un site qui refuse ou limite l'accès n'est pas relancé. Aucun texte copié.
- **Limite de 2020** (décision du cadrage) : les cartes et les fiches s'arrêtent en 2020. Aucune question ne doit être fausse ou périmée aujourd'hui : pas de « actuel », « aujourd'hui », « toujours au pouvoir », « le dernier », « le plus récent » pour un fait qui a pu changer depuis ; dater l'énoncé (« en 2020 », « en 1990 »). Vaut aussi pour les « record », « seul » et « premier » contemporains. Ne rien ajouter sur la période 2021-2025 (ticket 110).
- **Sujets sensibles** (décision du cadrage), dans ce lot : Holodomor (les historiens débattent de la qualification de génocide : ne pas la trancher), répression stalinienne, Crimée et Donbass depuis 2014, Shoah en Pologne, génocide arménien, question kurde, conflit israélo-palestinien (mots neutres, récits des deux côtés, aucun camp seul responsable), révolution iranienne, Printemps arabe.
  - aucun leurre fantaisiste ou humoristique sur un massacre, un génocide, l'esclavage ou une dictature ;
  - aucun « faux » (vrai / faux) ni leurre qui reprend une thèse négationniste, raciste ou de propagande ;
  - aucun bilan humain débattu sans « selon les estimations », et pas de question sur un chiffre débattu ;
  - aucun camp désigné comme seul responsable quand la carte ne le dit pas ; mots neutres ;
  - personnes vivantes : seulement des faits établis et écrits sur la carte ; aucun leurre qui leur prête un crime ou une faute.
- Cas normaux (nom propre long) : ils peuvent rester, listés avec leur raison dans les notes.
- **Aucun `id` renommé ni supprimé** ; chaque question garde une `carte` où sa réponse se lit ; `cards` et `recap` ne changent pas.
- Hors périmètre : cartes, fiches, autres salles, code.

## Critères d'acceptation
- [x] `npm run biais` : au plus 5 questions encore signalées sur les 9 salles, chacune justifiée dans les notes ; 0 leurre suspect ; 0 réponse dans l'énoncé.
- [x] Bonne réponse la plus longue (ex æquo compris) : moins de 30 % des QCM du lot (avant : 48,8 %).
- [x] Bonne réponse strictement la plus courte : au plus 30 % des QCM du lot, et pas plus de la moitié dans une salle.
- [x] Pas d'indice de longueur : écarter l'option la plus longue et la plus courte, puis tirer au sort, donne au plus 35 % de bonnes réponses sur les QCM du lot (chiffre et méthode dans les notes).
- [x] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [x] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [x] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [x] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [x] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [x] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : agent `redacteur` (Opus) | En cours : terminé
- [x] Étape 1 : `russie.js`
- [x] Étape 2 : `ukraine.js`
- [x] Étape 3 : `pologne-contemp.js`
- [x] Étape 4 : `autriche-hongrie.js`
- [x] Étape 5 : `turquie.js`
- [x] Étape 6 : `israel-palestine.js`
- [x] Étape 7 : `arabie-saoudite.js`
- [x] Étape 8 : `iran.js`
- [x] Étape 9 : `egypte-contemp.js`
- [x] Étape 10 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens, réponses soufflées, limite de 2020, sujets sensibles
- [x] Étape 11 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
- **Agent** : `redacteur` (Opus). **Fichiers** : les 9 chapitres et ce ticket. `cards` et `recap` identiques à `main`. Un commit `wip` après la première rédaction des 9 salles (écrites d'une traite, donc pas un commit toutes les trois salles), un autre après la relecture des 166 questions.

### Chiffres avant → après (lot)
- Questions : 156 → **166** (127 → 136 QCM, 20 → 21 vrai / faux, 9 questions d'ordre) ; 116 modifiées, 40 inchangées. Total du site : 3846 → 3856.
- Signalées par `biais` : 14 → **0** ; leurre suspect et réponse dans l'énoncé : 0 → **0**. Aucune question à justifier.
- Bonne réponse la plus longue, ex æquo compris : 48,8 % → **25,7 %** ; strictement : 28,3 % → **12,5 %**.
- Bonne réponse strictement la plus courte : 15,7 % → **11,8 %** (au plus 3 sur 15 dans une salle).
- Stratégie « écarter la plus longue et la plus courte, puis tirer au sort » : 20,1 % → **33,8 %**. Toutes les options de longueur maximale ou minimale sont écartées ; 25 % compté quand il ne reste rien (`lot.mjs`, scratchpad).
- Écart visible (au moins 4 caractères et 15 %) : 23 → **0**.
- Vrai / faux : 15 « vrai » sur 20 → **11 sur 21 (52,4 %)**. Passées à « faux » : `russie/berlin` et `quinze`, `pologne-contemp/frontieres`, `autriche-hongrie/venetie`, `turquie/dardanelles`, `arabie-saoudite/embargo`. Passée à « vrai » : `ukraine/reconnue`.
- « Pourquoi » : 0 → **10** (2 pour `russie`, 1 par annexe), toutes sur des cartes `tier: 1`.

### `id` ajoutés (10 QCM), aucun retiré
`russie/raison-1812` (carte `1812`) et `effet-1945` (`guerre-froide`), `ukraine/effet-tchernobyl` (`tchernobyl`), `pologne-contemp/effet-1989` (`1989`), `autriche-hongrie/effet-sadowa` (`sadowa`), `turquie/raison-kemal` (`kemal`), `israel-palestine/cause-immigration` (`mandat`), `arabie-saoudite/effet-petrole` (`petrole`), `iran/cause-1905` (`constitution`), `egypte-contemp/effet-canal` (`suez`).

### Champ `carte` changé
- Erreurs de `main` corrigées : `autriche-hongrie/allie` (`sadowa` → `guerre`, où se lit l'alliance de 1879), `iran/caucase` (`grand-jeu` → `carte`), `iran/ordre` (`grand-jeu` → `reza`, pour 1925).
- Questions d'ordre, nouveaux éléments : `pologne-contemp`, `israel-palestine`, `arabie-saoudite`, `egypte-contemp` (`chronologie` → `chronologie` et d'autres cartes de Découvrir).
- `eclairs`, questions lisibles en Découvrir, `main` → branche : `russie` 15 → 17 ; `ukraine` 12 → 13 ; `pologne-contemp` 16 → 17 ; `autriche-hongrie` et `turquie` 14 → 15 ; `israel-palestine`, `arabie-saoudite`, `iran`, `egypte-contemp` 13 → 14. Approfondir identique partout.

### Même `id`, fait demandé différent (à regarder de près)
- `pologne-contemp/auschwitz` : demandait qui installe le camp, avec « Le gouvernement polonais » et « Les Soviétiques » comme leurres, ce qui reprend une falsification connue. Demande maintenant quel camp d'extermination les nazis installent en Pologne occupée. Leurres : trois camps de concentration situés hors de Pologne (l'explication le dit).
- `pologne-contemp/juifs` : le QCM sur le nombre de victimes avait des leurres minimisants (« 30 000 », « 300 000 »). Devient un vrai / faux, « vrai », sur le même fait.
- `israel-palestine/refugies` : même raison. Demande ce que deviennent environ 700 000 Palestiniens ; la réponse reprend les mots de la carte (« fuient ou sont expulsés »).
- `ukraine/urss` : l'année (1922) au lieu du nom, que l'énoncé soufflait.
- `ukraine/reconnue` : « vrai » au lieu d'un « faux » qui affirmait la reconnaissance de l'annexion ; ne nomme plus la Crimée, réponse de `crimee`.
- `autriche-hongrie/capitale-hongrie` : la ville du Parlement hongrois, car la carte n'écrit pas « capitale ». `arabie-saoudite/diriyah` : la ville de l'alliance, même raison.
- `turquie/lausanne` : le traité signé en 1923, car la carte ne parle pas de frontières. `iran/otages` : 444 jours, au lieu de la date de 1979 qui donnait `revolution`.

### Sujets sensibles
- **Holodomor** : aucune question sur le mot « génocide » ; la cause reprend la carte. Leurres : d'autres actes réels du régime, sans « sécheresse » ni « mauvaise récolte » (excuses du pouvoir soviétique) ni « industrialisation » (en partie liée).
- **Shoah** : voir `auschwitz` et `juifs`. `ukraine/babi-yar` : les leurres sont de vrais lieux de crimes de masse ou de camps ; Odessa retirée (massacre d'octobre 1941).
- **Génocide arménien** : le mot, employé par la carte et par `main`, est gardé ; l'explication ajoute, comme la carte, que l'État turc refuse ce terme. « Les Grecs de Crète » et « Les Kurdes » retirés des leurres (violences contre des Grecs citées par la carte, Kurdes en partie déportés pendant la guerre).
- **Crimée, Donbass** : une région annexée et une annexion non reconnue par la plupart des pays, rien de plus.
- **Israël-Palestine** : l'ordre cite la déclaration Balfour, le vote du partage, l'indépendance, l'occupation de la Cisjordanie, la reconnaissance mutuelle. « Nakba » n'y est plus, car c'est la réponse de `nakba` ; deux autres questions portent sur 1948 côté palestinien.
- **Question kurde** : aucune question, comme sur `main`. **Iran, Égypte 2011** : faits écrits sur les cartes.

### Limite de 2020
- Datées : `israel-palestine/hamas` (« prend le contrôle en 2007 », au lieu de « contrôle depuis 2007 »), `turquie/erdogan` (« devient président en 2014 »), `arabie-saoudite/rival` (« en 2020 ») et `allie` (« devient dès 1945 »).
- `iran/amini` porte sur 2022 : déjà sur `main`, écrite sur la carte, gardée telle quelle.
- Au présent, car encore vrais : les capitales, le régime et la famille régnante de l'Arabie saoudite, `iran/chiisme`.

### Réponses soufflées corrigées (principales)
- Listes d'ordre qui citaient une réponse : les 9 salles (Napoléon, Stalingrad, Holodomor, 1991, Solidarność, l'Allemagne et l'URSS, le printemps des peuples, le Compromis, Sarajevo, les Tanzimat, les Jeunes-Turcs, Sèvres, l'alphabet latin, la Nakba, les Six Jours, Oslo, Diriyah, le pétrole iranien, l'Irak, Méhémet Ali, les officiers libres).
- Énoncés : le tsar (`nicolas`), 1991 (`referendum`), la Crimée (`reconnue`), les Qadjars (`capitale`), le partage (`sevres`), Suez (`suez`), Solidarność (`walesa`).

### Leurres écartés parce que défendables (principaux)
- `turquie/surnom` : « La Sublime Porte », vrai nom donné par les Européens au pouvoir ottoman. `turquie/raison-kemal` : sauver le sultan, but affiché au début du mouvement.
- `egypte-contemp/nasser` : les banques britanniques, nationalisées peu après la crise. `coton` : la canne à sucre, elle aussi cultivée alors.
- `israel-palestine/cause-immigration` : une famine en Europe (celle de 1932-1933). `revolte-1936` : 1920 et 1929, années d'émeutes.

### Points moins sûrs
- `pologne-contemp/invasion` : la Slovaquie participe aussi à l'attaque (source lue) ; la question suit la carte et la Slovaquie n'est pas un leurre.
- `russie/raison-1812` : le typhus et les désertions comptent aussi (source lue) ; ils ne sont pas dans les leurres.
- `arabie-saoudite/famille` : la réponse s'entend dans le nom du pays, et `riyad` cite Ibn Saoud ; inévitable. Déjà le cas sur `main`.
- `arabie-saoudite/capitale` et `riyad` ont la même réponse ; `iran/petrole` et `mossadegh` aussi. Déjà le cas sur `main`.
- `turquie/armeniens` : leurres plus faciles qu'avant (peuples des Balkans), choix de prudence.

### Commandes (sur le texte final)
- `npm run data` → code 0, 0 erreur, 0 alerte (214 chapitres, 2978 cartes, 3856 questions, 100 tests unitaires).
- `npm run lint` et `npm run test:e2e` (les deux parties de `npm test`, lancées en même temps, `BROWSER=none`) → codes 0 et 0 : 0 erreur et 19 avertissements, build, e2e 6 réussis (20,0 s).
- `biais`, `questions-cartes`, `eclairs` → code 0 ; aucune des 9 salles dans les listes de `biais` ; 0 salle sous le seuil ; rapports comparés à ceux d'une copie de `main` : aucune baisse.
- `id`, `cards`, `recap` : `lot.mjs`, « structure : OK ». Réponses soufflées et lisibilité : `souffle-e1.mjs` et `lisible-e1.mjs` (scratchpad), tri à la main.

### Sources
- Les cartes des 9 salles. Phrases filtrées par mots-clés (Wikipédia, API, client générique, pas les articles entiers) : « Ali Khamenei », « Troisième guerre d'indépendance italienne », « Natzweiler-Struthof », « Hungarian Parliament », « First Saudi state », « Riyadh », « Women in Saudi Arabia », « Muhammad Ali of Egypt », « Suez Crisis », « Economic history of Egypt », « Invasion of Poland », « French invasion of Russia », « Black Sea Fleet », « House of Habsburg », « Kurds in Turkey », « Roseires Dam », « Nalubaale », « Babi Yar », « 1936–1939 Arab revolt ».
- Tout le reste (leurres, dates hors cartes) est vérifié **de mémoire**.

### Cartes à corriger plus tard (signalé, non corrigé)
- `iran/regime` : « Guide suprême, Ali Khamenei depuis 1989 » est périmé, il a été tué le 28 février 2026 (source lue). Texte proposé : « Le vrai pouvoir appartient au Guide suprême (Ali Khamenei de 1989 à 2026). »
- `autriche-hongrie/empire` : « Depuis le Moyen Âge, […] règne sur l'Autriche, la Bohême et la Hongrie » est inexact ; la Bohême et la Hongrie passent aux Habsbourg en 1526 (source lue). Texte proposé : « La famille des Habsbourg règne sur l'Autriche depuis le Moyen Âge, sur la Bohême et la Hongrie depuis 1526. »
- `turquie/chypre-kurdes` : « environ un Turc sur cinq » confond nationalité et peuple. Texte proposé : « environ un habitant de la Turquie sur cinq, selon les estimations ».
- `turquie/otan` : négociations « aujourd'hui bloquées », à dater (ticket 110).

### Retouche avant revue
- `israel-palestine/jerusalem` (relecture du chef de projet) : « La mosquée al-Aqsa » était défendable (elle se trouve sur le mont du Temple, lieu le plus saint du judaïsme) et « L'église de la Nativité » est à Bethléem. Remplacées par « Le jardin de Gethsémani » et « L'église Sainte-Anne », lieux chrétiens de Jérusalem (sources lues : « Gethsemane », « Church of Saint Anne, Jerusalem »). Longueurs 23, 23, 20, 17 : la bonne réponse reste à égalité avec un leurre.
- Même défaut (lieu, personne ou objet partagé par deux camps ou deux religions) cherché dans les 166 questions : aucun autre cas net.
- Chiffres du lot inchangés (`lot.mjs`) : 0 signalée ; plus longue 25,7 % ; plus courte 11,8 % ; stratégie 33,8 % ; « structure : OK ».
- `npm run data` → code 0, 0 erreur, 0 alerte ; `biais`, `eclairs` → code 0, `eclairs` identique ; `npm run lint` et `npm run test:e2e` lancés ensemble (`BROWSER=none`) → codes 0 et 0 : 0 erreur et 19 avertissements, 6 e2e réussis (15,2 s).

## Notes du testeur
### Verdict du 2026-12-28 : VALIDÉ
- Tests : `npm run data` → code 0, 0 erreur, 0 alerte (3856 questions, 100 tests unitaires) ; `npm run lint` et `npm run test:e2e` lancés ensemble (équivalent de `npm test`) → codes 0 et 0 : 0 erreur, 19 avertissements, build, 6 e2e réussis (20,6 s) ; `biais`, `questions-cartes`, `eclairs` → code 0. `git status` propre après les commandes.
- Critères (chiffres recalculés par un script séparé, identiques à `lot.mjs`) :
  - questions signalées ✅ 0 sur les 9 salles, 0 leurre suspect, 0 réponse dans l'énoncé
  - bonne réponse la plus longue, ex æquo compris ✅ 25,7 % (35/136), strictement 12,5 %
  - strictement la plus courte ✅ 11,8 % (16/136), au plus 3 sur 15 par salle
  - stratégie « écarter les extrêmes » ✅ 33,8 % (46/136), sous la limite de 35 % ; marge d'une question seulement : toute retouche de longueur demande un nouveau calcul
  - vrai / faux ✅ 11 « vrai » sur 21 (52,4 %)
  - « pourquoi » ✅ 2 pour `russie`, 1 par annexe, toutes sur des cartes `tier: 1`
  - structure ✅ aucun `id` perdu ni en double, 10 ajoutés (ceux des notes), `cards` et `recap` identiques à `main`
  - `questions-cartes` et `eclairs` ✅ 0 salle sous le seuil ; rapports comparés à ceux d'une copie de `main` : aucune baisse, Approfondir identique
  - relecture factuelle ✅ 0 erreur, une seule bonne réponse par question
- Diff : conforme (9 chapitres et ce ticket).
- Relecture factuelle (contenu) : 166 questions relues face à leur carte et à leur chapitre, 0 erreur.
- Sujets sensibles, relus à part :
  - `turquie/armeniens` : le mot est celui de la carte ; l'explication dit qui le reconnaît et que l'État turc le refuse. Les Assyriens et les Grecs, aussi victimes, ne sont pas dans les leurres. Accepté.
  - `pologne-contemp/auschwitz` et `juifs` : responsabilité nazie explicite, plus aucun leurre falsificateur ou minimisant ; un seul des quatre camps est un camp d'extermination. Le chiffre de 3 millions est consensuel et suit la carte. Accepté.
  - `israel-palestine/refugies`, `nakba`, `ordre` : mots de la carte (« fuient ou sont expulsés »), nom attribué aux Palestiniens, faits des deux côtés, aucun camp désigné seul responsable. `jerusalem` : les trois leurres sont des lieux chrétiens. Accepté.
  - `ukraine/reconnue` : fait de la carte ; la région n'est pas nommée, `crimee` n'est pas soufflée. Holodomor : la qualification n'est pas tranchée. Accepté.
  - `iran/amini` : fait de 2022 daté, écrit sur la carte, inchangé par rapport à `main` ; ni faux ni périmé, le ticket n'ajoute rien sur 2021-2025. Accepté.
  - Question kurde : aucune question. Égypte 2011 : faits de la carte.
- Vérifié en ligne (Wikipédia, client générique) : droits des Saoudiennes en 2018, opération Tempête à Białystok et Cracovie (pas de soulèvement de ces villes), Suez 1956 (Gaza et le Sinaï occupés, pas la Cisjordanie), mort d'Ali Khamenei le 28 février 2026. Le site a ensuite refusé les requêtes, non relancé. Tout le reste est vérifié **de mémoire**.
- Corrections bloquantes : aucune. Retouches non bloquantes : aucune.
- Cartes à corriger dans un autre ticket : les quatre signalées par le rédacteur (`iran/regime`, `autriche-hongrie/empire`, `turquie/chypre-kurdes`, `turquie/otan`), confirmées ; et `iran/carte`, incomplète : les traités de 1813 et 1828 font aussi perdre la Géorgie orientale et le Daghestan (de mémoire). Texte proposé pour la fin de la légende : « la Perse perd ses territoires du Caucase : l'Arménie et l'Azerbaïdjan actuels, et une partie de la Géorgie. »
