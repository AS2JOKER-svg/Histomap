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
