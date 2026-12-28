---
id: 123
titre: Fiches de l'Antiquité à accorder (suite du 121) et reports du 125
statut: ready
executant: redacteur
complexite: standard
ux: non
contenu: oui
taille: S
phase: 1
fichiers: [front/src/data/revision/celtes.js, front/content/discoveries/armee-de-terre-cuite.json, front/content/people/seondeok-de-silla.json, front/content/civs/xiongnu.json, front/content/civs/egypte.json, front/content/civs/chavin.json, front/src/data/revision/ottomans.js, front/src/data/revision/ethiopie-contemp.js, front/content/civs/ethiopie-contemp.json, front/content/events/premier-voyage-de-colomb.json, front/src/data/revision/singapour.js, front/content/civs/horde-d-or.json, front/content/civs/almoravides-almohades.json]
---
## Contexte
Points vus par le testeur du 121 (sprint 007, 26/12/2026), hors des fichiers de ce ticket. À vérifier avec une source avant de corriger.
- `celtes`, carte `artisans` : moissonneuse « tirée » par un animal ; la fiche dit « poussée », comme Pline. **Erreur, à corriger en premier.**
- `discoveries/armee-de-terre-cuite.json` : « les visages sont tous différents » → « très variés ».
- `people/seondeok-de-silla.json` : « l'observatoire de Cheomseongdae » affirmé sans nuance.
- `civs/xiongnu.json`, `reperes.langues` : « pas d'écriture » → « presque aucun texte conservé ».
- `civs/egypte.json` : Toutânkhamon règne dès −1336, sans règne bref après Akhénaton.
- `civs/chavin.json` : « Le centre décline vers −200 » → « peu à peu jusque vers −200 ».
**Reports du 125** (même fait, hors des fichiers de 125a et 125b)
- `ottomans.js`, carte `mohacs` : conquête de la Hongrie donnée comme immédiate après 1526 ; la fiche `ottomans.json` et `hongrie-medievale` disent : partage après la prise de Buda (1541), entre Ottomans, Habsbourg et Transylvanie.
- `ethiopie-contemp`, carte et fiche, Abebe Bikila : « premier champion olympique d'Afrique noire » → « premier Africain noir champion olympique ». Ne pas écrire « au sud du Sahara » : des Sud-Africains blancs ont été champions olympiques avant 1960.
- `events/premier-voyage-de-colomb.json` : « guerres, travail forcé et surtout épidémies » → « guerres, travail forcé et épidémies » (le poids de chaque cause est discuté, comme dans `tainos`).
- `singapour.js`, carte `carrefour` : détroit de Malacca « passage obligé » → « principal passage » ou « passage très fréquenté » (le détroit de la Sonde existe, `srivijaya` le cite).
- `horde-d-or.json`, Ibn Battuta : « 1304 → vers 1369 » → « 1304 → 1368 ou 1377 », comme dans les autres salles.
- `almoravides-almohades.json`, guerre de 1076 : `vainqueur` « Almoravides » → « Almoravides, selon la tradition », comme `ghana-med.json`.

À faire après : 125b.

## Spec
Corriger les six points de l'Antiquité et les six reports du 125. Aucun `id` renommé, longueur à peu près égale.
- `celtes`, carte `artisans` : la moissonneuse est **poussée** par l'animal (Pline l'Ancien ; la fiche `civs/celtes.json` le dit déjà).
- `egypte` : ajouter le ou les règnes brefs entre Akhénaton et Toutânkhamon seulement si la liste des souverains le permet sans date inventée ; sinon une note prudente, accordée à la carte `amarna` (« un ou deux souverains règnent peu de temps »).
- `chavin` : accorder la fiche aux cartes `fin` et `chronologie`, corrigées par le 121.
- `egypte`, `Toutânkhamon` : une `note` courte (« après un ou deux règnes brefs ») suffit ; ne changer ni `debut` ni `fin`.
- `seondeok-de-silla` : l'observatoire est construit sous son règne d'après les sources coréennes ; sa fonction exacte est discutée (la carte `seondeok` de `trois-royaumes-coree` donne la nuance : la reprendre).
- Les autres points : la nuance en quelques mots. Un point non vérifié n'est pas corrigé, il est noté.
- Relire les questions du chapitre `celtes` rattachées à la carte `artisans`, et dans `ottomans`, `ethiopie-contemp`, `singapour` celles des cartes modifiées (questions, récapitulatif, listes d'ordre).
- **Défauts trouvés à la revue des 125a et 125b, à éviter** : explication, récapitulatif ou fiche qui garde l'ancienne version du fait ; parenthèses et phrases longues ajoutées ; texte devenu plus affirmatif ; année ajoutée dans un libellé de chronologie. Ne cite comme source ouverte que ce qui l'a été ; sinon « résumé de recherche lu » ou « de mémoire ».
- Sources en ligne : client générique ; un site qui refuse n'est pas relancé. Hors périmètre : autres fiches, code.

## Critères d'acceptation
- [ ] Les 12 points sont traités un par un dans les notes : texte avant, texte après, source (ou « non corrigé » et pourquoi).
- [ ] `grep -rn "moissonneuse tirée\|d.Afrique noire" front/content front/src/data/revision` → aucun résultat.
- [ ] Tous les `id` identiques à `main` ; `npm run data` : 0 erreur, 0 alerte ; `npm run biais` : aucune question signalée en plus ; `npm test` vert.
- [ ] Relecture factuelle séparée du testeur (Opus) : 0 erreur.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `celtes.js`
- [ ] Étape 2 : `armee-de-terre-cuite.json`, `seondeok-de-silla.json`
- [ ] Étape 3 : `xiongnu.json`, `egypte.json`, `chavin.json`
- [ ] Étape 4 : `ottomans.js`, `ethiopie-contemp` (carte et fiche), `singapour.js`
- [ ] Étape 5 : `premier-voyage-de-colomb.json`, `horde-d-or.json`, `almoravides-almohades.json`
- [ ] Étape 6 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur

## Notes du testeur
