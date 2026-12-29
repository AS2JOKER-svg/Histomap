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

**Mise à jour du 29/12/2026 (128, sprint 010)** : règles écrites dans `front/GUIDE_EDITION.md`, « Époque contemporaine : jusqu'en 2025 ». Lots (points à surveiller : notes du 128) :
- **fait (sprint 011)** — 110a (5, lot calme, pour essayer les règles) : `australie`, `indonesie`, `singapour`, `thailande`, `viet-nam` ;
- **fait (sprint 011)** — 110b (8) : `allemagne`, `espagne-contemp`, `france-contemp`, `italie-contemp`, `pays-nordiques`, `pologne-contemp`, `royaume-uni`, `union-europeenne` ;
- 110c (7) : `argentine`, `bresil`, `canada`, `cuba`, `etats-unis`, `haiti`, `mexique` ;
- 110d (8) : `afrique-sud`, `algerie`, `arabie-saoudite`, `egypte-contemp`, `grece-moderne`, `kenya`, `nigeria`, `turquie` ;
- 110e (5) : `chine-contemp`, `coree-contemp`, `inde-contemp`, `japon`, `pakistan-bangladesh` ; y ajouter `front/content/events/bombardements-d-hiroshima-et-nagasaki.json` (« Le Japon capitule le 15 août » → annonce de la capitulation le 15 août, signature le 2 septembre ; remarque du testeur sur le 129) ;
- 110f (6, les plus sensibles) : `ethiopie-contemp`, `iran`, `israel-palestine`, `rd-congo`, `russie`, `ukraine`. À trancher avec l'utilisateur au cadrage : le mot « génocide » à propos de Gaza.

**Règle pour tous les lots (utilisateur, 29/12/2026)** : une carte de plus seulement pour un fait marquant, en `tier: 1` dans une annexe, en `tier: 2` dans une salle du tronc (`front/content/parcours.json`). Une source par fait postérieur à 2020 dans la fiche, notes des dirigeants comprises. Voir aussi le 132 (cartes ajoutées après coup).

Avant le premier lot, ticket technique 130 (`dev-moteur`, S) : fin de l'époque contemporaine à 2025 (`front/content/epochs.json`) et `LAST_YEAR` (`front/scripts/lib/express.mjs`).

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
