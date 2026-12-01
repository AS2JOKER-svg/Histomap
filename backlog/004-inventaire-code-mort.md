---
id: 004
titre: Inventaire du code mort (rapport seulement)
statut: ready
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
- [ ] `docs/audit/code-mort.md` existe, avec une section par catégorie et une preuve par élément.
- [ ] Chaque élément « à supprimer » a été vérifié par un `grep` sur `front/` (sortie citée).
- [ ] `git diff main --name-only` = `docs/audit/code-mort.md` (et le ticket).
- [ ] `npm test` → vert (rien n'a changé dans le code).

## Notes du développeur

## Notes du testeur
