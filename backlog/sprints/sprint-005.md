# Sprint 005 — Apprendre de ses erreurs (24/12/2026)

## Cadrage
- Tickets validés par l'utilisateur, dans cet ordre : **101** (revoir la carte après une erreur, `dev-front`, `standard`, M, testeur UX), **111** (« Voir sur la carte » et « Voir sur la frise », `dev-front`, `standard`, S, testeur UX), **108a** (questions de la Préhistoire, `redacteur`, `haute`, M, testeur sur Opus), ce dernier s'il reste de la marge.
- Décisions du cadrage :
  - 101 : option A, pas de bouton pendant une épreuve ou une mini-épreuve (une carte contient souvent la réponse d'une autre question) ; les cartes se revoient au résultat, dans « Revoir mes erreurs ».
  - 111 : les 14 salles sans territoire sur nos cartes n'affichent que le lien vers la frise.
  - 108a : règle « qualité des questions » ajoutée à `front/GUIDE_EDITION.md`, texte validé mot pour mot (voir le ticket).
  - Seuil d'arrêt : 5 % restants sur la semaine Claude, ou 85 % consommés sur la fenêtre de 5 h.
  - Développement sur Claude Code (palier 3) sans confirmation à chaque ticket tant que le seuil n'est pas atteint.
- Validation : fusion automatique sur `main` si `done` sans réserve, **sans push**.

## Budget au cadrage
- Claude Pro : 60 % libres sur la fenêtre de 5 h (2 h 28 restantes), 75 % libres sur la semaine (chiffres de l'utilisateur ; `.relais/quota-claude.json` absent).
- Antigravity : les deux réserves à 0 % sur la semaine, retour le 29/12/2026 ; aucun moteur en pause.

## Comptes rendus des tickets

### 101 — Revoir la carte après une erreur (relais : palier 3, Claude Code Sonnet)
- Relais : `agy-claude` et `agy-neon` sautés (réserves à 0 %) → `CONFIRM_QUOTA_CLAUDE` (quota donné par l'utilisateur au cadrage) → agent `dev-front` sur Sonnet.
- Fait : après une erreur, « Revoir la carte : <titre> » (ou « Revoir les N cartes ») ouvre la carte dans une feuille du bas (`CarteSource.jsx`) : questions éclair, « À revoir », bienvenue ; au résultat d'épreuve, un bouton par question ratée. Rien pendant une épreuve (option A). La bonne réponse défile toute seule dans la zone visible. Écran d'échec : « Relire toute la salle » remplace « Revoir les cartes ».
- **Bug en ligne corrigé** : « À revoir » s'ouvrait sur un écran vide (erreur React #185) pour une salle avec des cartes marquées mais sans épreuve passée (`?? []` dans un sélecteur de `ARevoirPage.jsx`). Reproduit sur `origin/main` par le testeur. Corrigé en ligne seulement après un push.
- 1re revue : **renvoyé** (Tab sortait de la feuille et actionnait l'écran derrière) → correction, 2e revue : validé sans réserve. Testeur UX : **MAJEUR** (bonne réponse cachée par le bloc de correction sur petit écran). Arrêt ; l'utilisateur accorde une **2e correction** (option A) si ces écrans sont courants : 360 × 640 est rare, mais 360 × 800 (environ 9 % des mobiles, StatCounter, août 2026) laisse environ 670 px dans Chrome (estimation), où le défaut existait. 3e revue : **validé sans réserve** ; 2e passage UX : **OK**.
- `npm test` relancé par le chef de projet après chaque étape : vert (96 tests unitaires, 6 e2e). Vérifications ajoutées à un parcours existant.
- Fusion identique à la branche testée : `npm test` non relancé. Fusion : 2df7cba.
- Idée créée : **112** (quiz express, énoncé, titres longs, feuille).

### 111 — Voir sur la carte et sur la frise (relais : palier 3, Claude Code Sonnet)
- Fait : à la fin de Découvrir, deux liens sous les boutons principaux. La carte s'ouvre à une année où la salle a un territoire, centrée sur lui et colorée à son nom (`?salle=<id>`), sans aperçu ; la frise s'ouvre centrée sur la civilisation. « Retour » mène à la carte du parcours. 14 salles sans territoire : lien vers la frise seul.
- **Élargissement accordé par l'utilisateur** : la spec du chef de projet ouvrait l'aperçu, qui cachait toute la carte sur téléphone ; cinq salles n'étaient pas colorées (Göbekli Tepe, Ibères, Songhaï, Kongo, Al-Andalus). Fichiers ajoutés : `MapPage.jsx`, `WorldMap.jsx`, `CivPreview.jsx`, `lib/map.js`.
- **Bug corrigé, présent avant** : la croix de l'aperçu d'une civilisation (frise et carte) ne recevait pas le toucher.
- 1re revue : **renvoyé** (liens qui poussaient les boutons hors de l'écran entre 701 et 775 px) → une seule position, sous les boutons (décision du chef de projet). 2e revue : validé ; testeur UX : **MAJEUR** (zoom ×14 sur les petits territoires) → 2e correction accordée par l'utilisateur (×5). 3e revue : **renvoyé** (carte hors du monde en quittant la vue de 4 salles du Pacifique) → arrêt, 3e correction accordée par l'utilisateur. 4e revue : **validé sans réserve** ; 2e passage UX : **OK**.
- `npm test` relancé par le chef de projet après chaque étape : vert (96 → **97** tests unitaires, 6 e2e).
- Fusion identique à la branche testée : `npm test` non relancé. Fusion : 29dd82e.
- Créés : **113** (carte de 1492, ajouté au sprint par l'utilisateur), idées **114** (finitions de la carte vue depuis une salle) et **115** (Républiques maritimes en 1279).

### 113 — Carte du monde de 1492 réparée (relais : palier 3, Claude Code Sonnet)
- Ajouté au sprint par l'utilisateur. Un seul contour à l'envers (« Kalinago ») couvrait le monde entier : 32 salles entièrement masquées en 1492, 3 en partie, mini-cartes comprises. Défaut présent sur le site en ligne.
- Fait : une seule valeur changée dans `world_1492.json` ; `redresserContours` (`scripts/lib/contours.mjs`) appliqué par `build-map.mjs` pour survivre à une régénération ; `NOTICE.md` signale la modification (GPL-3.0) ; le service worker retire une seule fois l'ancienne carte de 1492 du cache des joueurs ; animation de zoom interrompue quand on quitte la carte. `build-map.mjs` non exécuté (réseau).
- Testeur : **validé sans réserve** au 1er passage. Testeur UX : **OK**, rien de causé par le ticket.
- `npm test` relancé par le chef de projet : vert (97 → **98** tests unitaires, dont un sur les 54 cartes du monde ; 6 e2e).
- Fusion identique à la branche testée : `npm test` non relancé. Fusion : c87bec2.
- Idées créées : **116** (Aztèques et Incas en 1492), **117** (mini-carte et onglets de la fiche).

### 108a — Questions de la Préhistoire, 10 salles (relais : `agy-carbon`, puis `redacteur` sur Opus)
- Relais : `agy-claude` sauté (0 %), `agy-carbon` lancé car la réserve Gemini était revenue ; 12 étapes en 17 min. L'agent `redacteur` (Claude Code, Opus) a fait les retouches du chef de projet et les corrections de la revue.
- Fait : règle « qualité des questions » ajoutée au guide, mot pour mot ; 77 questions réécrites sur 176. Bonne réponse plus longue que tous les leurres : 56 QCM sur 133 → 10 ; questions signalées par `npm run biais` : 33 → 0 ; « vrai » : 20 sur 33 → 16. Aucun `id`, ordre, `carte` ni `type` changé.
- 1re revue (Opus) : **renvoyé**, 3 erreurs factuelles (`woomera` : leurre vrai ; `mer` : 120 m donnés pour toute la glaciation ; `chauvet` : Altamira défendable) → correction. 2e revue : **renvoyé** pour une erreur ancienne dans une question non modifiée (`aiguille` : 20 000 ans, vrai seulement en Europe de l'Ouest) → arrêt ; l'utilisateur accorde une 2e correction et une exception : un libellé de la carte `outils` d'`europe-paleo` précise « (Europe de l'Ouest) ». 3e revue : **validé sans réserve**.
- `npm test` relancé par le chef de projet après chaque étape : vert (98 tests unitaires, 6 e2e).
- Fusion identique à la branche testée : `npm test` non relancé. Fusion : 42c679d.
- Idée créée : **118** (aiguille et propulseur dans la fiche Europe paléolithique, finitions).

## Bilan (25/12/2026)
- **Tous les tickets du sprint sont faits** : 101, 111, 113 (ajouté en route) et 108a fusionnés sur `main`.
- Pour le joueur :
  - après une erreur, il peut revoir la carte où se lit la réponse ;
  - à la fin de Découvrir, il ouvre la civilisation sur la carte du monde ou sur la frise ;
  - la carte de 1492 est réparée ;
  - les questions de la Préhistoire ne se devinent plus à la longueur de la réponse.
- Bugs déjà en ligne corrigés : « À revoir » vide, croix de l'aperçu sans effet au toucher, carte de 1492 masquée.
- Tests : 96 → **98** tests unitaires, 6 parcours e2e (vérifications ajoutées à des parcours existants).
- Corrections au-delà de la boucle prévue, toutes accordées par l'utilisateur : une pour le 101, deux pour le 111, une pour le 108a.
- À retenir :
  - 111 : la spec du chef de projet n'avait pas été essayée à l'écran (aperçu qui cachait la carte) → regarder l'écran avant d'écrire la spec d'un ticket d'interface ;
  - 108a : la première revue avait parcouru trop vite les questions non modifiées → le testeur relit toutes les questions du lot dès la première revue (noté dans le 108).
- Non vérifié : vrai téléphone, Safari, lecteur d'écran.
- Idées créées : 112, 114, 115, 116, 117, 118.
- **Push** (accord de l'utilisateur, 25/12/2026) : `a2426be..698a031`, 35 commits, déploiement GitHub réussi. Le 108a, fusionné après, n'est **pas encore en ligne** : push à proposer.
