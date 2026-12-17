---
id: 026
titre: Guide d'édition — la bienvenue a 2 cartes et 2 questions (ligne 364)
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
## Spec
Ligne 364, remplacer « (bienvenue, fil rouge, 3 questions) » par « (bienvenue, fil rouge, 2 cartes, 2 questions) ». Rien d'autre.
## Critères d'acceptation
- [ ] `grep -c "bienvenue, fil rouge, 2 cartes, 2 questions" front/GUIDE_EDITION.md` → 1 ; `grep -c "fil rouge, 3 questions" front/GUIDE_EDITION.md` → 0.
- [ ] `git diff main --stat` → 1 ligne changée dans le guide (et le ticket).
## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `front/GUIDE_EDITION.md` l. 364, notes, statut `review`
## Notes du développeur

## Notes du testeur
