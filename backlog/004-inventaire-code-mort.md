---
id: 004
titre: Inventaire du code mort (rapport seulement)
statut: done
executant: dev-moteur
ux: non
contenu: non
taille: M
phase: 0
fichiers: [docs/audit/code-mort.md]
---
## Contexte
Trois versions (V1 à V3.1) se sont succédé : générateur de questions depuis la fiche complète retiré de l'Aventure (`front/src/lib/quiz.js`, sprint 29), pages et composants remplacés (Accueil, Réviser, Mondes, cosmétiques…). Avant les refontes des phases 2 et 3, savoir ce qui est encore utilisé. Voir `docs/ETAT_DES_LIEUX.md` §5.12. À faire après : 003.

## Spec
- Lister, avec preuve, dans `docs/audit/code-mort.md` : fichiers de `front/src/` jamais importés (en partant de `src/main.jsx` et des routes de `src/App.jsx`) ; exports jamais utilisés ; scripts de `front/scripts/` sans appel (`package.json`, autres scripts, CI) ; classes CSS de `src/index.css` sans usage ; dépendances de `front/package.json` inutilisées. Outil possible : `npx knip` ou `npx depcheck` lancés **sans les ajouter** au projet, résultats vérifiés à la main (faux positifs : imports dynamiques `import()` des chapitres et des pages `Lazy`, fichiers lus par les scripts, `rappels.js` recopié dans le service worker).
- Pour chaque élément : chemin, preuve (commande `grep` et résultat), risque de suppression, recommandation (supprimer / garder / à décider).
- Proposer en fin de rapport un découpage en tickets de nettoyage (le chef de projet les créera).
- **Hors périmètre : toute suppression ou modification de code.**

**Décision du cadrage (sprint 000, 01/12/2026)** : `knip` / `depcheck` lancés par `npx` sans les ajouter au projet — accepté par l'utilisateur.

## Critères d'acceptation
- [x] `docs/audit/code-mort.md` existe, avec une section par catégorie et une preuve par élément.
- [x] Chaque élément « à supprimer » a été vérifié par un `grep` sur `front/` (sortie citée).
- [x] `git diff main --name-only` = `docs/audit/code-mort.md` (et le ticket).
- [x] `npm test` → vert (rien n'a changé dans le code).

## Notes du développeur
- **Fichiers touchés** : `docs/audit/code-mort.md` (créé), ce ticket. Aucun fichier de code modifié.
- **Outils** : Node v24.14.1, npm 11.11.0 ; `npx --yes knip@6.49.0` (sans config ; greffons détectés : ESLint, Node.js, Playwright, PostCSS, Tailwind, Vite), en mode par défaut, `--production` et `--include duplicates,enumMembers,nsExports,nsTypes,types,binaries,unresolved` (aucune sortie) ; `npx --yes depcheck@1.4.7 .`. Recoupement des fichiers atteints par un script Node hors dépôt (annexe A du rapport : `main.jsx` → imports, `import()`, `import.meta.glob`). `git status --short` vérifié après chaque lancement : aucun fichier de config ni cache créé dans le dépôt.
- **Résultats par catégorie** (supprimer / à décider / garder) :
  - fichiers de `front/src/` jamais importés : 1 360 examinés → 0 / 0 / 1 (`src/data/revision/index.js`, lu par `validate-revision.mjs`) ;
  - exports (71 signalés par knip) : 6 / 21 / 44 (dont 31 utilisés seulement par les tests, les scripts ou le service worker, et 13 exports superflus à garder) ;
  - état du store (hors outils) : 3 (`reset`, `previousVisitAt` + `PREVIOUS_VISIT_AT`, champ `evenements`) / 1 groupe (champs sauvegardés jamais relus `last`, `lastFiche`, `startedAt`, `days`) ;
  - branche de repli `autoCards` de `lib/revision.js` : 0 / 1 / 0 ;
  - scripts (14 + 8 modules `lib/`) : 0 / 1 (`scripts/lib/json.mjs`) / 21 ;
  - classes CSS (39) : 2 (`.confetti`, `.hm-reflet` et leurs `@keyframes`, livrés dans le CSS du build) / 0 / 37 ;
  - dépendances (22) : 0 / 0 / 22 ; 1 dépendance utilisée mais non déclarée (`d3-transition`) à ajouter. Faux positifs écartés : `world-atlas` (knip, depcheck), `autoprefixer`, `postcss`, `tailwindcss`, `mapshaper`, `@emotion/is-prop-valid` (depcheck), `sw/sw.js` et les maquettes (knip).
- **Constat sur `quiz.js`** (ETAT_DES_LIEUX §5.12) : le générateur depuis la fiche complète a déjà été retiré au sprint 29 (296 → 43 lignes) ; `quiz.js` est vivant (`questionPool`, 6 pages), seul son réexport `isCorrect` est mort.
- **Tickets de nettoyage proposés** (§ 10 du rapport) : A code mort lib + store (S, faible, dev-moteur) ; B CSS mort (S, faible, dev-front) ; C déclarer `d3-transition` (S, faible, dev-moteur) ; D champs sauvegardés jamais relus (M, moyen, décision produit puis `VERSION` 6 + migration) ; E repli `autoCards` (M, moyen, règle de validateur d'abord) ; F `json.mjs` (S, à décider) ; G exports superflus (S, optionnel).
- **Commandes lancées** : `npm test` depuis la racine → lint 0 erreur (21 avertissements `react/no-unescaped-entities`, déjà présents) ; « ✅ Aventure : 73 tests réussis » ; contenu et chapitres valides ; build OK ; Playwright « 5 passed ». `git diff main --name-only` avant commit : le ticket et `docs/audit/code-mort.md` (non suivi, ajouté au commit).
- **Écarts à la spec** : aucun. En plus de la spec : l'état du store et la branche `autoCards`, que les outils ne voient pas.
- **Points d'attention** : les numéros de ligne du rapport valent pour `a0ead2b` ; à revérifier si un ticket touche ces fichiers avant le nettoyage. Remarque hors périmètre : `PART_REDIGEE` a deux sens (`0.7` dans `epreuve.js`, `7` dans `defi.js`).

## Notes du testeur

### Verdict du 2026-12-01 : VALIDÉ
- Tests : `npm test` (racine) → lint 0 erreur (21 avertissements `react/no-unescaped-entities`, déjà présents) ; « ✅ Aventure : 73 tests réussis » ; contenu valide (214 civilisations, 811 fiches) ; chapitres valides (214 chapitres, 2978 cartes, 3672 questions) ; build OK ; Playwright « 5 passed ». `npm run data` non relancé séparément (ticket sans contenu ; la validation fait partie de `npm test`).
- Critères : rapport présent avec une section par catégorie (§ 2 fichiers, § 3 exports, § 4-5 store et repli, § 6 scripts, § 7 CSS, § 8 dépendances) et une preuve par élément ✅ ; chaque élément « supprimer » vérifié par `grep` cité ✅ (refait par moi, voir ci-dessous) ; `git diff main...ticket/004 --name-only` = `docs/audit/code-mort.md` + le ticket ✅ ; `npm test` vert ✅.
- Contre-vérification des 11 éléments « supprimer » (`grep -rnw` sur `front/`, `.github/`, `docs/`, y compris `sw/`, `scripts/`, `tests/`, `maquettes/`, `import()` dynamiques, gabarits de chaînes) : `ETAPES`, `ambianceActuelle`, `isHandwritten`, `streakOf`, `timeAgo` = 1 seule occurrence (leur définition) ; réexport `isCorrect` de `quiz.js:28` : aucun import via `lib/quiz` (6 pages importent `prepareQuestion`/`questionPool`/`composerEpreuve`/`rng`/`shuffle`, jamais `isCorrect`), `QuestionView.jsx` l'importe de `lib/questions` ; `reset` du store : seuls autres `reset` = ceux de `WorldMap`/`MapPage` (ref de la carte), aucun bouton « réinitialiser » dans l'app ; `previousVisitAt`/`PREVIOUS_VISIT_AT` : 3 lignes, toutes dans `progress.js`, et `load` (import ligne 23) n'est utilisé qu'à la ligne 41 ; `evenements` du store : aucun sélecteur `s.evenements`, les pages utilisent la valeur renvoyée (`result.evenements`, états locaux) ; le seul `useProgress.subscribe` (`notifications.js:136`) ne compare que `s.aventure` ; `partialize` (l. 304-314) ne contient ni `previousVisitAt` ni `evenements` : forme de `histomap_progress` inchangée ; `.confetti` et `.hm-reflet` : uniquement dans `index.css`, aucun gabarit `hm-${…}` ni concaténation `'hm-' +`, rien dans `sw/`, `index.html`, `public/`. Aucun faux positif.
- Sondage « garder » (3) : `chemin` (importé par `test-aventure.mjs:12`), `estVue` (`rapport-eclairs.mjs:9`), `RUNTIME_CACHE` (`pwa.js` l. 72 et 79) ; en plus `.btn` (`@apply btn`, `index.css:136-139`) et `badge-${type}` (`RefSheet.jsx:83`, `EntityPage.jsx:85`) : confirmés vivants. Sondage « à décider » (3) : `lignesNom` (usage interne `carteParcours.js:49` seulement), `partagerLien` (`DefiPage.jsx:91` seulement), `scripts/lib/json.mjs` (aucun appel, seulement cité dans `docs/HISTORIQUE.md:43`) : classements exacts. `autoCards` : 214 fiches / 214 chapitres, branche `!hand` toujours présente (`revision.js:26-33, 80`) : constat exact.
- `d3-transition` : `WorldMap.jsx:5` fait `import 'd3-transition'` ; `front/package.json` ne déclare que `d3-geo`, `d3-selection`, `d3-zoom` ; `npm ls d3-transition` → présent seulement via `d3-zoom@3.0.0` (3.0.1) : affirmation exacte.
- Tickets de nettoyage (§ 10) : cohérents (fichiers, tailles S/M, risques, exécutants). A, B, C indépendants et sans effet sur la sauvegarde (vérifié avec `partialize`) ; D (champs `last`, `lastFiche`, `startedAt`, `days`) mentionne explicitement `VERSION` 6 + migration + test de migration et la lecture de `days` par les migrations v1-v4 (principe n° 4 respecté) ; E exige d'abord la règle de validateur ; F, G marqués « à décider ».
- Diff : conforme (aucun code, aucun `.env`, aucun test touché ; seuls le rapport et le ticket). `git status` propre avant et après.
- Relecture factuelle (contenu) : sans objet (rapport technique, pas de contenu historique).
- Réserves : aucune. Remarque (non bloquante) : les numéros de ligne du rapport valent pour `a0ead2b`, comme le rapport le signale ; à revérifier au moment des tickets A à G.
