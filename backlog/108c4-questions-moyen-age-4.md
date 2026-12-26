---
id: 108c4
titre: Questions du Moyen Âge, lot 4 — Steppes et Asie centrale (10 salles)
statut: en-cours
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/mongols.js, front/src/data/revision/gokturks.js, front/src/data/revision/ouighours.js, front/src/data/revision/samanides.js, front/src/data/revision/khwarezm.js, front/src/data/revision/georgie-medievale.js, front/src/data/revision/timourides.js, front/src/data/revision/tibet-empire.js, front/src/data/revision/horde-d-or.js, front/src/data/revision/khanat-de-crimee.js]
---
## Contexte
Lot 4 sur 8 du Moyen Âge (tickets 108 et 109, 74 salles). État au 26/12/2026 sur ces 10 salles (mêmes signaux que `npm run biais`) : 164 questions rédigées, dont 130 QCM ; bonne réponse la plus longue, ex æquo compris : 69 QCM (53 %), strictement 37 % ; strictement la plus courte : 12 % ; **19 questions signalées** (dont 1 leurres suspects et 1 réponses dans l'énoncé) ; vrai / faux : 17 « vrai » sur 24. Il manque environ 8 questions « pourquoi ».
Salles du tronc : `mongols`. Les autres sont des annexes.
À faire après : 027, 108c3. Modèles : tickets 108b4 et 108b5 (specs et notes), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

**Moteur** (décision du cadrage, sprint 007) : agent `redacteur` sur Opus directement, sans passer par `scripts/relais.sh`.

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
- Cas normaux (nom propre long) : ils peuvent rester, listés avec leur raison dans les notes.
- **Aucun `id` renommé ni supprimé** ; chaque question garde une `carte` où sa réponse se lit ; `cards` et `recap` ne changent pas.
- Hors périmètre : cartes, fiches, autres salles, code.

## Critères d'acceptation
- [ ] `npm run biais` : au plus 5 questions encore signalées sur les 10 salles, chacune justifiée dans les notes ; 0 leurre suspect ; 0 réponse dans l'énoncé.
- [ ] Bonne réponse la plus longue (ex æquo compris) : moins de 30 % des QCM du lot (avant : 53 %).
- [ ] Bonne réponse strictement la plus courte : au plus 30 % des QCM du lot, et pas plus de la moitié dans une salle.
- [ ] Pas d'indice de longueur : écarter l'option la plus longue et la plus courte, puis tirer au sort, donne au plus 35 % de bonnes réponses sur les QCM du lot (chiffre et méthode dans les notes).
- [ ] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [ ] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [ ] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [ ] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [ ] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [ ] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 10
- [x] Étape 1 : `mongols.js`
- [x] Étape 2 : `gokturks.js`
- [x] Étape 3 : `ouighours.js`
- [x] Étape 4 : `samanides.js`
- [x] Étape 5 : `khwarezm.js`
- [x] Étape 6 : `georgie-medievale.js`
- [x] Étape 7 : `timourides.js`
- [x] Étape 8 : `tibet-empire.js`
- [x] Étape 9 : `horde-d-or.js`
- [ ] Étape 10 : `khanat-de-crimee.js`
- [ ] Étape 11 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens et réponses soufflées
- [ ] Étape 12 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
## Notes du testeur
