# Sprint 004 — Accessibilité et bienvenue (18/12/2026)

## Cadrage
- Tickets validés par l'utilisateur : **608** (cibles tactiles à 44 px partout et contraste des cartes de salle, `dev-front`, `standard`, M, testeur UX) et **024** (finitions de la bienvenue, `dev-front`, `standard`, S, testeur UX) ; **606** (finitions de l'écran de reprise) en option, seulement s'il reste de la marge. Specs du 606 à écrire avant de le lancer.
- Ordre : 608, puis 024, puis 606 (option).
- Décisions du cadrage :
  - 024 : textes « Carte 1 sur 2 », « Lis ces 2 cartes, puis réponds à 2 questions dessus. » ; au fil rouge, « Continuer » grisé sans choix et un lien discret « Choisir plus tard ».
  - 608 : une teinte de salle sous 4,5 : 1 avec le texte blanc est foncée **pour la carte de salle seulement**, jamais la couleur de la civilisation sur la carte du monde.
  - Seuil d'arrêt : on s'arrête quand il reste **5 % de la semaine** Claude (et à 85 % de la fenêtre de 5 h, règle du relais).
  - Développement sur Claude Code (palier 3), agents sur **Sonnet** (`complexite: standard`), testeur et testeur UX sur Sonnet.
- Validation : fusion automatique sur `main` si `done` sans réserve, **sans push**.

## Budget au cadrage
- Claude Pro : 66 % libres sur la fenêtre de 5 h (3 h 45 restantes), **18 % libres sur la semaine** pour 2 jours (82 % consommés, au-delà du seuil d'alerte de 80 % : pas de ticket lourd).
- Antigravity : les deux réserves à 0 % sur la semaine (retour : Claude/GPT le 19/12 vers 10 h 25, Gemini le 20/12 vers 10 h 25) ; aucun moteur en pause dans le relais ; il les saute seul.

## Comptes rendus des tickets

### 608 — Cibles tactiles à 44 px et contraste des cartes de salle (relais : palier 3, Claude Code Sonnet)
- Relais : `agy-claude` et `agy-neon` sautés (réserves à 0 %) → `CONFIRM_QUOTA_CLAUDE` (quota de 5 h donné par l'utilisateur au cadrage : 66 % libres) → agent `dev-front` sur Sonnet.
- Fait : vraie taille à 44 px (`h-11` / `w-11`) sur tous les éléments du tableau (onglets et puces des fiches et des dossiers, filtres de Guerres et de la frise, zoom, commandes et puces de la carte, boutons d'année, fil d'Ariane, logo et menu PC) ; zone touchable invisible pour les batailles de la carte des guerres. `fondCarteSalle` (`lib/color.js`) : couverture des cartes de salle foncée pour que le texte blanc à 85 % d'opacité atteigne 4,5 : 1 (144 salles sur 214, en moyenne 3 %, au plus 8 %) ; `solidBg` et la carte du monde inchangés. Nouveau test sur les 214 salles (95 → **96** tests unitaires).
- 1re revue : **renvoyé** (les zones de 22 px de batailles voisines se chevauchaient : Crécy ouvrait Calais, Verdun la Somme…) → correction (rayon plafonné à la moitié de la distance au voisin, halo non touchable). 2e revue : validé avec réserve ; testeur UX : **MAJEUR** (Eylau ne s'ouvrait plus, zones de 1 à 4 px). Arrêt : l'utilisateur choisit une **2e correction** (option A) : la zone ne descend jamais sous le point dessiné. 3e revue : **validé sans réserve** ; testeur UX, 2e passe : **OK** (toucher le point visible ouvre une bataille sur 94 % des disques ; Eylau et Essling restent difficiles au doigt, ils l'étaient déjà).
- `npm test` relancé par le chef de projet après chaque correction : vert (96 tests unitaires, 6 e2e, environ 53 s).
- Fusion identique à la branche testée : `npm test` non relancé. Fusion : 20410e9.
- Idée créée : **612** (batailles superposées, Ulm/Austerlitz à 41,6 px, boutons de phase, curseur d'année, frise, toast de la fiche, pastille de `RevisionCard`).

### 024 — Bienvenue, finitions UX (relais : palier 3, Claude Code Sonnet)
- Relais : moteurs `agy` sautés (réserves à 0 %) → `CONFIRM_QUOTA_CLAUDE`, confirmé par l'utilisateur (34 % restants sur la fenêtre de 5 h) → agent `dev-front` sur Sonnet.
- Fait : zone d'action collante aux étapes 0, 1 et 2 (le lien « J'ai déjà une progression » est visible sans défiler à 360 × 640 : point m1 de l'idée 606 réglé) ; retour en haut et focus placé une fois chaque écran monté (`useArrivee`) ; « Carte 1 sur 2 » et « Lis ces 2 cartes, puis réponds à 2 questions dessus. » ; au fil rouge, « Continuer » désactivé sans choix, avec « Choisis un fil rouge pour continuer. » et le lien « Choisir plus tard ». 2 vérifications ajoutées au parcours e2e existant.
- Écarts acceptés par le testeur : focus sur le titre des questions à l'étape 3 ; « Choisir plus tard » masqué une fois un fil choisi ; « Passer » non collant.
- `npm test` relancé par le chef de projet : vert (96 tests unitaires, 6 e2e). Testeur : **validé sans réserve** au 1er passage. Testeur UX : **OK** (4 mineurs, 2 cosmétiques).
- Fusion identique à la branche testée : `npm test` non relancé. Fusion : 5813606.
- Idée créée : **613** (liste coupée par la zone collante, fils coupés, focus d'un fil, « Continuer » grisé en sombre, fil non désélectionnable).

### 606 — Finitions de l'écran « Continuer sur un autre appareil » (relais : palier 3, Claude Code Sonnet)
- Option lancée par l'utilisateur (« go 606 ») ; spec écrite par le chef de projet (périmètre : n1, n2, n3, c1, c4 ; m1 déjà réglé par le 024). Relais : moteurs `agy` sautés → `CONFIRM_QUOTA_CLAUDE`, accord de l'utilisateur → agent `dev-front` sur Sonnet.
- Fait : aucun onglet surligné sur `#/reprendre` venu de la bienvenue (`isNavActive` reçoit l'état de navigation) ; bloc « Emporter » réduit à une phrase quand il n'y a rien à emporter ; champs de lien qui grandissent jusqu'à 8 lignes (`ChampAuto`) ; « Colle d'abord le lien reçu. » sous « Voir ma progression » désactivé ; titre de réussite à 28 px.
- `npm test` relancé par le chef de projet : vert (96 tests unitaires, 6 e2e). Testeur : **validé avec une réserve non bloquante** (à 360 × 640, seuls 19 px du champ « J'ai un lien » sont visibles sans défiler, à cause surtout du titre de page sur 2 lignes). Testeur UX : **OK** (2 mineurs, 1 cosmétique).
- Arrêt pour la réserve : **fusion décidée par l'utilisateur**. Fusion identique à la branche testée : `npm test` non relancé. Fusion : 5578e7c.
- Idée créée : **614** (titre de page, phrase d'aide à déplacer, bord du champ, aperçu des listes « À revoir », écran de réussite à la réouverture, phrase `aRevoirOmises`).

## Bilan (18/12/2026, clos le 24/12/2026)
- **Tous les tickets du sprint sont faits** : 608, 024 et 606 (option) fusionnés sur `main`.
- Pour le joueur :
  - toutes les commandes de navigation font au moins 44 px (fiches, guerres, frise, carte, menu PC), et les batailles de la carte des guerres sont plus faciles à toucher ;
  - le texte des cartes de salle reste lisible sur les 214 teintes ;
  - la bienvenue garde son bouton visible, annonce « Carte 1 sur 2 » et les 2 questions, et place le focus clavier ;
  - l'écran de reprise est plus clair pour un nouvel appareil.
- Tests : 95 → **96** tests unitaires (contraste des 214 salles), 6 parcours e2e (2 vérifications ajoutées à la bienvenue) ; `npm test` en 50 s environ (budget : 90 s). Compteurs mis à jour dans `CLAUDE.md`, `docs/ARCHITECTURE.md` et les agents.
- Boucles de correction : 608 renvoyé une fois par le testeur ; après un MAJEUR du testeur UX, **2e correction accordée par l'utilisateur** (option A). 024 validé du premier coup. 606 fusionné malgré une réserve non bloquante, sur décision de l'utilisateur.
- Décisions prises en route : 2e correction du 608 ; lancement du 606 ; fusion du 606 malgré la réserve.
- Antigravity : les deux réserves sont restées à 0 % pendant tout le sprint ; tout le développement est passé par Claude Code (palier 3, Sonnet).
- Idées créées : 612 (suite des cibles à 44 px), 613 (finitions de la bienvenue), 614 (finitions de l'écran de reprise).
- **Rien n'est poussé** depuis `12b4efd` : push à proposer à l'utilisateur (il met le site en ligne).
- **Push des 23 commits** (accord de l'utilisateur, 24/12/2026) : `12b4efd..a2426be`. Déploiement GitHub non vérifié par le chef de projet (`gh` absent de la machine) : à regarder dans l'onglet Actions.
