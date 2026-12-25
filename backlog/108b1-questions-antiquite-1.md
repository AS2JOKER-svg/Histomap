---
id: 108b1
titre: Questions de l'Antiquité, lot 1 — Orient, Égypte et Afrique (10 salles)
statut: ready
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/src/data/revision/mesopotamie.js, front/src/data/revision/egypte.js, front/src/data/revision/hebreux.js, front/src/data/revision/pheniciens.js, front/src/data/revision/carthage.js, front/src/data/revision/numidie.js, front/src/data/revision/koush.js, front/src/data/revision/aksoum.js, front/src/data/revision/nok.js, front/src/data/revision/pount.js]
---
## Contexte
Lot 1 sur 5 de l'Antiquité (tickets 108 et 109, 50 salles). État au 25/12/2026 (`npm run biais`, compté sur ces 10 salles) : 176 questions rédigées, dont 134 QCM ; bonne réponse plus longue que tous les leurres : 56 QCM (42 %) ; **19 questions signalées** (dont 2 leurres suspects et 0 réponse(s) dans l'énoncé) ; vrai / faux : 19 « vrai » sur 32. Il manque environ 12 questions « pourquoi ».
Salles du tronc : `mesopotamie`, `egypte`, `hebreux`, `carthage`. Les autres sont des annexes.
À faire après : 108a. Modèle : ticket 108a (`backlog/108a-questions-prehistoire.md`), règle « qualité des questions » de `front/GUIDE_EDITION.md`.

## Spec
- **Longueur** : quand la bonne réponse est la plus longue, la raccourcir ou étoffer les leurres, à sens égal. Traiter les questions signalées, puis les autres jusqu'à la cible.
- **Leurres** : plausibles, du même type et de la même époque, jamais vrais d'après une autre carte du chapitre ni dans la réalité. Pour un outil ou une invention, vérifier que le leurre n'est pas un second usage réel et que la date vaut pour le lieu indiqué.
- **Énoncé** : il ne contient pas la réponse et ne donne pas celle d'une autre question du chapitre.
- **Vrai / faux** : réécrire quelques « vrai » en « faux » plausibles, avec une `explanation` qui rétablit le fait.
- **« Pourquoi »** (ticket 109) : au moins 1 question de cause, de conséquence ou de rôle par annexe et 2 par salle du tronc, comptées par `npm run biais`. Les ajouter en QCM à 4 choix, avec un nouvel `id` unique ; la réponse se lit sur une carte de **Découvrir** ; les leurres sont des causes crédibles mais fausses.
- **Relecture complète** : relire toutes les questions des 10 salles, y compris celles qui ne sont pas modifiées, et corriger toute erreur trouvée dans une question. Une erreur dans une **carte** est signalée dans les notes, pas corrigée.
- Cas normaux (nom propre long) : ils peuvent rester, listés avec leur raison dans les notes.
- **Aucun `id` renommé ni supprimé** ; chaque question garde une `carte` où sa réponse se lit ; les cartes ne changent pas.
- Hors périmètre : cartes, fiches, autres salles, code (sauf mention ci-dessus).

## Critères d'acceptation
- [ ] `npm run biais` : au plus 5 questions encore signalées sur les 10 salles, chacune justifiée dans les notes ; 0 leurre suspect ; 0 réponse dans l'énoncé.
- [ ] Bonne réponse plus longue que tous les leurres : moins de 30 % des QCM du lot (avant : 42 %).
- [ ] Vrai / faux du lot : entre 40 % et 60 % de « vrai ».
- [ ] « Pourquoi » : au moins 1 par annexe et 2 par salle du tronc.
- [ ] Tous les `id` de `main` sont encore présents ; les `id` ajoutés sont listés dans les notes ; `cards` et `recap` identiques à `main` (script de comparaison cité).
- [ ] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [ ] `npm run questions-cartes` et `npm run eclairs` : aucune salle sous le seuil, pas de régression.
- [ ] Relecture factuelle séparée du testeur (Opus) sur **toutes** les questions du lot : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `mesopotamie.js`
- [ ] Étape 2 : `egypte.js`
- [ ] Étape 3 : `hebreux.js`
- [ ] Étape 4 : `pheniciens.js`
- [ ] Étape 5 : `carthage.js`
- [ ] Étape 6 : `numidie.js`
- [ ] Étape 7 : `koush.js`
- [ ] Étape 8 : `aksoum.js`
- [ ] Étape 9 : `nok.js`
- [ ] Étape 10 : `pount.js`
- [ ] Étape 11 : relecture de **toutes** les questions du lot, modifiées ou non, face à leur carte
- [ ] Étape 12 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur

## Notes du testeur
