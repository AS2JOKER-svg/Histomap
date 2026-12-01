---
id: 013
titre: Retirer les export superflus de src/ (et surveiller les exports morts ?)
statut: idee
executant: dev-moteur
ux: non
contenu: non
taille: S
phase: 0
fichiers: [fichiers du §3.2 de docs/audit/code-mort.md]
---
## Contexte
Issu du ticket 004 (sprint 000, 01/12/2026). Ligne G du §10 de `docs/audit/code-mort.md` (§3.2) : 21 symboles exportés mais utilisés seulement dans leur fichier. Optionnel. Ajouter `knip` au projet (nouvelle dépendance de dev, dans `npm test`) serait une décision de l'utilisateur.

## Spec (à compléter au cadrage)

## Critères d'acceptation
- [ ] `npm test` vert depuis la racine.
- [ ] (à compléter au cadrage)

## Notes du développeur

## Notes du testeur
