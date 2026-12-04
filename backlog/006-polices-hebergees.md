---
id: 006
titre: Héberger les polices dans l'app (plus d'appel à Google Fonts)
statut: ready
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
- [ ] `grep -rn "googleapis\|gstatic" front --exclude-dir=node_modules --exclude-dir=dist --exclude-dir=maquettes` → aucun résultat.
- [ ] `npm --prefix front ls @fontsource/cormorant-garamond @fontsource/dm-sans` → les deux en 5.3.x, sans erreur.
- [ ] Après `npm run build` : `ls front/dist/assets | grep -cE '\.woff2?$'` → 46 ; et `cd front/dist && for f in assets/*.woff*; do grep -q "\./$f" sw.js || echo "absent : $f"; done` → aucune sortie (toutes les polices sont dans le précache).
- [ ] `grep -c "@fontsource/.* — OFL-1.1" front/dist/licences.txt` → 2, et le texte « SIL Open Font License » figure dans `front/dist/licences.txt`.
- [ ] `grep -n "isFont\|fonts\.g" front/sw/sw.js` → aucun résultat.
- [ ] `npm test` → vert, avec le nouveau contrôle « requête externe » actif dans les 5 tests e2e (montrer dans les notes qu'il échoue si on remet temporairement le `<link>` Google dans `index.html`, puis qu'il passe une fois retiré).
- [ ] Rendu identique : captures avant (sur `main`) / après à 390 × 844, thème clair, de `#/bienvenue`, `#/` (carte du parcours), `#/frise/antiquite/carthage`, `#/profil` et `#/profil/a-propos`, dans les notes ; différence éventuelle décrite (sinon « aucune différence visible »). Dans DevTools › Réseau, plus aucune requête vers `fonts.googleapis.com` ni `fonts.gstatic.com`.
- [ ] Hors ligne après installation : `npm run preview`, ouvrir l'app une fois, couper le réseau (DevTools › Réseau › Hors ligne), recharger : les titres sont en Cormorant Garamond et le texte en DM Sans (capture dans les notes).

## Notes du développeur

## Notes du testeur
