---
id: 008
titre: Supprimer le CSS mort (.confetti, .hm-reflet)
statut: ready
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
- [ ] `grep -n "confetti\|hm-reflet\|reflet" front/src/index.css` → aucun résultat.
- [ ] `grep -c "hm-particule\|hm-rayons\|hm-pulse-or\|hm-flare\|bar-pulse" front/src/index.css` → 8 (inchangé par rapport à `main`).
- [ ] `git diff main --stat` → seulement `front/src/index.css` (et le ticket) ; 12 lignes supprimées, 1 modifiée (`git diff main --numstat -- front/src/index.css` → `1	13`).
- [ ] Après `npm run build` : `grep -l "confetti\|hm-reflet" front/dist/assets/*.css` → aucun fichier.
- [ ] `npm test` vert depuis la racine.

## Notes du développeur

## Notes du testeur
