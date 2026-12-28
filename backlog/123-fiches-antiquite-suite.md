---
id: 123
titre: Fiches de l'Antiquité à accorder aux cartes corrigées (suite du 121)
statut: ready
executant: redacteur
complexite: standard
ux: non
contenu: oui
taille: S
phase: 1
fichiers: [front/src/data/revision/celtes.js, front/content/discoveries/armee-de-terre-cuite.json, front/content/people/seondeok-de-silla.json, front/content/civs/xiongnu.json, front/content/civs/egypte.json, front/content/civs/chavin.json]
---
## Contexte
Points vus par le testeur du 121 (sprint 007, 26/12/2026), hors des fichiers de ce ticket. À vérifier avec une source avant de corriger.
- `celtes`, carte `artisans` : moissonneuse « tirée » par un animal ; la fiche dit « poussée », comme Pline. **Erreur, à corriger en premier.**
- `discoveries/armee-de-terre-cuite.json` : « les visages sont tous différents » → « très variés ».
- `people/seondeok-de-silla.json` : « l'observatoire de Cheomseongdae » affirmé sans nuance.
- `civs/xiongnu.json`, `reperes.langues` : « pas d'écriture » → « presque aucun texte conservé ».
- `civs/egypte.json` : Toutânkhamon règne dès −1336, sans règne bref après Akhénaton.
- `civs/chavin.json` : « Le centre décline vers −200 » → « peu à peu jusque vers −200 ».
À faire après : 125b.

## Spec
Corriger les six points du contexte. Aucun `id` renommé, longueur à peu près égale.
- `celtes`, carte `artisans` : la moissonneuse est **poussée** par l'animal (Pline l'Ancien ; la fiche `civs/celtes.json` le dit déjà).
- `egypte` : ajouter le ou les règnes brefs entre Akhénaton et Toutânkhamon seulement si la liste des souverains le permet sans date inventée ; sinon une note prudente, accordée à la carte `amarna` (« un ou deux souverains règnent peu de temps »).
- `chavin` : accorder la fiche aux cartes `fin` et `chronologie`, corrigées par le 121.
- Les autres points : la nuance en quelques mots. Un point non vérifié n'est pas corrigé, il est noté.
- Relire les questions du chapitre `celtes` rattachées à la carte `artisans`.
- Sources en ligne : client générique ; un site qui refuse n'est pas relancé. Hors périmètre : autres fiches, code.

## Critères d'acceptation
- [ ] Les 6 points sont traités un par un dans les notes : texte avant, texte après, source (ou « non corrigé » et pourquoi).
- [ ] `grep -rn "moissonneuse tirée" front/content front/src/data/revision` → aucun résultat.
- [ ] Tous les `id` identiques à `main` ; `npm run data` : 0 erreur, 0 alerte ; `npm run biais` : aucune question signalée en plus ; `npm test` vert.
- [ ] Relecture factuelle séparée du testeur (Opus) : 0 erreur.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `celtes.js`
- [ ] Étape 2 : `armee-de-terre-cuite.json`, `seondeok-de-silla.json`
- [ ] Étape 3 : `xiongnu.json`, `egypte.json`, `chavin.json`
- [ ] Étape 4 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur

## Notes du testeur
