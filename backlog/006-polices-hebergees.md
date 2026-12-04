---
id: 006
titre: Héberger les polices dans l'app (plus d'appel à Google Fonts)
statut: done
executant: dev-front
ux: oui
contenu: non
taille: M
phase: 0
fichiers: [front/package.json, front/package-lock.json, front/src/main.jsx, front/index.html, front/sw/sw.js, front/src/pages/AProposPage.jsx, front/src/lib/partage.js, front/tests/e2e/parcours.spec.js]
---
## Contexte
Remarque du testeur sur le ticket 002 (sprint 000, 01/12/2026) : les polices viennent de Google Fonts, donc sans réseau les tests e2e échouent (erreurs de console) et la PWA hors ligne dépend du cache. Prévu en phase 6 (« polices hébergées dans l'app »), avancé pour que la suite e2e tourne en CI (ticket 005). Bonus : plus aucune requête vers Google (principe n° 6, « ni pistage »).

État vérifié le 04/12/2026 (commit b64d7c6) :
- `front/index.html:27-32` : deux `<link rel="preconnect">` (fonts.googleapis.com, fonts.gstatic.com) et la feuille `https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap`. Aucun italique demandé (les 5 `italic` du code sont donc des italiques synthétisés par le navigateur ; on garde ce comportement).
- `front/sw/sw.js:4` (commentaire « Fonds de carte et polices : mis en cache au premier affichage ») et `:45-46` : branche `isFont` (hôtes Google) dans la stratégie « cache d'abord » partagée avec les fonds de carte (`isMap`).
- `front/tailwind.config.js:23-26` : `display` = `"Cormorant Garamond"`, `body` = `"DM Sans"` (noms de famille inchangés par ce ticket). Aussi cités en dur : `front/src/lib/partage.js:14,30-31` (canvas de partage) et `front/src/components/celebration/elements.jsx:70` (SVG) ; rien à y changer, sauf le commentaire `partage.js:16` (« polices indisponibles hors ligne »), qui devient faux.
- `front/src/pages/AProposPage.jsx:34` : « Cormorant Garamond et DM Sans, sous licence SIL Open Font License 1.1 (Google Fonts). »
- Graisses réellement utilisées : DM Sans `font-normal` (7), `font-medium` (35), `font-semibold` (124), `font-bold` (163), `font-extrabold` (3, retombe aujourd'hui sur 700 faute de fichier 800 : on garde ce comportement) ; Cormorant 500 / 600 / 700.
- Le contenu contient des caractères hors du sous-ensemble « latin » (ō, ā, ł, ś… = latin-ext ; Đ, ạ, ệ… = vietnamien, noms de salles d'Asie du Sud-Est) : Google sert aujourd'hui tous les sous-ensembles avec `unicode-range` ; il faut garder cette couverture.
- `front/maquettes/assets/maquette.css:3` importe aussi Google Fonts (Fraunces, Inter) : anciennes maquettes, ni compilées ni déployées → **hors périmètre**.
- Précache du service worker (`front/vite.config.js:65-73`, plugin `serviceWorker`) : il prend **tous les fichiers du bundle** (`Object.keys(bundle)`, sauf `.map`). Un fichier de police importé depuis le code (CSS d'un paquet npm) est émis par Vite dans `assets/` avec une empreinte, donc précaché automatiquement. Vérifié dans un projet Vite 4 jetable : `import '@fontsource/dm-sans/400.css'` émet les `.woff2` et `.woff` dans `assets/`, et le module CSS apparaît dans `chunk.modules`, donc le plugin `licences` (`vite.config.js:12-51`) l'ajoute à `dist/licences.txt` avec son fichier `LICENSE` (OFL).
- Paquets npm vérifiés : `@fontsource/cormorant-garamond` 5.3.0 et `@fontsource/dm-sans` 5.3.0, licence `OFL-1.1`, fichier `LICENSE` inclus. Cormorant : 5 sous-ensembles par graisse (cyrillic-ext, cyrillic, vietnamese, latin-ext, latin) ; DM Sans : 2 (latin-ext, latin) ; tous au-dessus de la limite d'intégration en base64 de Vite (4 096 o).

## Spec
Option retenue (la plus simple et robuste) : **paquets npm Fontsource**, importés depuis `main.jsx` ; Vite émet les fichiers, le service worker les précache, `licences.txt` porte la licence.
1. `front/package.json`, `dependencies` (ordre alphabétique, en tête) : `"@fontsource/cormorant-garamond": "^5.3.0"` et `"@fontsource/dm-sans": "^5.3.0"`, installés par `npm --prefix front install @fontsource/cormorant-garamond@5.3.0 @fontsource/dm-sans@5.3.0` (met à jour `front/package-lock.json`).
2. `front/src/main.jsx` : juste **avant** `import './index.css'` (ligne 7), un commentaire d'une ligne (« Polices hébergées dans l'app (Fontsource, licence OFL 1.1) : seulement les graisses utilisées ») puis 7 imports, et rien d'autre :
   `@fontsource/cormorant-garamond/500.css`, `/600.css`, `/700.css` ; `@fontsource/dm-sans/400.css`, `/500.css`, `/600.css`, `/700.css`.
   Ne pas importer les fichiers par sous-ensemble (`latin-500.css`…) : ils n'ont pas de `unicode-range` et s'annuleraient entre eux. Ne pas importer d'italique ni de 800.
3. `front/index.html` : supprimer les lignes 26 à 32 (la ligne vide, les deux `preconnect` et le `<link>` de la feuille Google, l. 27-32) : `</script>` (l. 25) est alors directement suivi de `  </head>`.
4. `front/sw/sw.js` : supprimer la branche Google (`isFont`) : la condition devient `if (isMap)` ; commentaire de la ligne 45 → « Fonds de carte : cache d'abord, puis réseau (et mise en cache). » ; ligne 4 de l'en-tête → « - Fonds de carte : mis en cache au premier affichage. Polices : fichiers de l'app, dans la coquille. ». Le reste du fichier ne change pas (les règles des rappels y sont recopiées au build ; le test « service worker » de `scripts/test-aventure.mjs` doit rester vert).
5. `front/src/pages/AProposPage.jsx:34` : remplacer « (Google Fonts). » par « , incluses dans l’application (paquets Fontsource ; texte de la licence dans le fichier des licences). » (apostrophe typographique, comme le reste du fichier).
6. `front/src/lib/partage.js:16` : commentaire → `/* polices pas encore prêtes : le canvas prend la police de secours */`. Aucun autre changement dans ce fichier.
7. `front/tests/e2e/parcours.spec.js`, fixture `erreurs` (lignes 10-23) : écouter aussi `page.on('request', …)` et ajouter `requête externe : <url>` à `erreurs` pour toute requête dont l'URL commence par `http:` ou `https:` et dont l'hôte n'est pas `localhost`. Ainsi chaque test e2e vérifie qu'aucune requête ne quitte l'app. Ne rien changer d'autre dans ce fichier.

Décidé au cadrage du sprint 001 (04/12/2026) : version complète par les paquets npm (tous les jeux de caractères). Alternative écartée (à garder en tête si le poids du précache devient un problème) : copier seulement les 17 `.woff2` utiles (sans cyrillique ni `.woff`, ≈ 235 ko au lieu de ≈ 730 ko pour 46 fichiers) dans `front/src/assets/polices/` avec des `@font-face` écrits à la main (et leur `unicode-range`) + les textes OFL dans `front/public/`. Plus léger, mais plus de code à la main et de risques d'erreur ; le précache actuel compte déjà ≈ 1 300 fichiers (≈ 10 Mo dans `dist/assets/`), l’option retenue ajoute ≈ 7 %.

Hors périmètre : changer de police ou de graisse, ajouter des italiques, les chiffres alignés (ticket 103), `front/maquettes/`, la mise à jour de `CLAUDE.md` et `docs/ARCHITECTURE.md:30` (« réseau requis pour les polices » : faite par le chef de projet sur `main` après fusion).

## Critères d'acceptation
- [x] `grep -rn "googleapis\|gstatic" front --exclude-dir=node_modules --exclude-dir=dist --exclude-dir=maquettes` → aucun résultat.
- [x] `npm --prefix front ls @fontsource/cormorant-garamond @fontsource/dm-sans` → les deux en 5.3.x, sans erreur.
- [x] Après `npm run build` : `ls front/dist/assets | grep -cE '\.woff2?$'` → 46 ; et `cd front/dist && for f in assets/*.woff*; do grep -q "\./$f" sw.js || echo "absent : $f"; done` → aucune sortie (toutes les polices sont dans le précache).
- [x] `grep -c "@fontsource/.* — OFL-1.1" front/dist/licences.txt` → 2, et le texte « SIL Open Font License » figure dans `front/dist/licences.txt`.
- [x] `grep -n "isFont\|fonts\.g" front/sw/sw.js` → aucun résultat.
- [x] `npm test` → vert, avec le nouveau contrôle « requête externe » actif dans les 5 tests e2e (montrer dans les notes qu'il échoue si on remet temporairement le `<link>` Google dans `index.html`, puis qu'il passe une fois retiré).
- [x] Rendu identique : captures avant (sur `main`) / après à 390 × 844, thème clair, de `#/bienvenue`, `#/` (carte du parcours), `#/frise/antiquite/carthage`, `#/profil` et `#/profil/a-propos`, dans les notes ; différence éventuelle décrite (sinon « aucune différence visible »). Dans DevTools › Réseau, plus aucune requête vers `fonts.googleapis.com` ni `fonts.gstatic.com`.
- [x] Hors ligne après installation : `npm run preview`, ouvrir l'app une fois, couper le réseau (DevTools › Réseau › Hors ligne), recharger : les titres sont en Cormorant Garamond et le texte en DM Sans (capture dans les notes). — vérifié avec un serveur statique à la place de `npm run preview` (voir point d'attention 1).

## Notes du développeur
**Fichiers touchés** (8, tous dans `fichiers`) : `front/package.json` et `front/package-lock.json` (2 paquets Fontsource 5.3.0, licence OFL-1.1, seules additions au verrou), `front/src/main.jsx` (commentaire + 7 imports juste avant `./index.css`), `front/index.html` (l. 26-32 supprimées : `</script>` suivi de `</head>`), `front/sw/sw.js` (branche `isFont` retirée, condition `if (isMap)`, commentaires l. 4 et 45 selon la spec), `front/src/pages/AProposPage.jsx:34` (texte de la spec, apostrophe typographique), `front/src/lib/partage.js:16` (commentaire seul), `front/tests/e2e/parcours.spec.js` (écoute `request` dans la fixture `erreurs`, rien d'autre).

**Commandes et résultats**
- `grep -rn "googleapis\|gstatic" front --exclude-dir=node_modules --exclude-dir=dist --exclude-dir=maquettes` → aucune sortie.
- `npm --prefix front ls @fontsource/cormorant-garamond @fontsource/dm-sans` → `@fontsource/cormorant-garamond@5.3.0`, `@fontsource/dm-sans@5.3.0`, sans erreur.
- `npm run build` puis `ls front/dist/assets | grep -cE '\.woff2?$'` → `46` ; boucle « absent : » sur `sw.js` → aucune sortie (46 polices dans le précache, ≈ 800 ko au total).
- `grep -c "@fontsource/.* — OFL-1.1" front/dist/licences.txt` → `2` ; `grep -c "SIL Open Font License" front/dist/licences.txt` → `2`.
- `grep -n "isFont\|fonts\.g" front/sw/sw.js` → aucune sortie.
- `npm test` (racine) → code de sortie 0 : lint `0 errors, 21 warnings` (avertissements existants ; `npx eslint` sur les 5 fichiers JS touchés → aucune sortie), `Aventure : 73 tests réussis` (deux fois, test:unit puis build), e2e `5 passed (21.4s)`.
- Contre-épreuve du contrôle « requête externe » : `<link>` Google remis temporairement dans `index.html`, `npm --prefix front run test:e2e` → code 1, `5 failed`, chacun avec `"requête externe : https://fonts.googleapis.com/css2?family=Cormorant+Garamond…"` ; `index.html` restauré (copie), `npm run test:e2e` → `5 passed (14.3s)`.

**Captures** (script Playwright jetable hors dépôt, Chrome, `vite preview` sur l'app compilée) dans `/private/tmp/claude-501/-Users-lechevalier-Downloads-KBS-Histomap/f96f911a-e020-4fc6-8b32-3a563ef795e1/scratchpad/006/` :
- Avant (code de `main`, Google Fonts) / après, 390 × 844 clair : `avant-*` et `apres-*-390x844-light.png` pour `bienvenue`, `parcours` (`#/`, joueur ayant passé la présentation), `carthage`, `profil`, `a-propos`, plus `a-propos-licences` (section « Polices » à l'écran).
- Après seulement, en plus : 360 × 640 et thème sombre (`apres-*-360x640-light|dark.png`, `apres-*-390x844-dark.png`).
- Comparaison pixel à pixel avant/après (390 × 844 clair) : 108 à 597 pixels différents sur 1 316 640 (≤ 0,05 %, lissage des glyphes) pour bienvenue, parcours, profil, à propos ; 5 500 pour Carthage = le toast « Nouvelle fiche découverte » saisi pendant son animation (décalé d'1 px) ; `a-propos-licences` diffère par le nouveau texte « Polices » (une ligne de plus), voulu. **Aucune différence visible** sinon.
- Requêtes réseau relevées pendant les captures : avant → `fonts.googleapis.com, fonts.gstatic.com` ; après → aucune requête hors `localhost`. Polices chargées après : Cormorant Garamond 600/700, DM Sans 400/500/600/700 (le 500 de Cormorant se charge à la demande, sur les écrans qui l'emploient).
- Hors ligne : `horsligne-bienvenue-390x844-light.png` et `horsligne-carthage-390x844-light.png`. App ouverte une fois (service worker actif, cache `histomap-shell-…` contenant les 46 fichiers de police), réseau coupé (`setOffline`), rechargement : bandeau « Hors ligne », titres en `"Cormorant Garamond"`, texte en `"DM Sans"`, toutes deux chargées depuis le précache ; `document.fonts.check` vrai hors ligne pour `ōłśĐạệ` (Cormorant, latin-ext + vietnamien) et `ōłś` (DM Sans) ; aucune requête externe.

**Choix** : spec suivie à la lettre (graisses importées une par une, avec `unicode-range` par sous-ensemble ; ni italique ni 800, donc le comportement synthétisé et le repli 800 → 700 restent ceux d'avant). Le texte « À propos » tient en 4 lignes à 390 px et à 360 px, contraste inchangé (même classe).

**Points d'attention**
1. **`npm run preview` ne permet pas le test hors ligne, et ce n'est pas lié à ce ticket** : `vite preview` répond `Vary: Origin` sur chaque fichier ; les scripts module (`type="module" crossorigin`) envoient un en-tête `Origin`, donc `caches.match` ne trouve pas leur copie précachée et, hors ligne, la page reste blanche (JS en `net::ERR_FAILED`, alors que CSS et polices sortent bien du cache). Attendu à l'identique sur `main` (en-têtes de `vite preview` et stratégie du service worker pour les fichiers du site non modifiés ici) ; déduit, pas rejoué sur `main`. J'ai donc fait le test hors ligne avec un serveur statique sans `Vary` (`python3 -m http.server`, dossier `dist` servi sous `/Histomap/`, comme GitHub Pages) : tout marche. À regarder dans un ticket à part (par ex. `caches.match(request, { ignoreVary: true })` dans `sw.js`, ou `preview.cors: false` dans `vite.config.js`), hors du périmètre de celui-ci.
2. La carte de Carthage affiche « Carte indisponible hors connexion » quand elle n'a jamais été vue en ligne : comportement existant (cache à la première consultation), inchangé.
3. `CLAUDE.md` et `docs/ARCHITECTURE.md:30` (« réseau requis pour les polices ») sont à mettre à jour par le chef de projet après fusion, comme prévu.

## Notes du testeur

### Verdict du 2026-12-04 : VALIDÉ
- Tests : `npm test` (racine) → code 0 ; lint 0 erreur / 21 avertissements existants ; Aventure : 73 tests réussis (x2) ; e2e `5 passed (25.5s)`.
- Critères : grep googleapis/gstatic (front hors node_modules, dist, maquettes) → aucune sortie ✅ ; `npm --prefix front ls` → cormorant-garamond@5.3.0 et dm-sans@5.3.0 sans erreur ✅ ; `dist/assets` → 46 .woff/.woff2, boucle « absent : » du sw.js → aucune sortie ✅ ; `licences.txt` → 2 lignes `@fontsource/… — OFL-1.1` et 2 occurrences « SIL Open Font License » ✅ ; `grep isFont|fonts\.g sw/sw.js` → aucun résultat ✅ ; contrôle « requête externe » : `<link>` Google remis temporairement dans `index.html` → 5 failed, chacun avec « requête externe : https://fonts.googleapis.com/… », `git checkout -- index.html`, statut propre ✅ ; captures avant/après relues (Carthage hors ligne : titre Cormorant, texte DM Sans ; À propos : nouveau texte « Polices » sur 4 lignes, sans débordement), aucune différence visible ✅ ; hors ligne : vérifié par le développeur avec un serveur statique (voir point ci-dessous) ✅.
- Diff : conforme (8 fichiers de la liste + le ticket ; aucun `.env`, aucun test affaibli ; le contrôle e2e ajouté ne signale que les URL http(s) hors `localhost`, ne touche pas au reste de la fixture ; sw.js : seule la branche `isFont` est retirée, tests « service worker » verts).
- Relecture factuelle (contenu) : sans objet (ticket non contenu).
- Écart signalé par le développeur (`Vary: Origin` de `vite preview` → app blanche hors ligne) : PRÉEXISTANT, hors ticket. Constaté : `vite preview` renvoie bien `Vary: Origin` sur `index.html` ; le diff ne touche ni `vite.config.js` ni la stratégie « cache d'abord » des fichiers du site dans `sw.js`. Ne concerne pas la production : GitHub Pages ne renvoie pas de `Vary: Origin` (déduit, non rejoué en ligne). À traiter dans un ticket séparé (`ignoreVary: true` dans `sw.js` ou `preview.cors: false`) ; le critère « hors ligne » du ticket ne doit donc pas se tester avec `npm run preview` en l'état.
- Corrections demandées : aucune.
- Note : le fichier `dist/` local a été reconstruit pendant la contre-épreuve (avec le `<link>` Google) ; il est ignoré par git, un `npm run build` le remet d'équerre.
