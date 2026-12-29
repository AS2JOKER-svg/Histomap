---
id: 129
titre: Dossier Seconde Guerre mondiale — bilan immédiat d'Hiroshima et Nagasaki
statut: en-cours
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
- [ ] `grep -c "sur le coup" front/content/wars/seconde-guerre-mondiale.json` : le passage des bombes atomiques a disparu ; le nouveau texte est celui de la spec, à la lettre.
- [ ] Le dossier, la fiche et la carte `japon/atome` donnent la même fourchette et la même période.
- [ ] `npm run data` → 0 erreur, 0 alerte ; `npm test` vert.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `resume` de la bataille `hiroshima-nagasaki`
- [ ] Étape 2 : `sources`
- [ ] Étape 3 : Notes du développeur, `npm run data`, `npm test`, statut `review`. Seules ces commandes sont autorisées, telles quelles ; toute autre (`node`, `grep`, `git`…) arrête le relais.

## Notes du développeur
## Notes du testeur
