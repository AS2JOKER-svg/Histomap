---
id: 128
titre: Guide d'édition — règles pour étendre le Contemporain à 2025 et seuils de biais des questions
statut: done
executant: redacteur   # rédigé par l'agent historien (Opus), sans relais
complexite: haute
ux: non
contenu: oui
taille: S
phase: 1
fichiers: [front/GUIDE_EDITION.md]
---
## Contexte
Le 110 (extension du Contemporain de 2020 à 2025, décidée le 01/12/2026) attend des règles dans `front/GUIDE_EDITION.md`. État au 29/12/2026 : 39 fiches ont `end: 2020` ; une trentaine de notes disent « toujours en fonction à la fin de la période couverte (2020) » ; `russie.json` et `ukraine.json` citent 2022 « après la période couverte » ; des cartes dépassent déjà 2020 (`mexique/alena`, `bresil/lula`, `ethiopie-contemp/depuis-1991`, `turquie/chypre-kurdes`…). Le 023 a besoin de seuils de biais écrits dans le guide (ligne « La bonne réponse n'est pas nettement plus longue… »).

## Spec
Section courte « Époque contemporaine : jusqu'en 2025 » (une page au plus) :
- borne : **2025**, avec une exception, un fait postérieur est cité s'il rend un texte faux (décision de l'utilisateur, 29/12/2026 ; exemple : `iran/regime`) ;
- dirigeants en fonction : formule unique pour les notes et les cartes, qui ne se périme pas ;
- conflits en cours ou récents : ton, choix des mots, responsabilité, ce qu'on n'écrit pas ;
- chiffres de victimes encore débattus : attribution (« selon l'ONU », « selon les autorités de… »), fourchettes, date du chiffre ;
- questions : ce qu'on ne demande jamais (bilan débattu, mandat en cours, fait non stabilisé) ;
- sources acceptées pour l'actualité récente ;
- cartes historiques : la dernière année disponible est 2010, rien d'inventé après.

Puis les seuils de biais validés au cadrage (voir 023), à la place de la ligne actuelle. Enfin, dans les notes du ticket (pas dans le guide) : découpage des 39 fiches en lots de 5 à 8 pour le 110, les plus sensibles à part.

Hors périmètre : toute fiche, tout chapitre, tout code, `docs/REGLES_DU_JEU.md`.

## Critères d'acceptation
- [x] Chacun des 7 points a une règle applicable, avec un exemple tiré du contenu actuel.
- [x] Les seuils du guide sont exactement ceux du 023.
- [x] Le découpage couvre les 39 fiches, chacune une seule fois.
- [x] Aucune contradiction avec le reste du guide ni avec les principes de `CLAUDE.md`.
- [x] **L'utilisateur a lu et validé le texte avant la fusion.**

## Journal de relais
Dernier moteur : historien (Opus) | Heure : - | En cours : terminé, en attente de lecture par l'utilisateur
- [x] Étape 1 : section « Époque contemporaine : jusqu'en 2025 »
- [x] Étape 2 : seuils de biais
- [x] Étape 3 : découpage du 110 dans les notes, statut `review`

## Notes du développeur
Rédigé par l'agent `historien` (Opus), sans relais, le 29/12/2026. Fichier modifié : `front/GUIDE_EDITION.md` seulement.
- Section « Époque contemporaine : jusqu'en 2025 », marquée **(en discussion)** : la marque se retire quand l'utilisateur valide.
- « Questions de quiz » : l'ancienne ligne sur la longueur des réponses est remplacée par les leurres et les seuils du 023.
- « Journal des décisions » créé en fin de guide (il n'existait pas), avec les deux décisions du 29/12/2026.
- Exemples vérifiés dans les fichiers. Seuils mesurés sur les 3 893 questions : 0 réponse nettement plus longue, 0 soufflée, 0 leurre suspect ; au plus 33 % de réponses strictement les plus longues (`provinces-unies`, 5 sur 15) ; aucune salle du tronc sous 2 « pourquoi », aucune annexe sous 1.
- `npm --prefix front run data` : 0 erreur, 0 alerte (214 chapitres valides, 100 tests réussis). `npm test` non lancé (aucun code ni contenu modifié).
- Corrections après revue (29/12/2026) : les trois du testeur (mesure des seuils, « un mot de la réponse », cartes `person`) ; rien d'autre n'a changé dans le guide.

### À trancher par l'utilisateur
Le guide contient déjà la proposition, sauf pour le point 2.
1. **Agences de presse** (AFP, Reuters, AP) : acceptées pour une date ou un fait, pas pour une analyse. Sans elles, plusieurs faits de 2024-2025 seraient difficiles à sourcer.
2. **Gaza et le mot « génocide »** : proposition pour le 110f, citer les positions en les attribuant et en les datant (commission d'enquête de l'ONU, septembre 2025 ; rejet par Israël ; procédure devant la Cour internationale de justice), dans une carte `text`, sans question. Autre choix : ne pas citer le mot. Faits à revérifier au moment du 110f.
3. **Deux sources indépendantes** pour chaque fait postérieur à 2020 : plus sûr, mais plus long pour les 39 fiches. Autre choix : deux sources pour les conflits et les bilans, une seule ailleurs.

### Découpage du 110 (39 fiches avec `end: 2020`, chacune une seule fois : vérifié par script)
| Lot | Zone | Fiches | Remarques |
|---|---|---|---|
| 110a | Asie du Sud-Est et Océanie (5) | `australie`, `indonesie`, `singapour`, `thailande`, `viet-nam` | lot calme, pour essayer les règles ; à surveiller : heurts frontaliers Thaïlande – Cambodge (2025) |
| 110b | Europe (8) | `allemagne`, `espagne-contemp`, `france-contemp`, `italie-contemp`, `pays-nordiques`, `pologne-contemp`, `royaume-uni`, `union-europeenne` | fin de règne d'Élisabeth II (2022) et de Margrethe II (2024) |
| 110c | Amériques (7) | `argentine`, `bresil`, `canada`, `cuba`, `etats-unis`, `haiti`, `mexique` | à surveiller : 6 janvier 2021 (États-Unis), 8 janvier 2023 (Brésil), violences des gangs (Haïti) |
| 110d | Afrique, Méditerranée, Arabie (8) | `afrique-sud`, `algerie`, `arabie-saoudite`, `egypte-contemp`, `grece-moderne`, `kenya`, `nigeria`, `turquie` | à surveiller : bilan de la guerre du Yémen, conflit avec le PKK, violences dans le nord du Nigeria |
| 110e | Asie de l'Est et du Sud (5) | `chine-contemp`, `coree-contemp`, `inde-contemp`, `japon`, `pakistan-bangladesh` | à surveiller : Hong Kong, Xinjiang et Taïwan, Cachemire et affrontements de mai 2025, Bangladesh en 2024 |
| 110f | **Les plus sensibles** (6) | `ethiopie-contemp`, `iran`, `israel-palestine`, `rd-congo`, `russie`, `ukraine` | guerre ouverte entre 2020 et 2025, bilan débattu ; Russie avec Ukraine, Iran avec Israël-Palestine, pour que les textes concordent |

À prévoir avant le premier lot, relevé dans les fichiers (hors périmètre du 128) :
- `front/content/epochs.json` : l'époque contemporaine finit en 2020, à passer à 2025.
- `front/scripts/lib/express.mjs`, ligne 16 : `LAST_YEAR = 2020` écarte les leurres de date après 2020, à passer à 2025 (ticket `dev-moteur` ; `AUJOURD_HUI` vaut déjà 2025 dans `questionsCartes.js`).
- `iran` (110f) : le chapitre dit « de 1989 à 2026 » ; dans la fiche, `fin: 2025` et la note « en fonction fin 2025 (jusqu'en 2026) » pour que les deux concordent.
- `israel-palestine` (110f) : le 5e point de `essentiel` donne « des dizaines de milliers de morts » à Gaza sans source ni auteur des opérations, alors que l'attaque du Hamas est attribuée ; la carte sur les intifadas donne aussi deux bilans sans source.

### Validation de l'utilisateur (29/12/2026)
Texte du guide lu et validé (« ok pour le texte et tes deux conseils »). Agences de presse acceptées pour une date ou un fait, pas pour une analyse ; deux sources indépendantes pour chaque fait postérieur à 2020. Le mot « génocide » à propos de Gaza se tranchera avec lui au cadrage du 110f. Mention « (en discussion) » retirée par le chef de projet.

## Notes du testeur

### Verdict du 2026-12-29 : RENVOYÉ
- Tests : `npm test` → code 0 (lint 0 erreur et 19 avertissements, 100 tests unitaires réussis, build, 6 e2e réussis, 35 s).
- Critère « 7 points, règle et exemple » ✅ : les 9 exemples des fiches et des chapitres existent au bon `id`, dans le bon fichier ; les citations entre guillemets sont exactes (`iran/regime`, `bresil/lula`, `turquie/erdogan`, `ukraine/donbass`, `ukraine/crimee`, `ukraine/carte`, Guerre du Donbass, `canada/pensionnats`, `algerie/morts`), comme la population d'`israel-palestine` et le leurre des mégalithes (ticket 109).
- Critère « seuils du 023 » ✅ : les 6 seuils sont identiques ; les définitions par question suivent `biais.mjs`. ❌ en revanche pour la façon de les mesurer (correction 1).
- Critère « découpage » ✅ (script) : 39 fiches `end: 2020`, 39 dans les lots (5 + 8 + 7 + 8 + 5 + 6), aucun manque, aucun doublon.
- Critère « aucune contradiction » : ✅ avec `CLAUDE.md`, `docs/REGLES_DU_JEU.md` et le reste du guide ; seule la correction 1 contredit l'outil.
- Critère « validé par l'utilisateur » ✅ (noté le 29/12/2026).
- Affirmations techniques ✅ : `dates`, `steps` et `war` créent des questions ; carte `donbass` essayée avec `vainqueur: 'Aucun (conflit non résolu fin 2025)'` et `fin: 2025` → pas de question sur le vainqueur, aucun leurre entre 2014 et 2025 ; dernière carte : 2010.
- Diff : conforme (guide et ticket seulement), `git status` propre après les essais.
- Relecture factuelle : toute la section, les seuils, le journal et les notes relus, 0 erreur historique. Mesures des notes confirmées (3 893 questions ; 0, 0 et 0 ; aucune salle sous le seuil de « pourquoi » ; « vrai » de 46 à 53 % par époque).
- Corrections demandées (bloquant) :
  1. `front/GUIDE_EDITION.md:232` — « **Seuils de biais** (mesurés par `npm run biais`) » est faux pour le seuil de 35 % : la commande compte les ex æquo (`plusLongue`), et le 023 laisse ce rapport hors périmètre. `npm run biais -- provinces-unies` affiche 40,0 % alors que la valeur stricte est 33 % ; 27 salles paraîtraient en faute, aucune ne l'est. La commande ne donne pas non plus le « vrai » par époque. — Attendu : « **Seuils de biais** (signaux définis dans `scripts/lib/biais.mjs` ; dans `npm run biais`, `plusLongue` compte aussi les ex æquo : son pourcentage ne se compare pas au seuil de 35 %) ».
- Conseillé (non bloquant) :
  - `front/GUIDE_EDITION.md:316` : les cartes `person` créent aussi une question, « Qui est-ce ? », qui cite toute la description (`turquie/erdogan`). Écrire « Les cartes `dates`, `steps`, `war` et `person` créent des questions toutes seules ».
  - `front/GUIDE_EDITION.md:234` : préciser « un mot **de la réponse**, de 5 lettres ou plus, présent dans l'énoncé… ».

### Verdict du 2026-12-29 (2e revue, commit 17bc656) : VALIDÉ
- Tests : `npm test` → code 0 (lint 0 erreur et 19 avertissements, 100 tests unitaires réussis, build, 6 e2e réussis, 35 s).
- Correction bloquante ✅ : la ligne des seuils renvoie à `scripts/lib/biais.mjs` et dit que `plusLongue` compte les ex æquo, ce que fait la commande.
- Conseils ✅ : « un mot de la réponse » et carte `person` ajoutés, conformes à `biais.mjs` et à `questionsCartes.js`.
- Critères : les 5 ✅. Le guide n'a changé que sur ces trois passages depuis la 1re revue : les seuils sont toujours ceux du 023, les exemples et le découpage déjà vérifiés n'ont pas bougé.
- Diff : conforme (guide et ticket seulement).
- Relecture factuelle : les trois passages modifiés relus, 0 erreur.
- Corrections demandées : aucune. Aucune réserve.
