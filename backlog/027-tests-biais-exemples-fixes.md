---
id: 027
titre: Tests des biais — exemples écrits dans le test, garde-fou qui ne bloque plus une baisse
statut: done
executant: dev-moteur
complexite: standard
ux: non
contenu: non
taille: S
phase: 0
fichiers: [front/scripts/test-aventure.mjs]
---
## Contexte
Les tests « biais » de `front/scripts/test-aventure.mjs` (l. 1695 à 1791) s'appuient sur de vraies questions du jeu, choisies parce qu'elles ont un défaut : `tui-tonga/pays` (réponse dans l'énoncé), `avars/tributs` (leurre « Rien »), `rapa-nui/moai` (« Des extraterrestres »), `carthage/fondateurs`. Corriger ces questions (tickets 108c1 et 108c6) casserait les tests. Le garde-fou exige exactement 24 `reponseDansEnonce` : chaque amélioration le casse aussi (déjà vécu aux 108b3 et 108b4).

## Spec
- Dans les tests « biais : longueur… », « biais : leurres suspects… » et « biais : questions « pourquoi »… », remplacer chaque `questionRedigee(…)` par un objet question écrit dans le test, copie exacte de la question actuelle (énoncé, options, réponse). Mêmes vérifications, même nombre d'assertions. Le vrai / faux pris dans `HANDWRITTEN.carthage` devient aussi un objet fixe.
- Retirer `questionRedigee` si plus rien ne l'utilise.
- Garde-fou `reponseDansEnonce` : `total <= 24` au lieu de l'égalité, avec un message qui donne le total ; commentaire : le plafond ne fait que baisser.
- Hors périmètre : `scripts/lib/biais.mjs`, les chapitres, les autres tests.

## Critères d'acceptation
- [x] `grep -c "questionRedigee" front/scripts/test-aventure.mjs` → 0.
- [x] Nombre d'assertions des quatre tests « biais » inchangé (compte avant / après dans les notes) ; 98 tests unitaires.
- [x] Preuve que les tests protègent encore : dans une copie de travail non commitée, neutraliser tour à tour `plusLongue`, `reponseDansEnonce`, `leurreSuspect` et `pourquoi` dans `biais.mjs` fait échouer au moins un test (résultats dans les notes, fichier rétabli).
- [x] `npm test` vert ; seul `front/scripts/test-aventure.mjs` change (hors ticket).

## Journal de relais
Dernier moteur : agy-neon | Heure : 11:35 | En cours : terminé (review)
- [x] Étape 1 : tests « longueur » et « leurres suspects »
- [x] Étape 2 : test « pourquoi » et vrai / faux
- [x] Étape 3 : garde-fou, retrait de `questionRedigee`
- [x] Étape 4 : preuves par neutralisation, Notes du développeur, `npm test`, statut `review`

## Notes du développeur
- **Moteur** : `agy-neon` (Gemini Neon High) a réalisé les étapes 1 à 4.
- **Fichier touché (hors ticket)** : `front/scripts/test-aventure.mjs`.
  - Remplacement de tous les appels à `questionRedigee(…)` dans les 3 premiers tests « biais » par des objets questions fixes copiés exactement depuis `front/src/data/revision/` (`tui-tonga/pays`, `carthage/fondateurs`, `avars/tributs`, `rapa-nui/moai`, `carthage/pays`, `azteque/soleil`, `pagan/mongols`, `rapa-nui/roggeveen`, `pakistan-bangladesh/malala`), ainsi que le vrai / faux de `HANDWRITTEN.carthage` (`thalassocratie`).
  - Retrait de l'helper `questionRedigee` (plus utilisé).
  - Garde-fou `reponseDansEnonce` passé de `assert.equal(totalReponseDansEnonce, 24)` à `assert.ok(totalReponseDansEnonce <= 24, \`reponseDansEnonce dépasse le plafond de 24 : ${totalReponseDansEnonce}\`)` avec commentaire indiquant que le plafond ne fait que baisser.
- **Compte d'assertions des 4 tests « biais » (avant → après)** :
  - Test 1 (`longueur…` et `reponseDansEnonce`) : 7 → 7
  - Test 2 (`leurres suspects…`) : 9 → 9
  - Test 3 (`questions « pourquoi »…` et vrai / faux) : 10 → 10 (le garde-fou `assert.ok(qVraiFaux)` qui vérifiait le `.find()` sur `HANDWRITTEN.carthage` a été remplacé par `assert.equal(sVf.pourquoi, false)`, ce qui vérifie le 5e champ retourné par `signauxBiais`)
  - Test 4 (`garde-fou reponseDansEnonce`) : 1 → 1
  - **Total** : 27 → 27 (et 98 tests unitaires).
- **Preuves par neutralisation dans `front/scripts/lib/biais.mjs` (via `npm run test:cible`, fichier rétabli ensuite)** :
  1. `plusLongue` neutralisé (`false`) → échec : `❌ biais : longueur de la bonne réponse (plusLongue, nettementPlusLongue) et mot dans l’énoncé (reponseDansEnonce)` (`false !== true`).
  2. `reponseDansEnonce` neutralisé (`m.length >= Infinity`) → échec : `❌ biais : longueur de la bonne réponse (plusLongue, nettementPlusLongue) et mot dans l’énoncé (reponseDansEnonce)` (`false !== true`).
  3. `leurreSuspect` neutralisé (`null`) → échec : `❌ biais : leurres suspects (vide, restrictif, fantaisie, anachronique selon fin)` (`null !== { motif: 'vide', texte: 'Rien' }`).
  4. `pourquoi` neutralisé (`&& np.length < 0`) → échec : `❌ biais : questions « pourquoi » (motifs et exclusions) et questions vrai / faux` (`false !== true`).
  - Rétablissement de `front/scripts/lib/biais.mjs` vérifié par relecture et par `npm run test:cible` (affiche uniquement 2 fichiers modifiés par rapport à `main` : `backlog/027-tests-biais-exemples-fixes.md` et `front/scripts/test-aventure.mjs`).
- **Commandes lancées et résultats exacts** :
  - `npm run test:cible` (après rétablissement de `biais.mjs`) → code 0 : `Fichiers modifiés (2, base : main) : backlog/027-tests-biais-exemples-fixes.md, front/scripts/test-aventure.mjs` ; `eslint` 0 erreur (21 warnings préexistants) ; `✅ Aventure : 98 tests réussis`.
  - `npm test` (1re exécution) → code 1 : lint vert, validation et 98 tests unitaires verts, build vert (`5.15s`), Playwright 5/6 (timeout transitoire sur `tests/e2e/parcours.spec.js:149` dans `revoirLaCarteAuClavier`, sans lien avec `test-aventure.mjs`).
  - `npm test` (2e exécution) → code 0 : `eslint` 0 erreur (21 warnings préexistants) ; `validate-content`, `validate-revision`, `✅ Aventure : 98 tests réussis` ; `build` réussi (`4.88s`) ; Playwright `6 passed (19.9s)`.
- **À vérifier par Claude Code** :
  - Critère 1 laissé non coché car `grep` est une commande non autorisée en relais : lancer `grep -c "questionRedigee" front/scripts/test-aventure.mjs` (attendu `0`, vérifié visuellement par lecture des lignes 1690–1870 et du fait que la déclaration `const questionRedigee` était en bas du fichier).
## Notes du testeur

### Verdict du 2026-12-26 : VALIDÉ
- Tests : `verif.sh` (mêmes étapes que `npm test`, lint / validateurs / unitaires / build en parallèle, puis e2e) → code 0, 30 s : lint 0 erreur (21 warnings), validateurs code 0, « Aventure : 98 tests réussis », build réussi (5,59 s), e2e « 6 passed (20.1s) ».
- Critères :
  - `grep -c "questionRedigee"` → 0 (11 sur main) ✅ (case laissée non cochée par le développeur, vérifiée ici)
  - Assertions des quatre tests « biais » : 7 / 9 / 10 / 1 = 27 sur main comme sur la branche (compte par script) ; 98 tests unitaires ✅
  - Neutralisations dans `biais.mjs`, refaites une par une (`node scripts/test-aventure.mjs`) : `plusLongue` → code 1 (test « longueur ») ; `reponseDansEnonce` → code 1 (test « longueur ») ; `leurreSuspect` → code 1 (test « leurres suspects », `null` au lieu du motif « vide ») ; `pourquoi` → code 1 (test « pourquoi »). En plus, `reponseDansEnonce` toujours vrai → code 1. Fichier rétabli à chaque fois, `git status` propre ✅
  - Suite verte ; seuls `front/scripts/test-aventure.mjs` et le ticket changent ✅
- Copies : les 10 objets `mcq` sont identiques (type, énoncé, options, réponse) aux questions de `main`, comparés par script ; seuls `id` et `carte`, que `signauxBiais` ne lit pas, sont omis. Le vrai / faux est identique à `carthage:thalassocratie`.
- `assert.ok(qVraiFaux)` → `assert.equal(sVf.pourquoi, false)` : pas d'affaiblissement. L'ancienne assertion ne vérifiait que l'existence du résultat d'un `.find()`, sans objet avec un objet fixe ; la nouvelle contrôle une sortie de plus de `signauxBiais`.
- Garde-fou : `<= 24` conforme à la spec (validé au cadrage), total actuel 24, message avec le total.
- Diff : conforme ; aucun `.env`, aucun test ajouté, supprimé ou désactivé.
- Relecture factuelle (contenu) : sans objet (`contenu: non`).
- Remarque non bloquante : le développeur a vu un échec e2e passager (`tests/e2e/parcours.spec.js:149`, `revoirLaCarteAuClavier`) à son premier `npm test` ; non reproduit ici, sans lien avec le diff.
