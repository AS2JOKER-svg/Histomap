---
id: 110
titre: Fiches contemporaines étendues de 2020 à 2025
statut: idee
executant: redacteur
ux: non
contenu: oui
taille: L
phase: 1
fichiers: [à préciser au cadrage : front/content/civs/<fiches contemporaines>.json, front/src/data/revision/<mêmes ids>.js, front/content/events/*.json éventuels]
---
## Contexte
Les fiches contemporaines s'arrêtent en 2020 (`"period": "… à 2020"` : `france-contemp`, `etats-unis`, `israel-palestine`, `ukraine`…) sans que l'app le dise ; `israel-palestine` s'arrête en 2014 dans les cartes, `ukraine` évoque 2022 « après la période couverte » (`docs/ETAT_DES_LIEUX.md` §5.10). Décision du 01/12/2026 : étendre jusqu'à 2025. À faire après : règles de l'historien dans `front/GUIDE_EDITION.md` (borne 2025, traitement des conflits en cours et des chiffres de victimes encore débattus, sources acceptées pour l'actualité récente).

## Spec
- Lister les fiches contemporaines concernées (époque contemporaine dont `end` = 2020) au cadrage ; découper en lots de 5 à 8 fiches (110a, 110b…), les plus sensibles à part (Israël-Palestine, Ukraine, Russie).
- Par fiche : `end` / `period` à 2025, dates clés, guerres et textes complétés jusqu'à 2025 ; chapitre : cartes mises à jour ou ajoutées (même `id` pour une carte existante prolongée), questions nouvelles sur ces cartes ; ton strictement factuel, chiffres attribués et prudents (« selon l'ONU », « selon les autorités de… »).
- Cartes historiques : la carte la plus récente disponible reste celle des données ; ne rien inventer sur les territoires.
- Hors périmètre : événements postérieurs à 2025.

## Critères d'acceptation
- [ ] `npm run data` → 0 erreur, 0 alerte ; `npm run links` sur les sources ajoutées.
- [ ] Aucune fiche contemporaine du lot ne contient « après la période couverte » ni ne s'arrête avant 2025 sans le dire.
- [ ] Relecture factuelle séparée du testeur (Opus), avec une attention particulière à la neutralité : 0 erreur, 0 formulation partisane.

## Notes du développeur

## Notes du testeur
