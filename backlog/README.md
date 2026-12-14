# Backlog HistoMap (futur Musaeum)

Toute tâche passe par un ticket ici. **Pas de code ni de contenu sans ticket au statut `ready`.** Budget des outils : `BUDGET.md`. Phases et ordre : `docs/FEUILLE_DE_ROUTE.md`.

## Nommage

`NNN-titre-court.md`, numéroté par phase :
- `000`–`099` : phase 0 — fondations et outillage (lint, tests, `npm test` unique) ;
- `100`–`199` : phase 1 — corrections rapides et qualité des questions ;
- `200`–`299` : phase 2 — moteur de questions et de cartes v2 (carte, frise, drapeaux, paires…) ;
- `300`–`399` : phase 3 — Atlas et Guerres (collection, carte vivante, récits de guerre) ;
- `400`–`499` : phase 4 — identité visuelle, images du domaine public et illustrations SVG ;
- `500`–`599` : phase 5 — nom (Musaeum), outillage de traduction, anglais ;
- `600`–`699` : phase 6 — Premium, publicité récompensée, sortie Play Store ;
- `700`–`799` : phase 7 — espagnol, portugais, allemand ; contenu renouvelé.

Un gros ticket se découpe en `101a`, `101b`… (un lot de contenu se découpe par époque).

## Format d'un ticket

```markdown
---
id: 001
titre: ...
statut: idee | ready | en-cours | review | done
executant: dev-moteur | dev-front | redacteur | inline   # le rôle ; le moteur est choisi par scripts/relais.sh
complexite: standard | haute   # cascade du relais : standard → agy Opus, Neon, Claude Sonnet ; haute → agy Opus, Carbon, Claude Opus
ux: oui | non        # oui si le ticket touche l'interface (testeur UX)
contenu: oui | non   # oui si le ticket change du contenu historique (testeur sur Opus + relecture factuelle)
taille: S | M | L
phase: 0
fichiers: [liste exhaustive des fichiers à toucher]   # le relais ne commite que ceux-là (+ le ticket)
---
## Contexte
(références précises ; ligne « À faire après : <ids> » s'il y a une dépendance)
## Spec
(ce qu'il faut faire, et ce qui est hors périmètre)
## Critères d'acceptation
- [ ] vérifiable par une commande ou une observation précise
## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : <fichier ou fonction>
- [ ] Étape 2 : <fichier ou fonction>
## Notes du développeur
## Notes du testeur
```

**Taille** : S = quelques minutes, ≤ 3 fichiers ; M = une session de travail, plusieurs fichiers ; L = gros chantier, à découper si possible.
**Exécutant** : le rôle (table de `CLAUDE.md`). Le développement passe par `scripts/relais.sh <id>` (moteurs `agy` puis agent Claude Code), sauf `inline` : le ticket donne alors le fichier, la zone et l'instruction à taper. Les anciens tickets `done` gardent `executant: agy`.
**Complexité** : `standard` (par défaut) ou `haute` (raisonnement, conception, UX délicate).
**Journal de relais** : une case par étape courte (un fichier ou une fonction, vérifiable seule), cochée dès qu'elle est finie par le moteur qui la fait ; la dernière étape : Notes du développeur, `npm test`, statut `review`. Un moteur qui reprend commence à la première case non cochée.

## Cycle des statuts

```
idee ──► ready ──► en-cours ──► review ──► done
           ▲                       │
           └────── renvoyé ────────┘
```

| Statut | Signification | Qui passe au suivant |
|---|---|---|
| `idee` | Repéré, pas encore spécifié ni validé | Le chef de projet spécifie ; **l'utilisateur valide** → `ready` |
| `ready` | Spec complète, critères vérifiables, Journal de relais découpé, validé au cadrage du sprint | Le chef de projet crée la branche et lance `scripts/relais.sh` → `en-cours` |
| `en-cours` | Travail sur la branche `ticket/<id>` (commits `wip(<id>): …` du relais) | Le moteur qui finit, quand les tests sont verts → `review` (le chef de projet relit et commite `ticket <id> : <titre>`) |
| `review` | À tester | Le testeur : `done` ou retour en `ready` avec corrections précises (il relit tous les tickets, S et `agy` compris ; sur Opus pour le contenu) |
| `done` | Validé | Fusion automatique par le chef de projet si `done` sans réserve (accord donné à la validation du sprint) ; sinon on demande |

## Règles

- Un ticket = une branche `ticket/<id>` = un objectif. Ce qui déborde devient un nouveau ticket `idee`.
- Chacun ne modifie que son ticket : l'exécutant écrit « Notes du développeur » et coche ses critères ; seul le testeur écrit « Notes du testeur ».
- Un critère d'acceptation se vérifie sans interprétation : une commande et son résultat attendu, un fichier présent ou absent, un comportement observable.
- Les valeurs de jeu viennent de `docs/REGLES_DU_JEU.md` et les règles éditoriales de `front/GUIDE_EDITION.md`, jamais d'un ticket.
- Ticket de contenu : `npm run data` à 0 erreur et 0 alerte, aucun `id` renommé, relecture factuelle séparée par le testeur.
