---
id: 024
titre: Bienvenue — finitions UX (bouton collant, retour en haut, « Carte 1 sur 2 », focus clavier)
statut: idee
executant: dev-front
complexite: standard
ux: oui
contenu: non
taille: S
phase: 1
fichiers: [front/src/pages/BienvenuePage.jsx]
---
## Contexte
Rapport UX du ticket 102 (sprint 002, `docs/audit/ux-2026-12-14-ticket-102.md`), points mineurs :
1. À 360 × 640, la carte Toumaï fait 761 px : le bouton « Suivant » est sous le pli (y = 667) et rien n'invite à défiler ; « Passer » n'est pas collant.
2. À 360 × 640, le défilement n'est pas remis à zéro entre les cartes : la carte Lucy s'affiche le haut coupé.
3. Le joueur ne sait pas qu'il y a 2 cartes ni que des questions suivent (pas de compteur ; proposition : « Carte 1 sur 2 » et un sous-titre « Lis ces 2 cartes, puis 2 questions dessus »).
4. (Préexistant, élargi par le 102) Le focus clavier reste sur `body` après les transitions vers le fil rouge, la carte Toumaï et la récompense : `bouton.current` est lu pendant l'animation de sortie d'`AnimatePresence mode="wait"`, avant le montage du nouvel écran.
Audit UX complet du 18/12/2026 (`docs/audit/ux-2026-12-18.md`, m1, piste 8) : au fil rouge, quand rien n'est choisi, le bouton plein (le plus visible) dit « Choisir plus tard » ; seuls 8 des 31 fils sont montrés. Piste : « Continuer » grisé tant que rien n'est choisi, « Plus tard » en lien discret.

## Spec (à compléter au cadrage)
- Bouton d'action collant en bas (zone sûre comprise) ; retour en haut à chaque changement de carte ; compteur et sous-titre (textes à valider) ; focus placé après le montage (`onAnimationComplete` ou effet dans l'écran monté).

## Critères d'acceptation

## Notes du développeur

## Notes du testeur
