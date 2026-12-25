---
id: 119
titre: Panneaux du bas — garder le focus au clavier, et finitions après le 105
statut: idee
executant: dev-front
complexite: standard
ux: oui
contenu: non
taille: S
phase: 1
fichiers: []
---
## Contexte
Remarques non bloquantes du ticket 105 (sprint 006, 25/12/2026 ; Notes du testeur et `docs/audit/ux-2026-12-25-ticket-105.md`) :
- **Focus non retenu** (présent avant le 105) : dans le panneau d'une salle et dans la liste des annexes, Tab passe à la page derrière le voile. La feuille « Revoir la carte » (`CarteSource.jsx`, ticket 101) sait déjà rendre la page inerte : en faire un outil commun.
- Depuis le panneau d'une annexe, la croix et Échap ramènent à la carte, seul « Retour » ramène à la liste : à trancher.
- Liste d'annexes toutes faites : « Choisis celle que tu veux » sonne à vide ; prévoir un texte de fin.
- `carteParcours.js` : la ligne `haut = Math.max(haut, bas + hB)` ne servait à rien d'après le testeur (à vérifier).
- Bouton d'annexes fermées très discret en thème clair (bord 1,77:1, texte 5,76:1).
## Spec (à compléter au cadrage)
## Critères d'acceptation
## Notes du développeur
## Notes du testeur
