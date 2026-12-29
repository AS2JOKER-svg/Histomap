---
id: 130
titre: Fin de l'époque contemporaine à 2025 (données et générateur du quiz express)
statut: idee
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
## Spec (à compléter au cadrage)
## Critères d'acceptation
## Journal de relais
## Notes du développeur
## Notes du testeur
