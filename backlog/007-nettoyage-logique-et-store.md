---
id: 007
titre: Supprimer le code mort de la logique et du store
statut: idee
executant: dev-moteur
ux: non
contenu: non
taille: S
phase: 0
fichiers: [front/src/lib/aventure.js, front/src/lib/musique.js, front/src/lib/revision.js, front/src/lib/quiz.js, front/src/store/progress.js]
---
## Contexte
Issu du ticket 004 (sprint 000, 01/12/2026). Ligne A du §10 de `docs/audit/code-mort.md` (§3.1 et §4). Symboles morts : `ETAPES` (aventure.js), `ambianceActuelle` (musique.js), `isHandwritten` (revision.js), réexport `isCorrect` de quiz.js (garder `prepareQuestion`), et dans progress.js : `streakOf`, `timeAgo`, action `reset`, `PREVIOUS_VISIT_AT` / `previousVisitAt` (+ import `load`), champ `evenements`. Aucune forme de `histomap_progress` touchée (`partialize` n'en contient aucun). Contre-vérifié par le testeur du 004 (aucun faux positif). Numéros de ligne valables au commit a0ead2b : re-`grep` avant de supprimer.

## Spec (à compléter au cadrage)

## Critères d'acceptation
- [ ] `npm test` vert depuis la racine.
- [ ] (à compléter au cadrage)

## Notes du développeur

## Notes du testeur
