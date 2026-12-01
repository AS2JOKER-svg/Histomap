---
id: 106
titre: Épreuve sans doublon (un fait daté une seule fois, une seule question d'ordre)
statut: idee
executant: dev-moteur
ux: non
contenu: non
taille: M
phase: 1
fichiers: [front/src/lib/epreuve.js, front/scripts/test-aventure.mjs]
---
## Contexte
`composerEpreuve` (`front/src/lib/epreuve.js:48`) mélange questions rédigées et générées sans dédoublonner. Simulation de 6 420 Épreuves (30 par salle) : 11 % contiennent une question rédigée et une question générée sur le même fait daté (ex. `allemagne` : `hand-cristal` « pogrom de novembre 1938 » donne la réponse de `carte-nazisme-annee-1938`), 10 % contiennent deux « Remets dans l'ordre ». Voir `docs/ETAT_DES_LIEUX.md` §5.2.

## Spec
- Dans la composition (Épreuve, mini-épreuve, et par cohérence défis / quiz infini / « À revoir » s'ils passent par la même fonction) :
  - **au plus une question d'ordre** par épreuve ;
  - **une seule question par fait daté** : une question générée `carte-<c>-annee-<y>` ou `carte-<c>-evenement-<y>` est écartée si une question rédigée **déjà choisie** est liée à la carte `<c>` et contient l'année `<y>` (formatée par `formatYear`, ou en chiffres) dans son énoncé ou sa bonne réponse ; et deux questions générées sur la même (carte, année) ne sont jamais ensemble.
- La longueur de l'épreuve reste 12 (8 pour une annexe) tant que le réservoir le permet ; les questions ratées qui reviennent (rattrapage) restent prioritaires.
- Fonction pure, résultat reproductible (même graine → mêmes questions).
- Tests : un test qui échoue avec l'ancienne composition et passe avec la nouvelle (cas `allemagne` 1938) ; une propriété sur les 214 salles × 30 tentatives : 0 épreuve avec deux questions d'ordre, 0 doublon (carte, année), longueur respectée.
- Hors périmètre : réécrire des questions.

## Critères d'acceptation
- [ ] `npm test` → vert, avec les nouveaux tests (leur nombre est noté).
- [ ] Le nouveau test « allemagne 1938 » échoue sur `main` (montré dans les notes) et passe sur la branche.
- [ ] Avant / après sur les 214 salles × 30 tentatives : % d'épreuves avec doublon daté (11 % → 0 %), avec deux questions d'ordre (10 % → 0 %), longueur moyenne (inchangée), part de questions rédigées (≈ 70 %, écart noté).

## Notes du développeur

## Notes du testeur
