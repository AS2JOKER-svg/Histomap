# Audit UX — ticket 602, deuxième passage — 2026-12-18

Périmètre : `#/reprendre` (depuis la bienvenue, depuis le Profil, lien illisible, aperçu, réussite), 360 × 640 et 390 × 844, thèmes clair et sombre mélangés. Commit testé : 5a4a782 (branche `ticket/602`, build de cette branche servi par `vite preview`). Chrome (Playwright 1.65.2), un contexte vide par scénario ; progression de l'appareil d'origine : 1 salle, 2 étoiles, 450 XP. Pas d'axe-core : contrastes estimés à l'œil. Mesures automatiques : aucun défilement horizontal, aucun bouton ou champ de l'écran sous 44 px (hors logo-lien d'en-tête 36 px et en-têtes « Salles / Étoiles / Niveau » du tableau 33 px, qui ne sont pas des commandes).

## Vérification des trois points du premier passage

- **M1 : réglé.** Depuis « J'ai déjà une progression », l'écran n'affiche plus que le bloc « SUR LE NOUVEL APPAREIL / J'ai un lien », avec la phrase « Sur ton ancien appareil, ouvre Profil › Continuer sur un autre appareil, touche « Partager mon lien » (ou « Copier le lien ») et envoie-le-toi. Ouvre ensuite ce lien ici, ou colle-le ci-dessous. » Plus de « Emporter ma progression » ni de « Joue d'abord une salle » pour ce joueur. Le chemin à suivre est écrit de bout en bout. (`01-bienvenue-vers-lien-390-clair.png`, `06-bienvenue-vers-lien-360-clair.png`)
- **m2 : réglé.** Un lien abîmé ouvert depuis l'adresse arrive dans le champ (prérempli, modifiable), sous le bandeau « Ce lien est incomplet ou abîmé. Copie-le en entier, ou refais-en un. » et le bouton « Voir ma progression » est actif. (`03-lien-illisible-390-sombre.png`)
- **m3 : réglé.** Le tableau dit « Sur l'autre appareil / Sur cet appareil / Après la reprise », ligne « Après la reprise » en surbrillance, un seul bouton principal visible sans défiler à 360 × 640. La phrase « Rien ne change avant que tu appuies » n'a pas été ajoutée (c'était une suggestion, pas une exigence) : le titre « rien n'est perdu » suffit. (`04-apercu-360-clair.png`)

Les deux blocs de l'écran ouvert depuis le Profil portent bien leurs surtitres « SUR L'ANCIEN APPAREIL » (Emporter ma progression) et « SUR LE NOUVEL APPAREIL » (J'ai un lien) (`02-reprendre-profil-360-sombre.png`, joueur sans salle jouée). La réussite est inchangée et correcte (`05-reussite-390-sombre.png` : coche, résumé en trois cases, « Reprendre l'Aventure » en principal, « Annuler la reprise » discret ; focus posé sur le titre).

## Bloquant
Aucun.

## Majeur
Aucun. La correction n'a créé aucun problème majeur.

## Mineur

- **n1. Écran ouvert depuis la bienvenue : l'onglet « Profil » est mis en surbrillance dans la barre du bas** (`01-bienvenue-vers-lien-390-clair.png`). Le nouveau joueur n'a pas encore de profil et voit une barre « Aventure / Atlas / Guerres / Profil » alors qu'il n'a rien commencé. Sans gravité : c'est une conséquence de l'itinéraire `#/reprendre` (déjà vue au premier passage, non aggravée), le retour « ← » ramène bien à la bienvenue.
- **n2. À 360 × 640, depuis le Profil d'un joueur sans salle, le bloc « J'ai un lien » est à moitié sous la ligne de flottaison** (page de 898 px pour 640 d'écran, `02-reprendre-profil-360-sombre.png`) : le bloc « Emporter ma progression » (vide, avec « Joue d'abord une salle ») occupe le haut de l'écran. Peu gênant : ce joueur n'arrive normalement pas ici par le Profil (le nouvel appareil passe par la bienvenue) ; défilement naturel. Idée si on retouche : masquer ou réduire « Emporter » quand il n'y a rien à emporter.
- **n3. Lien illisible : le champ montre toute l'adresse (4 lignes visibles puis coupées)**. Le joueur peut la compléter mais ne voit pas la fin ; acceptable, c'est un cas d'erreur.

## Cosmétique

- c1. Le bouton « Voir ma progression » désactivé (champ vide) ressemble à un bouton cassé, gris sur fond beige / gris-brun sur fond sombre (déjà noté c1 au premier passage, non repris).
- c2. Le titre de page passe sur 2 lignes à 360 et 390 px (c2 du premier passage, inchangé).
- Déjà classés, non rouverts : m1 (lien « J'ai déjà une progression » sous la ligne de flottaison à 360 × 640 sur la bienvenue), m4, c3, c4, et les points préexistants hors ticket.

## Ce qui marche bien
- La phrase d'aide du nouvel appareil donne le chemin complet en une fois (Profil › Continuer sur un autre appareil › Partager ou Copier › s'envoyer › ouvrir ici ou coller) et nomme les boutons avec leurs libellés exacts.
- Les surtitres « Sur l'ancien appareil / Sur le nouvel appareil » répondent à la question « de quel appareil on parle ».
- Le tableau d'aperçu se lit sans effort ; le résultat « Après la reprise » est mis en valeur ; « Annuler » est secondaire ; contrastes corrects dans les deux thèmes.
- Message d'erreur avec icône et bordure (pas la couleur seule), champ conservé, annoncé (`role="alert"`).
- 360 × 640 : aucun débordement horizontal ; boutons principaux 52 px.

## Parcours : nombre de touchers pour les actions clés
| Action | Touchers |
|---|---|
| Nouvel appareil : bienvenue → « J'ai déjà une progression » | 1 |
| Puis coller le lien et reprendre | 4 : coller (appui long + Coller) → « Voir ma progression » → « Continuer avec cette progression » → « Reprendre l'Aventure » |
| Ouvrir le lien reçu (aperçu) et reprendre | 3 : le lien → « Continuer… » → « Reprendre l'Aventure » |
| Lien abîmé depuis l'adresse : corriger le champ puis continuer | 2 à 3 (compléter, « Voir ma progression », « Continuer… ») |
| Annuler après l'accord | 1 |

## Réponse
Rien de bloquant ni de majeur causé par le ticket ; M1, m2 et m3 du premier passage sont réglés.

VERDICT UX : OK
