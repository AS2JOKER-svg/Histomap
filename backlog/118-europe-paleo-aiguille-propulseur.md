---
id: 118
titre: Aiguille à chas et propulseur mal datés dans la fiche Europe paléolithique (et finitions après le 108a)
statut: ready
executant: redacteur
complexite: standard
ux: non
contenu: oui
taille: S
phase: 1
fichiers: [front/content/civs/europe-paleo.json, front/src/data/revision/aborigenes-australie.js, front/src/data/revision/mesopotamie-prehist.js, front/src/data/revision/sahara-pasteurs.js, front/src/data/revision/gobekli-tepe.js, front/src/data/revision/chine-neo.js]
---
## Contexte
Repéré par le rédacteur et le testeur du ticket 108a (sprint 005, 25/12/2026), hors de son périmètre.
- `front/content/civs/europe-paleo.json`, champ `sciences` : l'aiguille à chas est présentée comme inventée par Sapiens « à son arrivée » en Europe, alors qu'elle y apparaît bien plus tard (environ 20 000 ans en Europe de l'Ouest ; les plus anciennes connues, 40 000 à 45 000 ans, viennent de Sibérie et de Chine). Même remarque à vérifier pour le propulseur, cité dans la même phrase. Un `resume` de la même fiche dit aussi que Sapiens les « invente ».
- Questions préexistantes, non bloquantes : `aborigenes-australie/cook` (« revendique ») et `uluru` (« Anangu ») emploient un mot absent de la carte citée ; `mesopotamie-prehist/ordre` écrit « Village de Jarmo », ce qui aide pour la question `jarmo`.
- Leurres encore anachroniques, donc faciles : `sahara-pasteurs/harpon`, `mesopotamie-prehist/halaf`, `gobekli-tepe/debat`, `chine-neo/yangshao`.
## Spec
- `front/content/civs/europe-paleo.json` : dans `sciences` et dans le `resume` du Paléolithique supérieur, ne plus dire que Sapiens invente le propulseur et l'aiguille à chas « à son arrivée ». Dire qu'ils apparaissent en Europe de l'Ouest bien plus tard (vers 20 000 ans pour l'aiguille ; date du propulseur à vérifier, prudente) et que l'aiguille est connue plus tôt ailleurs (Sibérie). Ne changer que ces deux passages.
- `aborigenes-australie` : `cook` et `uluru` n'emploient plus de mot absent de la carte citée (« revendique », « Anangu »).
- `mesopotamie-prehist/ordre` : « Village de Jarmo » ne trahit plus la réponse de `jarmo` (écrire « Jarmo »).
- Leurres anachroniques, donc faciles, à remplacer par des leurres de la même époque et du même type, faux sans ambiguïté : `sahara-pasteurs/harpon`, `mesopotamie-prehist/halaf`, `gobekli-tepe/debat`, `chine-neo/yangshao`.
- Aucun `id` renommé, supprimé ni ajouté ; cartes inchangées. Hors périmètre : tout le reste.

## Critères d'acceptation
- [ ] Les deux passages de la fiche ne lient plus ces inventions à l'arrivée de Sapiens en Europe.
- [ ] `npm run biais` : toujours 0 question signalée dans la Préhistoire.
- [ ] `id`, `cards` et `recap` identiques à `main` dans les 5 chapitres (script de comparaison cité).
- [ ] `npm run data` : 0 erreur, 0 alerte ; `npm test` vert.
- [ ] Relecture factuelle séparée du testeur (Opus) : 0 erreur.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : fiche `europe-paleo.json`
- [ ] Étape 2 : `aborigenes-australie.js`
- [ ] Étape 3 : `mesopotamie-prehist.js`
- [ ] Étape 4 : `sahara-pasteurs.js`, `gobekli-tepe.js`, `chine-neo.js`
- [ ] Étape 5 : comparaison des `id`, Notes du développeur, `npm run data`, `npm test`, statut `review`

## Notes du développeur
## Notes du testeur
