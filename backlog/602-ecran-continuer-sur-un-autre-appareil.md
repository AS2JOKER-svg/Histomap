---
id: 602
titre: Écran « Continuer sur un autre appareil » — créer le lien, l'ouvrir, vérifier, fusionner
statut: done
executant: dev-front
complexite: haute
ux: oui
contenu: non
taille: M
phase: 6
fichiers: [front/src/pages/ReprendrePage.jsx, front/src/App.jsx, front/src/layouts/AppShell.jsx, front/src/pages/ProfilPage.jsx, front/src/pages/BienvenuePage.jsx, front/tests/e2e/parcours.spec.js]
---
## Contexte
À faire après : 601 (`front/src/lib/reprise.js`, actions `appliquerReprise` / `annulerReprise` du store). Cas principal de l'utilisateur : « je suis plus avancé sur mobile, je veux continuer sur PC ». Décisions (cadrage du sprint 003) : lien, fusion en gardant le meilleur.

Vérifié le 17/12/2026 (commit cdd248d) : sous-pages du Profil = `front/src/components/profil/SousPage.jsx` (`SousPage`, `TitreSection`, `LigneLien`) ; 4 entrées dans `front/src/pages/ProfilPage.jsx` ; partage natif puis copie : `partagerLien` dans `front/src/pages/DefiPage.jsx:47` (titre « Défi HistoMap » en dur : ne pas le réutiliser tel quel) ; onglet actif : `NAV` de `front/src/layouts/AppShell.jsx:18` ; la bienvenue s'ouvre depuis `/` tant que `onboarding` est faux (`AventurePage.jsx:174`) ; étape 0 de la bienvenue : bouton « Commencer » ; messages : `useUI().showToast`.

## Spec
1. **Route `/reprendre`** (`App.jsx`, chargée à la demande, ajoutée au plan du site en commentaire) ; `'/reprendre'` dans `match` de l'onglet Profil. Elle marche **sans** passer par la bienvenue.
2. **`ReprendrePage.jsx`**, dans `SousPage` (titre « Continuer sur un autre appareil ») :
   - **Sans lien reçu**, deux sections :
     - « Emporter ma progression » : phrase « Crée un lien avec ta progression, envoie-le-toi, puis ouvre-le sur l'autre appareil. », résumé (salles, étoiles, niveau), bouton principal « Partager mon lien » si `navigator.share` existe, et « Copier le lien » dans tous les cas. Si la copie échoue, le lien s'affiche dans un champ sélectionnable. Dessous : « Ce lien contient ta progression : garde-le pour toi. Refais-en un chaque fois que tu changes d'appareil. » Si `aRevoirOmises > 0` : « Les erreurs à revoir de n salles anciennes ne sont pas dans le lien. » Aucune salle découverte et 0 XP → pas de bouton, « Joue d'abord une salle : tu pourras ensuite l'emporter. »
     - « J'ai un lien » : champ de texte avec étiquette visible, bouton « Voir ma progression » (désactivé si vide).
   - **Lien reçu** (`?c=…` ou champ) : **rien n'est enregistré avant l'accord du joueur**. Aperçu en trois lignes, « Dans le lien », « Sur cet appareil », « Après » : salles, étoiles, niveau. Phrase : « On garde le meilleur des deux : rien n'est perdu. » Boutons « Continuer avec cette progression » et « Annuler ». Si le lien n'apporte rien : « Cet appareil est déjà à jour. » et un bouton vers l'Aventure.
   - **Lien illisible** : `abime` ou `vide` → « Ce lien est incomplet ou abîmé. Copie-le en entier, ou refais-en un. » ; `version` → « Ce lien vient d'une version plus récente de HistoMap. Recharge la page, puis réessaie. » Le champ reste disponible.
   - **Après l'accord** : fusion, adresse remplacée par `/reprendre` sans le code (bouton retour compris), message « C'est bon, tu peux continuer », résumé, bouton principal « Reprendre l'Aventure » (→ `/`) et bouton « Annuler la reprise » (remet l'état d'avant ; proposé seulement sur cet écran).
   - Ouvrir un autre lien quand la page est déjà ouverte met l'aperçu à jour.
3. **`ProfilPage.jsx`** : 5e entrée, avant « Réglages » : « Continuer sur un autre appareil », détail « Téléphone, tablette ou ordinateur », icône `monitor`.
4. **`BienvenuePage.jsx`**, étape 0 seulement : sous « Commencer », un lien discret (≥ 44 px) « J'ai déjà une progression » → `/reprendre`.
5. **`parcours.spec.js`** : un nouveau parcours (6e) : passer la bienvenue, découvrir une salle ou préparer une progression v5 dans le `localStorage`, récupérer le lien, l'ouvrir dans un **second contexte vide**, vérifier l'aperçu, accepter, vérifier salles et niveau dans le Profil, et l'absence du code dans l'adresse.
- Accessibilité : boutons ≥ 44 px, messages d'erreur et de réussite annoncés (`role="alert"` / `role="status"`), focus placé sur le titre du nouvel état, aperçu lisible par un lecteur d'écran (vrai tableau ou liste de définitions), contraste AA dans les deux thèmes, « réduire les animations » respecté. Joueur tutoyé, classes de thème uniquement.
- Hors périmètre : QR code (idée 604), mise en page PC des autres écrans (idée 605), nom Musaeum (phase 5).

## Critères d'acceptation
- [x] Parcours complet observé entre deux contextes de navigateur séparés (390 × 844 → 1440 × 900) : salles, étoiles, niveau et « à revoir » identiques à l'arrivée.
- [x] Ouvrir un lien puis « Annuler » : `localStorage.histomap_progress` inchangé. « Annuler la reprise » : `aventure`, `fiches`, `chapters` et `quizzes` redeviennent ceux d'avant.
- [x] Sur un navigateur vide, `#/reprendre?c=<code>` montre l'aperçu sans passer par la bienvenue, puis `#/` ouvre la carte du parcours à la bonne salle.
- [x] Lien coupé au milieu → message d'erreur, aucune erreur de console, rien d'enregistré.
- [x] Après l'accord, l'adresse ne contient plus `c=`, et le bouton retour ne repropose pas la fusion.
- [x] À 360 × 640, 390 × 844 et 1440 × 900, clair et sombre : aucun défilement horizontal, boutons ≥ 44 px.
- [x] `git diff main --stat` → seulement les 6 fichiers du ticket (et le ticket).
- [x] `npm test` → vert, 6 parcours e2e.

## Journal de relais
Dernier moteur : Claude Code (opus) | Heure : 18/12/2026 | En cours : terminé (review après correction UX)
- [x] Étape 1 : `front/src/App.jsx` (route) et `front/src/layouts/AppShell.jsx` (onglet Profil)
- [x] Étape 2 : `front/src/pages/ReprendrePage.jsx` — « Emporter ma progression » et « J'ai un lien »
- [x] Étape 3 : `front/src/pages/ReprendrePage.jsx` — aperçu, erreurs, accord, annulation
- [x] Étape 4 : `front/src/pages/ProfilPage.jsx` (entrée) et `front/src/pages/BienvenuePage.jsx` (lien de l'étape 0)
- [x] Étape 5 : `front/tests/e2e/parcours.spec.js` — parcours entre deux contextes
- [x] Étape 6 : Notes du développeur, `npm test`, statut `review`
- [x] Correction après UX (M1, m2, m3) : `ReprendrePage.jsx`, `parcours.spec.js`, `npm test`, statut `review`

## Notes du développeur
Claude Code (opus), palier 3 du relais, 18/12/2026.

**Fichiers** (`git diff main --stat` : les 6 fichiers du ticket + le ticket, 427 lignes ajoutées, 17 retirées ; `front/src/lib/reprise.js` et le store intacts)
- `front/src/pages/ReprendrePage.jsx` (nouveau) : écran complet. États : `accueil` (Emporter + J'ai un lien), `erreur`, `apercu`, `a-jour`, `fait`. Texte lu = champ envoyé, sinon `?c=` de l'adresse ; `lireReprise(texte, { jour })` puis `fusionner(...)` en mémoire pour l'aperçu, `apporteQuelqueChose` pour « déjà à jour » ; seul « Continuer avec cette progression » appelle `appliquerReprise` (qui rend l'état d'avant, gardé pour « Annuler la reprise »).
- `front/src/App.jsx` : route `reprendre` chargée à la demande, plan du site (et « 5 entrées » du Profil).
- `front/src/layouts/AppShell.jsx` : `'/reprendre'` dans `match` de l'onglet Profil.
- `front/src/pages/ProfilPage.jsx` : 5e entrée avant « Réglages » (icône `monitor`).
- `front/src/pages/BienvenuePage.jsx` : étape 0, lien « J’ai déjà une progression » sous « Commencer » (44 px, `text-muted` souligné : discret).
- `front/tests/e2e/parcours.spec.js` : 6e parcours ; les écouteurs d'erreurs du fixture sont sortis dans `surveiller(page, erreurs)` pour surveiller aussi la page du second contexte (comportement du fixture inchangé).

**Choix d'interface**
- Un lien qui arrive par l'adresse ne montre que l'état utile (aperçu, erreur, déjà à jour) : sur 360 × 640 le message et les boutons sont visibles sans défiler. En erreur, seule la section « J’ai un lien » reste, message au-dessus du champ (`role="alert"`, champ relié par `aria-describedby`).
- Aperçu : vrai `<table>` (`th scope="col"` / `scope="row"`, légende masquée « Salles, étoiles et niveau »), ligne « Après » mise en avant ; titre de l'aperçu = la phrase de la spec « On garde le meilleur des deux : rien n’est perdu. » (pas de titre inventé).
- Focus : à chaque nouvel état (et à chaque autre lien ouvert), sur le `h2` de l'état (`tabIndex=-1`, sans cadre : ce n'est pas une commande) ; pas de focus forcé à l'ouverture sans lien. Réussite et « déjà à jour » dans un `role="status"` limité au titre.
- Résumé (salles, étoiles, niveau) en trois cases comme le Profil (`dl`), chiffres Cormorant `lining-nums`, étoile en `--carte-etoiles`.
- Sans `navigator.share`, « Copier le lien » devient le bouton principal. Copie refusée → champ en lecture seule, sélection au focus.
- Venue de la bienvenue (`state.depuis`) : la flèche retour ramène à la bienvenue (« Retour à la bienvenue ») au lieu du Profil, l'état est gardé quand l'adresse perd le code.
- Pas d'animation propre (la transition de page de la coque suffit) : rien à couper pour « réduire les animations ».

**Écarts / textes ajoutés (non écrits dans la spec)** : apostrophes typographiques (’) comme le reste de l'app ; message de copie réussie « Lien copié : envoie-le-toi, puis ouvre-le sur l’autre appareil » (toast) ; message après « Annuler la reprise » « Reprise annulée : cet appareil a retrouvé sa progression d’avant » (toast, retour à l'écran d'accueil) ; étiquettes « Colle ici le lien de ton autre appareil » (champ) et « Ton lien : sélectionne-le, puis copie-le » (lien affiché si la copie échoue) ; titre du partage natif « Ma progression HistoMap » ; singulier « de 1 salle ancienne ». Bouton de « déjà à jour » : « Reprendre l’Aventure » (même libellé que l'écran de réussite).

**Commandes et résultats**
- `npm run lint` → 0 erreur, 21 avertissements (aucun dans les fichiers créés ; ceux d'`AppShell.jsx` lignes 57 et 110 existaient déjà).
- `npm run test:cible -- --dry-run` → niveau complet (AppShell.jsx), donc `npm test`.
- `npm test` (racine) → code 0 : lint 0 erreur, contenu et validateurs OK, « ✅ Aventure : 95 tests réussis », build OK, **6 passed (24.1s)** en e2e.
- Le 6e parcours échoue bien si la fusion est cassée (vérifié deux fois avec `npx vite build` + `npx playwright test -g "autre appareil"`, puis `git checkout front/src/lib/reprise.js`) : `fusionner` qui rend l'état sans changement → « element(s) not found » sur le titre de l'aperçu ; fusion sans les listes « À revoir » → Profil différent (« Rien à revoir pour l’instant » au lieu de « 2 cartes et 1 question »). NB : `npm run build` refuse déjà ces deux cassures (tests unitaires de `prebuild`).

**Observation (script jetable `/private/tmp/claude-501/s/565975399527/scratchpad/verif602.mjs`, app compilée servie par `vite preview` sur 4173, arrêté ensuite)** — 123 vérifications OK, 0 échec :
- A (390 × 844 tactile, progression v5 préparée : 1 salle, 2 ★, 450 XP, 2 cartes + 1 question à revoir) → lien de 400 caractères → B (1440 × 900, vide) : aperçu sans bienvenue, `histomap_progress` absent avant l'accord ; « Annuler » → toujours absent, plus de `c=` ; lien coupé (champ et adresse) → « Ce lien est incomplet ou abîmé… », rien d'enregistré ; accord → adresse `#/reprendre`, focus sur « C’est bon, tu peux continuer », retour arrière sans aperçu ; Profil A = Profil B (niveau 4, 1 salle, 2 ★, « 2 cartes et 1 question ») ; `#/` ouvre la carte avec le même « Jouer » que A (`europe-paleo`).
- C : accord puis « Annuler la reprise » → `aventure`, `fiches`, `chapters`, `quizzes` identiques à avant (comparaison JSON du `localStorage`).
- D : un second lien ouvert sur la page déjà affichée met l'aperçu à jour (niveau 4 → 9) et remet le focus sur le titre.
- 360 × 640, 390 × 844, 1440 × 900, clair et sombre, 8 écrans chacun (bienvenue, accueil vide, accueil avec progression, aperçu, réussite, erreur, déjà à jour, Profil) : aucun défilement horizontal, toutes les cibles de `main` ≥ 44 px, aucune erreur de console.
- Captures : `/private/tmp/claude-501/s/565975399527/scratchpad/<écran>-<largeur>x<hauteur>-<light|dark>.png` avec écran = `bienvenue`, `bienvenue-bas`, `accueil-vide`, `accueil`, `apercu`, `fait`, `erreur`, `a-jour`, `profil` (ex. `/private/tmp/claude-501/s/565975399527/scratchpad/apercu-360x640-light.png`, `/private/tmp/claude-501/s/565975399527/scratchpad/fait-390x844-light.png`, `/private/tmp/claude-501/s/565975399527/scratchpad/erreur-360x640-dark.png`, `/private/tmp/claude-501/s/565975399527/scratchpad/apercu-1440x900-dark.png`), plus `/private/tmp/claude-501/s/565975399527/scratchpad/profil-entree-390x844-light.png` et `-dark.png` (entrée du Profil, 64 px). Les captures « pleine page » montrent la barre d'onglets fixe au milieu : artefact de capture, pas de l'app.

**Points d'attention**
- À 360 × 640, le lien « J’ai déjà une progression » de la bienvenue est sous « Commencer » : il faut défiler un peu pour le voir (`bienvenue-bas-360x640-light.png`) ; à 390 × 844 il est visible d'emblée.
- `aRevoirOmises > 0` n'arrive qu'au-delà de 2 000 caractères : branche relue mais pas observée à l'écran.
- `CLAUDE.md` annonce 84 tests unitaires et 5 parcours e2e : il y en a maintenant 95 (ticket 601) et 6 (ce ticket).

### Correction après UX (18/12/2026, Claude Code opus)
- **M1** (`ReprendrePage.jsx`) : venu de la bienvenue (`state.depuis === 'bienvenue'`), l'écran sans lien ne montre que « J’ai un lien » (le titre de cette section reçoit alors le focus au retour à l'accueil). Surtitres `eyebrow` « Sur l’ancien appareil » (au-dessus d'« Emporter ma progression ») et « Sur le nouvel appareil » (au-dessus de « J’ai un lien », donc aussi sur l'écran d'erreur). Sous « J’ai un lien », la phrase demandée, au mot près : « Sur ton ancien appareil, ouvre Profil › Continuer sur un autre appareil, touche « Partager mon lien » (ou « Copier le lien ») et envoie-le-toi. Ouvre ensuite ce lien ici, ou colle-le ci-dessous. » (« (ou « Copier le lien ») » ajouté le 18/12 à la demande du chef de projet : sans partage natif, seul ce bouton existe) (espaces ordinaires avant « › » et dans les guillemets, comme le reste du fichier).
- **m2** : un lien illisible ouvert par l'adresse remplit le champ avec le lien entier reconstruit par `lienReprise(code)` (le joueur voit l'adresse qu'il a reçue, coupée) ; un texte collé illisible reste dans le champ (il n'est vidé qu'après « Annuler » ou l'accord).
- **m3** : lignes du tableau « Sur l’autre appareil », « Sur cet appareil », « Après la reprise ». Parcours e2e : la ligne cherchée devient `/^Après la reprise/`.
- Rien d'autre (m1 à 360 × 640, m4 et cosmétiques hors correction). Fichiers : `front/src/pages/ReprendrePage.jsx`, `front/tests/e2e/parcours.spec.js`, le ticket.
- Vérification (script jetable `/private/tmp/claude-501/s/565975399527/scratchpad/corr/verif-corr.mjs`, app compilée sur `vite preview` 4173, arrêté ensuite) : 72 vérifications OK, 0 échec, à 360 × 640 et 390 × 844, clair et sombre — depuis la bienvenue (pas d'« Emporter », un seul surtitre, phrase d'aide), depuis le Profil (deux surtitres, phrase), erreur par l'adresse (champ = lien reçu) et par texte collé (texte gardé), aperçu (en-têtes de ligne exacts) ; aucun défilement horizontal, cibles de `main` ≥ 44 px, aucune erreur de console. Captures : `/private/tmp/claude-501/s/565975399527/scratchpad/corr/<écran>-<l>x<h>-<light|dark>.png` (vue) et `…-page.png` (pleine page), écran = `depuis-bienvenue`, `depuis-profil`, `erreur-adresse`, `apercu` (ex. `/private/tmp/claude-501/s/565975399527/scratchpad/corr/depuis-bienvenue-360x640-light.png`, `/private/tmp/claude-501/s/565975399527/scratchpad/corr/erreur-adresse-360x640-dark.png`, `/private/tmp/claude-501/s/565975399527/scratchpad/corr/depuis-profil-390x844-dark-page.png`, `/private/tmp/claude-501/s/565975399527/scratchpad/corr/apercu-360x640-light.png`).
- `npm run lint` → 0 erreur, 21 avertissements (aucun dans `ReprendrePage.jsx`). `npm test` (racine) → code 0 : « ✅ Aventure : 95 tests réussis », build OK, e2e **6 passed (22.1s)**.

## Notes du testeur
### Verdict du 2026-12-18 : VALIDÉ
- Tests : `npm test` (racine) → code 0 en 70 s (budget 90 s) : lint 0 erreur (21 avertissements, aucun dans les fichiers du ticket), contenu et validateurs OK, « Aventure : 95 tests réussis », build OK, e2e **6 passed (35,3 s)** (6 parcours ≤ 8).
- Critères (scripts Playwright jetables, app compilée, contextes séparés ; `/private/tmp/claude-501/s/565975399527/scratchpad/revue602/v.mjs` et `l.mjs`) :
  - Parcours téléphone 390 × 844 → ordinateur 1440 × 900 vide : salles, XP, étoiles, `toReview` et `failed` identiques, `onboarding` repris ✅
  - « Annuler » : `histomap_progress` absent (navigateur vide) puis identique octet pour octet (navigateur avec progression) ; « Annuler la reprise » : `aventure`, `fiches`, `chapters`, `quizzes` identiques à l'avant ; bouton absent du Profil ✅
  - Navigateur vide + `#/reprendre?c=…` : aperçu direct (pas de bienvenue), focus sur le titre, rien d'enregistré ; `#/` → même « Jouer » que l'appareil source (`europe-paleo`) ✅ ; depuis la bienvenue (360 × 640) : lien ≥ 44 px, retour « Retour à la bienvenue », carte du parcours après l'accord ✅
  - Lien coupé, `c=` vide, caractères bidon, coupé dans le champ → `role="alert"` « incomplet ou abîmé », rien d'enregistré, 0 erreur de console ✅ ; version 2 (CRC valide) → message « version plus récente », rien d'enregistré ✅ ; champ vide → bouton désactivé, espaces autour du lien tolérés ✅
  - Après l'accord : adresse `#/reprendre` sans `c=` ; entrée du lien remplacée (retour arrière depuis `about:blank` → lien : on quitte l'app, aucun aperçu reproposé) ✅ ; relire le même lien → « Cet appareil est déjà à jour » ✅
  - 360 × 640, 390 × 844, 1440 × 900, clair et sombre, 7 écrans chacun (bienvenue, vide, aperçu, réussite, accueil avec progression, erreur, profil) : 0 défilement horizontal, aucun bouton/champ de `main` < 44 px ✅ (captures lues : aperçu sombre 360, réussite claire 390, erreur sombre 360)
  - `git diff main...ticket/602 --stat` : 6 fichiers du ticket + le ticket ✅
- Diff : conforme (aucun `.env`, aucun fichier généré, aucun id modifié, `lib/` et store intacts, logique de fusion dans `lib/reprise.js` ; l'extraction `surveiller()` du fixture e2e garde le même comportement, aucun test retiré ou affaibli ; tutoiement, classes de thème, apostrophes typographiques).
- Textes ajoutés hors spec : acceptables (2 toasts, 2 étiquettes de champ, titre de partage « Ma progression HistoMap », retour « Retour à la bienvenue », singulier « 1 salle ancienne ») : tous tutoyés, sans valeur de jeu inventée.
- Nouveau test e2e : prouve bien le passage d'un appareil à l'autre (second contexte vide, URL réelle du lien, aperçu « Après » = chiffres du téléphone, rien d'enregistré avant l'accord, adresse sans `c=`, Profil identique salles / étoiles / niveau / « À revoir »). Un seul test, aucun doublon de la suite unitaire.
- Relecture factuelle (contenu) : sans objet (ticket non contenu).
- Corrections demandées : aucune.
- Remarques non bloquantes :
  1. À 360 × 640, « J'ai déjà une progression » est sous la ligne de flottaison de la bienvenue, juste sous le bouton « Commencer » : défilement nécessaire (visible d'emblée à 390 × 844). À regarder au passage du testeur UX.
  2. Navigation vers `#/reprendre` depuis `#/reprendre` (même composant, pas de remontage) conserve l'écran « C'est bon » : sans effet réel (le Profil remonte la page), mentionné pour mémoire.
  3. `CLAUDE.md` annonce encore « 84 tests unitaires » et « 5 tests e2e » : réalité 95 et 6 (à mettre à jour sur `main`).
  4. Branche `aRevoirOmises > 0` (message « erreurs à revoir de n salles anciennes ») non observée à l'écran, relue seulement.

### Renvoi par le chef de projet (18/12/2026), après le testeur UX (verdict MAJEUR, `docs/audit/ux-2026-12-18-ticket-602.md`)
Corrections à faire (une seule boucle) :
1. **M1** : ouvert depuis la bienvenue (`state.depuis === 'bienvenue'`), l'écran ne montre **que** « J'ai un lien », sans « Emporter ma progression ». Dans tous les cas, deux surtitres (classe `eyebrow`) : « Sur l'ancien appareil » au-dessus de « Emporter ma progression », « Sur le nouvel appareil » au-dessus de « J'ai un lien ». Sous le titre « J'ai un lien », la phrase : « Sur ton ancien appareil, ouvre Profil › Continuer sur un autre appareil, touche « Partager mon lien » (ou « Copier le lien ») et envoie-le-toi. Ouvre ensuite ce lien ici, ou colle-le ci-dessous. »
2. **m2** : lien illisible : le champ est prérempli avec le texte reçu (lien de l'adresse ou texte collé), pour que le joueur voie ce qui manque.
3. **m3** : libellés du tableau d'aperçu : « Dans le lien » → « Sur l'autre appareil » ; « Après » → « Après la reprise ».
Hors correction : m1 (lien sous la ligne de flottaison à 360 × 640), m4, cosmétiques et points hors ticket.

### Verdict du 2026-12-18 (revue 2, après la correction M1 / m2 / m3) : VALIDÉ
- Tests : `npm test` (racine) → code 0 en 51 s (budget 90 s) : lint 0 erreur, contenu et validateurs OK, tests unitaires de l'Aventure OK, build OK, e2e **6 passed (22,8 s)** (6 parcours ≤ 8, aucun test retiré ni affaibli : seul le motif de ligne du parcours passe à `/^Après la reprise/`).
- Critères (les 8 déjà cochés au premier passage ; code de `lib/` et du store inchangé, `git diff main...ticket/602 -- front/src/lib front/src/store` vide, `VERSION` donc inchangée, rien écrit avant l'accord) : ✅. Revérification de la correction par script Playwright jetable (app compilée, 360 × 640 clair et 390 × 844 sombre) :
  - Depuis la bienvenue : « Emporter ma progression » absent, un seul surtitre « Sur le nouvel appareil », phrase d'aide exacte avec « (ou « Copier le lien ») » ✅
  - Depuis le Profil (`#/reprendre`) : les deux surtitres « Sur l'ancien appareil » / « Sur le nouvel appareil » ✅
  - Lien d'adresse coupé : `role="alert"` « incomplet ou abîmé », champ prérempli avec le lien reçu en entier, `histomap_progress` absent, 0 erreur de console, aucun défilement horizontal ✅ ; cibles ≥ 44 px (retour 44, champ 94, bouton 48 ; une première mesure prise en pleine transition de page était fausse, remesurée stable) ✅
  - Libellés du tableau « Sur l'autre appareil » / « Sur cet appareil » / « Après la reprise » : relus dans le diff, couverts par le parcours e2e (qui cherche la ligne `/^Après la reprise/`) ✅
- Diff : conforme pour `front/` (6 fichiers du ticket). Hors liste `fichiers` mais admis (pilotage) : `docs/audit/ux-2026-12-18-ticket-602.md` et ses 6 captures. Aucun `.env`, rien de généré, tutoiement, classes de thème.
- Relecture factuelle (contenu) : sans objet (ticket non contenu).
- Corrections demandées : aucune.
- Remarques non bloquantes : (1) m1 (lien de la bienvenue sous la ligne de flottaison à 360 × 640) hors correction, laissé tel quel ; (2) `CLAUDE.md` annonce encore 84 tests unitaires et 5 e2e (réalité : 95 et 6) à mettre à jour sur `main` ; (3) branche `aRevoirOmises > 0` toujours relue seulement.
