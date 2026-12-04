---
id: 106
titre: Épreuve sans doublon (un fait daté une seule fois, une seule question d'ordre)
statut: done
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
- [x] `npm test` → vert, avec les nouveaux tests (leur nombre est noté).
- [x] Le nouveau test « allemagne 1938 » échoue sur `main` (montré dans les notes) et passe sur la branche.
- [x] Avant / après sur les 214 salles × 30 tentatives : % d'épreuves avec doublon daté (11 % → 0 %), avec deux questions d'ordre (10 % → 0 %), longueur moyenne (inchangée), part de questions rédigées (≈ 70 %, écart noté).

## Notes du développeur
**Fichiers touchés** : `front/src/lib/epreuve.js`, `front/scripts/test-aventure.mjs` (+ ce ticket).

**Ce qui change** (`epreuve.js`) :
- nouvelles fonctions pures exportées : `faitDate(q)` (fait daté d'une question générée : `{ carte, annee }` ; année lue dans l'id pour `carte-<c>-annee-<y>` / `carte-<c>-evenement-<y>`, `<c>` pris dans le champ `carte` donc tirets et années négatives gérés ; pour `carte-<c>-annee` (bataille / guerre), l'année de la carte = la bonne réponse de la question, `formatYear(c.annee)`, retraduite en nombre avec contrôle aller-retour, aucun parsing d'id), `citeAnnee(q, y)` (énoncé + bonne réponse : `options[answer]` pour mcq/map, `items` pour order, rien de plus pour tf ; espaces des milliers retirés, recherche des chiffres de |y| hors d'un autre nombre : couvre la forme `formatYear` et la forme en chiffres), `incompatibles(a, b)` (deux questions d'ordre ; deux générées sur la même (carte, année) ; une générée datée et une rédigée liée à la même carte qui cite l'année) ;
- `composerEpreuve` : même ordre de priorité et mêmes tirages qu'avant (rattrapage, ≈ 70 % rédigées, générées, complément), mais chaque groupe est parcouru en sautant les questions incompatibles avec celles déjà choisies (la suivante du groupe les remplace). Les appels à `shuffle` sont identiques et dans le même ordre : sans conflit, l'épreuve est exactement la même qu'avant.
- Aucune valeur de jeu touchée (longueurs et rattrapage : `EPREUVE`, `PART_REDIGEE` inchangés).

**Tests ajoutés** (73 → 76, `front/scripts/test-aventure.mjs`, après le bloc « Épreuve ») :
1. `faitDate` / `citeAnnee` / `incompatibles` sur des cas unitaires (année négative, id de carte à tirets, bataille av. J.-C., « 9600 » = « 9 600 », « 19380 » ne cite pas 1938, un leurre ne compte pas) ;
2. « allemagne » : `hand-cristal` + `carte-nazisme-annee-1938`, `hand-pologne` + `carte-guerre-annee` (1939, cas décidé au cadrage), `hand-mur` + `carte-division-evenement-1989` : ratées ensemble → une seule revient et l'épreuve garde 12 questions ; 30 tentatives → jamais ensemble ;
3. propriété : 214 salles × 30 tentatives × niveaux [1] et [1, 2] (historique simulé : déjà posées cumulées, 30 % ratées), longueur `epreuveDe(P, id)` : reproductible, longueur exacte sans doublon d'id, ≤ 1 question d'ordre, 0 (carte, année) en double, aucune paire incompatible, les ratées reviennent (≥ min(rattrapage, ratées)), part de rédigées entre 65 et 75 %.
Durée de `test-aventure.mjs` : ≈ 1 s → ≈ 4 s (propriété sur 12 840 épreuves).

**Le test « allemagne 1938 » échoue sur `main`** : corps du test extrait du fichier de la branche et exécuté (script jetable du scratchpad) contre `git show main:front/src/lib/epreuve.js` :
```
--- main :
ÉCHEC épreuve sans doublon : allemagne, « Nuit de cristal » (1938) et Seconde Guerre mondiale (1939) jamais avec leur question générée
   hand-cristal + carte-nazisme-annee-1938
--- branche :
OK   épreuve sans doublon : allemagne, …
```
Sur `main`, sans historique, `hand-cristal` + `carte-nazisme-annee-1938` sont ensemble dans 6 tentatives sur 30 (8, 9, 12, 13, 22…), `hand-pologne` + `carte-guerre-annee` 6 sur 30, `hand-mur` + `carte-division-evenement-1989` 7 sur 30.

**Avant / après** (script jetable non commité, 214 salles × 30 tentatives = 6 420 épreuves, mêmes entrées, historique simulé : posées cumulées, 30 % ratées ; détection des doublons écrite dans le script, indépendante de l'implémentation) :

| Niveaux | | doublon daté | deux questions d'ordre | longueur moyenne | part rédigée |
|---|---|---|---|---|---|
| [1] (Découvrir) | `main` | 1 211 (18,9 %) | 625 (9,7 %) | 8,953 | 69,30 % |
| [1] | branche | **0** | **0** | 8,953 (aucune épreuve courte) | 69,56 % |
| [1, 2] | `main` | 909 (14,2 %) | 665 (10,4 %) | 8,953 | 68,52 % |
| [1, 2] | branche | **0** | **0** | 8,953 | 68,48 % |

Écart avec les 11 % du contexte : la détection est plus large que la simulation d'origine (elle inclut les cartes de bataille `carte-<c>-annee`, décidées au cadrage, et les années av. J.-C. écrites « 9600 av. J.-C. » dans une question rédigée, ex. `gobekli-tepe` : `hand-fin` « Vers 8000 av. J.-C. » et `carte-chronologie-annee--8000`). Deux questions d'ordre : ≈ 10 % comme annoncé.

**Comparaison avant / après sur les mêmes entrées** (12 840 épreuves, niveaux [1] et [1, 2]) : 9 594 identiques à l'octet près ; les 3 246 autres sont exactement celles où l'ancienne composition contenait une paire incompatible ; **0 épreuve différente sans conflit** (aucune différence non voulue).

**Commandes** :
- `node front/scripts/test-aventure.mjs` → `✅ Aventure : 76 tests réussis`.
- `npm test` (racine) → exit 0 : lint `0 errors, 21 warnings` (avertissements `react/no-unescaped-entities` déjà présents dans des `.jsx` non touchés), 76 tests unitaires, contenu et chapitres valides, build OK, `5 passed` en e2e. (Un premier lancement a échoué sur « Port 4173 is already in use » : serveur de prévisualisation d'un lancement précédent encore en train de se fermer ; relancé, vert, deux fois.)
- Reprise après la limite d'usage (04/12, 16 h), sur le commit 0d6d6d0 : `npm test` relancé deux fois. 1er lancement → exit 1 : e2e « premier lancement : bienvenue, fil rouge, 3 questions… » en `Test timeout of 30000ms exceeded` (4 autres verts, mais en 20 à 36 s au lieu de 2 à 5 s ; charge de la machine `load averages: 42.89` mesurée juste après). Cet écran (`BienvenuePage.jsx`) n'appelle pas `composerEpreuve` : lenteur de la machine, pas un bogue du ticket. 2e lancement → exit 0 : lint `0 errors, 21 warnings`, `76 tests réussis`, build OK, `5 passed (32.5s)`.

**Points d'attention** :
- Règle symétrique : au rattrapage, si une générée datée ratée est tirée avant la rédigée ratée sur le même fait, c'est la rédigée qui attend (une seule des deux revient). Hors rattrapage, les rédigées étant choisies avant les générées, c'est toujours la générée qui est écartée, comme dans la spec.
- Les questions ratées non reprises au rattrapage peuvent toujours revenir en fin de groupe (comportement existant) : le test vérifie « au moins » min(rattrapage, ratées).
- `CLAUDE.md` annonce 73 tests unitaires : il y en a maintenant 76 (fichier hors périmètre, à mettre à jour par le chef de projet).
- Défis, quiz infini et « À revoir » non concernés (hors périmètre, cf. Contexte).

## Notes du testeur

### Verdict du 2026-12-04 : VALIDÉ
- Tests : `npm test` (racine, branche `ticket/106`) → 3 lancements : (1) et (2) exit 1 uniquement sur des timeouts e2e de 30 s (écrans Bienvenue, Salle, Atlas, qui n'appellent pas `composerEpreuve`), machine surchargée (load average 25 à 43, émulateur Android qemu + Chrome) ; (3) exit 0 : lint `0 errors, 21 warnings` (déjà présents), `76 tests réussis`, contenu et chapitres valides, build OK, `5 passed (39.0s)`. `npm run data` → 0 erreur, 0 alerte (214 chapitres, 3672 questions).
- Critères : `npm test` vert avec les nouveaux tests (73 → 76) ✅ (exit 0 au 3e lancement). Test « allemagne 1938 » échoue sur `main` ✅ (contre-vérifié avec copie jetable de `main:front/src/lib/epreuve.js` : cristal+carte-nazisme 6/30 ensemble, pologne+guerre 6/30, mur+division 7/30 ; branche : 0/30 partout ; rattrapage des deux ratées : 2 questions revenaient sur `main`, 1 sur la branche, longueur 12) ✅. Avant / après 214 × 30 × niveaux [1] et [1, 2] ✅ (0 doublon daté, 0 double question d'ordre, longueur moyenne 8,953 identique, part rédigée 68,5 à 69,6 %).
- Diff : conforme (fichiers `epreuve.js`, `test-aventure.mjs`, ticket ; aucune valeur de jeu touchée : `EPREUVE`, `PART_REDIGEE` = 0,7, rattrapage inchangés ; conforme à `docs/REGLES_DU_JEU.md` l. 14 ; aucun test supprimé ni affaibli ; fonction pure, mêmes appels à `shuffle` dans le même ordre).
- Contre-vérifications : reproductibilité (même graine, mêmes ids) ✅ asserté dans le test et recontrôlé ; sur 12 840 épreuves, 9 476 identiques à `main`, 3 364 différentes toutes avec une paire incompatible dans l'ancienne composition, **0 différence sans conflit**, longueurs identiques à `main` dans les 12 840 cas.
- Rattrapage : une rédigée ratée écartée parce que la générée ratée sur le même fait est tirée avant elle n'est **pas une entorse** : un seul des deux doublons peut revenir, une question ratée sur ce fait revient bien en priorité (et le fait est redemandé), et le test vérifie que l'épreuve garde 12 questions. Seule nuance pédagogique (la forme rédigée n'est pas toujours celle qui revient), sans effet sur la règle « les ratées restent prioritaires ».
- `citeAnnee` : faux positifs par année courte examinés sur les 307 paires générée/rédigée jugées incompatibles dans les 214 salles : les 66 paires à année < 1000 (dont 27, 51, 53, 69, 73, 90…) sont toutes de vrais doublons ; « 30 000 » devient « 30000 » (espaces des milliers retirés) et ne cite pas « 30 » ; « 19380 » ne cite pas 1938. Un faux positif ne coûterait de toute façon qu'une question remplacée par la suivante. Impact négligeable.
- Relecture factuelle (contenu) : sans objet (ticket de logique, aucun contenu).
- Corrections demandées : aucune. Rappel hors périmètre : `CLAUDE.md` annonce encore 73 tests unitaires (il y en a 76), à mettre à jour par le chef de projet.
