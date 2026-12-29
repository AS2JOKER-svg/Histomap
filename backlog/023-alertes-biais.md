---
id: 023
titre: Transformer les signaux de biais en alertes du validateur (après la passe 108)
statut: en-cours
executant: dev-moteur
complexite: standard
ux: non
contenu: non
taille: S
phase: 1
fichiers: [front/scripts/lib/biais.mjs, front/scripts/validate-revision.mjs, front/scripts/test-aventure.mjs]
---
## Contexte
Ticket 107 (sprint 002) : `npm run biais` est un **rapport seulement** ; une alerte dans `npm run data` bloquerait tout le monde tant que les questions ne sont pas corrigées. Une fois la passe 108 terminée et les seuils tranchés par l'utilisateur (propositions de l'historien : bonne réponse la plus longue ≤ 35 % par chapitre, aucune `nettementPlusLongue` non justifiée, 40-60 % de « vrai », au moins 1 « pourquoi » par salle du tronc), `validate-revision.mjs` pourra lever des alertes à partir de `signauxBiais` (`front/scripts/lib/biais.mjs`) pour tenir la qualité dans le temps.
À faire après : 109 (sinon 6 salles sans « pourquoi » bloquent `npm run data`), 128 (seuils écrits dans le guide).

État au 29/12/2026 (3 883 questions) : `nettementPlusLongue` 0, `reponseDansEnonce` 0, `leurreSuspect` 0 ; « vrai » entre 46 et 53 % dans chacune des 5 époques. Bonne réponse la plus longue : 21,6 % des QCM ex æquo compris, mais 11,8 % **strictement**. Les ex æquo (surtout des années à 4 chiffres) ne donnent aucun indice : avec eux, 27 salles dépassent 35 % ; sans eux, aucune (maximum : `provinces-unies`, 5 sur 15). Le seuil porte donc sur la longueur **stricte**.

## Spec
- `lib/biais.mjs` : signal `strictementPlusLongue` ajouté à `signauxBiais`, puis une fonction pure qui rend la liste des problèmes d'une salle (`quiz`, tronc ou annexe, année de fin) ; seuils en constantes documentées.
- Seuils validés par l'utilisateur (29/12/2026) : 0 `nettementPlusLongue`, 0 `reponseDansEnonce`, 0 `leurreSuspect` ; au plus 35 % de QCM `strictementPlusLongue` par salle ; au moins 2 « pourquoi » par salle du tronc et 1 par annexe ; 40 à 60 % de « vrai » par époque.
- `validate-revision.mjs` : un dépassement est une **erreur** (code 1), avec la salle, la question et la règle. Le contrôle par époque ne tourne que sur la validation complète, pas sur des fichiers précis.
- Les questions générées depuis les cartes ne sont pas concernées : seules les questions rédigées (`chapter.quiz`) sont contrôlées. `fin` = `end` de la fiche ; tronc ou annexe : `bilan.tronc`, déjà calculé dans `validate-revision.mjs`. Époque d'une salle : par `assemble(loadContent())`. La fonction pure du contrôle par époque (liste de vrai / faux → problème ou rien) va aussi dans `lib/biais.mjs`.
- Exceptions : une constante `EXCEPTIONS_BIAIS` (`salle/question` → raison), vide au départ ; une exception sans raison ou devenue inutile est une erreur.
- `test-aventure.mjs` : tests de la fonction pure (un cas qui passe et un cas qui échoue par règle) ; plafond du garde-fou `reponseDansEnonce` abaissé de 24 à 0.
- Hors périmètre : contenu, rapport `npm run biais`, guide (128).

## Critères d'acceptation
- [ ] `npm run data` → 0 erreur, 0 alerte sur le contenu actuel, sans exception.
- [ ] Pour chaque règle, une question ou une salle volontairement fautive (essai temporaire, annulé) fait échouer `npm run validate` avec un message qui nomme la salle ; résultats dans les notes.
- [ ] `node scripts/validate-revision.mjs src/data/revision/rome.js` fonctionne toujours.
- [ ] `npm test` vert, tests unitaires ≤ 15 s.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `lib/biais.mjs` (signal strict, fonction pure, constantes, exceptions)
- [ ] Étape 2 : `test-aventure.mjs` (tests de la fonction, plafond à 0)
- [ ] Étape 3 : `validate-revision.mjs` (contrôles par salle, puis par époque)
- [ ] Étape 4 : Notes du développeur, `npm --prefix front run data` (0 erreur), `npm test`, statut `review`. Seules ces commandes, `npm run test:unit` et `npm run lint` sont autorisées, telles quelles ; toute autre (`node`, `grep`, `git`…) arrête le relais. Les essais fautifs (critère 2) et la validation d'un fichier précis (critère 3) seront faits par le chef de projet : laisser ces cases décochées.

## Notes du développeur

## Notes du testeur
