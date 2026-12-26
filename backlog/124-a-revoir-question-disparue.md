---
id: 124
titre: « À revoir » — une question disparue du jeu reste comptée et peut ouvrir une séance vide
statut: idee
executant: dev-moteur
complexite: standard
ux: non
contenu: non
taille: S
phase: 1
fichiers: []
---
## Contexte
Vu pendant le 121 (sprint 007, 26/12/2026). Lu dans le code, pas encore reproduit.
- L'`id` d'une question générée depuis une carte `dates` contient l'année (`carte-chronologie-annee--400`). Retirer ou changer une date fait disparaître cet `id`. Premier cas : `chavin`, −400.
- L'`id` reste dans `quizzes[civId].failed` : `listeARevoir` (`aventure.js`), `profil.js` et `ARevoirPage.jsx` (`depart`) le comptent, puis la séance l'écarte. S'il est seul, la phase « questions » n'a rien à afficher (il reste le bouton « Quitter »).
- `terminerARevoir` ne retire que les questions réussies : l'`id` reste compté jusqu'à la prochaine épreuve de la salle.
- Aucune progression perdue ; seul un joueur qui a raté cette question est concerné.
## Spec (à compléter au cadrage)
Piste : à l'ouverture de la séance, retirer des listes les `id` absents du chapitre, et finir proprement si rien ne reste.
## Critères d'acceptation
## Notes du développeur
## Notes du testeur
