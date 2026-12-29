# Feuille de route — vers la sortie de Musaeum (décidée le 01/12/2026)

La sortie (Play Store uniquement, français + anglais au minimum) aura lieu **quand toutes les phases ci-dessous seront terminées et que l'utilisateur sera satisfait** : pas de date fixée. L'iPhone (App Store) viendra peut-être après.

Chaque phase = plusieurs sprints (une conversation par sprint, `/sprint <NNN>`). Les tickets d'une phase sont spécifiés au cadrage des sprints, à partir des pistes ci-dessous ; seuls ceux des phases 0 et 1 existent déjà (`idee`).

## Phase 0 — Fondations (sprint 000) — faite le 01/12/2026
Méthode KBS installée ; **`npm test` unique** = lint (ESLint) + tests unitaires + build + test de bout en bout (Playwright, 5 parcours) ; inventaire du code mort (`docs/audit/code-mort.md`). Tickets 001 à 004 fusionnés. Sprint 001 (04/12/2026) : 005 (`npm test` complet dans le déploiement GitHub), 006 (polices hébergées, plus aucune requête externe), 007 à 009 (nettoyage) fusionnés. Sprint 002 (14/12/2026) : **méthode du relais** (`scripts/relais.sh` : `agy` Claude Opus → `agy` Gemini Neon ou Carbon → Claude Code), 019 (relancer le déploiement), 020 (`npm test` sans doublon + `npm run test:cible`), 017 (e2e sur port libre, délais sous charge) fusionnés ; règles de tests (fusion sans relance si le code est identique, budgets). Reste en `idee` : 010 (décision produit), 011 à 013, 014 (hors ligne avec `vite preview`), 021 (tests par domaine), 022 (finitions `test:cible`).

## Phase 1 — Corrections rapides et qualité des questions
**En cours.** Faits au sprint 001 (04/12/2026) : 103 (chiffres alignés), 106 (Épreuve sans doublon). Faits au sprint 002 (14/12/2026) : 107 (`npm run biais`, rapport des biais des questions), 102 (bienvenue : 2 cartes puis 2 questions sur ces cartes). Faits au sprint 004 (18/12/2026) : 608 (cibles tactiles à 44 px partout, contraste des cartes de salle vérifié sur les 214 salles), 024 (finitions de la bienvenue). Faits au sprint 005 (24-25/12/2026) : 101 (revoir la carte après une erreur), 111 (« Voir sur la carte » et « Voir sur la frise » à la fin de Découvrir), 113 (carte du monde de 1492 réparée), 108a (questions de la Préhistoire et règle « qualité des questions » du guide). Faits au sprint 006 (25-26/12/2026) : 108b1 à 108b5 (questions des 50 salles de l'Antiquité, avec au moins une question « pourquoi » par salle), 105 (bouton « N annexes » sur le parcours), 112 (finitions de la correction), 116 (Aztèques sur la carte de 1492), 118 (finitions de la Préhistoire). Faits au sprint 007 (26-27/12/2026) : 108c1 à 108c8 (questions des 74 salles du Moyen Âge, avec au moins une question « pourquoi » par salle), 607 (carte du monde plein écran sur téléphone), 120 (quiz express sur petit téléphone), 121 (cartes et fiches de l'Antiquité), 124 (séance « À revoir » vide), 027 et 028 (tests). Faits au sprint 008 (28/12/2026) : 125a et 125b (cartes et fiches du Moyen Âge), 123 (fiches de l'Antiquité), 108d1 à 108d4 (questions des 35 salles des Temps modernes, avec au moins une question « pourquoi » par salle). Faits au sprint 009 (28-29/12/2026) : 126 (cartes et fiches des Temps modernes), 108e1 à 108e5 (questions des 45 salles du Contemporain, avec au moins une question « pourquoi » par salle) : la passe 108 est terminée. Idées : 015 (note de l'image de partage), 016 (espaces insécables), 023 (alertes de biais après le 108), 025 (jargon à l'écran), 119 (panneaux, focus au clavier), 122 (quiz express, finitions), 127 (cartes et fiches du Contemporain à corriger), 615 (carte sur téléphone, finitions). Prochaine étape naturelle : 127, 109 (7 salles de la Préhistoire), 023, puis les règles de l’historien pour le 110 (extension à 2025).

D'après l'analyse du 20/11/2026 (joueur lambda) :
- revoir la carte après une erreur (5 % seulement des questions ont une explication) — 101 ;
- accueil : des cartes avant les 3 questions — 102 ;
- grands chiffres lisibles (chiffres alignés) — 103 ;
- une seule notation des dates (« av. J.-C. », « il y a » en Préhistoire) — 104 ;
- nom des annexes sur la carte du parcours — 105 ;
- anti-doublon dans l'Épreuve (même fait daté, deux questions d'ordre) — 106 ;
- validateur des biais de questions (réponse la plus longue 49 %, vrai / faux « vrai » 70 %, réponse dans l'énoncé, leurres absurdes) — 107, puis passe de correction par époque — 108 ;
- au moins une question « pourquoi » par salle — 109 ;
- fiches contemporaines étendues de 2020 à 2025 — 110 ;
- après une salle : « Voir sur la carte » et « Voir sur la frise » — 111.

## Phase 2 — Moteur de questions et de cartes v2
Tous les types pour la sortie (décision du 01/12/2026) : toucher sur la carte, territoire, placer sur la frise (score partiel), personnes dans l'ordre, « en même temps », drapeaux, estimation, paires, intrus, schéma, cause et conséquence, image. Nouvelles cartes de révision : carte animée, mini-frise, chiffre animé, schéma, drapeau, comparaison. Question du jour. Démarche : règles dans `docs/REGLES_DU_JEU.md` (game-designer) et `front/GUIDE_EDITION.md` (historien) → moteur pur et testé → composants → données (positions des capitales, drapeaux SVG…) → **pilote sur 5 salles** → extension aux 214 salles par lots.

## Phase 3 — Atlas et Guerres
Diagnostic chiffré (01/12/2026) : liste des Guerres = 64 écrans de défilement, ≈ 5 000 mots, 366 éléments touchables ; dossier Seconde Guerre mondiale = 10 écrans ; carte du monde = une année à la fois, noms qui se chevauchent. Cible : **collection** (≈ 1 400 pièces gagnées en jouant, le musée personnel) ; **carte vivante** (animation dans le temps, couches : capitales, batailles, routes, explorations, merveilles ; suivre une civilisation ; comparer deux dates ; mini-jeux) ; **frise** comme point de départ (« pendant ce temps ») ; **Guerres** : liste remplacée par une couche de la carte filtrée par époque, dossiers transformés en récits de 6 à 8 cartes + carte animée + mini-épreuve, texte long dans « En savoir plus ». Idées nées au sprint 005 : 114 (carte et frise ouvertes depuis une salle), 115 (Républiques maritimes en 1279), 116 (Aztèques et Incas en 1492), 117 (mini-carte et onglets de la fiche).

## Phase 4 — Identité visuelle et images
Décision du 01/12/2026 : pas d'image générée par IA ; images du **domaine public** (jamais CC BY-SA) et **illustrations SVG maison** (pictogrammes, monuments, schémas, drapeaux). **Décidé le 01/12/2026 : l'identité visuelle change** (« Musée vivant » trop proche de HistoryDex) : emblème, logo, couleur d'accent, style d'illustration SVG maison, puis application à tous les écrans. Maquettes à valider avant tout code ; l'ampleur (évolution ou refonte) se tranche sur les maquettes. **Base de travail** : audit UX complet téléphone + PC du 18/12/2026 (`docs/audit/ux-2026-12-18.md` : 0 bloquant, 5 majeurs, 8 pistes de refonte) ; idées 605 (grille PC commune), 607 (carte du monde plein écran sur téléphone), 609 (clavier et souris sur PC), 610 (moins d'écrans de transition), 611 (finitions) ; 608 (cibles à 44 px, principe 5) fait au sprint 004, suite dans 612 ; 613 (finitions de la bienvenue après le 024). L'utilisateur donnera son retour d'ensemble une fois les sprints terminés.

## Phase 5 — Nom et traduction
Nom **Musaeum** (préféré le 01/12/2026) : vérification de disponibilité (Play Store, marques INPI / EUIPO, nom de domaine) avant tout changement. Outillage de traduction (dictionnaires d'interface, contenu par langue avec repli sur le français, validateurs par langue, glossaire des noms propres, registre tutoyé par langue, sources par langue) ; **traduction par IA vérifiée** (relecteurs natifs plus tard, quand l'app se financera) ; anglais d'abord : interface + 51 salles du tronc, puis le reste.

## Phase 6 — Premium, publicité, sortie
Paiement unique (100 % du contenu, mises à jour en avance, contenu exclusif, sans pub) ; publicité récompensée d'environ 30 s qui débloque une petite partie (équilibre à fixer par le game-designer) ; app Android avec **Capacitor** (décidé par l'utilisateur le 17/12/2026, voir `docs/audit/play-store.md`) ; fiche Play Store en français et en anglais ; test sur de vrais téléphones Android ; polices hébergées dans l'app.
**Commencée au sprint 003 (17-18/12/2026)** : 601 (moteur du lien de reprise, `src/lib/reprise.js`), 602 (écran « Continuer sur un autre appareil », `#/reprendre` : la progression passe d'un appareil à l'autre par un lien, sans compte ni serveur, en gardant le meilleur des deux), 603 (étude Play Store, `docs/audit/play-store.md`) fusionnés ; 026 (guide d'édition : bienvenue et règle des listes en ajout seul du lien de reprise). Sprint 004 (18/12/2026) : 606 (finitions de l'écran de reprise) fusionné. Idées : 604 (QR code du lien), 614 (reste des finitions de l'écran de reprise). L'app Android avec Capacitor se fera une fois tous les sprints passés.

## Phase 7 — Autres langues et contenu renouvelé
Espagnol, portugais, allemand (même méthode) ; expositions temporaires ; contenu exclusif du Premium.

## Points ouverts (à trancher au cadrage des sprints concernés)
- Identité visuelle : elle change (décidé) ; ampleur à trancher sur maquettes (phase 4).
- Sortie (phase 6), à revoir après la grosse mise à jour, selon l'utilisateur (17/12/2026) : publicité, Premium sur Android seulement ou aussi sur le web, adresse du site, identifiant de l'app, tranches d'âge déclarées à Google, 12 testeurs (`docs/audit/play-store.md`).
- La bienvenue : supprimer les 3 questions ou les placer après 2 ou 3 cartes (ticket 102).
- Fiches contemporaines : borne 2025 et traitement des conflits en cours (ticket 110).
