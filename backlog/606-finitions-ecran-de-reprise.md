---
id: 606
titre: Finitions de l'écran « Continuer sur un autre appareil »
statut: ready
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
- [ ] Depuis la bienvenue (« J'ai déjà une progression »), sur `#/reprendre` : aucun lien de la barre du bas ni du menu PC n'a `aria-current="page"`. Depuis le Profil : l'onglet Profil a `aria-current="page"`.
- [ ] 360 × 640, joueur sans salle, depuis le Profil : la boîte du titre « J'ai un lien » est dans la fenêtre sans défiler.
- [ ] Champ de lien avec un code de 2 000 caractères : la hauteur suit le contenu jusqu'à 8 lignes et le champ défile au-delà ; à 360 px, aucun débordement horizontal (`scrollWidth <= 360`).
- [ ] Champ vide : « Voir ma progression » est désactivé et « Colle d'abord le lien reçu. » est visible. Champ rempli : la phrase disparaît.
- [ ] Le titre de réussite mesure au moins 28 px (taille de police calculée) et ne déborde pas à 360 px.
- [ ] Le parcours e2e de la reprise (6e parcours) passe sans modification affaiblie. `npm test` est vert (96 tests unitaires, 6 e2e) et `npm run lint` est à 0 erreur.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `front/src/layouts/AppShell.jsx` : onglet non surligné depuis la bienvenue
- [ ] Étape 2 : `front/src/pages/ReprendrePage.jsx` (`Emporter`) : bloc réduit quand `rien`
- [ ] Étape 3 : `front/src/pages/ReprendrePage.jsx` : champs de lien à hauteur variable (8 lignes au plus)
- [ ] Étape 4 : `front/src/pages/ReprendrePage.jsx` (`JaiUnLien`) : phrase sous le bouton désactivé
- [ ] Étape 5 : `front/src/pages/ReprendrePage.jsx` : titre de réussite plus grand
- [ ] Étape 6 : Notes du développeur, `npm test`, statut `review`

## Notes du développeur
## Notes du testeur
