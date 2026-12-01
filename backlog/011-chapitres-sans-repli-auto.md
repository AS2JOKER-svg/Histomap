---
id: 011
titre: Règle « chaque salle a un chapitre rédigé », puis retrait du repli autoCards
statut: idee
executant: dev-moteur
ux: non
contenu: non
taille: M
phase: 0
fichiers: [front/scripts/validate-revision.mjs, front/src/lib/revision.js]
---
## Contexte
Issu du ticket 004 (sprint 000, 01/12/2026). Ligne E du §10 de `docs/audit/code-mort.md` (§5) : les 214 civilisations ont un chapitre rédigé, mais `revision.js` garde une branche de repli (`autoCards`, `autoRecap`, `chunks`, `part`, `hasMap`, branches `!hand`). D'abord une règle de validateur (erreur si une civilisation du parcours n'a pas de chapitre), puis suppression du repli. À décider.

## Spec (à compléter au cadrage)

## Critères d'acceptation
- [ ] `npm test` vert depuis la racine.
- [ ] (à compléter au cadrage)

## Notes du développeur

## Notes du testeur
