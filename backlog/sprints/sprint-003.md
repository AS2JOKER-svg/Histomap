# Sprint 003 — Continuer sur un autre appareil, préparation du Play Store (phases 6 et 1)

Ouvert le 17/12/2026. Chef de projet : conversation principale (Opus).

## Avant le sprint
- **Push des 29 commits du sprint 002** (accord de l'utilisateur) : `8f21fed..cdd248d`, vérification complète verte sur GitHub, site en ligne.

## Tickets
| ordre | id | titre | rôle | complexite | taille | UX | testeur Opus | statut |
|---|---|---|---|---|---|---|---|---|
| 1 | 601 | Moteur du lien de reprise | dev-moteur | haute | M | non | non | ready |
| 2 | 602 | Écran « Continuer sur un autre appareil » | dev-front | haute | M | oui | non | ready |
| 3 | 603 | Étude Play Store (document) | dev-moteur (écrit par le chef de projet, voir le ticket) | haute | S | non | non | ready |
| 4 | 026 | Guide d'édition, ligne 364 | redacteur | standard | S | non | non | ready |
| 5 | - | Audit UX téléphone + PC (testeur-ux, mode audit) | - | - | - | - | - | à faire |

## Décisions du cadrage (17/12/2026)
- **Deux visions, web et mobile**, à partir du même code. Le compte Play Console est validé, compte **personnel**.
- **Reprise par lien**, sans compte ni serveur. Un code court à taper demanderait un serveur : écarté pour l'instant.
- **Fusion en gardant le meilleur des deux** ; l'XP prend le plus haut total, sans addition.
- **Nom : Musaeum** (choix de l'utilisateur). Le changement dans l'app reste en phase 5, après vérification de disponibilité ; à faire avant le premier envoi sur Google Play (identifiant définitif).
- **Refonte visuelle** : l'utilisateur donnera son retour d'ensemble plus tard, une fois les sprints terminés ; pas de maquette d'ici là. L'audit UX servira de base.
- `front/GUIDE_EDITION.md` : modification de la ligne 364 autorisée.
- Passe de qualité des questions (108) repoussée.
- Validation : 4 tickets et audit, développement avec Claude Code, fusion automatique sur `main` si `done` sans réserve, **sans push**.

## Budget au cadrage
- Claude Pro : 100 % libres sur 5 h, **27 % libres sur la semaine** (73 % consommés ; seuil d'alerte du projet : 80 %).
- Antigravity : les deux réserves à 0 % sur la semaine (retour : Claude/GPT le 19/12, Gemini le 20/12, vers 10 h 25) ; le relais passe donc au palier 3.

## Idées créées
604 (QR code), 605 (mise en page PC).

## Comptes rendus des tickets
