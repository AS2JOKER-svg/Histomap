---
id: 102
titre: Bienvenue — ne plus poser de questions avant d'avoir montré une carte
statut: idee
executant: dev-front
ux: oui
contenu: non
taille: M
phase: 1
fichiers: [front/src/pages/BienvenuePage.jsx]
---
## Contexte
Au premier lancement, `front/src/pages/BienvenuePage.jsx:121-173` pose 3 questions sur la 1re salle (« Dans quel pays se trouvent les gorges d'Olduvai ? ») avant toute carte : le premier ressenti est un échec (« Pas tout à fait… »), et c'est la seule exception à la règle « question seulement sur une carte vue » (`CLAUDE.md`, principe 3). Voir `docs/ETAT_DES_LIEUX.md` §5.5.

## Spec
**Choix à trancher au cadrage** (proposition du chef de projet : A) :
- **A.** Étape « questions » remplacée par **2 cartes** de la 1re salle (Toumaï, Lucy) en lecture, puis **2 questions** dont la carte vient d'être lue (champ `carte`) ; +50 XP inchangés.
- **B.** Étape « questions » supprimée : bienvenue → fil rouge → récompense, et le joueur arrive directement sur « Jouer ».
Dans les deux cas : la récompense (+50 XP, rang « Curieux ») et « Passer » restent ; le fil rouge reste choisi ici (ou « Choisir plus tard »).
- Hors périmètre : le texte de la présentation, le choix du fil.

## Critères d'acceptation
- [ ] Aucune question n'est posée sur une carte que le joueur n'a pas vue pendant la bienvenue (vérifié en lisant le code : questions filtrées par les cartes montrées).
- [ ] Parcours complet à 390 × 844 et 360 × 640 sans défilement horizontal ; « Passer » fonctionne à chaque étape.
- [ ] La récompense de +50 XP n'est donnée qu'une fois (relancer `#/bienvenue` depuis Réglages ne la redonne pas).
- [ ] `npm test` → vert (le test e2e 1 du ticket 002 est adapté si le parcours change : modification à lister dans les notes et `front/tests/e2e/parcours.spec.js` à ajouter aux fichiers au cadrage).

## Notes du développeur

## Notes du testeur
