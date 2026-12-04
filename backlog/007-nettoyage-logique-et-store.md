---
id: 007
titre: Supprimer le code mort de la logique et du store
statut: done
executant: agy
ux: non
contenu: non
taille: S
phase: 0
fichiers: [front/src/lib/aventure.js, front/src/lib/musique.js, front/src/lib/revision.js, front/src/lib/quiz.js, front/src/store/progress.js]
---
## Contexte
Modèle : `gemini-4-neon-high` (repli : `dev-moteur`).

Issu du ticket 004 (sprint 000, 01/12/2026), ligne A du §10 de `docs/audit/code-mort.md` (§3.1 et §4). Aucune forme de `histomap_progress` n'est touchée : `previousVisitAt` et `evenements` ne sont pas dans `partialize` (`front/src/store/progress.js:304-314`), donc ni `VERSION` ni migration.

Revérifié le 04/12/2026 (commit b64d7c6) par `grep -rnwE "<symbole>" front/src front/scripts front/sw front/tests` : chaque symbole ci-dessous n'apparaît qu'à sa définition (et, pour `PREVIOUS_VISIT_AT` / `previousVisitAt`, dans le store lui-même). `isCorrect` reste utilisé, mais importé depuis `lib/questions` (`front/src/components/quiz/QuestionView.jsx:3`), jamais depuis `lib/quiz`. Le `reset()` de `front/src/components/map/WorldMap.jsx:102` et `front/src/pages/MapPage.jsx:218` est une autre fonction (carte) : **ne pas y toucher**. Le mot `evenements` est partout ailleurs (`lib/progression.js`, `SallePage.jsx`, `Celebrations.jsx`…) : seul le **champ du store** est supprimé.

Note pour l'exécutant : `agy` ne peut lancer que les commandes de `.agents/agy-settings.json` (`npm test`, `npm run lint`…) ; les `grep` de vérification ci-dessous sont relancés par le chef de projet.

## Spec
Supprimer exactement ce qui suit, **de bas en haut dans chaque fichier** (les numéros de ligne sont ceux du commit b64d7c6 ; vérifier que le texte de la ligne correspond avant de supprimer). Ne rien reformater, ne rien changer d'autre.

1. `front/src/lib/aventure.js`
   - l. 27, supprimer la ligne : `export const ETAPES = ['decouvrir', 'approfondir', 'epreuve']`
2. `front/src/lib/musique.js`
   - l. 391, supprimer la ligne : `export const ambianceActuelle = () => demandee` (la variable `demandee` reste : elle sert ailleurs dans le fichier).
3. `front/src/lib/revision.js`
   - l. 37-40, supprimer la fonction et la ligne vide qui la suit :
     ```js
     export function isHandwritten(civId) {
       return !!chapterMeta(civId)
     }

     ```
   - Garder l'import `chapterMeta` (l. 16) : il sert encore l. 69.
4. `front/src/lib/quiz.js`
   - l. 28 : `export { isCorrect, prepareQuestion } from './questions'` → `export { prepareQuestion } from './questions'`. Le commentaire de la l. 27 reste.
5. `front/src/store/progress.js` (dans cet ordre, de bas en haut) :
   - l. 364-376 : supprimer la ligne vide l. 364, le commentaire `/** « il y a 3 jours », « aujourd'hui »… */` (l. 365) et toute la fonction `export function timeAgo(ts) { … }` (l. 366-376). Le fichier se termine alors par la fonction `readCount` (son `}` final suivi d'un retour à la ligne).
   - l. 342-357 : supprimer le commentaire `/** Série de jours consécutifs d'activité, jusqu'à aujourd'hui (ou hier). */` (l. 342), toute la fonction `export function streakOf(days) { … }` (l. 343-356) et la ligne vide qui la suit (l. 357). Le titre `// ── Sélecteurs ──…` (l. 340) et `readCount` restent. La fonction `today()` (l. 31-35) reste (utilisée par `touchDay` et les actions).
   - l. 294-297 : supprimer la ligne vide l. 294 et l'action entière :
     ```js
           reset() {
             set({ ...initial(), previousVisitAt: null, startedAt: Date.now() })
           },
     ```
     (après suppression, le `},` qui ferme `touchDay` est directement suivi de `    }),`).
   - l. 66 : `        set({ aventure: av, evenements })` → `        set({ aventure: av })` (la ligne 67 `return evenements` reste : `avancer` renvoie toujours ses événements).
   - l. 53, supprimer la ligne : `  evenements: [], // derniers événements de l'Aventure (xp, découverte, étoiles, niveau, rang…), non sauvegardés`
   - l. 47, supprimer la ligne : `  previousVisitAt: PREVIOUS_VISIT_AT,`
   - l. 40-42, supprimer le commentaire `// Date de la visite précédente (lue avant que cette session ne l'écrase) → « Bon retour »`, la ligne `const PREVIOUS_VISIT_AT = load('histomap_progress', null)?.state?.last?.at ?? null` et la ligne vide qui suit.
   - l. 23, supprimer la ligne : `import { load } from '../lib/storage'` (plus aucun usage de `load` dans le fichier).

Hors périmètre : les champs sauvegardés jamais relus `last`, `lastFiche`, `startedAt`, `days` (ticket 010, décision produit) ; `readCount` et tout autre export (ticket 013) ; tout autre fichier ; toute reformulation de commentaire.

## Critères d'acceptation
- [x] `grep -rnwE "ETAPES|ambianceActuelle|isHandwritten|streakOf|timeAgo|PREVIOUS_VISIT_AT|previousVisitAt" front/src front/scripts front/sw front/tests` → aucun résultat (8 lignes sur `main`).
- [x] `grep -n "isCorrect" front/src/lib/quiz.js` → aucun résultat ; `grep -n "prepareQuestion" front/src/lib/quiz.js` → 1 ligne (l'export).
- [x] `grep -nE "reset\(\)|lib/storage|evenements: \[\]|aventure: av, evenements" front/src/store/progress.js` → aucun résultat.
- [x] `grep -n "reset()" front/src/components/map/WorldMap.jsx front/src/pages/MapPage.jsx` → toujours 2 lignes (102 et 218).
- [x] `git diff main --stat` → seulement les 5 fichiers du ticket (et le ticket), uniquement des suppressions sauf les 2 lignes modifiées (`quiz.js:28`, `progress.js:66`).
- [x] `git diff main -- front/src/store/progress.js | grep -E "^[-+].*(VERSION|partialize|migrate)"` → aucun résultat (forme de la sauvegarde inchangée).
- [x] `npm test` vert depuis la racine (lint à 0 erreur : aucun import devenu inutilisé).

## Notes du développeur
- **Fichiers touchés** :
  - `front/src/lib/aventure.js` : suppression de `export const ETAPES = ['decouvrir', 'approfondir', 'epreuve']` (l. 27).
  - `front/src/lib/musique.js` : suppression de `export const ambianceActuelle = () => demandee` (l. 391) ; `demandee` conservée.
  - `front/src/lib/revision.js` : suppression de `export function isHandwritten(civId)` et de la ligne vide suivante (l. 37-40) ; import `chapterMeta` conservé.
  - `front/src/lib/quiz.js` : retrait de `isCorrect` de la ré-exportation (l. 28 → `export { prepareQuestion } from './questions'`).
  - `front/src/store/progress.js` : suppression de `timeAgo` et son commentaire (l. 364-376), `streakOf` et son commentaire (l. 342-357), l'action `reset()` (l. 294-297), l'écriture de `evenements` dans `avancer` (l. 66 → `set({ aventure: av })`, `return evenements` conservé), les champs `evenements` (l. 53) et `previousVisitAt` (l. 47) dans `initial()`, `PREVIOUS_VISIT_AT` et son commentaire (l. 40-42), et l'import `load` depuis `../lib/storage` (l. 23). `VERSION`, `partialize`, `migrate` et `merge` inchangés.
- **Commande lancée** : `npm test` (depuis la racine, code de sortie `0`, durée 2m59s) :
  - `npm run lint` (`eslint .`) : 0 erreur (21 avertissements préexistants `react/no-unescaped-entities` hors périmètre, aucun dans les 5 fichiers modifiés).
  - `npm run test:unit` (`node scripts/test-aventure.mjs`) : 73 tests réussis.
  - `npm run build` (`npm run data` + build Vite) : OK (`built in 32.07s`).
  - `playwright test` : 5 passed (`34.7s`).
- **Points d'attention** : les commandes `grep` et `git diff` des critères d'acceptation n'ont pas été lancées (hors commandes autorisées) ; à vérifier en relecture.

- **Chef de projet (04/12/2026)** : travail d'`agy` (`gemini-4-neon-high`) relu ligne à ligne ; critères relancés : greps 1, 2, 3, 6 → conformes ; grep 4 → 3 lignes (la 3e, `WorldMap.jsx:20`, est un commentaire déjà présent sur `main`, la spec ne l'avait pas comptée) ; numstat : suppressions seules sauf `quiz.js` (1/1) et `progress.js` (1 ajout : ligne `set({ aventure: av })`) ; `evenements` n'est plus lu nulle part dans le store (les célébrations le reçoivent en prop) ; `npm test` → code 0 (e2e 5/5). Cases cochées par le chef de projet.

## Notes du testeur
### Verdict du 2026-12-04 : VALIDÉ
- Tests : `npm test` (racine) → code 0 : lint 0 erreur (21 avertissements `react/no-unescaped-entities` préexistants), 73 tests unitaires OK, build OK, e2e 5/5.
- Critères : grep 1 (ETAPES, ambianceActuelle, isHandwritten, streakOf, timeAgo, PREVIOUS_VISIT_AT, previousVisitAt) ✅ (0 résultat) ; `isCorrect` absent de `quiz.js`, `prepareQuestion` 1 ligne ✅ ; grep `reset()|lib/storage|evenements: []|aventure: av, evenements` sur le store ✅ (0 résultat) ; `reset()` carte ✅ (WorldMap.jsx:102 et MapPage.jsx:218 intacts) ; numstat ✅ (suppressions seules sauf quiz.js 1/1 et progress.js 1 ajout `set({ aventure: av })`) ; aucun VERSION/partialize/migrate dans le diff ✅ ; `npm test` vert ✅.
- Critère 4 (3 lignes au lieu de 2) : confirmé sans conséquence, la 3e ligne `WorldMap.jsx:20` est un commentaire JSDoc (`ref → { zoomBy(f), reset(), focusCiv }`) déjà présent sur `main`, non modifié ; les 2 appels/définitions réels sont intacts.
- Sauvegarde du joueur : `VERSION = 5`, `partialize`, `migrate`, `merge` inchangés (absents du diff). `partialize` ne contenait ni `previousVisitAt` ni `evenements` (ni sur `main`, ni ici) : aucune donnée sauvegardée n'est touchée. `migrate` appelle toujours `initial()`, qui garde les 9 champs sauvegardés. Aucun composant, script ni test ne lit `useProgress(...).evenements`, `previousVisitAt` ni `reset` du store (les `.evenements` restants sont les résultats de `lib/progression`, `result.evenements` des célébrations, `periodes[].evenements` du contenu).
- Diff : conforme (5 fichiers de la liste + ticket ; aucun `.env`, aucun test touché).
- Relecture factuelle (contenu) : sans objet.
- Corrections demandées : aucune.
