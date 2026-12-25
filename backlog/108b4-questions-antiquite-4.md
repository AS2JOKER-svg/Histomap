---
id: 108b4
titre: Questions de l'Antiquité, lot 4 — Steppes, Inde et Chine (10 salles)
statut: en-cours
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/scythes.js, front/src/data/revision/sarmates.js, front/src/data/revision/huns.js, front/src/data/revision/xiongnu.js, front/src/data/revision/kouchans.js, front/src/data/revision/maurya.js, front/src/data/revision/gupta.js, front/src/data/revision/anuradhapura.js, front/src/data/revision/chine-imperiale.js, front/src/data/revision/six-dynasties.js, front/scripts/test-aventure.mjs]
---
## Contexte
Lot 4 sur 5 de l'Antiquité (tickets 108 et 109, 50 salles). État au 25/12/2026 (`npm run biais`, compté sur ces 10 salles) : 174 questions rédigées, dont 137 QCM ; bonne réponse plus longue que tous les leurres : 69 QCM (50 %) ; **30 questions signalées** (dont 2 leurres suspects et 2 réponse(s) dans l'énoncé) ; vrai / faux : 17 « vrai » sur 27. Il manque environ 10 questions « pourquoi ».
Salles du tronc : `maurya`, `chine-imperiale`. Les autres sont des annexes.
À faire après : 108b3. Modèle : ticket 108a (`backlog/108a-questions-prehistoire.md`), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

## Spec
- **Longueur** : quand la bonne réponse est la plus longue, la raccourcir ou étoffer les leurres, à sens égal. Traiter les questions signalées, puis les autres jusqu'à la cible.
- **Longueur, équilibre** : la bonne réponse ne doit être reconnaissable à sa longueur dans aucun sens. Elle est strictement la plus longue dans 10 à 20 % des QCM et strictement la plus courte dans 10 à 20 %, toujours de peu (moins de 4 caractères ou de 15 % d'écart) ; pour le reste, égalités ou longueur intermédiaire. (Lot 1 : 48 % de réponses les plus courtes après la première passe. Lot 2 : 0 % dans les deux sens, donc toujours « au milieu » : écarter la plus longue et la plus courte donnait 51 % de réussite, à reprendre.) Ne jamais forcer une tournure bancale pour un chiffre.
- **Leurres** : plausibles, du même type et de la même époque, jamais vrais d'après une autre carte du chapitre ni dans la réalité. Pour un outil ou une invention, vérifier que le leurre n'est pas un second usage réel et que la date vaut pour le lieu indiqué.
- **Pièges des lots 1 à 3** (chacun renvoyé une fois) : leurre défendable par un historien (homonymes, prédécesseurs, faits attestés ailleurs) ; « premier », « seul », « jusqu'à » contestables ou contredits par une autre salle du jeu ; fait présent dans la fiche mais pas sur la carte indiquée ; date d'un voyage confondue avec celle de sa publication ; cause anachronique ; leurre d'une autre époque.
- **Énoncé** : il ne contient pas la réponse et ne donne pas celle d'une autre question du chapitre.
- **Réponses soufflées** : dans chaque chapitre, vérifier qu'aucun énoncé, leurre, explication ou élément de la question d'ordre ne donne la réponse d'une autre question (lot 1 : « Alexandrie » donnait « Alexandre », « empire d'Akkad » donnait « Sargon d'Akkad »). Les listes d'ordre citent des faits sans le nom demandé ailleurs.
- **Vrai / faux** : réécrire quelques « vrai » en « faux » plausibles, avec une `explanation` qui rétablit le fait.
- **« Pourquoi »** (ticket 109) : au moins 1 question de cause, de conséquence ou de rôle par annexe et 2 par salle du tronc, comptées par `npm run biais`. Les ajouter en QCM à 4 choix, avec un nouvel `id` unique ; la réponse se lit sur une carte de **Découvrir** ; les leurres sont des causes crédibles mais fausses.
- **Relecture complète** : relire toutes les questions des 10 salles, y compris celles qui ne sont pas modifiées, et corriger toute erreur trouvée dans une question. Une erreur dans une **carte** est signalée dans les notes, pas corrigée.
- Cas normaux (nom propre long) : ils peuvent rester, listés avec leur raison dans les notes.
- **Aucun `id` renommé ni supprimé** ; chaque question garde une `carte` où sa réponse se lit ; les cartes ne changent pas.
- Garde-fou `reponseDansEnonce` de `front/scripts/test-aventure.mjs` (test « biais : totaux sur tous les chapitres ») : abaisser le nombre attendu à **24**, le total réel après ce lot. C'est la seule ligne de code modifiable.
- Hors périmètre : cartes, fiches, autres salles, code (sauf mention ci-dessus).

## Critères d'acceptation
- [ ] `npm run biais` : au plus 5 questions encore signalées sur les 10 salles, chacune justifiée dans les notes ; 0 leurre suspect ; 0 réponse dans l'énoncé.
- [ ] Bonne réponse plus longue que tous les leurres : moins de 30 % des QCM du lot (avant : 50 %).
- [ ] Bonne réponse plus courte que tous les leurres : au plus 30 % des QCM du lot, et pas plus de la moitié dans une salle.
- [ ] Pas d'indice de longueur : écarter l'option la plus longue et la plus courte, puis tirer au sort, donne au plus 35 % de bonnes réponses sur les QCM du lot (chiffre et méthode dans les notes).
- [ ] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [ ] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [ ] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [ ] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [ ] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [ ] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `scythes.js`
- [ ] Étape 2 : `sarmates.js`
- [ ] Étape 3 : `huns.js`
- [ ] Étape 4 : `xiongnu.js`
- [ ] Étape 5 : `kouchans.js`
- [ ] Étape 6 : `maurya.js`
- [ ] Étape 7 : `gupta.js`
- [ ] Étape 8 : `anuradhapura.js`
- [ ] Étape 9 : `chine-imperiale.js`
- [ ] Étape 10 : `six-dynasties.js`
- [ ] Étape 11 : garde-fou de `test-aventure.mjs`
- [ ] Étape 12 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens et réponses soufflées
- [ ] Étape 13 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur

## Notes du testeur
