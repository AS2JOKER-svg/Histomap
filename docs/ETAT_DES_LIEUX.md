# État des lieux — HistoMap au 01/12/2026

> Audit initial de la méthode KBS, à partir de l'exploration du dépôt (commit `68a65c3`, `main` = V3.1 fusionnée), de l'analyse « joueur lambda » du 20/11/2026 (app compilée parcourue dans Chrome, statistiques sur les 214 chapitres, simulation de 6 420 Épreuves) et de l'étude du concurrent HistoryDex. Les références `fichier:ligne` ont été vérifiées le 01/12/2026. À lire par sections.

## 1. Résumé exécutif
- Produit complet et stable : Aventure (5 mondes, 214 salles), Atlas (frise, carte du monde, 214 fiches à 6 onglets, 811 fiches liées), Guerres (356 guerres, 5 dossiers animés), Profil, Défis, notifications, hors ligne. `npm run build` passe (0 erreur, 0 alerte), 73 tests verts.
- **Forces** : ampleur mondiale rare, exactitude et neutralité, règle « question seulement sur une carte vue », sessions de 5 minutes, design soigné et accessible, aucune collecte de données.
- **Faiblesses** : le quiz vérifie surtout des détails (nom, lieu, date) et n'explique presque jamais une erreur ; la boucle est la même dans 214 salles (texte + QCM) ; l'Atlas et les Guerres sont des encyclopédies à faire défiler, détachées du jeu ; trop de notions de jeu pour un débutant.
- **Outillage** : pas de lint, pas de test de bout en bout, pas de `npm test` unique ; textes en dur en français (aucune traduction possible en l'état).
- **Concurrent** : HistoryDex (5 000+ téléchargements, 4,7 ★, 27 langues, pub + Premium payé une fois, images, frise et globe jouables, contenu hebdomadaire, social avec compte) ; ambiance visuelle et nom proches des nôtres.

## 2. Stack technique
React 18.2, Vite 4.4, Tailwind 3.3, framer-motion 11, zustand, react-router-dom 6 (HashRouter), d3-geo / d3-zoom / topojson ; devDependencies : `@vitejs/plugin-react`, `autoprefixer`, `postcss`, `tailwindcss`, `vite`, `mapshaper`, `world-atlas` (aucun ESLint, aucun Playwright). Node 20 en CI (`.github/workflows/deploy.yml` : déploiement GitHub Pages à chaque push sur `main`). Aucune variable d'environnement (seulement `import.meta.env.PROD` / `BASE_URL`).

## 3. Structure du dépôt
```
CLAUDE.md, GEMINI.md, package.json (raccourcis vers front/), .github/workflows/deploy.yml
.claude/ (agents, commandes), .agents/agy-settings.json, backlog/, docs/
front/
  content/          source du contenu (JSON) : civs/ (214), people/ (348), events/ (269), discoveries/ (194), wars/ (5), epochs, parcours, lineages…
  src/data/revision chapitres rédigés (214 fichiers .js, source) ; le reste de src/data/ est généré
  src/lib, src/store, src/pages (24), src/components (~70), src/index.css
  scripts/          compilation, validateurs, tests (test-aventure.mjs), rapports, outils de contenu
  sw/sw.js, public/ (icônes, manifest, cartes historiques GPL-3.0), maquettes/ (maquettes et rapports de recette)
  GUIDE_EDITION.md  bible éditoriale
```

## 4. Inventaire fonctionnel
- **Aventure** : carte du parcours verticale (salles, bulles d'annexes, « À revoir », « Ma salle »), panneau court d'une salle, Découvrir (cartes à glisser + 3 éclairs), Approfondir (bonus), Épreuve (12) et mini-épreuve d'annexe (8) avec combo, résultats en étoiles, fil rouge (31), célébrations (rang, fil, titre), bienvenue (fil + 3 questions).
- **Révision** : 2 978 cartes (1 920 Découvrir, 1 058 Approfondir ; types text 59 %, person, war, dates, map, keyfigure, steps ; ≈ 36 mots par carte) ; 3 672 questions rédigées (QCM 80 %, vrai / faux 15 %, ordre 6 %) + 2 106 générées depuis les cartes (74 % chronologiques).
- **Atlas** : frise par époque (zoom, filtres par continent), carte du monde à 54 dates (une à la fois), fiches à 6 onglets, fiches liées avec quiz express, recherche.
- **Guerres** : liste de 356 guerres par époque, 5 dossiers (phases, carte animée colorée par camp, batailles, personnages, quiz).
- **Profil** : niveau, rang, série et jokers, 3 chiffres, Collections, À revoir, Défis (lien, à deux, quiz infini), Réglages (sons, musique, vibrations, thème, notifications, présentation, à propos et licences).
- **Technique** : PWA hors ligne (1 303 fichiers en cache), rappels par synchronisation périodique, sauvegarde `histomap_progress` v5 avec migrations depuis v1.

## 5. Bugs, incohérences et dettes (vérifiés)
1. **Erreur sans explication** : `front/src/components/quiz/QuestionView.jsx:137-141` affiche seulement le titre de la carte (« Se lit sur la carte : … », texte non cliquable) ; 178 questions sur 3 672 (5 %) ont une `explanation`.
2. **Doublons dans une Épreuve** : `front/src/lib/epreuve.js:48` (`composerEpreuve`) ne déduplique pas ; simulation de 6 420 Épreuves : 11 % contiennent une question rédigée et une question générée sur le même fait daté (ex. `allemagne` : « pogrom de novembre 1938 » + « En quelle année… Nuit de cristal ? »), 10 % contiennent deux « Remets dans l'ordre ».
3. **Biais des questions rédigées** : bonne réponse la plus longue dans 49 % des QCM (25 % attendu), nettement (× 1,3) dans 17 % ; vrai / faux « vrai » dans 70 % (372 / 535) ; 27 questions dont la réponse se lit dans l'énoncé (ex. `tui-tonga:pays`, `zimbabwe-civilisation:pays`, `nouvelle-france:pays`) ; une cinquantaine de leurres absurdes (« Des pyramides en verre », « Presque personne ») ; questions « pourquoi / conséquence » ≈ 1 %.
4. **Indices dans les libellés d'ordre** générés : « Toumaï (Tchad), un des plus anciens hominines connus » (`front/src/data/revision/hominides-est.js`, carte de dates).
5. **Bienvenue** : `front/src/pages/BienvenuePage.jsx:121-173` pose 3 questions sur la 1re salle avant toute carte (exception à la règle « question sur une carte vue »).
6. **Notation des dates** : le champ libre `period` des fiches (« -814 à -146 ») est affiché tel quel (`front/src/pages/CivilizationPage.jsx:101`, `front/src/components/timeline/CivPreview.jsx:92`) alors que les cartes écrivent « 814 av. J.-C. » ; en Préhistoire, « 7 000 000 av. J.-C. » sur une carte de dates et « vers 7 millions d'années » sur la carte voisine.
7. **Chiffres elzéviriens** de Cormorant Garamond dans les grands nombres : score du résultat (`front/src/pages/SallePage.jsx:616`, « 1 / 12 » se lit « I / I2 ») ; « Le monde en 1279 » (`front/src/pages/MapPage.jsx:165`, `tabular-nums` ne suffit pas : il faut `lining-nums`).
8. **Bulles d'annexes muettes** : `front/src/components/aventure/CarteParcours.jsx:270` n'affiche que des initiales (« PS », « CN »).
9. **Guerres indigestes** : `front/src/pages/WarsPage.jsx:72-80` rend les 356 guerres sur une seule page (64 écrans à 390 × 844, ≈ 5 000 mots, 366 éléments touchables) ; dossier Seconde Guerre mondiale : 10 écrans, 1 300 mots.
10. **Contemporain arrêté en 2020** sans le dire : `israel-palestine` s'arrête en 2014 dans les cartes (rien sur 2023), `ukraine` mentionne 2022 « après la période couverte ».
11. **Outillage** : `front/package.json` → `"test": "node scripts/test-aventure.mjs"` seulement ; pas de `test` dans le `package.json` racine ; aucun lint ni e2e ; chunk `search` de 930 ko (199 ko gzip, chargé à l'ouverture de la recherche).
12. **Hérités, à vérifier (ticket 004)** : générateur de questions depuis la fiche complète (`front/src/lib/quiz.js`, retiré de l'Aventure au sprint 29) et autres restes des V1 à V3.

## 6. Roadmap proposée
Voir `docs/FEUILLE_DE_ROUTE.md` (phases 0 à 7, décidées le 01/12/2026).

## 7. Concurrent et marché (01/12/2026)
HistoryDex (DormeurDuVal) : quiz de culture générale où l'on place une carte illustrée sur une frise et sur un globe (mode Explorateur : ordre et région ; mode Historien : date exacte et épingle, score selon la proximité) ; 1 000+ cartes, nouvelles cartes chaque semaine, expositions temporaires, énigme du jour mondiale, défis entre amis et rallyes (compte e-mail), classements hebdomadaires ; Premium payé une fois (≈ 4,99 $) + publicité ; 27 langues ; Android et iPhone ; collecte de données (position, infos personnelles). Sources : fiche Google Play `com.historydex.app`, fiche App Store `id6776719877`, AppBrain.

## 8. Décisions et contraintes

### Décisions de l'utilisateur (01/12/2026)
1. Pas de serveur pour l'instant ; on garde le défi par lien et on ajoute la question du jour.
2. Sortie quand toutes les phases seront terminées et que l'utilisateur sera satisfait ; pas de date.
3. Nom préféré : **Musaeum** ; **l'identité visuelle change** (trop proche de HistoryDex), ampleur à trancher sur maquettes (phase 4).
4. Financement : paiement unique (100 % du contenu, mises à jour en avance, contenu exclusif) + publicité récompensée d'environ 30 s pour débloquer une petite partie ; équilibre à trouver.
5. **Play Store uniquement** pour l'instant.
6. Traduction par IA avec vérification ; relecteurs natifs financés plus tard.
7. Tous les nouveaux types de questions disponibles à la sortie.
8. Score partiel accepté.
9. Collection dans l'Atlas.
10. Images : domaine public + illustrations SVG maison ; **jamais d'image générée par IA**.
11. Guerres : couche de carte + récits de 6 à 8 cartes.
12. Question du jour en phase 2, expositions temporaires plus tard.
13. Fiches contemporaines étendues jusqu'à 2025.
14. Agents : `dev-moteur`, `dev-front`, `redacteur` ; testeur sur Opus pour le contenu.
15. Deux experts : `historien` (bible `front/GUIDE_EDITION.md`) et `game-designer` (bible `docs/REGLES_DU_JEU.md`).
16. `agy` : plan Starter (~20 grosses requêtes par semaine) jusqu’au 04/12/2026, puis forfait Pro (crédits remis toutes les 5 h, modèles Carbon / Neon / Hydrogen, règles dans `CLAUDE.md`) ; lancement autorisé sans redemander.
17. Claude Pro (limites par 5 h et par semaine), 75 % de marge la semaine du 01/12 ; qualité d'abord.
18. Code existant en français conservé ; textes affichés passeront par des dictionnaires.
19. Git : une branche par ticket, fusion sur `main`, jamais de push sans accord (remplace « une branche par sprint, fusion et push »).
20. ESLint et Playwright dans les premiers tickets.
21. Ignorés : `.DS_Store`, `front/reports/`, `front/dist/` ; à ne pas modifier sans ticket : `front/public/map/` (GPL : garder LICENSE et NOTICE.md), `front/maquettes/`.
22. CLAUDE.md allégé ; historique des sprints 0 à 35 dans `docs/HISTORIQUE.md`.

### Contraintes techniques
- Publicité récompensée vidéo difficile dans une TWA : décision TWA ou enveloppe native avant la phase 6 (`docs/ARCHITECTURE.md`).
- Un push sur `main` met le site en ligne (testeurs compris).
- `rappels.js` est recopié dans le service worker : jamais d'import dedans.

### Fichiers de plus de 300 lignes (lecture par plages uniquement)
| Fichier | Lignes |
|---|---|
| `front/scripts/test-aventure.mjs` | 1 116 |
| `front/src/pages/SallePage.jsx` | 746 |
| `front/src/pages/CivilizationPage.jsx` | 629 |
| `front/src/components/timeline/EpochTimeline.jsx` | 461 |
| `front/src/lib/progression.js` | 416 |
| `front/GUIDE_EDITION.md` | 408 |
| `front/src/lib/musique.js` | 398 |
| `front/scripts/validate-content.mjs` | 398 |
| `front/scripts/lib/express.mjs` | 388 |
| `front/src/lib/carteParcours.js` | 386 |
| `front/src/pages/MapPage.jsx` | 379 |
| `front/src/store/progress.js` | 376 |
| `front/src/pages/WarDossierPage.jsx` | 356 |
| `front/src/lib/aventure.js` | 341 |
| `front/src/components/aventure/CarteParcours.jsx` | 320 |
| `front/src/index.css` | 318 |
| `front/src/components/revision/RevisionCard.jsx` | 318 |
| `docs/HISTORIQUE.md` | ≈ 175 lignes mais très longues : par `grep` |
| `front/content/**`, `front/src/data/revision/*.js` | par `grep` ou par script |
