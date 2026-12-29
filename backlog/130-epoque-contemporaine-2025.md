---
id: 130
titre: Fin de l'époque contemporaine à 2025 (données et générateur du quiz express)
statut: en-cours
executant: dev-moteur
complexite: standard
ux: oui
contenu: non
taille: S
phase: 1
fichiers: [front/content/epochs.json, front/scripts/lib/express.mjs]
---
## Contexte
Préalable au 110 (repéré par le 128, sprint 010, 29/12/2026) : `front/content/epochs.json` arrête l'époque contemporaine en 2020 ; `front/scripts/lib/express.mjs` (l. 16, `LAST_YEAR = 2020`) écarte les leurres de date après 2020. `AUJOURD_HUI` vaut déjà 2025 dans `front/src/lib/questionsCartes.js`. À vérifier au cadrage : la frise (largeur et graduations), le curseur de la carte (dernière carte : 2010), la recherche, et les textes qui affichent « 2020 ».
**Vérifié au cadrage du sprint 011 (29/12/2026)**, essai dans une copie du projet : seules ces deux valeurs sont à changer. La frise, le ruban et la page de l'époque lisent `epoch.end` ; le bouton « carte » de la page de l'époque ouvre toujours 1900. 29 fiches liées ont des leurres de quiz express différents (tirages au hasard), aucun `id` de question et aucune bonne réponse ne change ; 101 tests unitaires et 6 e2e verts. Tant que les lots du 110 ne sont pas finis, les fiches encore à 2020 s'arrêtent un peu avant le bord de la frise : normal.

## Spec
- `front/content/epochs.json`, époque `contemporaine` : `"end": 2020` → `"end": 2025`.
- `front/scripts/lib/express.mjs`, ligne 16 : `LAST_YEAR = 2020` → `LAST_YEAR = 2025`, commentaire gardé.
- Hors périmètre : les fiches (110), `questionsCartes.js` (déjà à 2025), les fichiers générés (ignorés par git ou régénérés par la commande).

## Critères d'acceptation
- [ ] `grep -n '"end": 2020' front/content/epochs.json` → rien ; `grep -n "LAST_YEAR = 2025" front/scripts/lib/express.mjs` → 1 ligne.
- [ ] `npm run data` → 0 erreur, 0 alerte.
- [ ] Quiz express comparés à ceux de `main` : mêmes `id` de questions, mêmes bonnes réponses, aucune date après 2025.
- [ ] La page de l'époque contemporaine et la frise affichent 2025 (testeur UX).
- [ ] `npm test` vert.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `front/content/epochs.json`
- [ ] Étape 2 : `front/scripts/lib/express.mjs`
- [ ] Étape 3 : Notes du développeur, `npm run data`, `npm test`, statut `review`. Seules ces commandes et `npm run lint` sont autorisées, telles quelles ; toute autre (`node`, `grep`, `git`…) arrête le relais. Laisser décochés les critères 1, 3 et 4 : le chef de projet et les testeurs les vérifient.

## Notes du développeur
## Notes du testeur
