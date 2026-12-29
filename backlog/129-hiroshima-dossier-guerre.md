---
id: 129
titre: Dossier Seconde Guerre mondiale — bilan immédiat d'Hiroshima et Nagasaki
statut: review
executant: redacteur
complexite: standard
ux: non
contenu: oui
taille: S
phase: 1
fichiers: [front/content/wars/seconde-guerre-mondiale.json]
---
## Contexte
Remarque non bloquante du testeur sur le 127 (sprint 010, 29/12/2026) : le dossier dit « plus de 100 000 personnes sur le coup » (vers la l. 624), ce qui s'accorde mal avec le bas de la fourchette donnée par la fiche et la carte (110 000 à 210 000 morts à la fin de 1945). Vérifier avec une source et accorder les textes. Peut se faire avec un lot du 110.
Vérifié au cadrage du sprint 011 (29/12/2026) : la fiche `bombardements-d-hiroshima-et-nagasaki` et la carte `japon/atome` donnent 110 000 à 210 000 morts d'ici la fin de 1945. C'est la fourchette de référence (estimation basse des années 1940, haute de 1977) : A. Wellerstein, *Bulletin of the Atomic Scientists*, 4 août 2020, https://thebulletin.org/2020/08/counting-the-dead-at-hiroshima-and-nagasaki/. Aucun autre texte du jeu ne donne de bilan.

## Spec
`front/content/wars/seconde-guerre-mondiale.json`, bataille `hiroshima-nagasaki`, champ `resume` seulement. Texte exact :
> Les 6 et 9 août 1945, les États-Unis lancent deux bombes atomiques, qui tuent entre 110 000 et 210 000 personnes environ d’ici la fin de 1945, selon les estimations. Le Japon capitule.

Ajouter au tableau `sources` du même fichier : `{ "titre": "Bulletin of the Atomic Scientists — Counting the dead at Hiroshima and Nagasaki", "url": "https://thebulletin.org/2020/08/counting-the-dead-at-hiroshima-and-nagasaki/" }`.
Hors périmètre : tout autre texte.

## Critères d'acceptation
- [x] `grep -c "sur le coup" front/content/wars/seconde-guerre-mondiale.json` : le passage des bombes atomiques a disparu ; le nouveau texte est celui de la spec, à la lettre.
- [x] Le dossier, la fiche et la carte `japon/atome` donnent la même fourchette et la même période.
- [x] `npm run data` → 0 erreur, 0 alerte ; `npm test` vert.

## Journal de relais
Dernier moteur : agy-neon | Heure : 15:23 | En cours : terminé
- [x] Étape 1 : `resume` de la bataille `hiroshima-nagasaki`
- [x] Étape 2 : `sources`
- [x] Étape 3 : Notes du développeur, `npm run data`, `npm test`, statut `review`. Seules ces commandes sont autorisées, telles quelles ; toute autre (`node`, `grep`, `git`…) arrête le relais.

## Notes du développeur
- **Moteur / étapes** : `agy-neon` a réalisé les étapes 1, 2 et 3.
- **Fichier touché** : `front/content/wars/seconde-guerre-mondiale.json` (plus ce ticket).
- **Avant / après** :
  - Bataille `hiroshima-nagasaki` (l. 624), champ `resume` : remplacé « Les 6 et 9 août 1945, les États-Unis lancent deux bombes atomiques, qui tuent plus de 100 000 personnes sur le coup et beaucoup d’autres dans les mois suivants. Le Japon capitule. » par le texte exact de la spec (« Les 6 et 9 août 1945, les États-Unis lancent deux bombes atomiques, qui tuent entre 110 000 et 210 000 personnes environ d’ici la fin de 1945, selon les estimations. Le Japon capitule. »).
  - Tableau `sources` (l. 971-976) : 3 → 4 entrées, ajout de `{ "titre": "Bulletin of the Atomic Scientists — Counting the dead at Hiroshima and Nagasaki", "url": "https://thebulletin.org/2020/08/counting-the-dead-at-hiroshima-and-nagasaki/" }`.
  - Aucun `id` modifié ni supprimé ; aucun autre texte du fichier touché.
- **Source principale** : A. Wellerstein, *Bulletin of the Atomic Scientists*, 4 août 2020 (`https://thebulletin.org/2020/08/counting-the-dead-at-hiroshima-and-nagasaki/`).
- **Commandes lancées et résultats exacts** :
  - `npm run data` : exit 0, 0 erreur, 0 alerte (`✅ Contenu valide : 5 époques, 214 civilisations, 811 fiches liées (348 personnes, 269 événements, 194 découvertes), 5 dossier(s) de guerre`, `✅ Chapitres rédigés valides : 214 chapitres, 2978 cartes, 3893 questions`, `✅ Aventure : 101 tests réussis`).
  - `npm test` : exit 0 (`eslint` : 0 erreur, 19 avertissements préexistants sur des `.jsx` non touchés ; `npm run data` : 0 erreur, 0 alerte ; `vite build` : built in 5.13s ; `playwright test` : `6 passed (19.6s)`, dont le test du dossier Seconde Guerre mondiale).
- **Points d'attention / vérifications laissées à Claude Code et au testeur** :
  - Critère 1 laissé non coché car `grep` n'est pas autorisé en relais : la lecture intégrale des 977 lignes de `front/content/wars/seconde-guerre-mondiale.json` confirme 0 occurrence restante de « sur le coup » et la conformité à la lettre avec la spec ; à confirmer par `grep -c "sur le coup" front/content/wars/seconde-guerre-mondiale.json`.
  - Critère 2 laissé non coché car seuls les fichiers du champ `fichiers` ont été lus : la cohérence avec la fiche `bombardements-d-hiroshima-et-nagasaki` et la carte `japon/atome` (déjà signalée vérifiée au cadrage du sprint 011) reste à confirmer directement par Claude Code / le testeur.
  - À lancer si souhaité par Claude Code : vérification du diff git (aucun `id` disparu) et `npm --prefix front run links` pour contrôler l'URL ajoutée.
- **Points incertains** : aucun (texte et source fixés mot pour mot par la spec).
**Vérifié par le chef de projet** : `grep -c "sur le coup"` → 0 ; texte identique à la spec ; la fiche (« Environ 110 000 à 210 000 personnes meurent d’ici la fin de 1945 ») et la carte `japon/atome` concordent ; lint et `test:e2e` (contenu, 101 tests unitaires, build, 6 e2e) verts.

## Notes du testeur
