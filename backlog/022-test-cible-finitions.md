---
id: 022
titre: test:cible — finitions (contenu compilé une fois en « unit + contenu », référence --base vérifiée)
statut: idee
executant: dev-moteur
complexite: standard
ux: non
contenu: non
taille: S
phase: 0
fichiers: [front/scripts/lib/test-cible.mjs, front/scripts/test-cible.mjs, front/scripts/test-aventure.mjs]
---
## Contexte
Remarques non bloquantes du chef de projet et du testeur sur le ticket 020 (sprint 002, 14/12/2026) :
1. Niveau `unit+contenu` : `choisirVerifications` rend `npm run lint`, `npm run test:unit`, `npm run data`. Or `data` lance déjà `validate`, qui contient `test-aventure.mjs` : les tests unitaires tournent deux fois et le contenu est compilé deux fois (`pretest:unit`, puis `data`). `npm run lint` + `npm run data` suffit.
2. `test-cible.mjs` ne vérifie pas que la référence de `--base` existe avant d'appeler git ; l'erreur git s'affiche avec le code 1 (propre, mais message peu clair).

## Spec (à compléter au cadrage)
- 1 : union `unit` + `contenu` → `['npm run lint', 'npm run data']` ; adapter le test existant (« union sans doublon »), qui protège alors la nouvelle règle.
- 2 : `git rev-parse --verify <base>` avant les `git diff` ; message « référence introuvable : <base> », code 1.

## Critères d'acceptation

## Notes du développeur

## Notes du testeur
