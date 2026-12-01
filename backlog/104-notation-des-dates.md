---
id: 104
titre: Une seule notation des dates (périodes des fiches, Préhistoire en « il y a »)
statut: idee
executant: redacteur
ux: oui
contenu: oui
taille: L
phase: 1
fichiers: [à préciser au cadrage : front/content/civs/*.json (champ period), front/src/data/revision/<chapitres de la Préhistoire>.js, front/scripts/validate-content.mjs]
---
## Contexte
Le champ libre `period` des fiches (« -814 à -146 ») est affiché tel quel (`front/src/pages/CivilizationPage.jsx:101`, `front/src/components/timeline/CivPreview.jsx:92`) alors que les cartes et les questions écrivent « 814 av. J.-C. ». En Préhistoire, une carte de dates affiche « 7 000 000 av. J.-C. » et la carte voisine « vers 7 millions d'années » (`hominides-est`). Voir `docs/ETAT_DES_LIEUX.md` §5.6.

## Spec
**À trancher au cadrage, avec l'historien** : la règle de notation (proposition : « 814 – 146 av. J.-C. », « 27 av. J.-C. – 476 », « vers 1450 – 1532 » ; Préhistoire et dates de plus de 10 000 ans en « il y a … » : « il y a 7 millions d'années », « il y a 300 000 ans »). Une fois la règle écrite dans `front/GUIDE_EDITION.md` par l'historien :
- **104a (dev-moteur, S)** : alerte du validateur si un `period` contient un nombre négatif ou ne suit pas la règle ; affichage des années des cartes de dates de la Préhistoire en « il y a » si la règle le prévoit (dans `formatYear` ou par un champ, à décider) ; tests.
- **104b (redacteur, L)** : réécrire les 214 `period` et les textes de la Préhistoire concernés ; aucun `id` modifié ; les questions dont la réponse est une date gardent leur `id`.
- Hors périmètre : les années des questions générées (elles suivent `formatYear`).

## Critères d'acceptation
- [ ] `npm run data` → 0 erreur, 0 alerte, avec la nouvelle règle active.
- [ ] `grep -l '"period": "-' front/content/civs/*.json` → aucun résultat.
- [ ] Fiche Carthage et paquet Découvrir de `hominides-est` vérifiés à l'écran (captures dans les notes).
- [ ] Relecture factuelle du testeur (Opus) : aucune date changée par erreur (comparaison `start`/`end` ↔ `period` par script).

## Notes du développeur

## Notes du testeur
