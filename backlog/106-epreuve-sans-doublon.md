---
id: 106
titre: Épreuve sans doublon (un fait daté une seule fois, une seule question d'ordre)
statut: ready
executant: dev-moteur
ux: non
contenu: non
taille: M
phase: 1
fichiers: [front/src/lib/epreuve.js, front/scripts/test-aventure.mjs]
---
## Contexte
`composerEpreuve` (`front/src/lib/epreuve.js:48`) mélange questions rédigées et générées sans dédoublonner. Simulation de 6 420 Épreuves (30 par salle) : 11 % contiennent une question rédigée et une question générée sur le même fait daté (ex. `allemagne` : `hand-cristal` « pogrom de novembre 1938 » donne la réponse de `carte-nazisme-annee-1938`), 10 % contiennent deux « Remets dans l'ordre ». Voir `docs/ETAT_DES_LIEUX.md` §5.2.

Vérifié le 04/12/2026 (commit b64d7c6) :
- `composerEpreuve` (`front/src/lib/epreuve.js:48-67`) reçoit le réservoir complet (objets questions : `id`, `type`, `carte`, `prompt`, `options`, `answer`…), pas seulement des ids. Seul appelant dans l'app : `front/src/pages/SallePage.jsx:426` (Épreuve du tronc et mini-épreuve d'une annexe ; longueurs dans `EPREUVE`, `front/src/lib/aventure.js:29`). Les défis (`front/src/lib/defi.js`, `questionsDefi`), le quiz infini (`front/src/pages/EntrainementPage.jsx`) et « À revoir » (`front/src/pages/ARevoirPage.jsx`) **n'utilisent pas** cette fonction : hors périmètre (idée à créer si on veut la même règle).
- Ids des questions générées (`front/src/lib/questionsCartes.js:26-27, 110, 121, 136, 216`) : `carte-<carte>-annee-<y>`, `carte-<carte>-evenement-<y>`, `carte-<carte>-ordre`, `carte-<carte>-qui`, `carte-<carte>-annee` (sans année dans l'id : carte de bataille ou de guerre), `carte-<carte>-vainqueur`. Attention : l'id d'une carte peut contenir des tirets et `<y>` peut être négatif (`…-annee--814`). Rédigées : `hand-<id>`, champ `carte` = id ou liste d'ids (`cartesDe`, `questionsCartes.js:39`).
- Questions d'ordre : `type: 'order'` (rédigées ou générées `carte-<carte>-ordre`).
- Tests : `front/scripts/test-aventure.mjs` (fonction locale `test(nom, fn)`, l. 47-56), bloc « Épreuve » l. 433-456 (`HANDWRITTEN`, `composerEpreuve`, `reservoirSalle` et `ctxQ = contexteQuestions()` déjà là) : ajouter les nouveaux tests juste après l. 456, avant « ── Défis entre amis » (l. 458).
- Le chiffre de 11 % / 10 % vient d'une simulation jetable (aucun script dans le dépôt) : la mesure avant / après se fait avec la nouvelle propriété (ou un script jetable non commité).

## Spec
- Dans `composerEpreuve` (Épreuve et mini-épreuve ; défis, quiz infini et « À revoir » n'y passent pas, voir Contexte) :
  - **au plus une question d'ordre** par épreuve ;
  - **une seule question par fait daté** : une question générée `carte-<c>-annee-<y>` ou `carte-<c>-evenement-<y>` est écartée si une question rédigée **déjà choisie** est liée à la carte `<c>` et contient l'année `<y>` (formatée par `formatYear`, ou en chiffres) dans son énoncé ou sa bonne réponse ; et deux questions générées sur la même (carte, année) ne sont jamais ensemble.
  - **Décidé au cadrage du sprint 001 (04/12/2026)** : les questions générées `carte-<c>-annee` (sans année dans l'id : carte de bataille ou de guerre) suivent la même règle, avec l'année **lue sur la carte `<c>`** (celle que la question demande, voir `questionsCartes.js` vers l. 136) ; aucun parsing d'id pour elles.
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
