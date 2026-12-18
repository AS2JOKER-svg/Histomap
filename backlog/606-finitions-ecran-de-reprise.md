---
id: 606
titre: Finitions de l'écran « Continuer sur un autre appareil »
statut: done
executant: dev-front
complexite: standard
ux: oui
contenu: non
taille: S
phase: 6
fichiers: [front/src/pages/ReprendrePage.jsx, front/src/layouts/AppShell.jsx]
---
## Contexte
Remarques non bloquantes des deux tests UX du ticket 602 (18/12/2026), laissées hors de la boucle de correction. Rapports : `docs/audit/ux-2026-12-18-ticket-602.md` (m1, m4, c1 à c4) et `docs/audit/ux-2026-12-18-ticket-602-revue2.md` (n1 à n3). Peut se faire avec la refonte visuelle (phase 4) ou avec le 604 (QR code), qui touche le même écran.

Points à trier au cadrage :
- **m1** (prévu dans le ticket 024, sprint 004 : zone d'action collante de l'étape 0) : à 360 × 640, le lien « J'ai déjà une progression » de la bienvenue est sous la ligne de flottaison (il faut défiler d'environ 54 px).
- **n1** : depuis la bienvenue, l'onglet « Profil » de la barre du bas est surligné sur `#/reprendre`, alors que le joueur n'a encore rien commencé.
- **n2** : à 360 × 640, depuis le Profil d'un joueur sans salle, le bloc « Emporter » vide pousse « J'ai un lien » à moitié sous la ligne de flottaison. Idée : réduire « Emporter » quand il n'y a rien à emporter.
- **n3** : lien illisible : le champ prérempli coupe l'adresse après 4 lignes.
- **m4** : l'aperçu ne montre pas les listes « À revoir », qui voyagent pourtant avec le lien.
- **c1** : le bouton « Voir ma progression » désactivé ressemble à un bouton cassé.
- **c2** : le titre de page passe sur 2 lignes à 360 et 390 px.
- **c4** : le titre de l'écran de réussite est petit à côté du bloc vert.
- Jamais observé à l'écran : la phrase sur les salles « à revoir » qui ne tiennent pas dans le lien (`aRevoirOmises > 0`, relue dans le code et couverte par les tests unitaires du 601).
- Rouvrir `#/reprendre` après une reprise garde l'écran de réussite (relevé au premier passage du 602).
## Spec
Périmètre retenu au sprint 004 (18/12/2026, accord de l'utilisateur : « go 606 ») : n1, n2, n3, c1, c4. Le point m1 est réglé par le ticket 024. Restent en idée (614) : m4, c2, l'écran de réussite qui reste à la réouverture, la phrase `aRevoirOmises` jamais vue à l'écran.

Relevé dans le code : `front/src/pages/ReprendrePage.jsx` (357 lignes). `Emporter` va de ~l. 182 à 258 (`rien` à ~l. 185, carte « Joue d'abord une salle » à ~l. 215, champ du lien `rows={4}` à ~l. 238). `JaiUnLien` va de ~l. 261 à 303 (champ `rows={3}` à ~l. 289, bouton « Voir ma progression » `disabled={!champ.trim()}` à ~l. 297). Titre de réussite à ~l. 162 (`TITRE` = 24 px). La navigation de `front/src/layouts/AppShell.jsx` (~l. 17) range `/reprendre` sous l'onglet Profil.

1. **n1** : arrivé depuis la bienvenue (`location.state?.depuis === 'bienvenue'`), aucun onglet n'est surligné sur `#/reprendre`, ni dans la barre du bas ni dans le menu PC. Depuis le Profil, l'onglet Profil reste surligné comme aujourd'hui.
2. **n2** : quand il n'y a rien à emporter (`rien`), le bloc « Emporter » se réduit. On garde le surtitre et le titre, puis une seule phrase courte, « Joue d'abord une salle : tu pourras ensuite l'emporter. ». La phrase d'explication et le cadre `card` disparaissent. À 360 × 640, depuis le Profil d'un joueur sans salle, le titre « J'ai un lien » et le haut de son champ sont visibles sans défiler.
3. **n3** : les deux champs de lien (lien affiché d'« Emporter », et lien prérempli illisible de « J'ai un lien ») grandissent avec leur contenu jusqu'à 8 lignes, puis défilent. Pour un lien de 2 000 caractères, la fin reste atteignable.
4. **c1** : sous « Voir ma progression » désactivé, une phrase courte, « Colle d'abord le lien reçu. » (`text-sm text-muted`), visible seulement quand le champ est vide. Même principe que « Continuer » au fil rouge (ticket 024).
5. **c4** : le titre de l'écran de réussite (« C'est bon, tu peux continuer ») passe à la taille d'un titre de page (`text-[28px]` au moins), sans déborder à 360 px.

Hors périmètre : tout changement de `front/src/lib/reprise.js` ou du store, les textes du titre de page (c2), l'aperçu des listes « À revoir » (m4).

## Critères d'acceptation
- [x] Depuis la bienvenue (« J'ai déjà une progression »), sur `#/reprendre` : aucun lien de la barre du bas ni du menu PC n'a `aria-current="page"`. Depuis le Profil : l'onglet Profil a `aria-current="page"`.
- [x] 360 × 640, joueur sans salle, depuis le Profil : la boîte du titre « J'ai un lien » est dans la fenêtre sans défiler.
- [x] Champ de lien avec un code de 2 000 caractères : la hauteur suit le contenu jusqu'à 8 lignes et le champ défile au-delà ; à 360 px, aucun débordement horizontal (`scrollWidth <= 360`).
- [x] Champ vide : « Voir ma progression » est désactivé et « Colle d'abord le lien reçu. » est visible. Champ rempli : la phrase disparaît.
- [x] Le titre de réussite mesure au moins 28 px (taille de police calculée) et ne déborde pas à 360 px.
- [x] Le parcours e2e de la reprise (6e parcours) passe sans modification affaiblie. `npm test` est vert (96 tests unitaires, 6 e2e) et `npm run lint` est à 0 erreur.

## Journal de relais
Dernier moteur : agent Claude Code dev-front (palier 3) | Heure : 18/12/2026 | En cours : terminé
- [x] Étape 1 : `front/src/layouts/AppShell.jsx` : onglet non surligné depuis la bienvenue
- [x] Étape 2 : `front/src/pages/ReprendrePage.jsx` (`Emporter`) : bloc réduit quand `rien`
- [x] Étape 3 : `front/src/pages/ReprendrePage.jsx` : champs de lien à hauteur variable (8 lignes au plus)
- [x] Étape 4 : `front/src/pages/ReprendrePage.jsx` (`JaiUnLien`) : phrase sous le bouton désactivé
- [x] Étape 5 : `front/src/pages/ReprendrePage.jsx` : titre de réussite plus grand
- [x] Étape 6 : Notes du développeur, `npm test`, statut `review`

## Notes du développeur
**Fichiers touchés** : `front/src/layouts/AppShell.jsx`, `front/src/pages/ReprendrePage.jsx`, ce ticket. Rien dans `lib/reprise.js` ni le store.

**Fait**
1. n1 : `isNavActive(item, pathname, state)` renvoie faux pour tous les onglets sur `/reprendre` quand `state.depuis === 'bienvenue'` (barre du bas et menu PC). L'état est conservé par la redirection interne de `sansCode()`.
2. n2 : si `rien`, `Emporter` n'affiche que surtitre, titre et la phrase « Joue d’abord une salle : tu pourras ensuite l’emporter. » (plus de cadre `card`, la phrase d'explication n'apparaît que quand il y a quelque chose à emporter).
3. n3 : nouveau petit composant local `ChampAuto` (textarea qui ajuste sa hauteur dans un `useLayoutEffect`, recalculée au redimensionnement) : `rows` = minimum, 8 lignes au plus (`LIGNES_MAX`), puis défilement interne. Utilisé pour les deux champs.
4. c1 : sous « Voir ma progression » désactivé, « Colle d’abord le lien reçu. » (`text-sm text-muted`), reliée au bouton par `aria-describedby`, absente dès que le champ est rempli.
5. c4 : titre de réussite à 28 px (`TITRE_REUSSITE`, `min-w-0` pour qu'il passe à la ligne sans déborder).

**Vérifications** (Playwright jetable hors dépôt, sur `npm run build` + `vite preview`, 360 × 640 et 1440 × 900 ; serveur arrêté) :
- Depuis la bienvenue : 0 `aria-current` sur les deux barres ; depuis le Profil : « Profil » seul est `aria-current` (aux deux largeurs).
- 360 × 640, joueur sans salle, depuis le Profil : titre « J'ai un lien » en haut 352 px, bas 382 px (fenêtre de 640 px), champ commence à 552 px, sans défiler. (1440 × 900 : titre à 301 px.)
- Champ de 2 000 caractères : hauteur 214 px = 8 lignes de 24 px + cadre, `overflow-y: auto`, `scrollTop` max atteint (fin atteignable) ; `scrollWidth` du document = 360 à 360 px (1440 à 1440 px). Champ de 3 caractères : 94 px (3 lignes) ; 5 lignes : 142 px. Lien affiché d'« Emporter » (1re salle jouée) : plafonné à 182 px à 360 px et défilant, aucun débordement.
- Champ vide : bouton désactivé et phrase visible ; rempli : bouton actif et phrase absente.
- Titre de réussite : 28 px calculés, largeur 276 px à 360 px (aucun débordement, il passe sur 2 lignes), 313 px à 1440 px.
- Aucune erreur de page JS pendant les parcours.

**Tests** : `npm run lint` → 0 erreur (21 avertissements déjà présents, aucun dans mes fichiers) ; `npm test` → vert : 96 tests unitaires réussis, build, 6 e2e passés (6e parcours « continuer sur un autre appareil » inchangé).

**Points d'attention** : à 360 × 640 le haut du champ « J'ai un lien » passe sous la barre du bas (le titre est entièrement visible, le champ commence à 552 px pour une barre qui débute vers 572 px). Je n'ai pas vérifié le thème sombre au pixel : aucune couleur nouvelle (classes `text-muted`, `text-ink`).

## Notes du testeur
### Verdict du 2026-12-18 : VALIDÉ
- Tests : `npm test` → vert (relancé par moi : lint 0 erreur, build, 6 e2e passés, dont le 6e « continuer sur un autre appareil » inchangé) ; `npm --prefix front run test:unit` → 96 tests réussis. Aucun test ajouté ni modifié (budgets non concernés).
- Critères (vérifiés par un Playwright jetable hors dépôt sur `vite preview`, 360 × 640 et 1440 × 900, thèmes clair et sombre) :
  - n1 ✅ depuis la bienvenue : 0 `aria-current` visible aux deux largeurs ; depuis le Profil : « Profil » seul. Lien ouvert depuis l'adresse (`#/reprendre?c=abc`) : « Profil » surligné, comme avant. `isNavActive` ne change de résultat que pour `/reprendre` + `state.depuis === 'bienvenue'` ; l'état survit à `sansCode()` (`navigate(..., { replace, state })`). Aucun autre écran touché.
  - n2 ✅ au sens du critère : titre « J'ai un lien » à 352-382 px, fenêtre de 640 px, sans défiler. Bloc « Emporter » réduit à surtitre, titre et une phrase.
  - n3 ✅ 2 000 caractères : hauteur 214 px (8 lignes + cadre), `overflow-y: auto`, fin atteignable (`scrollTop` = max), `scrollWidth` = 360 (1440 à 1440). 3 caractères : 94 px ; vide : 94 px. Redimensionnement : 214 -> 190 px à 360 -> 700 px, donc il suit. `ChampAuto` : effet sur `[value]` seulement, ne change que `style` (pas d'état), donc pas de boucle de rendu ; écouteur `resize` retiré au démontage.
  - c1 ✅ champ vide : bouton désactivé et « Colle d'abord le lien reçu. » visible ; champ rempli : phrase absente (0 occurrence).
  - c4 ✅ 28 px (`text-[28px]`, `min-w-0`) ; non-débordement à 360 px relevé par le développeur (276 px) et confirmé par `scrollWidth` = 360 sur l'écran.
  - Parcours e2e / `npm test` / lint ✅ (voir Tests).
- Diff : conforme (3 fichiers : les 2 de la liste + le ticket ; aucun `.env`, rien dans `lib/reprise.js` ni le store, aucun test touché). Aucune erreur de page JS pendant mes parcours.
- Relecture factuelle (contenu) : sans objet (ticket d'interface).
- Thème sombre : capture 360 × 640 relue, lisible, aucune couleur nouvelle (`text-muted`, `text-ink`).
- Réserve non bloquante (point soulevé par le développeur) : à 360 × 640, le champ de « J'ai un lien » commence à 552 px et la barre du bas à 571 px ; on voit donc le titre, la phrase et le libellé, mais seulement ~19 px (bord haut) du champ. Le critère écrit (boîte du titre dans la fenêtre) est rempli ; l'esprit du n2 (« le haut de son champ visible ») l'est à peine, et le champ n'est pas encore utilisable sans défiler. Le gain restant est limité par le titre de page sur 2 lignes (c2, hors périmètre, idée 614) ; à reprendre avec lui.
