---
id: 008
titre: Supprimer le CSS mort (.confetti, .hm-reflet)
statut: done
executant: agy
ux: non
contenu: non
taille: S
phase: 0
fichiers: [front/src/index.css]
---
## Contexte
Modèle : `gemini-4-neon-high` (repli : `dev-front`).

Issu du ticket 004 (sprint 000, 01/12/2026), ligne B du §10 de `docs/audit/code-mort.md` (§7). Revérifié le 04/12/2026 (commit b64d7c6) : `grep -rn "confetti\|hm-reflet\|reflet" front/src front/scripts front/sw front/tests front/index.html front/tailwind.config.js` ne trouve que `front/src/index.css` (aucune classe construite dynamiquement : `grep -rn '\`hm-\|hm-\${' front/src` → rien). Aucun rendu ne change : pas de testeur UX.

Note pour l'exécutant : `agy` ne peut lancer que les commandes de `.agents/agy-settings.json` ; les `grep` de vérification sont relancés par le chef de projet.

## Spec
Dans `front/src/index.css` (318 lignes), supprimer **de bas en haut** (numéros du commit b64d7c6 ; vérifier le texte avant de supprimer), sans rien reformater d'autre :
1. l. 250-251, supprimer les deux lignes :
   ```css
   @keyframes hm-reflet { 0%, 55% { transform: translateX(-180%) rotate(25deg); } 100% { transform: translateX(260%) rotate(25deg); } }
   .hm-reflet { animation: hm-reflet 3.2s ease-in-out infinite; }
   ```
2. l. 239, dans le commentaire d'en-tête des célébrations : `particules, rayons, reflet, halo du combo.` → `particules, rayons, halo du combo.` (le reste de la ligne et du bloc inchangé).
3. l. 210-219, supprimer le bloc des confettis et la ligne vide qui le suit :
   ```css
   /* Confettis (quiz validé) */
   @keyframes confetti-fall {
     0%   { transform: translateY(-20px) rotate(0deg); opacity: 1; }
     100% { transform: translateY(105vh) rotate(540deg); opacity: .9; }
   }
   .confetti {
     position: absolute; top: 0; width: 8px; height: 14px; border-radius: 2px;
     animation: confetti-fall 2s cubic-bezier(.2,.6,.4,1) forwards;
   }

   ```
   Après suppression, `.bar-pulse { … }` est suivi d'une ligne vide puis de `@layer utilities {`.

Hors périmètre : toute autre règle CSS (`.hm-particule`, `.hm-rayons`, `.hm-pulse-or`, `.hm-flare` sont utilisées), tout autre fichier.

## Critères d'acceptation
- [x] `grep -n "confetti\|hm-reflet\|reflet" front/src/index.css` → aucun résultat.
- [x] `grep -c "hm-particule\|hm-rayons\|hm-pulse-or\|hm-flare\|bar-pulse" front/src/index.css` → 8 (inchangé par rapport à `main`).
- [x] `git diff main --stat` → seulement `front/src/index.css` (et le ticket) ; 12 lignes supprimées, 1 modifiée (`git diff main --numstat -- front/src/index.css` → `1	13`).
- [x] Après `npm run build` : `grep -l "confetti\|hm-reflet" front/dist/assets/*.css` → aucun fichier.
- [x] `npm test` vert depuis la racine.

## Notes du développeur
- **Fichiers touchés** :
  - `front/src/index.css` (+1 / -13 lignes, de 318 à 306 lignes) : suppression de `@keyframes hm-reflet` et `.hm-reflet`, retrait de `reflet, ` dans le commentaire d'en-tête des célébrations, suppression du bloc `/* Confettis (quiz validé) */` (`@keyframes confetti-fall`, `.confetti`) et de la ligne vide qui le suivait.
  - `backlog/008-css-mort.md` (statut passé à `review` et notes renseignées).
- **Commandes lancées** :
  - `npm test` (depuis la racine) → **exit 0** (durée : 1m28s) :
    - `npm run lint` (`eslint .`) : 0 erreur, 21 avertissements préexistants (`react/no-unescaped-entities`).
    - `npm run test:unit` (`node scripts/test-aventure.mjs`) : 73 tests réussis.
    - `npm run build` (`npm run data` + build Vite) : données générées et validées, build réussi en 17.35s.
    - `playwright test` : 5 passed (45.3s).
- **Points d'attention** :
  - Les commandes `grep` et `git diff` des critères d'acceptation ne sont pas autorisées dans l'environnement `agy` et restent à exécuter par le chef de projet.
  - Vérification par relecture de `front/src/index.css` : plus aucune occurrence de `confetti`, `hm-reflet` ou `reflet` ; les 8 lignes contenant `hm-particule`, `hm-rayons`, `hm-pulse-or`, `hm-flare` ou `bar-pulse` sont intactes ; `.bar-pulse` est suivi d'une ligne vide puis de `@layer utilities {`.

- **Chef de projet (04/12/2026)** : travail d'`agy` (`gemini-4-neon-high`) ; critères relancés : grep confetti/reflet → 0 résultat ; grep des classes gardées → 8 ; `git diff main --numstat -- front/src/index.css` → `1 13` ; `front/dist/assets/*.css` sans confetti ni hm-reflet ; `npm test` → code 0 (e2e 5/5). Cases cochées par le chef de projet.

## Notes du testeur

### Verdict du 2026-12-04 : VALIDÉ
- Tests : `npm test` (racine) → exit 0 : lint 0 erreur (21 avertissements préexistants), 73 tests unitaires réussis, build OK, e2e 5 passed. `npm run data` couvert par le build (sans erreur).
- Critères : grep confetti/hm-reflet/reflet dans `front/src/index.css` → aucun résultat ✅ ; grep des classes gardées → 8 ✅ ; `git diff main --numstat -- front/src/index.css` → `1 13` ✅ ; `grep -l "confetti\|hm-reflet" front/dist/assets/*.css` → aucun fichier ✅ ; `npm test` vert ✅.
- Diff : conforme (seulement `front/src/index.css` et le ticket ; suppressions = bloc confetti, keyframes/classe hm-reflet, mot « reflet » du commentaire ; `.bar-pulse` suivi d'une ligne vide puis `@layer utilities {`).
- Contre-vérification : `grep -rn "confetti|hm-reflet|reflet"` sur `front/src` (hors `data/`), `front/sw`, `front/index.html`, `front/scripts`, `front/tests`, `tailwind.config.js` → aucun usage (seule occurrence : « reflet de la lune » dans la fiche générée li-bai.json, sans rapport) ; aucune classe `hm-` construite dynamiquement ; les 4 classes `hm-` encore utilisées en JS (particule, rayons, pulse-or, flare) sont conservées.
- Relecture factuelle (contenu) : sans objet.
- Corrections demandées : aucune.
