---
id: 021
titre: Découper les tests unitaires par domaine (`node --test`, en parallèle, ciblables)
statut: idee
executant: dev-moteur
complexite: haute
ux: non
contenu: non
taille: M
phase: 0
fichiers: [front/scripts/test-aventure.mjs, front/tests/unit/, front/package.json, front/scripts/lib/test-cible.mjs]
---
## Contexte
Sprint 002 (14/12/2026), proposition 4 sur les tests : `front/scripts/test-aventure.mjs` (1 194 lignes, 76 tests, ≈ 6 s) est un seul fichier séquentiel, arrêté au premier échec. Découpé par domaine (épreuve, XP et rangs, progression et migrations, défis, questions éclair, carte du parcours, profil, rappels, validateur, test-cible…) avec le lanceur intégré `node --test` (Node 24, sans dépendance), les fichiers tournent en parallèle, tous les échecs sont listés, et `npm run test:cible` (ticket 020) peut ne lancer que le domaine touché.
À faire après : 020.

À retirer au passage (remarque du testeur sur le 023, 29/12/2026) : le garde-fou « biais : totaux sur tous les chapitres », redondant avec `validate-revision.mjs`, qui bloque déjà toute `reponseDansEnonce`.

## Spec (à compléter au cadrage)
- Aucun test perdu ni affaibli : même nombre de tests avant / après, mêmes assertions ; `validate` et `test:unit` lancent l'ensemble.
- `choisirVerifications` (020) : `front/src/lib/<module>.js` → le fichier de test du domaine.
- Budget de la règle 5 (`CLAUDE.md`) : tests unitaires sous 15 s.

## Critères d'acceptation

## Notes du développeur

## Notes du testeur
