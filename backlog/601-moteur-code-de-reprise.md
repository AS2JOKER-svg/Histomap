---
id: 601
titre: Moteur du lien de reprise — emporter sa progression d'un appareil à l'autre, sans compte ni serveur
statut: ready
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
- [ ] Aller-retour : pour un joueur vide, un joueur de 8 salles et un joueur qui a tout fini, `fusionner(vide, lireReprise(creerReprise(etat).code).reprise)` redonne mêmes salles (découverte, approfondie, étoiles), XP, série, jokers, titres, fil rouge, fiches lues et « à revoir ».
- [ ] Taille : tout fini avec ★★★, sans « à revoir » → ≤ 800 caractères ; avec 12 erreurs dans chacune des 214 salles → ≤ 2 000, `aRevoirOmises > 0`, et salles, étoiles et XP intactes. Tailles réelles écrites dans les notes.
- [ ] Code abîmé : chaque caractère modifié un par un, code coupé, texte quelconque, chaîne vide → `ok: false`, jamais d'exception ; lien entier et message contenant le lien → `ok: true`.
- [ ] Rien de perdu : sur au moins 200 paires de progressions tirées avec `rng`, la fusion n'a jamais moins de salles, d'étoiles, d'XP, de fiches, de titres ni de salles ouvertes que chacun des deux côtés ; refaire la même fusion ne change plus rien.
- [ ] Série : 12 jours jusqu'à hier sur le téléphone et 1 jour aujourd'hui sur le PC → 13 ; séries séparées → la plus récente, record gardé.
- [ ] Aucune récompense en double : après fusion, `gagnerXp` de 5 XP loin d'un seuil ne crée ni événement de niveau ni joker.
- [ ] `ORDRE_REPRISE` : sans doublon, contient chaque id de `P.ordre`, et ses 214 premiers ids sont figés par une empreinte (le test échoue avec un message clair si on réordonne ou si une nouvelle salle n'y est pas).
- [ ] Après une fusion dans un état vide, `startQuiz` puis `finishQuiz` (ou leurs équivalents purs) marchent sur une salle qui avait des questions « à revoir ».
- [ ] `git diff main --stat` → seulement les 4 fichiers du ticket (et le ticket) ; `VERSION = 5` inchangé ; aucune dépendance ajoutée.
- [ ] `npm test` → vert ; tests unitaires ≤ 15 s.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `front/src/lib/ordreReprise.js`
- [ ] Étape 2 : `front/src/lib/reprise.js` — `creerReprise`, `lienReprise` (écriture, limite de taille)
- [ ] Étape 3 : `front/src/lib/reprise.js` — `lireReprise` (contrôle, validation)
- [ ] Étape 4 : `front/src/lib/reprise.js` — `fusionner`, `resumeReprise`, `apporteQuelqueChose`
- [ ] Étape 5 : `front/src/store/progress.js` — `appliquerReprise`, `annulerReprise`, en-tête
- [ ] Étape 6 : `front/scripts/test-aventure.mjs` — tests des critères
- [ ] Étape 7 : Notes du développeur, `npm test`, statut `review`

## Notes du développeur

## Notes du testeur
