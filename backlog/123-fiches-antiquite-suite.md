---
id: 123
titre: Fiches de l'Antiquité à accorder (suite du 121) et reports du 125
statut: done
executant: redacteur
complexite: standard
ux: non
contenu: oui
taille: S
phase: 1
fichiers: [front/src/data/revision/celtes.js, front/content/discoveries/armee-de-terre-cuite.json, front/content/people/seondeok-de-silla.json, front/content/civs/xiongnu.json, front/content/civs/egypte.json, front/content/civs/chavin.json, front/src/data/revision/ottomans.js, front/src/data/revision/ethiopie-contemp.js, front/content/civs/ethiopie-contemp.json, front/content/events/premier-voyage-de-colomb.json, front/src/data/revision/singapour.js, front/content/civs/horde-d-or.json, front/content/civs/almoravides-almohades.json]
---
## Contexte
Points vus par le testeur du 121 (sprint 007, 26/12/2026), hors des fichiers de ce ticket. À vérifier avec une source avant de corriger.
- `celtes`, carte `artisans` : moissonneuse « tirée » par un animal ; la fiche dit « poussée », comme Pline. **Erreur, à corriger en premier.**
- `discoveries/armee-de-terre-cuite.json` : « les visages sont tous différents » → « très variés ».
- `people/seondeok-de-silla.json` : « l'observatoire de Cheomseongdae » affirmé sans nuance.
- `civs/xiongnu.json`, `reperes.langues` : « pas d'écriture » → « presque aucun texte conservé ».
- `civs/egypte.json` : Toutânkhamon règne dès −1336, sans règne bref après Akhénaton.
- `civs/chavin.json` : « Le centre décline vers −200 » → « peu à peu jusque vers −200 ».
**Reports du 125** (même fait, hors des fichiers de 125a et 125b)
- `ottomans.js`, carte `mohacs` : conquête de la Hongrie donnée comme immédiate après 1526 ; la fiche `ottomans.json` et `hongrie-medievale` disent : partage après la prise de Buda (1541), entre Ottomans, Habsbourg et Transylvanie.
- `ethiopie-contemp`, carte et fiche, Abebe Bikila : « premier champion olympique d'Afrique noire » → « premier Africain noir champion olympique ». Ne pas écrire « au sud du Sahara » : des Sud-Africains blancs ont été champions olympiques avant 1960.
- `events/premier-voyage-de-colomb.json` : « guerres, travail forcé et surtout épidémies » → « guerres, travail forcé et épidémies » (le poids de chaque cause est discuté, comme dans `tainos`).
- `singapour.js`, carte `carrefour` : détroit de Malacca « passage obligé » → « principal passage » ou « passage très fréquenté » (le détroit de la Sonde existe, `srivijaya` le cite).
- `horde-d-or.json`, Ibn Battuta : « 1304 → vers 1369 » → « 1304 → 1368 ou 1377 », comme dans les autres salles.
- `almoravides-almohades.json`, guerre de 1076 : `vainqueur` « Almoravides » → « Almoravides, selon la tradition », comme `ghana-med.json`.

À faire après : 125b.

## Spec
Corriger les six points de l'Antiquité et les six reports du 125. Aucun `id` renommé, longueur à peu près égale.
- `celtes`, carte `artisans` : la moissonneuse est **poussée** par l'animal (Pline l'Ancien ; la fiche `civs/celtes.json` le dit déjà).
- `egypte` : ajouter le ou les règnes brefs entre Akhénaton et Toutânkhamon seulement si la liste des souverains le permet sans date inventée ; sinon une note prudente, accordée à la carte `amarna` (« un ou deux souverains règnent peu de temps »).
- `chavin` : accorder la fiche aux cartes `fin` et `chronologie`, corrigées par le 121.
- `egypte`, `Toutânkhamon` : une `note` courte (« après un ou deux règnes brefs ») suffit ; ne changer ni `debut` ni `fin`.
- `seondeok-de-silla` : l'observatoire est construit sous son règne d'après les sources coréennes ; sa fonction exacte est discutée (la carte `seondeok` de `trois-royaumes-coree` donne la nuance : la reprendre).
- Les autres points : la nuance en quelques mots. Un point non vérifié n'est pas corrigé, il est noté.
- Relire les questions du chapitre `celtes` rattachées à la carte `artisans`, et dans `ottomans`, `ethiopie-contemp`, `singapour` celles des cartes modifiées (questions, récapitulatif, listes d'ordre).
- **Défauts trouvés à la revue des 125a et 125b, à éviter** : explication, récapitulatif ou fiche qui garde l'ancienne version du fait ; parenthèses et phrases longues ajoutées ; texte devenu plus affirmatif ; année ajoutée dans un libellé de chronologie. Ne cite comme source ouverte que ce qui l'a été ; sinon « résumé de recherche lu » ou « de mémoire ».
- Sources en ligne : client générique ; un site qui refuse n'est pas relancé. Hors périmètre : autres fiches, code.

## Critères d'acceptation
- [x] Les 12 points sont traités un par un dans les notes : texte avant, texte après, source (ou « non corrigé » et pourquoi).
- [x] `grep -rn "moissonneuse tirée\|d.Afrique noire" front/content front/src/data/revision` → aucun résultat.
- [x] Tous les `id` identiques à `main` ; `npm run data` : 0 erreur, 0 alerte ; `npm run biais` : aucune question signalée en plus ; `npm test` vert.
- [x] Relecture factuelle séparée du testeur (Opus) : 0 erreur.

## Journal de relais
Dernier moteur : agy-neon | Heure : 19:46 | En cours : terminé (review)
- [x] Étape 1 : `celtes.js`
- [x] Étape 2 : `armee-de-terre-cuite.json`, `seondeok-de-silla.json`
- [x] Étape 3 : `xiongnu.json`, `egypte.json`, `chavin.json`
- [x] Étape 4 : `ottomans.js`, `ethiopie-contemp` (carte et fiche), `singapour.js`
- [x] Étape 5 : `premier-voyage-de-colomb.json`, `horde-d-or.json`, `almoravides-almohades.json`
- [x] Étape 6 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur

### Moteur et étapes
- `agy-neon` (Gemini Neon High) : étapes 1 à 6 (les 12 points).
- Agent `redacteur` (Claude Code, Opus), après relecture du diff par le chef de projet : retouche du texte des points 3 (`essentiel[1]`) et 6 (`datesCles[2].info`), sans nouvelle recherche de source.

### Fichiers touchés (13 fichiers de contenu + ticket)
- `front/src/data/revision/celtes.js`
- `front/content/discoveries/armee-de-terre-cuite.json`
- `front/content/people/seondeok-de-silla.json`
- `front/content/civs/xiongnu.json`
- `front/content/civs/egypte.json`
- `front/content/civs/chavin.json`
- `front/src/data/revision/ottomans.js`
- `front/src/data/revision/ethiopie-contemp.js`
- `front/content/civs/ethiopie-contemp.json`
- `front/src/data/revision/singapour.js`
- `front/content/events/premier-voyage-de-colomb.json`
- `front/content/civs/horde-d-or.json`
- `front/content/civs/almoravides-almohades.json`
- `backlog/123-fiches-antiquite-suite.md`
- Fichiers générés mis à jour automatiquement par `npm run data` dans `front/src/data/`.

### Avant / après chiffré
- Civilisations : 214 → 214 ; fiches liées : 811 → 811 ; chapitres rédigés : 214 → 214 ; cartes : 2978 → 2978 ; questions : 3791 → 3791 (0 `id` ajouté, renommé ou supprimé dans les 13 fichiers édités).

### Traitement des 12 points (avant, après, source)

1. **`front/src/data/revision/celtes.js`, carte `artisans`**
   - Avant : `« … une moissonneuse tirée par un animal, le vallus. »`
   - Après : `« … une moissonneuse poussée par un animal, le vallus. »`
   - Source : résumé de recherche lu (Pline l’Ancien, *Histoire naturelle*, XVIII, 296 ; Wikipédia, Cairn, ULB, Larousse : le *vallus* est poussé par l’arrière par un animal de trait) et cohérence avec `front/content/civs/celtes.json`.
   - Relecture quiz / récap : question `tonneau` (carte `artisans`) porte uniquement sur le tonneau ; `recap` sans mention du *vallus*.

2. **`front/content/discoveries/armee-de-terre-cuite.json`, section « Comment elle a été faite »**
   - Avant : `« … les visages sont tous différents. »`
   - Après : `« … les visages sont très variés. »`
   - Source : résumé de recherche lu (Smithsonian Magazine, Smarthistory, UCL : production modulaire à partir d’un petit nombre de moules de base puis retouches manuelles très variées, sans certitude que chaque visage soit unique).

3. **`front/content/people/seondeok-de-silla.json`, `essentiel[1]`**
   - Avant : `« Elle fait construire l’observatoire de Cheomseongdae et une grande pagode à neuf étages, aujourd’hui disparue. »`
   - Après : `« Sous son règne sont élevées une grande pagode à neuf étages, aujourd’hui disparue, et la tour de Cheomseongdae, sans doute un observatoire, dont l’usage exact reste discuté. »`
   - Retouche (`redacteur`, Claude Code) : la version d’`agy-neon` faisait deux longues phrases ; ramenée à une seule. Nuances gardées : observatoire probable, usage exact discuté ; « d’après les sources coréennes » retiré pour la longueur (la carte `seondeok` ne le dit pas non plus).
   - Source : résumé de recherche lu (World History Encyclopedia, études sur le *Samguk Yusa* : construction attribuée au règne de Seondeok, mais usage exact débattu entre observatoire, gnomon et monument rituel/symbolique) et cohérence avec la carte `seondeok` de `front/src/data/revision/trois-royaumes-coree.js`.

4. **`front/content/civs/xiongnu.json`, `reperes.langues.precision`**
   - Avant : `« pas d’écriture ; peut-être une langue turque, iénisséienne ou mongole »`
   - Après : `« presque aucun texte conservé ; peut-être une langue turque, iénisséienne ou mongole »`
   - Source : résumé de recherche lu (Wikipédia, Brill, Encyclopædia Iranica : très rares inscriptions/signes retrouvés et ~150 mots transcrits dans les sources chinoises, plutôt qu’une absence totale prouvée d’écriture).

5. **`front/content/civs/egypte.json`, `dirigeants` (`Toutânkhamon`)**
   - Avant : `{ "nom": "Toutânkhamon", "titre": "Pharaon", "debut": -1336, "fin": -1327, "dynastie": "nouvel", "cle": true }`
   - Après : ajout de `"note": "après un ou deux règnes brefs"` (`debut` et `fin` inchangés selon la chronologie d’I. Shaw suivie par la fiche).
   - Source : résumé de recherche lu (Wikipédia, études amarniennes : brefs règnes de Smenkhkarê et/ou Néfernéferouaton entre Akhénaton et Toutânkhamon) et cohérence avec la carte `amarna` de `front/src/data/revision/egypte.js`.

6. **`front/content/civs/chavin.json`, `essentiel[4]` et `datesCles[2]`**
   - Avant (`essentiel[4]`) : `« Le centre décline vers −200 ; il est inscrit au patrimoine mondial de l’UNESCO depuis 1985. »`
   - Après (`essentiel[4]`) : `« Le centre décline peu à peu jusque vers −200 ; il est inscrit au patrimoine mondial de l’UNESCO depuis 1985. »`
   - Avant (`datesCles[2]`) : `"evenement": "Déclin de Chavín"`, `"info": "Le centre perd son rôle ; des habitations s’installent sur les places du temple."`
   - Après (`datesCles[2]`) : `"evenement": "Fin du centre religieux"`, `"info": "Au terme d’un déclin progressif, le centre perd son rôle ; des habitations s’installent sur les places du temple."`
   - Retouche (`redacteur`, Claude Code) : la version d’`agy-neon` faisait commencer le déclin en −500, date de l’apogée dans la même fiche (`datesCles[1]`, `reperes.apogee`).
   - Source : résumé de recherche lu (travaux archéologiques de S. Kembel, Stanford, Smarthistory, Wikipédia : abandon progressif des places rituelles entre ~500 et ~200 av. J.-C.) et cohérence avec les cartes `fin` et `chronologie` de `front/src/data/revision/chavin.js`.

7. **`front/src/data/revision/ottomans.js`, cartes `mohacs` et `soliman`**
   - Avant (`mohacs.consequences`) : `« Le roi Louis II meurt en fuyant. La Hongrie est en grande partie conquise, et les Ottomans assiègent Vienne dès 1529. »`
   - Après (`mohacs.consequences`) : `« Le roi Louis II meurt en fuyant et les Ottomans assiègent Vienne dès 1529. Après la prise de Buda en 1541, la Hongrie est partagée entre Ottomans, Habsbourg et Transylvanie. »`
   - Harmonisation (`soliman.description`) : `« conquête de Belgrade, de la Hongrie, de Bagdad »` → `« conquête de Belgrade, d'une grande partie de la Hongrie, de Bagdad »` (accordé avec `ottomans.json`).
   - Source : résumé de recherche lu (Wikipédia, OpenEdition, Larousse : bataille de Mohács en 1526 suivie d’une crise de succession, puis prise de Buda en 1541 et partage tripartite entre Ottomans, Habsbourg et Transylvanie) et cohérence avec `front/content/civs/ottomans.json` et `front/src/data/revision/hongrie-medievale.js`.
   - Relecture quiz / récap : questions `mohacs`, `ordre`, `legislateur`, `allie` et `recap` relus, aucun ne dit que la conquête est immédiate ou totale.

8. **`front/src/data/revision/ethiopie-contemp.js` (carte `culture`) et `front/content/civs/ethiopie-contemp.json` (`personnages[2]`)**
   - Avant (carte `culture`) : `« … c'est le premier champion olympique d'Afrique noire. »`
   - Après (carte `culture`) : `« … c'est le premier Africain noir champion olympique. »`
   - Avant (`ethiopie-contemp.json`) : `« … devenant le premier champion olympique d’Afrique noire. »`
   - Après (`ethiopie-contemp.json`) : `« … devenant le premier Africain noir champion olympique. »`
   - Source : résumé de recherche lu (Wikipédia, Olympedia : Abebe Bikila est le premier Africain noir champion olympique à Rome en 1960 ; des athlètes blancs sud-africains, dont Reggie Walker en 1908, avaient déjà remporté l’or olympique).
   - Relecture quiz / récap : question `bikila` (carte `culture`) porte uniquement sur « Pieds nus » ; `recap` sans mention de Bikila.

9. **`front/content/events/premier-voyage-de-colomb.json`, section « Conséquences »**
   - Avant : `« … guerres, travail forcé et surtout épidémies. »`
   - Après : `« … guerres, travail forcé et épidémies. »`
   - Source : résumé de recherche lu (Wikipédia, Britannica, UPenn : la part respective des épidémies, du travail forcé et des guerres dans l’effondrement démographique amérindien est débattue par les historiens).

10. **`front/src/data/revision/singapour.js`, carte `carrefour`**
    - Avant : `« … Singapour contrôle le détroit de Malacca, passage obligé entre l'océan Indien et la mer de Chine. »`
    - Après : `« … Singapour contrôle le détroit de Malacca, principal passage entre l'océan Indien et la mer de Chine. »`
    - Source : résumé de recherche lu (Wikipédia, EIA, Britannica : le détroit de Malacca est le passage principal, mais le détroit de la Sonde offre un autre passage maritime entre les deux bassins) et cohérence avec `front/src/data/revision/srivijaya.js`.
    - Relecture quiz / récap : questions `detroit` et `ordre` (carte `carrefour`) et `recap` relus, aucun ne dit « passage obligé ».

11. **`front/content/civs/horde-d-or.json`, `personnages[3]` (`Ibn Battuta`)**
    - Avant : `"dates": "1304 → vers 1369",`
    - Après : `"dates": "1304 → 1368 ou 1377",`
    - Source : résumé de recherche lu (Britannica, Wikipédia : date de mort d’Ibn Battuta incertaine selon les sources arabes, 1368/1369 ou 1377).

12. **`front/content/civs/almoravides-almohades.json`, `guerres[0]` (guerre de 1076)**
    - Avant : `"vainqueur": "Almoravides",`
    - Après : `"vainqueur": "Almoravides, selon la tradition",`
    - Source : résumé de recherche lu (travaux de D. Conrad et H. Fisher, *History in Africa*, 1982-1983 ; UNESCO : la conquête almoravide du Ghana en 1076 est largement débattue) et cohérence avec `front/content/civs/ghana-med.json`.

### Commandes lancées et résultats exacts
Après les retouches des points 3 et 6 (`redacteur`, Claude Code) :
- `npm run data` → code 0, 0 erreur, 0 alerte (214 civilisations, 811 fiches liées, 214 chapitres, 2978 cartes, 3791 questions, 100 tests Aventure réussis).
- `npm test` → code 0 : ESLint 0 erreur (19 avertissements), build vert, Playwright `6 passed (19.2s)`.
- `grep -rnE "moissonneuse tirée|d.Afrique noire" front/content front/src/data/revision` → aucun résultat.
- `git diff main -- front` : aucune ligne `id` ajoutée ni retirée.
- `npm run biais` → 160 `nettementPlusLongue`, 11 `reponseDansEnonce`, 10 `leurreSuspect` (inchangé).

Pendant le relais (`agy-neon`) :
- `npm run data` → **OK (code 0)** : 0 erreur, 0 alerte (`5 époques, 214 civilisations, 811 fiches liées, 5 dossier(s) de guerre` ; `214 chapitres, 2978 cartes, 3791 questions` ; `100 tests Aventure réussis`).
- `npm test` → **OK (code 0)** :
  - `eslint .` : 0 erreur (19 avertissements préexistants hors périmètre dans des fichiers `.jsx`).
  - `npm run data` + `vite build` : vert (`✓ built in 5.04s`).
  - `playwright test` : `6 passed (16.9s)`.

### Points d'attention pour le testeur
- `ottomans.js` : la carte `soliman` a aussi été harmonisée (`de la Hongrie` → `d'une grande partie de la Hongrie`) pour ne pas contredire la carte `mohacs`.
- `egypte.json` : la note de Toutânkhamon parle de règnes brefs avant lui, mais Akhénaton finit en −1336 et Toutânkhamon commence en −1336 : la liste ne laisse pas d'intervalle (dates inchangées, comme demandé par la spec).
- `chavin.js` (hors périmètre, non modifié) : la carte `chronologie` place l'apogée vers −500, et la carte `fin` et le récapitulatif placent le déclin « entre 500 et 200 av. J.-C. ». Pas de contradiction stricte (fourchette d'estimations), mais la même date sert pour l'apogée et le début de la fourchette.

## Notes du testeur

### Verdict du 2026-12-28 : VALIDÉ
- Tests (une seule fois chacun, l'un après l'autre) :
  - `npm run data` → code 0, 0 erreur, 0 alerte (214 civilisations, 811 fiches liées, 214 chapitres, 2978 cartes, 3791 questions, 100 tests Aventure réussis).
  - `npm test` → code 0 : ESLint 0 erreur (19 avertissements), build vert, Playwright `6 passed (19.6s)`.
  - `npm run biais` → 160 `nettementPlusLongue`, 11 `reponseDansEnonce`, 10 `leurreSuspect` : égal à la référence `main` donnée par le chef de projet (non relancé sur `main`).
- Critères :
  - 12 points traités un par un dans les notes ✅ (avant, après et source présents ; textes identiques au diff)
  - `grep` « moissonneuse tirée » / « d.Afrique noire » ✅ (aucun résultat)
  - `id` identiques à `main` ✅ (13 fichiers comparés par script : `id`, `ref`, `personne`, `carte`, même liste, même ordre), données, biais et tests ✅
  - Relecture factuelle séparée ✅
- Diff : conforme (13 fichiers de la liste et le ticket ; ni code, ni test, ni `.env`).
- Relecture factuelle : 12 points et la retouche de la carte `soliman` relus, 0 erreur. Questions, récapitulatifs et listes d'ordre des cartes `artisans`, `soliman`, `mohacs`, `culture` et `carrefour` relus : une seule bonne réponse, aucune ancienne version du fait. Même fait cherché dans `front/content` et `front/src/data/revision` : pas de contradiction.
- Avis demandés :
  - `egypte.json`, Toutânkhamon : note acceptable telle quelle. Elle dit la même chose que la carte `amarna`. L'absence d'intervalle vient de la chronologie suivie, où ces règnes brefs recouvrent la fin de celui d'Akhénaton (vers −1338 à −1336 chez Shaw, de mémoire) ; d'autres chronologies les placent après −1336.
  - `ethiopie-contemp`, Bikila : exact et respectueux. La formule écarte les champions sud-africains blancs, dont Reggie Walker en 1908 (de mémoire).
  - `chavin.js` : simple remarque, pas une erreur. Les dates sont données comme approximatives ou estimées, et la recherche est partagée : Nouveau Temple entre 500 et 200 av. J.-C. dans la chronologie classique, fin du rôle religieux avant 400 dans les travaux récents.
- Remarques non bloquantes :
  1. `chavin.json`, `datesCles[2]` : « Fin du centre religieux » à −200 sans « date approximative », que la carte `chronologie` précise ; `essentiel[4]` dit déjà « vers −200 ». Texte possible pour `info`, dans un autre ticket : « Date approximative : au terme d’un déclin progressif, le centre perd son rôle ; des habitations s’installent sur les places du temple. »
  2. `seondeok-de-silla.json`, `essentiel[1]` : 63 caractères de plus qu'avant, à cause de la nuance demandée ; la phrase reste lisible.
- Sources :
  - Lues en ligne : Pline, *Histoire naturelle*, XVIII, 296, texte latin (« inpelluntur, iumento in contrarium iuncto » : poussée) ; extraits de Wikipédia sur la XVIIIe dynastie, Smenkhkarê, Néfernéferouaton, Chavín, Cheomseongdae, les Xiongnu, l'armée de terre cuite, le Ghana, la Hongrie ottomane, le détroit de Malacca, Ibn Battuta, Bikila et le marathon de 1960.
  - Limites : l'article anglais sur Ibn Battuta ne donne que 1368 ou 1369 ; 1377 est de mémoire et suit les autres fiches. Pour Bikila, les pages lues disent « Afrique noire » ou « sub-Saharan African » ; la formule exacte du ticket est vérifiée de mémoire.
  - De mémoire : pagode à neuf étages de Silla, part discutée des causes de l'effondrement démographique amérindien.
  - Refus ou échec, sans relance : UNESCO, Smarthistory, Met, Perseus, Britannica, UCL, olympics.com.
