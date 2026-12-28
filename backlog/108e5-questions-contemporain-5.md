---
id: 108e5
titre: Questions du Contemporain, lot 5 — Afrique (10 salles)
statut: ready
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/afrique-sud.js, front/src/data/revision/ethiopie-contemp.js, front/src/data/revision/algerie.js, front/src/data/revision/dahomey.js, front/src/data/revision/califat-de-sokoto.js, front/src/data/revision/nigeria.js, front/src/data/revision/rd-congo.js, front/src/data/revision/kenya.js, front/src/data/revision/royaume-zoulou.js, front/src/data/revision/empire-wassoulou.js]
---
## Contexte
Lot 5 sur 5 du Contemporain (tickets 108 et 109, 45 salles), dernière époque de la passe. État au 28/12/2026 sur ces 10 salles (mêmes signaux que `npm run biais`) : 167 questions rédigées, dont 136 QCM ; bonne réponse la plus longue, ex æquo compris : 53,7 % des QCM, strictement 39,0 % ; strictement la plus courte : 14,7 % ; stratégie « écarter la plus longue et la plus courte » : 20,0 % ; **26 questions signalées** (dont 1 leurre(s) suspect(s) et 2 réponse(s) dans l'énoncé) ; vrai / faux : 17 « vrai » sur 21. Il manque environ 9 questions « pourquoi ».
Salles du tronc : `afrique-sud`. Les autres sont des annexes.
À faire après : 108e4. Modèles : tickets 108d3 et 108d4 (specs et notes), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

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
- **Relecture complète** : relire toutes les questions des 10 salles, y compris celles qui ne sont pas modifiées, et corriger toute erreur trouvée dans une question. Une erreur dans une **carte** est signalée dans les notes, pas corrigée.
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
- **Pièges trouvés au lot 108e2** :
  - lieu, personne ou objet partagé par deux camps ou deux religions, donné comme faux (al-Aqsa, sur le mont du Temple, pour un lieu saint juif) ;
  - leurre chiffré qui minimise un bilan humain : demander plutôt le sens du mot ou ce qui arrive aux personnes.
- **Pièges trouvés au lot 108e3** :
  - élément d'ordre qui nomme un traité, un armistice ou une invasion : vérifier qu'il ne souffle pas une autre réponse et qu'aucun autre événement ne porte ce nom (« Une flotte européenne attaque », « Invasion de la Mandchourie ») ;
  - question ou vrai / faux dont le cœur est un chiffre débattu : poser le fait, mettre le chiffre dans l'explication, « selon les estimations » ;
  - occupation ou présence militaire non datée ; date de naissance d'un État que certains placent ailleurs, prise comme leurre ;
  - sujet douloureux : affirmer le fait plutôt que son contraire (Tian'anmen).
- **Pièges trouvés au lot 108e4** :
  - lieu ou personne qui a connu le même événement la même année (Midway, bombardée aussi le 7 décembre 1941 ; une autre crête près d'Ypres en 1917) ;
  - énoncé, leurre ou élément d'ordre qui contient la réponse d'une autre question du chapitre (« Guadalupe Hidalgo », « L'empereur Pierre II », « Une guerre contre le Mexique ») ;
  - leurre d'un autre siècle que la question ;
  - peuple ou armée qui a aussi pris part aux combats (des Chiliens en Patagonie) ;
  - sujet douloureux : pas de « pourquoi » dont les leurres reprendraient les justifications de l'époque (pensionnats).
- **Sources en ligne** : client générique, sans se faire passer pour un navigateur ; un site qui refuse ou limite l'accès n'est pas relancé. Aucun texte copié.
- **Limite de 2020** (décision du cadrage) : les cartes et les fiches s'arrêtent en 2020. Aucune question ne doit être fausse ou périmée aujourd'hui : pas de « actuel », « aujourd'hui », « toujours au pouvoir », « le dernier », « le plus récent » pour un fait qui a pu changer depuis ; dater l'énoncé (« en 2020 », « en 1990 »). Vaut aussi pour les « record », « seul » et « premier » contemporains. Ne rien ajouter sur la période 2021-2025 (ticket 110).
- **Sujets sensibles** (décision du cadrage), dans ce lot : traite et esclavage (y compris dans les royaumes africains), colonisation, guerre d'Algérie, État indépendant du Congo, guerre du Biafra, conflits du Congo, révolte des Mau Mau, apartheid, occupation italienne de l'Éthiopie, jihad de Sokoto, portraits de Samori et de Chaka.
  - aucun leurre fantaisiste ou humoristique sur un massacre, un génocide, l'esclavage ou une dictature ;
  - aucun « faux » (vrai / faux) ni leurre qui reprend une thèse négationniste, raciste ou de propagande ;
  - aucun bilan humain débattu sans « selon les estimations », et pas de question sur un chiffre débattu ;
  - aucun camp désigné comme seul responsable quand la carte ne le dit pas ; mots neutres ;
  - personnes vivantes : seulement des faits établis et écrits sur la carte ; aucun leurre qui leur prête un crime ou une faute.
- Cas normaux (nom propre long) : ils peuvent rester, listés avec leur raison dans les notes.
- **Aucun `id` renommé ni supprimé** ; chaque question garde une `carte` où sa réponse se lit ; `cards` et `recap` ne changent pas.
- Hors périmètre : cartes, fiches, autres salles, code.

## Critères d'acceptation
- [ ] `npm run biais` : au plus 5 questions encore signalées sur les 10 salles, chacune justifiée dans les notes ; 0 leurre suspect ; 0 réponse dans l'énoncé.
- [ ] Bonne réponse la plus longue (ex æquo compris) : moins de 30 % des QCM du lot (avant : 53,7 %).
- [ ] Bonne réponse strictement la plus courte : au plus 30 % des QCM du lot, et pas plus de la moitié dans une salle.
- [ ] Pas d'indice de longueur : écarter l'option la plus longue et la plus courte, puis tirer au sort, donne au plus 35 % de bonnes réponses sur les QCM du lot (chiffre et méthode dans les notes).
- [ ] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [ ] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [ ] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [ ] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [ ] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [ ] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `afrique-sud.js`
- [ ] Étape 2 : `ethiopie-contemp.js`
- [ ] Étape 3 : `algerie.js`
- [ ] Étape 4 : `dahomey.js`
- [ ] Étape 5 : `califat-de-sokoto.js`
- [ ] Étape 6 : `nigeria.js`
- [ ] Étape 7 : `rd-congo.js`
- [ ] Étape 8 : `kenya.js`
- [ ] Étape 9 : `royaume-zoulou.js`
- [ ] Étape 10 : `empire-wassoulou.js`
- [ ] Étape 11 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens, réponses soufflées, limite de 2020, sujets sensibles
- [ ] Étape 12 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur

## Notes du testeur
