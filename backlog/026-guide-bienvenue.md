---
id: 026
titre: Guide d'édition — la bienvenue (ligne 364) et la règle des listes du lien de reprise
statut: ready
executant: redacteur
complexite: standard
ux: non
contenu: non
taille: S
phase: 1
fichiers: [front/GUIDE_EDITION.md]
---
## Contexte
Depuis le ticket 102, le premier lancement montre 2 cartes puis 2 questions ; `front/GUIDE_EDITION.md:364` dit encore « 3 questions ». Modification du guide autorisée par l'utilisateur au cadrage du sprint 003 (17/12/2026), texte exact ci-dessous.
Depuis le ticket 601, le lien de reprise contient la **position** de chaque salle et de chaque titre dans deux listes en ajout seul (`front/src/lib/ordreReprise.js`). Rien ne le dit dans le guide. L'utilisateur a accepté le texte du point 2 le 17/12/2026.
## Spec
1. Ligne 364, remplacer « (bienvenue, fil rouge, 3 questions) » par « (bienvenue, fil rouge, 2 cartes, 2 questions) ».
2. Section « Le parcours de l'Aventure », juste après la ligne 305 (« **Ajouter une civilisation** = aussi l'ajouter ici… »), ajouter la puce : « - **Lien de reprise** : une nouvelle salle ou un nouveau titre s'ajoute à la fin de `ORDRE_REPRISE` ou `TITRES_REPRISE` (`src/lib/ordreReprise.js`), jamais au milieu. »

Rien d'autre.
## Critères d'acceptation
- [ ] `grep -c "bienvenue, fil rouge, 2 cartes, 2 questions" front/GUIDE_EDITION.md` → 1 ; `grep -c "fil rouge, 3 questions" front/GUIDE_EDITION.md` → 0.
- [ ] `grep -c "jamais au milieu" front/GUIDE_EDITION.md` → 1, dans la section « Le parcours de l'Aventure ».
- [ ] `git diff main --stat` → le guide (1 ligne changée, 1 ajoutée) et le ticket, rien d'autre.
## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `front/GUIDE_EDITION.md` l. 364 et puce après la l. 305
- [ ] Étape 2 : Notes du développeur, statut `review`
## Notes du développeur

## Notes du testeur
