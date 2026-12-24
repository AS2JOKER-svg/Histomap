---
id: 108a
titre: Passe de qualité sur les questions rédigées — Préhistoire (10 salles)
statut: en-cours
executant: redacteur
complexite: haute
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/GUIDE_EDITION.md, front/src/data/revision/hominides-est.js, front/src/data/revision/sahara-pasteurs.js, front/src/data/revision/europe-paleo.js, front/src/data/revision/europe-neo.js, front/src/data/revision/megalithes-europe.js, front/src/data/revision/chine-neo.js, front/src/data/revision/mesopotamie-prehist.js, front/src/data/revision/gobekli-tepe.js, front/src/data/revision/caral-supe.js, front/src/data/revision/aborigenes-australie.js]
---
## Contexte
Premier lot du ticket 108. État au 24/12/2026 (`npm run biais`) : 176 questions rédigées, dont 133 QCM ; **33 signalées** (31 « bonne réponse nettement plus longue », 2 « leurre suspect », aucune réponse dans l'énoncé) ; 20 vrai / faux sur 33 ont pour réponse « vrai ». Un joueur peut donc souvent deviner sans avoir lu.
À faire après : 111.

## Spec
- D'abord, ajouter à `front/GUIDE_EDITION.md`, dans les règles des questions rédigées (après la puce « Un énoncé ne doit pas donner la réponse d'une autre question »), ce texte **validé mot pour mot par l'utilisateur** le 24/12/2026, et rien d'autre : « La bonne réponse n'est pas nettement plus longue que les leurres. Les leurres sont plausibles, du même type et de la même époque. Par époque, 40 à 60 % des vrai / faux ont pour réponse "vrai". L'énoncé ne contient pas la réponse. »
- Bonne réponse nettement plus longue : raccourcir la bonne réponse ou étoffer les leurres, à sens égal.
- Leurre suspect : leurre plausible, du même type, jamais vrai d'après une carte du chapitre.
- Vrai / faux : réécrire quelques « vrai » en « faux » plausibles, avec une `explanation` qui rétablit le fait.
- Les cas normaux (nom propre long) peuvent rester : les lister avec leur raison dans les notes.
- **Aucun `id` renommé, supprimé ni ajouté** ; chaque question garde une `carte` où sa réponse se lit ; les cartes ne changent pas.
- Hors périmètre : questions « pourquoi » (109), autres époques, code et tests.

## Critères d'acceptation
- [ ] La règle validée figure mot pour mot dans `front/GUIDE_EDITION.md`, seule modification du guide.
- [ ] `npm run biais` : au plus 5 questions encore signalées sur les 10 salles, chacune justifiée dans les notes ; aucun leurre suspect ; aucune réponse dans l'énoncé.
- [ ] Vrai / faux des 10 salles : entre 40 % et 60 % de « vrai ».
- [ ] Liste des `id` de questions identique à celle de `main` (script de comparaison cité dans les notes).
- [ ] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [ ] Relecture factuelle séparée du testeur (Opus) : 0 erreur, une seule bonne réponse possible par question.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 0
- [ ] Étape 0 : règle dans `front/GUIDE_EDITION.md`
- [ ] Étape 1 : `hominides-est.js`
- [ ] Étape 2 : `sahara-pasteurs.js`
- [ ] Étape 3 : `europe-paleo.js`
- [ ] Étape 4 : `europe-neo.js`
- [ ] Étape 5 : `megalithes-europe.js`
- [ ] Étape 6 : `chine-neo.js`
- [ ] Étape 7 : `mesopotamie-prehist.js`
- [ ] Étape 8 : `gobekli-tepe.js`
- [ ] Étape 9 : `caral-supe.js`
- [ ] Étape 10 : `aborigenes-australie.js`
- [ ] Étape 11 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur

## Notes du testeur
