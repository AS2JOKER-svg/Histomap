---
id: 601
titre: Moteur du lien de reprise — emporter sa progression d'un appareil à l'autre, sans compte ni serveur
statut: done
executant: dev-moteur
complexite: haute
ux: non
contenu: non
taille: M
phase: 6
fichiers: [front/src/lib/reprise.js, front/src/lib/ordreReprise.js, front/src/store/progress.js, front/scripts/test-aventure.mjs]
---
## Contexte
Le joueur veut réviser sur téléphone **et** sur PC. La progression vit dans le `localStorage` de chaque appareil (`front/src/store/progress.js`, clé `histomap_progress`, v5) : aucun passage possible aujourd'hui. Décisions de l'utilisateur (cadrage du sprint 003, 17/12/2026) : un **lien** qui contient la progression, ni compte ni serveur ; à l'arrivée, **fusion** en gardant le meilleur des deux. Ce ticket = la logique pure et le store ; l'écran est le ticket 602.

Vérifié le 17/12/2026 (commit cdd248d) :
- `aventure` : forme dans `front/src/lib/progression.js:38-53` ; état d'une salle `SALLE_VIDE` dans `front/src/lib/aventure.js:32` ; `titresObtenus` l. 279 ; `estOuvert` l. 172 ; `P.ordre` = 214 ids (51 tronc + 163 annexes), **dont l'ordre changera** si une civilisation est ajoutée.
- « À revoir » = `chapters[id].toReview` (+ `finishedAt`) et `quizzes[id].failed` (+ `lastAt`) ; ids = chaînes jamais renommées. `finishQuiz` et `startQuiz` lisent `attempts`, `best`, `asked`, `history` : un quiz créé par une reprise doit avoir **tous** ces champs.
- `niveauCredite` et `titres` évitent de redonner une récompense (`crediterNiveaux`, `consequences`).
- Modèle de lien existant : `front/src/lib/defi.js` (lecture défensive, `base` injectable).

## Spec
1. **`front/src/lib/ordreReprise.js`** : `export const ORDRE_REPRISE = [...]`, les 214 ids de `P.ordre` d'aujourd'hui, écrits en dur. Commentaire : liste **en ajout seul** (une nouvelle salle s'ajoute à la fin ; jamais réordonnée, jamais raccourcie), car la position d'un id est ce que contient le lien.
2. **`front/src/lib/reprise.js`** : module pur (aucun accès au navigateur ; `jour`, `maintenant`, `base` injectés), commenté, sans nouvelle dépendance, synchrone.
   - `creerReprise(etat, { max = 2000 } = {})` → `{ code, aRevoirOmises }`. `code` = base64url (`A-Za-z0-9_-`, sans `=`) de : 1 octet de version de format (1) ; nombre de salles sur 2 octets ; 5 bits par salle (découverte, approfondie, étoiles sur 2 bits, « essayée » = `essais > 0`) ; 1 bit par fiche lue ; 1 bit par salle de `ouvertes` ; puis un JSON UTF-8 compact : xp, série (jours, record, dernier, jokers), joursJoues, niveauCredite, titres, titreAffiche, filRouge, jalons, bonusJour, aRevoirJour, onboarding, et « à revoir » salle par salle (ids de cartes, ids de questions, date) ; enfin 4 octets de contrôle (FNV-1a 32 bits ou CRC-32 de tout ce qui précède).
   - `code` ne dépasse jamais `max` caractères : s'il le faut, les salles « à revoir » les plus anciennes sont laissées de côté et `aRevoirOmises` donne leur nombre (0 sinon). Le reste n'est **jamais** tronqué.
   - Ne voyagent pas (à écrire dans l'en-tête du module) : séance ou épreuve en cours, historique des notes, quiz express, réglages, prénom des défis ; et plus tard le **Premium**, qui ne devra jamais passer par ce lien.
   - `lienReprise(code, base = adresse de la page sans « # »)` → `<base>#/reprendre?c=<code>`.
   - `lireReprise(texte, { jour })` → `{ ok: true, reprise }` ou `{ ok: false, raison: 'vide' | 'abime' | 'version' }`. Accepte le code seul, le lien entier, ou un message qui contient le lien ; ignore espaces et retours à la ligne. Ne lève **jamais** d'exception. `version` = format plus récent ou plus de salles que `ORDRE_REPRISE` (l'app doit être mise à jour). Tout est validé avant usage : contrôle, entiers positifs et bornés, dates `AAAA-MM-JJ` existantes et au plus le lendemain de `jour`, fil rouge et titres connus (sinon ignorés), ids « à revoir » `^[\w-]{1,80}$` ; aucune clé `__proto__` / `constructor` recopiée.
   - `fusionner(etat, reprise, P, { maintenant })` → `{ aventure, fiches, chapters, quizzes }`, sans modifier ses entrées :
     - **salle** : découverte et approfondie = l'une ou l'autre ; étoiles = maximum ; `essais` = celui de l'appareil, au moins 1 si la salle est « essayée » dans le lien ; `enCours` = celui de l'appareil, remis à `null` si cette étape est maintenant faite ;
     - **xp, joursJoues, record** : maximum (pas d'addition) ; **niveauCredite** : maximum des deux et du niveau de l'XP obtenue (aucune célébration ni joker en double) ;
     - **série** : même dernier jour → la plus longue. Sinon, si l'ancienne série touche la récente (dernier jour de l'ancienne ≥ début de la récente − 1 jour), jours = max(récente, ancienne + écart entre les deux derniers jours) ; si elles ne se touchent pas, la plus récente. `dernier` = le plus récent ; jokers = ceux de l'appareil qui a joué en dernier (à égalité, le maximum), plafonnés par `emplacementsJokers` ; `record` ≥ `jours` ;
     - **bonusJour, aRevoirJour** : date la plus récente (pas de bonus donné deux fois) ; **jalons, titres** : union, plus `titresObtenus` du résultat (sans XP) ; **onboarding** : l'un ou l'autre ; **titreAffiche** : celui de l'appareil, sinon celui du lien ;
     - **fil rouge** : celui du côté qui a le plus d'XP (à égalité, l'appareil), sinon l'autre ; **rien ne se referme** : toute salle ouverte sur l'un des deux avant la fusion reste ouverte (ajoutée à `ouvertes` au besoin) ;
     - **fiches** : union (une fiche venue du lien reçoit `{ firstAt: maintenant, lastAt: maintenant, views: 1 }`) ;
     - **à revoir** : union, salle par salle, sans doublon ; un chapitre ou un quiz créé a tous les champs attendus par le store (`rounds` = 1, ou 2 si approfondie ; `asked: []`, `history: []`, `attempts`, `best: null`, `current: null`…) ; une séance en cours sur l'appareil est gardée.
   - `resumeReprise(aventure)` → `{ salles, etoiles, niveau, xp }` pour l'aperçu du 602 ; `apporteQuelqueChose(etat, fusion)` → `false` si la fusion ne change rien à `aventure`, aux fiches lues ni aux listes « à revoir ».
3. **`front/src/store/progress.js`** : `appliquerReprise(reprise)` fusionne, enregistre et **renvoie l'état d'avant** (`aventure`, `fiches`, `chapters`, `quizzes`) ; `annulerReprise(avant)` le remet. `VERSION` reste 5 (forme inchangée). En-tête du fichier : remplacer « pas de synchronisation téléphone ↔ ordinateur » par le renvoi à `lib/reprise.js`.
4. **`front/scripts/test-aventure.mjs`** : nouvelle section avant « Sélection des tests ciblés », un test par règle (voir critères) ; la dernière ligne (résumé) cite « lien de reprise ».
- Hors périmètre : tout écran, la route, le QR code (idée 604), un code court à taper (demanderait un serveur), l'export de la sauvegarde complète.

## Critères d'acceptation
- [x] Aller-retour : pour un joueur vide, un joueur de 8 salles et un joueur qui a tout fini, `fusionner(vide, lireReprise(creerReprise(etat).code).reprise)` redonne mêmes salles (découverte, approfondie, étoiles), XP, série, jokers, titres, fil rouge, fiches lues et « à revoir ».
- [x] Taille : tout fini avec ★★★, sans « à revoir » → ≤ 800 caractères ; avec 12 erreurs dans chacune des 214 salles → ≤ 2 000, `aRevoirOmises > 0`, et salles, étoiles et XP intactes. Tailles réelles écrites dans les notes.
- [x] Code abîmé : chaque caractère modifié un par un, code coupé, texte quelconque, chaîne vide → `ok: false`, jamais d'exception ; lien entier et message contenant le lien → `ok: true`.
- [x] Rien de perdu : sur au moins 200 paires de progressions tirées avec `rng`, la fusion n'a jamais moins de salles, d'étoiles, d'XP, de fiches, de titres ni de salles ouvertes que chacun des deux côtés ; refaire la même fusion ne change plus rien.
- [x] Série : 12 jours jusqu'à hier sur le téléphone et 1 jour aujourd'hui sur le PC → 13 ; séries séparées → la plus récente, record gardé.
- [x] Aucune récompense en double : après fusion, `gagnerXp` de 5 XP loin d'un seuil ne crée ni événement de niveau ni joker.
- [x] `ORDRE_REPRISE` : sans doublon, contient chaque id de `P.ordre`, et ses 214 premiers ids sont figés par une empreinte (le test échoue avec un message clair si on réordonne ou si une nouvelle salle n'y est pas).
- [x] Après une fusion dans un état vide, `startQuiz` puis `finishQuiz` (ou leurs équivalents purs) marchent sur une salle qui avait des questions « à revoir ».
- [x] `git diff main --stat` → seulement les 4 fichiers du ticket (et le ticket) ; `VERSION = 5` inchangé ; aucune dépendance ajoutée.
- [x] `npm test` → vert ; tests unitaires ≤ 15 s.

## Journal de relais
Dernier moteur : Claude Code (opus) | Heure : 17/12/2026 21:10 | En cours : terminé
- [x] Étape 1 : `front/src/lib/ordreReprise.js`
- [x] Étape 2 : `front/src/lib/reprise.js` — `creerReprise`, `lienReprise` (écriture, limite de taille)
- [x] Étape 3 : `front/src/lib/reprise.js` — `lireReprise` (contrôle, validation)
- [x] Étape 4 : `front/src/lib/reprise.js` — `fusionner`, `resumeReprise`, `apporteQuelqueChose`
- [x] Étape 5 : `front/src/store/progress.js` — `appliquerReprise`, `annulerReprise`, en-tête
- [x] Étape 6 : `front/scripts/test-aventure.mjs` — tests des critères
- [x] Étape 7 : Notes du développeur, `npm test`, statut `review`

## Notes du développeur
Réalisé par Claude Code (opus), palier 3 du relais, le 17/12/2026.

**Fichiers** : `front/src/lib/ordreReprise.js` (nouveau), `front/src/lib/reprise.js` (nouveau), `front/src/store/progress.js` (en-tête, `appliquerReprise`, `annulerReprise`), `front/scripts/test-aventure.mjs` (10 tests). Aucune dépendance ; `VERSION` reste 5.

**Tailles réelles du code** (`creerReprise(etat).code.length`, limite par défaut 2 000 ; le lien ajoute l'adresse et `#/reprendre?c=`)
| Joueur | Caractères | Salles « à revoir » omises |
|---|---|---|
| vide | 270 | 0 |
| 8 salles, rien à revoir | 411 | 0 |
| 8 salles, 3 erreurs par salle | 855 | 0 |
| 8 salles, 12 erreurs par salle | 1 871 | 1 sur 8 |
| tout fini en ★★★, 37 titres, 214 fiches | 590 | 0 |
| tout fini, 3 erreurs dans chacune des 214 salles | 1 968 | 189 |
| tout fini, 12 erreurs dans chacune des 214 salles | 1 898 | 208 (6 voyagent) |

**Choix et écarts à la spec**
- **`TITRES_REPRISE`** (ajouté dans `ordreReprise.js`) : d'après mon estimation, les 37 titres en toutes lettres (≈ 450 caractères) auraient fait dépasser les 800 caractères au joueur qui a tout fini. Le lien contient donc leur position dans une liste en ajout seul, figée par une empreinte comme les salles. Un titre absent de la liste voyage en toutes lettres.
- **Contrôle : CRC-32** plutôt que FNV-1a : il repère à coup sûr un caractère modifié (qui touche deux octets voisins).
- **Fil rouge et titres inconnus** : `lireReprise` ne reçoit pas `P` ; elle contrôle leur format, et c'est `fusionner` qui écarte ceux qui n'existent pas.
- **Date douteuse** (inexistante, ou plus loin que le lendemain) : ignorée, le lien n'est pas refusé. Pour la série : `jours` = 0, record gardé. Un nombre invalide, lui, rend le lien `abime`.
- **Étape en cours** : remise à `null` seulement si la fusion vient de la faire (une étape que l'on rejouait reste en cours). Épreuve « faite » = plus d'étoiles qu'avant, ou annexe nouvellement découverte.
- **« À revoir »** : une seule date par salle dans le lien, au jour près (l'ancienneté peut avancer d'un jour). Si l'appareil avait déjà des erreurs et que le lien en ajoute, la plus ancienne des deux dates est gardée ; si le lien n'ajoute rien, l'objet n'est pas touché. `attempts` d'un quiz créé = au moins 1.
- Noms internes de JavaScript (`constructor`, `toString`, `__proto__`…) refusés comme ids : les écrans lisent `byId[id]` sur un objet ordinaire.

**Vérifications**
- `npm test` (racine) → vert : lint, contenu, validateurs, 95 tests unitaires, build, 5 tests e2e, 58 s au total. `npm run test:cible` → vert.
- Tests unitaires : 6,6 s (5,6 s avec le fichier de test de `main`). `main` avait 85 tests, et non 84 comme l'écrit `CLAUDE.md`.
- 19 modifications volontaires du code, une par une, puis remise en état : 17 font échouer un test (contrôle ignoré, bits de fin, étoiles, XP additionnée, salles refermées, série, niveau, titres, listes écrasées, entrée modifiée, jokers, ordre des salles…). « Fiche de l'appareil écrasée » n'était pas vue : vérification ajoutée au test des 200 paires, qui échoue maintenant. La dernière (réécrire une salle inchangée) ne change pas le résultat dans ces tests : elle n'y sert qu'à garder le même objet.
- Vrai store (chargé par Vite hors du dépôt, script non commité) : `finishChapter`, `finishQuiz`, `creerReprise`, remise à zéro, `appliquerReprise`, `annulerReprise` (état identique à celui d'avant), puis `startQuiz` / `finishQuiz` / `terminerARevoir` sur la salle fusionnée → corrects. Dans la suite de tests, ce sont les équivalents purs (le store n'est pas importable par Node seul).

**Points d'attention**
- Un ancien lien rouvert ramène des erreurs déjà corrigées depuis sur l'appareil (conséquence de l'union demandée).
- Une fusion qui fait franchir un palier de série (3, 7, 14… jours) ne donne pas ses 50 XP ni le joker des 7 jours : aucune récompense à la fusion.
- Pour le 602 : `annulerReprise` remet l'état d'avant tel quel ; ce qui serait joué entre les deux serait perdu. `aRevoirOmises` est à dire au joueur.
- Nouvelle civilisation ou nouveau fil rouge : ajouter la salle à la fin de `ORDRE_REPRISE`, le titre à la fin de `TITRES_REPRISE` (le test le rappelle). À noter dans `front/GUIDE_EDITION.md`, hors du périmètre de ce ticket.

## Notes du testeur

### Verdict du 2026-12-17 : VALIDÉ
- Tests : `npm test` (racine) → vert : lint, contenu, validateurs, 95 tests unitaires, build, 5 tests e2e (5 passés), 47,8 s au total. `npm run test:unit` → 95 réussis ; `node scripts/test-aventure.mjs` seul : 6,7 s (budget 15 s), npm test 48 s (budget 90 s), e2e 5 (budget 8).
- Critères : aller-retour ✅ (joueur vide, 8 salles, tout fini, plus mes propres joueurs bâtis avec `terminerEtape` / `terminerEpreuve` ; salles, étoiles, XP, série, jokers, titres, fil rouge, fiches, « à revoir » identiques) ; taille ✅ (tout fini ★★★ : 596 caractères ; 12 erreurs par salle sur 214 salles : 1 756 caractères, 212 salles omises, XP et étoiles intactes) ; code abîmé ✅ (chaque caractère remplacé par chacun des 63 autres sur un code de 480 caractères : 0 accepté ; toutes les coupures début et fin ; 40 000 codes aléatoires et mutés ; ~30 textes piégés dont 5 Mo, `null`, nombres, `__proto__` ; 55 codes fabriqués avec contrôle juste et JSON piégé ; 91 385 appels, 0 exception, aucune pollution de `Object.prototype` ; lien entier, message avant et après, coupé par des retours à la ligne, entre chevrons, avec point final → lus) ; rien de perdu ✅ (600 paires aléatoires à moi, entrées gelées avec `Object.freeze` profond : aucune perte de salle, étoile, titre, fiche, jalon, « à revoir », salle ouverte ; XP = max ; idempotent ; `apporteQuelqueChose` = false au 2e passage) ; série ✅ (12 jours jusqu'à hier + 1 aujourd'hui = 13 dans les deux sens ; séparées → la plus récente, record 9 gardé ; limite « finit la veille du début » = touche, un jour de plus = ne touche pas ; même jour = max) ; aucune récompense en double ✅ (`gagnerXp` +5 → aucun événement de niveau ni de joker, sur les 600 paires) ; `ORDRE_REPRISE` ✅ (empreinte : un id remplacé fait échouer le test avec un message clair) ; `startQuiz` / `finishQuiz` après fusion ✅ (en plus avec le vrai store) ; périmètre ✅ ; `VERSION = 5` ✅ ; aucune dépendance ✅ ; `npm test` ✅.
- Diff : conforme (4 fichiers du ticket + le ticket ; aucun `.env`, aucun test retiré, désactivé ou affaibli : seule ligne retirée de `test-aventure.mjs` = le résumé final, complété par « lien de reprise »). Mutations faites par moi puis annulées (`git checkout -- <fichier>`, `git status` propre) : un id changé dans `ORDRE_REPRISE` → échec (empreinte) ; XP additionnée au lieu du maximum → échec ; étoiles prises du lien sans maximum → échec « rien de perdu ».
- Store : `appliquerReprise` et `annulerReprise` essayés pour de vrai (store chargé par Vite hors du dépôt, `localStorage` simulé, script à moi) : après fusion dans un appareil vide, `aventure`, `chapters`, `quizzes` corrects et persistés (clé `histomap_progress`, version 5) ; `express` et `days` non touchés ; la valeur renvoyée est bien l'ancien état (mêmes références) ; `finishQuiz` puis `terminerARevoir` marchent sur la salle fusionnée ; `annulerReprise` remet l'état d'avant (salles vides, XP 0, persisté) ; `rehydrate` relit l'état annulé.
- Écarts à la spec : (1) titres par position dans `TITRES_REPRISE` : acceptable, liste en ajout seul figée par empreinte, repli en toutes lettres pour un titre absent (les 37 titres actuels y sont), une position inconnue est ignorée sans erreur, et les titres se recalculent de toute façon par `titresObtenus` ; sans cela 596 caractères deviendraient > 800 ; (2) fil rouge et titres inconnus écartés à la fusion et non à la lecture : acceptable, car `lireReprise(texte, { jour })` n'a pas `P` par la signature de la spec, le résultat est le même (jamais d'id inconnu dans l'état) ; (3) date douteuse ignorée sans refuser le lien : acceptable, ça n'entre jamais dans l'état (série à 0 jour avec record gardé, date de « à revoir » remplacée par maintenant) ; un lien rejeté pour une horloge de l'autre appareil en avance de 2 jours serait plus pénalisant.
- Relecture factuelle (contenu) : sans objet (ticket non contenu).
- Remarques non bloquantes : (a) `creerReprise(etat, { max })` avec un `max` plus petit que la partie fixe (≈ 600 caractères pour tout fini) renvoie un code plus long que `max` (le reste n'est jamais tronqué, conformément à l'autre phrase de la spec) ; sans conséquence avec 2 000 ; (b) `CLAUDE.md` annonce 84 tests unitaires (maintenant 95) à mettre à jour par le chef de projet ; (c) le chef de projet doit noter dans `front/GUIDE_EDITION.md` (hors périmètre ici) qu'une nouvelle salle ou un nouveau titre s'ajoute à la fin de `ORDRE_REPRISE` / `TITRES_REPRISE` ; (d) `appliquerReprise` n'appelle pas `touchDay` (sans conséquence : la fusion n'est pas une activité) ; (e) pour le 602 : un ancien lien rouvert réintroduit des erreurs déjà corrigées depuis, et un palier de série franchi par la fusion ne donne ni XP ni joker (voulu), et `aRevoirOmises` est à dire au joueur ; (f) les tests de la section reprise sont une règle chacun, sans redite, dans les budgets.
- Corrections demandées : aucune.
