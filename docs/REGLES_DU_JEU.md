# Règles du jeu — bible du game designer

> Tenue par l'agent `game-designer`, **modifiée uniquement avec l'utilisateur**. Chaque section porte un statut : `à écrire` / `en discussion` / `validé`. Les valeurs chiffrées en vigueur vivent dans le code (`front/src/lib/xp.js`, `aventure.js`, `epreuve.js`) et doivent correspondre à ce document ; en cas d'écart, ce document fait foi et l'écart devient un ticket.
> Les sections `validé` ci-dessous reprennent les décisions de la V3.1 (16 au 20/11/2026, détail dans `docs/HISTORIQUE.md`).

## 1. Le parcours — `validé`
- 5 mondes (Préhistoire → Contemporain), 214 salles : 51 salles de **tronc** + 163 **annexes** (`front/content/parcours.json`).
- Chemin du joueur = tronc + annexes de son **fil rouge** (31 fils, un titre chacun). Chaîne simple : chaque salle découverte ouvre la suivante, d'un monde à l'autre. Une annexe hors chemin s'ouvre quand sa salle parente est découverte et que son monde est atteint. Rien ne se referme ; les salles d'un nouveau fil derrière le joueur sont « à rattraper » sans bloquer.
- Pas de vies. L'Épreuve n'est jamais obligatoire pour avancer.

## 2. Une salle — `validé` (à réviser en phase 2 : nouveaux types de cartes et de questions)
- **Salle du tronc** : Découvrir (≈ 9 cartes + 3 questions éclair, sur les cartes déjà lues) = salle découverte ; **Épreuve** de 12 questions sur les cartes de Découvrir (+ Approfondir s'il est fait) : ★ 9/12, ★★ 11/12, ★★★ 12/12 ; ratée : 3 questions ratées reviennent à la suivante. **Approfondir** = bonus facultatif (≈ 5 cartes).
- **Annexe** : une séance (cartes de Découvrir puis **mini-épreuve de 8** : ★ 6/8, ★★ 7/8, ★★★ 8/8 ; 2 ratées reviennent), faite quelle que soit la note.
- Composition : ≈ 70 % de questions rédigées, le reste généré depuis les cartes ; jamais de question sur une carte non vue.
- « À revoir » : bulle dès 5 erreurs ou 3 jours, une séance par jour.

## 3. Types de questions — `en discussion` (phase 2)
Aujourd'hui : QCM à 4 choix, vrai / faux, remettre dans l'ordre. Décision du 01/12/2026 : **tous les types suivants seront disponibles à la sortie**, avec un **score partiel** quand la réponse est proche (accepté le 01/12/2026) :
- toucher sur la carte (capitale, site, bataille) ; reconnaître ou colorier un territoire à une date ;
- placer sur une frise (événement, personnage) ; remettre des personnes dans l'ordre de leurs dates ;
- « en même temps » (synchronismes entre civilisations) ;
- drapeau à reconstituer ou à reconnaître (États qui en ont un) ;
- estimation au curseur (population, durée, distance) ;
- paires à associer ; intrus ; schéma à compléter ; cause et conséquence ;
- question sur une image (domaine public ou dessin maison).
À fixer ici : score de chaque type (exact, proche, faux), effet du score partiel sur les étoiles et le combo, nombre de types par séance, part de chaque type dans une Épreuve.

## 4. XP, niveaux, rangs, série — `validé` (valeurs dans `front/src/lib/xp.js`)
- Barème : Découvrir 40, Approfondir 60, étape rejouée 10, éclair juste 5, séance d'annexe 30 ; bonne réponse d'épreuve 10 + 5 par réponse d'affilée jusqu'à ×5 (le compteur continue à l'écran, l'XP non) ; épreuve ratée : 2 par bonne réponse ; 1re réussite 50 (annexe 30) ; étoile nouvelle 25 (annexe 15) ; 1re étape du jour 20 ; palier de série 50 ; fiche lue 5 ; quiz express 5 ; « À revoir » 20 ; premier lancement 50 ; titre de fil 150, de monde 300.
- Niveaux : seuil du niveau n = 35 × n × (n − 1) XP, niveau maximum 50 ; rangs (Curieux 1, Apprenti 5, Explorateur 10, Érudit 15…) ; places de joker 2 (+1 au niveau 15, +1 au niveau 35).
- Série de jours avec jokers ; titres = au moins ★ sur toutes les salles concernées (monde, fil, titre ultime).
- Retirés en V3.1 : médailles, coffres, cosmétiques, objectif de la semaine.

## 5. Collection — `en discussion` (phase 3)
Décision du 01/12/2026 : chaque civilisation, personne, événement, découverte et guerre (≈ 1 400 pièces) devient une pièce de collection gagnée en jouant ; l'Atlas montre le musée personnel du joueur. À fixer : comment une pièce se gagne (lue, réussie en question, salle à ★…), séries et titres de collection, ce que montre une pièce pas encore gagnée.

## 6. Question du jour et contenu renouvelé — `en discussion` (phase 2 puis 7)
Décisions du 01/12/2026 : question du jour (sans serveur : même graine pour tout le monde selon la date) ; défi par lien conservé ; expositions temporaires plus tard. À fixer : forme de la question du jour (1 ou 3 questions, types), récompense, partage.

## 7. Modèle économique — `en discussion` (phase 6)
Décisions du 01/12/2026 :
- **Premium** (paiement unique) : 100 % du contenu, **mises à jour en avance**, **contenu exclusif**, sans publicité.
- **Gratuit** : regarder une publicité récompensée d'environ 30 secondes débloque une petite partie du contenu.
À fixer : ce qui est gratuit sans publicité (au moins le premier monde ?), l'unité débloquée par une publicité (une salle ? une séance ? un jour d'accès à un monde ?), le plafond de publicités par jour, le prix, ce qu'est un « contenu exclusif », le délai d'avance des mises à jour, ce que devient la progression d'un joueur gratuit (jamais perdue). Aucune publicité au milieu d'une séance ; publicité non personnalisée.

## Journal des décisions
| date | section | décision |
|---|---|---|
| 16/11/2026 | 1, 2, 4 | V3.1 « Allègement » : étoiles, Épreuve de 12, annexe en une séance, combo sans fin, chemin continu (détail : `docs/HISTORIQUE.md`) |
| 01/12/2026 | 3 | Tous les nouveaux types de questions pour la sortie ; score partiel accepté |
| 01/12/2026 | 5, 6 | Collection dans l'Atlas ; question du jour et défi par lien, sans serveur |
| 01/12/2026 | 7 | Paiement unique + publicité récompensée pour les non-payants |
