---
id: 109
titre: Au moins une question « pourquoi » par salle (cause, conséquence, rôle)
statut: idee
executant: redacteur
ux: non
contenu: oui
taille: L
phase: 1
fichiers: [front/src/data/revision/<chapitres du lot>.js]
---
## Contexte
≈ 1 % des questions rédigées portent sur une cause, une conséquence ou un rôle (33 « pourquoi » sur 3 672) : le quiz vérifie des détails plutôt que la compréhension (`docs/ETAT_DES_LIEUX.md` §5.3). Les cartes contiennent souvent la cause (« Cette querelle de succession mène à la guerre de Cent Ans »). À faire après : 108 de la même époque (même découpage 109a à 109e, ou fusionné avec 108 au cadrage).

Antiquité : fait dans les lots 108b1 à 108b5 (sprint 006). Restent la Préhistoire, le Moyen Âge, les Temps modernes et le Contemporain.

## Spec
- Pour chaque salle qui n'en a pas : 1 question (tronc : 2) de cause, de conséquence ou de rôle, dont la réponse se lit sur une carte de **Découvrir** (champ `carte`), au format des questions existantes (QCM à 4 choix, leurres plausibles qui sont de vraies causes **d'autre chose** ou des causes inexactes mais crédibles).
- Nouveaux `id` uniques ; énoncé qui ne donne la réponse d'aucune autre question du chapitre.
- Hors périmètre : nouveaux types de questions (phase 2).

## Critères d'acceptation
- [ ] Rapport 107 : % « pourquoi » de l'époque avant → après (cible : 1 par annexe, 2 par salle du tronc), dans les notes.
- [ ] `npm run data` → 0 erreur, 0 alerte ; `npm run eclairs` et `npm run questions-cartes` sans régression (comparaison avant / après dans les notes).
- [ ] Relecture factuelle séparée du testeur (Opus) : 0 erreur.

## Notes du développeur

## Notes du testeur
