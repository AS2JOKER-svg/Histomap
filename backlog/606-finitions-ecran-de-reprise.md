---
id: 606
titre: Finitions de l'écran « Continuer sur un autre appareil »
statut: idee
executant: dev-front
complexite: standard
ux: oui
contenu: non
taille: S
phase: 6
fichiers: [front/src/pages/ReprendrePage.jsx, front/src/pages/BienvenuePage.jsx, front/src/layouts/AppShell.jsx]
---
## Contexte
Remarques non bloquantes des deux tests UX du ticket 602 (18/12/2026), laissées hors de la boucle de correction. Rapports : `docs/audit/ux-2026-12-18-ticket-602.md` (m1, m4, c1 à c4) et `docs/audit/ux-2026-12-18-ticket-602-revue2.md` (n1 à n3). Peut se faire avec la refonte visuelle (phase 4) ou avec le 604 (QR code), qui touche le même écran.

Points à trier au cadrage :
- **m1** (prévu dans le ticket 024, sprint 004 : zone d'action collante de l'étape 0) : à 360 × 640, le lien « J'ai déjà une progression » de la bienvenue est sous la ligne de flottaison (il faut défiler d'environ 54 px).
- **n1** : depuis la bienvenue, l'onglet « Profil » de la barre du bas est surligné sur `#/reprendre`, alors que le joueur n'a encore rien commencé.
- **n2** : à 360 × 640, depuis le Profil d'un joueur sans salle, le bloc « Emporter » vide pousse « J'ai un lien » à moitié sous la ligne de flottaison. Idée : réduire « Emporter » quand il n'y a rien à emporter.
- **n3** : lien illisible : le champ prérempli coupe l'adresse après 4 lignes.
- **m4** : l'aperçu ne montre pas les listes « À revoir », qui voyagent pourtant avec le lien.
- **c1** : le bouton « Voir ma progression » désactivé ressemble à un bouton cassé.
- **c2** : le titre de page passe sur 2 lignes à 360 et 390 px.
- **c4** : le titre de l'écran de réussite est petit à côté du bloc vert.
- Jamais observé à l'écran : la phrase sur les salles « à revoir » qui ne tiennent pas dans le lien (`aRevoirOmises > 0`, relue dans le code et couverte par les tests unitaires du 601).
- Rouvrir `#/reprendre` après une reprise garde l'écran de réussite (relevé au premier passage du 602).
## Spec (à compléter au cadrage)
## Critères d'acceptation
## Notes du développeur
## Notes du testeur
