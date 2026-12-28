---
id: 108d4
titre: Questions des Temps modernes, lot 4 — Amériques (8 salles)
statut: en-cours
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/azteque.js, front/src/data/revision/nouvelle-espagne.js, front/src/data/revision/bresil-colonial.js, front/src/data/revision/nouvelle-france.js, front/src/data/revision/inca.js, front/src/data/revision/confederation-iroquoise.js, front/src/data/revision/mapuches.js, front/src/data/revision/usa-moderne.js]
---
## Contexte
Lot 4 sur 4 des Temps modernes (tickets 108 et 109, 35 salles). État au 28/12/2026 sur ces 8 salles (mêmes signaux que `npm run biais`) : 136 questions rédigées, dont 112 QCM ; bonne réponse la plus longue, ex æquo compris : 49,1 % des QCM, strictement 37,5 % ; strictement la plus courte : 10,7 % ; stratégie « écarter la plus longue et la plus courte » : 23,4 % ; **25 questions signalées** (dont 0 leurre(s) suspect(s) et 2 réponse(s) dans l'énoncé) ; vrai / faux : 10 « vrai » sur 16. Il manque environ 7 questions « pourquoi ».
Salles du tronc : `azteque`, `inca`, `usa-moderne`. Les autres sont des annexes.
À faire après : 108d3. Modèles : tickets 108c6 à 108c8 (specs et notes), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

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
- **Sources en ligne** : client générique, sans se faire passer pour un navigateur ; un site qui refuse ou limite l'accès n'est pas relancé. Aucun texte copié.
- **Sujets sensibles du lot** : conquête, épidémies, esclavage et sacrifices humains : aucune cause unique donnée comme sûre, aucun chiffre débattu sans « selon les estimations » ; peuples autochtones toujours vivants (Mapuches, Haudenosaunee, Nahuas, Quechuas) : ne jamais les dire disparus.
- Cas normaux (nom propre long) : ils peuvent rester, listés avec leur raison dans les notes.
- **Aucun `id` renommé ni supprimé** ; chaque question garde une `carte` où sa réponse se lit ; `cards` et `recap` ne changent pas.
- Hors périmètre : cartes, fiches, autres salles, code.

## Critères d'acceptation
- [ ] `npm run biais` : au plus 5 questions encore signalées sur les 8 salles, chacune justifiée dans les notes ; 0 leurre suspect ; 0 réponse dans l'énoncé.
- [ ] Bonne réponse la plus longue (ex æquo compris) : moins de 30 % des QCM du lot (avant : 49,1 %).
- [ ] Bonne réponse strictement la plus courte : au plus 30 % des QCM du lot, et pas plus de la moitié dans une salle.
- [ ] Pas d'indice de longueur : écarter l'option la plus longue et la plus courte, puis tirer au sort, donne au plus 35 % de bonnes réponses sur les QCM du lot (chiffre et méthode dans les notes).
- [ ] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [ ] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [ ] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [ ] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [ ] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [ ] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : redacteur (Opus) | Heure : 28/12/2026 | En cours : étape 10
- [x] Étape 1 : `azteque.js`
- [x] Étape 2 : `nouvelle-espagne.js`
- [x] Étape 3 : `bresil-colonial.js`
- [x] Étape 4 : `nouvelle-france.js`
- [x] Étape 5 : `inca.js`
- [x] Étape 6 : `confederation-iroquoise.js`
- [x] Étape 7 : `mapuches.js`
- [x] Étape 8 : `usa-moderne.js`
- [x] Étape 9 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens et réponses soufflées
- [ ] Étape 10 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur

## Notes du testeur
