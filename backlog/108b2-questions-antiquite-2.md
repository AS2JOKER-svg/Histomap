---
id: 108b2
titre: Questions de l'Antiquité, lot 2 — Grèce, Rome et Europe (10 salles)
statut: en-cours
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/minoen-mycenien.js, front/src/data/revision/grece.js, front/src/data/revision/etrusques.js, front/src/data/revision/rome.js, front/src/data/revision/celtes.js, front/src/data/revision/germains.js, front/src/data/revision/thraces.js, front/src/data/revision/daces.js, front/src/data/revision/iberes.js, front/src/data/revision/illyriens.js]
---
## Contexte
Lot 2 sur 5 de l'Antiquité (tickets 108 et 109, 50 salles). État au 25/12/2026 (`npm run biais`, compté sur ces 10 salles) : 175 questions rédigées, dont 133 QCM ; bonne réponse plus longue que tous les leurres : 64 QCM (48 %) ; **23 questions signalées** (dont 0 leurres suspects et 0 réponse(s) dans l'énoncé) ; vrai / faux : 18 « vrai » sur 32. Il manque environ 10 questions « pourquoi ».
Salles du tronc : `grece`, `rome`, `celtes`. Les autres sont des annexes.
À faire après : 108b1. Modèle : ticket 108a (`backlog/108a-questions-prehistoire.md`), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

## Spec
- **Longueur** : quand la bonne réponse est la plus longue, la raccourcir ou étoffer les leurres, à sens égal. Traiter les questions signalées, puis les autres jusqu'à la cible.
- **Longueur, dans l'autre sens** : la bonne réponse ne doit pas devenir la plus courte. L'idéal : un leurre aussi court ou plus court qu'elle, et un aussi long. (Lot 1 : 48 % de bonnes réponses les plus courtes après la première passe, à reprendre.)
- **Leurres** : plausibles, du même type et de la même époque, jamais vrais d'après une autre carte du chapitre ni dans la réalité. Pour un outil ou une invention, vérifier que le leurre n'est pas un second usage réel et que la date vaut pour le lieu indiqué.
- **Énoncé** : il ne contient pas la réponse et ne donne pas celle d'une autre question du chapitre.
- **Réponses soufflées** : dans chaque chapitre, vérifier qu'aucun énoncé, leurre, explication ou élément de la question d'ordre ne donne la réponse d'une autre question (lot 1 : « Alexandrie » donnait « Alexandre », « empire d'Akkad » donnait « Sargon d'Akkad »). Les listes d'ordre citent des faits sans le nom demandé ailleurs.
- **Vrai / faux** : réécrire quelques « vrai » en « faux » plausibles, avec une `explanation` qui rétablit le fait.
- **« Pourquoi »** (ticket 109) : au moins 1 question de cause, de conséquence ou de rôle par annexe et 2 par salle du tronc, comptées par `npm run biais`. Les ajouter en QCM à 4 choix, avec un nouvel `id` unique ; la réponse se lit sur une carte de **Découvrir** ; les leurres sont des causes crédibles mais fausses.
- **Relecture complète** : relire toutes les questions des 10 salles, y compris celles qui ne sont pas modifiées, et corriger toute erreur trouvée dans une question. Une erreur dans une **carte** est signalée dans les notes, pas corrigée.
- Cas normaux (nom propre long) : ils peuvent rester, listés avec leur raison dans les notes.
- **Aucun `id` renommé ni supprimé** ; chaque question garde une `carte` où sa réponse se lit ; les cartes ne changent pas.
- Hors périmètre : cartes, fiches, autres salles, code (sauf mention ci-dessus).

## Critères d'acceptation
- [ ] `npm run biais` : au plus 5 questions encore signalées sur les 10 salles, chacune justifiée dans les notes ; 0 leurre suspect ; 0 réponse dans l'énoncé.
- [ ] Bonne réponse plus longue que tous les leurres : moins de 30 % des QCM du lot (avant : 48 %).
- [ ] Bonne réponse plus courte que tous les leurres : au plus 30 % des QCM du lot, et pas plus de la moitié dans une salle.
- [ ] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [ ] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [ ] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [ ] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [ ] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [ ] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `minoen-mycenien.js`
- [ ] Étape 2 : `grece.js`
- [ ] Étape 3 : `etrusques.js`
- [ ] Étape 4 : `rome.js`
- [ ] Étape 5 : `celtes.js`
- [ ] Étape 6 : `germains.js`
- [ ] Étape 7 : `thraces.js`
- [ ] Étape 8 : `daces.js`
- [ ] Étape 9 : `iberes.js`
- [ ] Étape 10 : `illyriens.js`
- [ ] Étape 11 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte ; longueurs dans les deux sens et réponses soufflées
- [ ] Étape 12 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur

## Notes du testeur
