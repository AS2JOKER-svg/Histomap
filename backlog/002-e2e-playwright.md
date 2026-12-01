---
id: 002
titre: Test de bout en bout avec Playwright (parcours principaux sur l'app compilée)
statut: ready
executant: dev-moteur
ux: non
contenu: non
taille: M
phase: 0
fichiers: [front/playwright.config.js, front/tests/e2e/parcours.spec.js, front/package.json, front/package-lock.json, .gitignore]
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
- [ ] `npm run build && npm --prefix front run test:e2e` → 5 tests passés.
- [ ] Remplacer temporairement « Carthage » par « Carthago » dans le test 3 le fait échouer ; restauré, il repasse.
- [ ] Durée totale de `test:e2e` (hors build) notée dans les Notes du développeur (cible : moins de 60 s).
- [ ] `git diff main --name-only` ne contient que les fichiers listés (et le ticket) ; aucun fichier de `front/src/` modifié.
- [ ] `npm --prefix front run lint` → 0 erreur (le dossier `tests/` est couvert ou ignoré explicitement dans la config, en le justifiant).

## Notes du développeur

## Notes du testeur
