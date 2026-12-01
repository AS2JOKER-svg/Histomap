---
id: 002
titre: Test de bout en bout avec Playwright (parcours principaux sur l'app compilée)
statut: done
executant: dev-moteur
ux: non
contenu: non
taille: M
phase: 0
fichiers: [front/playwright.config.js, front/tests/e2e/parcours.spec.js, front/package.json, front/package-lock.json, .gitignore, front/eslint.config.js]
---
## Contexte
Aucun test de bout en bout dans le dépôt ; les recettes des sprints 24 à 35 ont été faites avec des scripts jetables (`front/maquettes/aventure/VERIFICATION.md`). Le testeur UX et le `npm test` unique (ticket 003) en ont besoin. À faire après : 001.

## Spec
- Ajouter `@playwright/test` en devDependency. `front/playwright.config.js` : `webServer` = `npx vite preview --port 4173 --strictPort` (l'app doit avoir été construite par `npm run build` avant ; le script `test:e2e` du ticket 003 s'en chargera), `baseURL` `http://localhost:4173/Histomap/`, téléphone 390 × 844 (`isMobile`, `hasTouch`), locale `fr-FR`, un seul projet Chromium. Navigateur : Chrome installé sur la machine (`channel: 'chrome'`) par défaut ; si la variable `PW_CHROMIUM=1` est définie, le Chromium de Playwright (pour une future CI). Documenter les deux en tête du fichier.
- `front/tests/e2e/parcours.spec.js`, 5 tests, chacun vérifiant **0 erreur de console et 0 `pageerror`** :
  1. premier lancement : `#/bienvenue` → « Commencer » → choisir un fil → « Continuer » → répondre aux 3 questions → « Entrer dans l'Aventure » → la carte du parcours affiche « Jouer » ;
  2. une salle : depuis un nouveau joueur, « Jouer » → « Commencer » → toucher « Compris » sur 3 cartes → la barre de progression avance ;
  3. Atlas : `#/frise/antiquite/carthage` affiche « Carthage » et les 6 onglets (Résumé, Histoire, Dirigeants, Société, Guerres, Carte) ;
  4. Guerres : `#/guerres/seconde-guerre-mondiale` affiche « Seconde Guerre mondiale » et le bouton « Lecture » ;
  5. anciens liens : `#/reviser` mène à l'Aventure ; `#/aventure/mondes` aussi.
- Sélecteurs par rôle et nom accessible (`getByRole('button', { name: … })`) ; n'ajoute **aucun** `data-testid` (ce serait modifier l'app : hors périmètre).
- Script `"test:e2e": "playwright test"` dans `front/package.json`. `.gitignore` : `front/test-results/`, `front/playwright-report/`.
- Hors périmètre : test hors ligne, thème sombre, axe-core, CI.

**Décision du cadrage (sprint 000, 01/12/2026)** : Chrome installé sur le Mac par défaut (`channel: 'chrome'`), Chromium de Playwright seulement avec `PW_CHROMIUM=1` (future CI) — confirmé par l'utilisateur.

## Critères d'acceptation
- [x] `npm run build && npm --prefix front run test:e2e` → 5 tests passés.
- [x] Remplacer temporairement « Carthage » par « Carthago » dans le test 3 le fait échouer ; restauré, il repasse.
- [x] Durée totale de `test:e2e` (hors build) notée dans les Notes du développeur (cible : moins de 60 s).
- [x] `git diff main --name-only` ne contient que les fichiers listés (et le ticket) ; aucun fichier de `front/src/` modifié.
- [x] `npm --prefix front run lint` → 0 erreur (le dossier `tests/` est couvert ou ignoré explicitement dans la config, en le justifiant).

## Notes du développeur
**Fichiers touchés** : `front/playwright.config.js` (nouveau), `front/tests/e2e/parcours.spec.js` (nouveau), `front/package.json` (`@playwright/test` ^1.65.2 en devDependency, script `test:e2e`), `front/package-lock.json`, `.gitignore` (`front/test-results/`, `front/playwright-report/`), `front/eslint.config.js` (ajouté au champ `fichiers`, autorisé par le chef de projet : `tests/**/*.js` rejoint le bloc « outils Node », voir plus bas). Aucun fichier de `front/src/` modifié, aucun `data-testid`.

**Configuration** : `webServer` = `npx vite preview --port 4173 --strictPort` (`reuseExistingServer: false` : on teste toujours le `dist/` courant ; échoue si le port 4173 est déjà pris), `baseURL` `http://localhost:4173/Histomap/`, 390 × 844, `isMobile`, `hasTouch`, `deviceScaleFactor: 3`, `locale: 'fr-FR'`, un projet `chromium` : `channel: 'chrome'` par défaut, Chromium de Playwright si `PW_CHROMIUM=1` (documenté en tête du fichier). `retries: 0`, `forbidOnly: true`, reporter `list`, trace gardée seulement en cas d'échec (dans `test-results/`, ignoré par git). Chaque test a son contexte neuf, donc un `localStorage` vide.

**Erreurs** : une fixture automatique relève `console.error` et `pageerror` pendant tout le test et exige une liste vide à la fin. Vérifié par mutation (copie temporaire du test 3 avec un `console.error` et une exception volontaires) : le test échoue en listant les deux ; copie supprimée.

**Commandes et résultats** :
- `npm run build && npm --prefix front run test:e2e` → build OK puis `5 passed (13.0s)` ; `time` total de `test:e2e` (hors build, démarrage du serveur compris) : **13,6 s** (cible < 60 s). Relancé 3 fois de suite : 11,1 s, 11,7 s, 11,4 s, 5/5 à chaque fois. Le tout premier lancement après installation a pris 40 s (démarrage à froid de Chrome) ; en série (`--workers=1`) : 14 s.
- Mutation « Carthago » dans le test 3 → `✘` (« element(s) not found » sur `getByRole('heading', { name: 'Carthago', level: 1 })`) ; fichier restauré (`grep -c Carthago` → 0) → `1 passed`.
- `PW_CHROMIUM=1 npx playwright test -g Atlas` → `1 passed` (le Chromium de Playwright, build 1255, était déjà dans le cache de la machine ; versions vérifiées : Chrome 158.0.8127.89 par défaut, Chromium 159.0.8154.6 avec la variable).
- `npm --prefix front run lint` → `✖ 21 problems (0 errors, 21 warnings)` (avertissements existants, tous dans `src/`). Couverture de `tests/` vérifiée : un fichier temporaire `tests/e2e/zz-lint.spec.js` contenant `nonDeclaree()` donne `error 'nonDeclaree' is not defined no-undef` ; fichier supprimé.
- `npm --prefix front test` → `✅ Aventure : 73 tests réussis`.
- `git diff main --name-only` (+ fichiers nouveaux) : `.gitignore`, `backlog/002-e2e-playwright.md`, `front/eslint.config.js`, `front/package-lock.json`, `front/package.json`, `front/playwright.config.js`, `front/tests/e2e/parcours.spec.js`.

**Écarts à la spec (comportement réel de l'app, intention gardée)** :
- Tests 2 et 5 : un `localStorage` vide renvoie `#/` (et donc `#/reviser`, `#/aventure/mondes`) vers `#/bienvenue` (`AventurePage.jsx`, `if (!av.onboarding)`). Le « nouveau joueur » touche donc d'abord « Passer » sur la bienvenue, puis la carte du parcours affiche « Jouer ». Test 5 : après chaque ancien lien, l'URL est `#/`, le titre (masqué visuellement) « Aventure : la carte du parcours » est présent et le lien « Jouer » visible.
- « Jouer » est un lien (`<Link>`), nom accessible « Jouer : <salle> » : sélecteur `getByRole('link', { name: /^Jouer : / })`.
- « Compris » et « Commencer » de la salle sont dans `src/components/revision/CardDeck.jsx` (pas dans `SallePage.jsx`). La barre de progression de la salle est `aria-hidden` (segments décoratifs) ; l'avancée est vérifiée sur son titre accessible, calculé sur la même position : « … · carte 2 / N » après « Commencer » (la couverture est la carte 1), puis « carte 3 », « carte 4 », « carte 5 » après chaque « Compris ».
- Test 3 : titre `heading` de niveau 1 « Carthage » et les 6 `tab` du `tablist` « Sections de la fiche ».
- Test 4 : le bouton affiche « Lecture » mais son nom accessible (`aria-label`) est « Lancer la lecture des phases » : le test cherche ce nom et vérifie le texte affiché « Lecture ».
- Test 1 : le premier fil rouge de la grille est choisi (`aria-pressed="true"` vérifié). Les 3 questions sont tirées avec une graine fixe ; l'aide `repondre()` sait répondre à tous les types (Vrai/Faux, QCM ou carte, remise en ordre) et retouche tant que la correction n'apparaît pas (verrou de 300 ms de `QuestionView`).

**Points d'attention** :
- Les tests chargent les polices Google (`index.html`) : sans réseau, l'échec de chargement apparaîtrait comme erreur de console et ferait échouer les tests.
- Port 4173 occupé (par un `npm run preview` lancé à la main, par exemple) : `test:e2e` refuse de démarrer, voulu (on ne teste pas un autre serveur par erreur).
- Le ticket 003 devra enchaîner `npm run build` avant `test:e2e` (ici, la construction reste à la charge de l'appelant, comme le dit la spec).

## Notes du testeur

### Verdict du 2026-12-01 : VALIDÉ
- Tests : `npm run build` OK puis `npm --prefix front run test:e2e` → `5 passed (11.0s)` (4 workers ; ~11,7 s au total avec le démarrage du serveur, cible < 60 s) ; `npm --prefix front run lint` → 0 erreur, 21 avertissements (existants, dans `src/`) ; `npm --prefix front test` → 73 tests réussis.
- Critères : 5 tests passés ✅ (sortie ci-dessus) / mutation « Carthago » dans le test 3 ✅ (échec « element(s) not found », restauré, `grep -c Carthago` → 0, repasse, `git status` propre) / durée notée (13,6 s) ✅ / diff limité aux fichiers listés + ticket, rien dans `front/src/` ✅ / lint 0 erreur, `tests/` couvert par le bloc « outils Node » de `eslint.config.js` ✅.
- Diff : conforme (`.gitignore`, `front/eslint.config.js`, `front/package-lock.json`, `front/package.json`, `front/playwright.config.js`, `front/tests/e2e/parcours.spec.js`, ticket). Aucun `data-testid`, aucun `.env`, aucun test existant touché. Config conforme (baseURL, 390 x 844, `isMobile`, `hasTouch`, `fr-FR`, `channel: 'chrome'` / `PW_CHROMIUM=1`, un projet).
- Relecture factuelle (contenu) : sans objet (ticket d'outillage).
- Jugement des écarts à la spec : (1) redirection vers `#/bienvenue` : réelle (`AventurePage.jsx:174`), « Passer » d'abord, intention gardée. (2) Test 5 : les routes `reviser` et `aventure/mondes` sont de vraies `<Navigate to="/">` dans `App.jsx` (lignes 68 et 91) ; le test attend l'URL `#/` après `goto`, le titre « Aventure : la carte du parcours » et « Jouer ». Mutation faite : `#/reviserX` (route inexistante, page 404) fait échouer le test, donc il prouve bien la redirection ; fichier restauré. (3) « Jouer » en lien, barre vérifiée par son titre « carte N / M » (la barre est `aria-hidden`), « Lecture » vérifié par nom accessible + texte affiché : acceptables, plus fidèles à l'accessibilité que la lettre de la spec.
- Fixture « 0 erreur » : stricte (tout `console.error` et tout `pageerror`, aucun filtre ; mutation du développeur confirmée par lecture du code). Fiabilité : aucun `waitForTimeout`, attentes explicites (`expect` auto-retry, `toPass` borné pour le verrou de 300 ms de `QuestionView`), contexte neuf par test donc `localStorage` vide, `forbidOnly`, `retries: 0`, `reuseExistingServer: false`.
- Réserves : aucune bloquante. La dépendance aux polices Google (`index.html` lignes 27 à 30) rend la suite non utilisable sans réseau : ce n'est pas un défaut du ticket (critère = 5 tests passés, hors ligne explicitement hors périmètre), à traiter par une idée (polices hébergées dans l'app, déjà prévues phase 6). Autres remarques : le port 4173 doit être libre (voulu) ; `npm run build` doit précéder `test:e2e` (à enchaîner dans le ticket 003).
