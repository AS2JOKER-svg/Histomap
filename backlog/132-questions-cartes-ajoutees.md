---
id: 132
titre: Pas de question sur une carte ajoutée après coup et jamais lue
statut: idee
executant: dev-moteur
complexite: haute
ux: oui
contenu: non
taille: M
phase: 1
fichiers: []
---
## Contexte
Remarque du testeur sur le 110a (sprint 011, 29/12/2026). Fonctionnement ancien, mais chaque lot du 110 qui ajoute une carte avec question le rend visible.

- `niveauxVus` (`front/src/lib/aventure.js`) rend `[1]` pour toute annexe et `[1, 2]` pour une salle du tronc dont Approfondir est fait ; `reservoirSalle` prend toutes les cartes de ces niveaux, sans savoir lesquelles ont été lues.
- Un joueur qui avait fini la salle avant l'ajout et rejoue la mini-épreuve peut donc être interrogé sur la nouvelle carte sans l'avoir vue (principe 3 de `CLAUDE.md`). `composerEpreuve` sert d'abord les questions jamais posées : la question tombe dans 60 à 65 % des rejeux après une mini-épreuve, dans 100 % après deux ou trois (simulation du testeur, 2 000 rejeux par cas).
- Effet limité : aucune étoile perdue, la carte est montrée après une erreur.
- Aussi concernés : une séance commencée avant la mise à jour, et les cartes ajoutées sans question (`frontiere-cambodge`), que ces joueurs ne verront pas d'eux-mêmes.

## Pistes (à trancher par l'utilisateur)
1. Proposer d'abord les cartes ajoutées (« Nouveau dans cette salle ») avant de rejouer la mini-épreuve.
2. Écarter de la mini-épreuve les questions des cartes ajoutées et jamais lues.
3. Accepter le fonctionnement actuel.

Les pistes 1 et 2 demandent de savoir quelles cartes un joueur a lues : forme nouvelle de `histomap_progress`, donc `VERSION` et migration testée (principe 4), ou une date d'ajout sur la carte.

**Décision de l'utilisateur (29/12/2026)** : à faire au sprint 012, recommandation du chef de projet suivie (piste 1) ; spec et détails à valider au cadrage.
