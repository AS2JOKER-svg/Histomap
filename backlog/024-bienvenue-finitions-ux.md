---
id: 024
titre: Bienvenue — finitions UX (bouton collant, retour en haut, « Carte 1 sur 2 », focus clavier)
statut: ready
executant: dev-front
complexite: standard
ux: oui
contenu: non
taille: S
phase: 1
fichiers: [front/src/pages/BienvenuePage.jsx, front/tests/e2e/parcours.spec.js]
---
## Contexte
Rapport UX du ticket 102 (sprint 002, `docs/audit/ux-2026-12-14-ticket-102.md`), points mineurs :
1. À 360 × 640, la carte Toumaï fait 761 px : le bouton « Suivant » est sous le pli (y = 667) et rien n'invite à défiler ; « Passer » n'est pas collant.
2. À 360 × 640, le défilement n'est pas remis à zéro entre les cartes : la carte Lucy s'affiche le haut coupé.
3. Le joueur ne sait pas qu'il y a 2 cartes ni que des questions suivent.
4. (Préexistant, élargi par le 102) Le focus clavier reste sur `body` après les transitions vers le fil rouge, la carte Toumaï et la récompense : `bouton.current` est lu dans l'effet de `BienvenuePage` (~l. 62-64) pendant l'animation de sortie d'`AnimatePresence mode="wait"`, avant le montage du nouvel écran.

Audit UX complet du 18/12/2026 (`docs/audit/ux-2026-12-18.md`, m1, piste 8) : au fil rouge, quand rien n'est choisi, le bouton plein (le plus visible) dit « Choisir plus tard ».

Lié : idée 606, point m1 (à 360 × 640, le lien « J'ai déjà une progression » de l'étape 0 est sous le pli) : réglé ici par la zone d'action collante de l'étape 0.

Structure (relevée au cadrage du sprint 004) : `BienvenuePage.jsx` (309 lignes) ; conteneur `fixed inset-0 … overflow-y-auto` (~l. 83) = c'est lui qui défile ; étapes 0 bienvenue, 1 fil rouge (~l. 119-139), 2 cartes (`Cartes`, ~l. 192), 3 questions, 4 récompense ; bouton principal `btn-accent h-[52px] w-full … mt-auto`.

## Spec
Textes validés par l'utilisateur au cadrage du sprint 004 (18/12/2026).
1. **Zone d'action collante** aux étapes 0, 1 et 2 : le bouton principal (et, à l'étape 0, le lien « J'ai déjà une progression » ; à l'étape 1, le lien « Choisir plus tard ») reste visible en bas de l'écran, au-dessus de la zone sûre (`env(safe-area-inset-bottom)`), sur un fond `bg-bg` (pas de texte qui passe dessous lisiblement), même quand le contenu dépasse la hauteur de l'écran. Pas de changement aux étapes 3 et 4.
2. **Retour en haut** : à chaque changement de carte (étape 2) et à chaque changement d'étape, le conteneur qui défile revient en haut (instantané).
3. **Compteur et sous-titre** à l'étape 2 : au-dessus de la carte, « Carte 1 sur 2 » puis « Carte 2 sur 2 » (nombre tiré de `cartes.length`), et sous le titre « Tes premières cartes » le sous-titre « Lis ces 2 cartes, puis réponds à 2 questions dessus. » (le premier nombre tiré de `cartes.length` ; le second est le nombre de questions de la bienvenue, à tirer de la donnée existante si elle existe, sinon 2).
4. **Focus clavier** : après chaque transition (étapes 0 → 1 → 2, carte suivante, 2 → 4 via les questions, récompense), le focus est sur le bouton principal du nouvel écran **une fois monté** (effet dans l'écran monté, ou `onExitComplete` / `onAnimationComplete`), avec `preventScroll`. Réduire les animations : même résultat.
5. **Fil rouge** (étape 1) : le bouton plein dit toujours « Continuer ». Il est **désactivé** (grisé, `disabled`) tant qu'aucun fil n'est choisi, et une phrase courte juste au-dessus ou en dessous dit « Choisis un fil rouge pour continuer. ». Sous le bouton, un lien discret « Choisir plus tard » (style du lien « J'ai déjà une progression » : `min-h-[44px]`, `text-muted`, souligné) passe à l'étape 2 sans fil. Tant que rien n'est choisi, le focus va sur le premier fil rouge (le bouton désactivé ne peut pas le recevoir).
6. **e2e** : dans le parcours existant « premier lancement… » de `front/tests/e2e/parcours.spec.js`, ajouter deux vérifications, sans nouveau parcours : `Continuer` est désactivé avant le choix d'un fil, et « Carte 1 sur 2 » est visible sur la carte Toumaï.

Hors périmètre : les 8 fils montrés sur 31 (inchangé), la récompense, le contenu des cartes, le reste de l'idée 606.

## Critères d'acceptation
- [ ] À 360 × 640, sur la carte Toumaï, le bouton « Suivant » est visible sans défiler (sa boîte est dans la fenêtre), et la carte reste lisible en défilant au-dessus de lui.
- [ ] À 360 × 640, à l'étape 0, « Commencer » et « J'ai déjà une progression » sont visibles sans défiler.
- [ ] Après « Suivant », la carte Lucy s'affiche le haut visible (le conteneur a `scrollTop === 0`).
- [ ] « Carte 1 sur 2 » puis « Carte 2 sur 2 » s'affichent ; le sous-titre « Lis ces 2 cartes, puis réponds à 2 questions dessus. » est présent.
- [ ] Au clavier (Tab / Entrée seulement), après chaque transition, `document.activeElement` est le bouton principal du nouvel écran (ou le premier fil rouge à l'étape 1 sans choix), jamais `body`.
- [ ] À l'étape 1 sans choix, « Continuer » est désactivé et « Choisir plus tard » mène à l'étape 2 ; après le choix d'un fil, « Continuer » est actif et mène à l'étape 2.
- [ ] « Revoir la présentation » (Profil › Réglages) suit le même parcours, sans erreur de console.
- [ ] `npm test` vert (6 e2e, avec les deux vérifications ajoutées), `npm run lint` à 0 erreur.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `BienvenuePage.jsx` — zone d'action collante (étapes 0, 1, 2)
- [ ] Étape 2 : `BienvenuePage.jsx` — retour en haut (ref du conteneur qui défile)
- [ ] Étape 3 : `BienvenuePage.jsx` (`Cartes`) — compteur et sous-titre
- [ ] Étape 4 : `BienvenuePage.jsx` — focus après montage
- [ ] Étape 5 : `BienvenuePage.jsx` — fil rouge : « Continuer » désactivé, lien « Choisir plus tard »
- [ ] Étape 6 : `front/tests/e2e/parcours.spec.js` — deux vérifications ajoutées
- [ ] Étape 7 : Notes du développeur, `npm test`, statut `review`

## Notes du développeur

## Notes du testeur
