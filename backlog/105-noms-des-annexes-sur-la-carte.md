---
id: 105
titre: Annexes compréhensibles sur la carte du parcours
statut: done
executant: dev-front
ux: oui
contenu: non
complexite: haute
taille: M
phase: 1
fichiers: [front/src/components/aventure/CarteParcours.jsx, front/src/components/aventure/AnnexesSheet.jsx, front/src/lib/carteParcours.js, front/src/lib/aventure.js, front/src/pages/AventurePage.jsx, front/scripts/test-aventure.mjs, front/GUIDE_EDITION.md, front/src/components/aventure/SalleSheet.jsx, front/src/index.css, front/scripts/lib/parcours.mjs]
---
## Contexte
Les bulles d'annexes n'affichent que des initiales (`front/src/components/aventure/CarteParcours.jsx:270` : « PS », « CN », « EN », « Mé ») : un débutant ne sait pas ce que c'est avant de toucher. La mise en page (`front/src/lib/carteParcours.js`, `disposerCarte`) est testée sur 990 cartes (aucun chevauchement, rien hors de l'écran). Voir `docs/ETAT_DES_LIEUX.md` §5.8.
Audit UX complet du 18/12/2026 (`docs/audit/ux-2026-12-18.md`, M3) : confirmé ; bulles de deux lettres à 11 px, dont des doublons (« Ch » et « Mé » deux fois), « +8 » et cadenas non expliqués ; noms courts des nœuds en 11-12 px.

## Spec
**Choix de l'utilisateur (25/12/2026) : un bouton « N annexes » par salle**, à la place de l'îlot de bulles. Il ouvre la liste qui existe déjà (`AnnexesSheet`), où chaque annexe a son nom entier, sa date, son continent et son état. Raison : l'îlot ne fait que 94 px de large et 85 des 163 annexes ont un nom de plus de 14 caractères (jusqu'à 38). Le bouton indique aussi le nombre déjà fait (« 2 / 5 »).

Détail :
- Toute salle qui a au moins une annexe a un bouton (≥ 44 px de haut, texte ≥ 12 px, contraste AA dans les deux thèmes), relié à sa salle par le pointillé actuel, du côté opposé à la route. « 1 annexe » au singulier.
- États visibles sans ouvrir : toutes fermées (cadenas, bord pointillé), au moins une à faire (bord plein), toutes faites (doré) ; pastille quand une annexe est commencée.
- `AnnexesSheet` : la liste montre aussi les annexes commencées (« à reprendre ») ; une phrase explique le mot (texte corrigé après la revue, voir l'étape 8).
- Les liens `?annexes=<id>` et `?salle=<id>` restent valides.
- Mise en page : `disposerCarte` place le bouton ; les tests de non-chevauchement (33 fils × 5 états × 6 largeurs) restent, adaptés au bouton. Les tests propres aux bulles repliées et à `grilleIlot` sont remplacés par ceux de la nouvelle règle, la correspondance étant donnée dans les notes. Le code devenu inutile est retiré.
- `front/GUIDE_EDITION.md` (l. 311-318) : remplacer seulement les mentions des bulles à initiales et des îlots repliés par le bouton (accord de l'utilisateur au cadrage).
- Hors périmètre : route, pastilles et initiales des salles du chemin, règles d'ouverture des annexes.

## Critères d'acceptation
- [x] À 390 × 844 et 320 px, plus aucune annexe réduite à des initiales ; captures dans les notes (Préhistoire, Antiquité, Moyen Âge).
- [x] Un toucher sur le bouton ouvre la liste avec le nom entier de chaque annexe ; un second ouvre la salle.
- [x] Les 163 annexes sont toutes atteignables depuis la carte (test sur les données).
- [x] `npm test` vert, dont le non-chevauchement sur les 990 cartes (le test échoue si l'on retire la place réservée : à montrer dans les notes).
- [x] Nom accessible du bouton : salle, nombre d'annexes, nombre faites, état.
- [x] Défilement fluide (processeur ralenti × 4 : aucune image > 50 ms, mesure dans les notes).

## Journal de relais
Dernier moteur : dev-front (Claude Code, Opus) | En cours : terminé (étapes 8 et 9)
- [x] Étape 1 : `carteParcours.js` : modèle et place du bouton
- [x] Étape 2 : `test-aventure.mjs` : tests adaptés
- [x] Étape 3 : `CarteParcours.jsx` : bouton à la place des bulles
- [x] Étape 4 : `AnnexesSheet.jsx` : phrase d'explication, « à reprendre »
- [x] Étape 5 : `AventurePage.jsx` et `aventure.js` : raccords, code inutile retiré
- [x] Étape 6 : `GUIDE_EDITION.md` : mentions des bulles
- [x] Étape 7 : captures et mesures, Notes du développeur, `npm test`, statut `review`
- [x] Étape 8 : corrections groupées après la revue et le test UX (25/12/2026) :
  - **Phrase de la liste** (l'ancienne était fausse : une annexe s'ouvre avec sa salle parente, pas avec la voisine). Au moins une annexe fermée : « Des salles bonus. Touche une annexe avec un cadenas pour savoir quelle salle découvrir d'abord. » Aucune fermée : « Des salles bonus, en plus du chemin. Choisis celle que tu veux. »
  - **Deuxième ligne du bouton**, avec une unité : cadenas + « fermées » / « fermée » ; « 2 / 4 faites » (« faite » si 0 ou 1 faite sur 1) ; coche + « faites » / « faite ». Rien ne doit être coupé à 320 px, « 0 / 11 faites » compris ; élargir le bouton un peu si la mise en page le permet.
  - **En-tête de la liste** : « 0 sur 11 faites », accord sur le total, et « · 1 à jouer » s'il y en a ; en-tête et croix restent visibles au défilement (Califat, 360 × 640).
  - **Suites** : « s'ouvre après <nom de l'annexe précédente> », seulement tant que la suite est fermée, à la place de « après la précédente ».
  - **Focus** : après liste → salle → « Fermer », le focus revient au bouton d'annexes de la salle d'origine, ou à la ligne si la liste reste ouverte ; jamais sur `body`.
  - **Noms lus par le lecteur d'écran** : « 4 annexes, salle Égypte antique, … » et « Annexes, salle Égypte antique » (plus de « de Olmèques »).
  - **Restes** : variables CSS `--carte-ilot`, `--carte-ilot-bord`, `--carte-bulle-fermee` retirées si elles ne servent plus (`--carte-bulle-fermee-bord` sert encore à `CollectionsPage.jsx`), commentaires sur les bulles mis à jour, `f.id === 'goryeo' ||` retiré du test.
- [x] Étape 9 : Notes du développeur, tests, statut `review`

## Notes du développeur
- **Relais** : étapes 1 à 7 réalisées intégralement par `agy-carbon` (Gemini Carbon High).
- **Fichiers touchés** :
  - `front/src/lib/carteParcours.js`
  - `front/scripts/test-aventure.mjs`
  - `front/src/components/aventure/CarteParcours.jsx`
  - `front/src/components/aventure/AnnexesSheet.jsx`
  - `front/src/pages/AventurePage.jsx`
  - `front/src/lib/aventure.js`
  - `front/GUIDE_EDITION.md` (l. 311-318 uniquement)
  - `backlog/105-noms-des-annexes-sur-la-carte.md`
- **Choix UX/UI et design** :
  - **Bouton « N annexes » (`90 × 48 px`)** : hauteur 48 px (≥ 44 px), centré verticalement sur la pastille de sa salle et relié par la tige pointillée horizontale, placé du côté opposé à la route (`pref`), ou repoussé au-delà de la route (`route0` / `route1`) sur écran très étroit (320 px) lorsque la pastille est déjà contre le bord. Libellé sur deux lignes lisibles ≥ 12 px : titre « 1 annexe » / « N annexes » en 13 px gras et compteur « faites / total » en 12 px `tabular-nums`.
  - **États visuels et contraste AA (clair et sombre)** :
    - *Toutes fermées* (`fermee`) : classes de thème `bg-bg text-muted`, bord pointillé `1.5px dashed var(--carte-bord)`, icône cadenas 12 px devant `0 / N`.
    - *Au moins une à faire* (`ouverte`) : classes de thème `bg-surface text-ink shadow-soft`, bord plein coloré au monde `2px solid var(--m-<theme>-trait)`, compteur `faites / N`.
    - *Toutes faites* (`faite`) : fond doré `#e0c27a` (`OR`), bord `#c4a152`, texte encre `#2a2118` (`ENCRE`, ratio 9,15:1), coche SVG 12 px devant `N / N`.
    - *Annexe commencée* (`reprendre`) : pastille ronde terre cuite (`bg-accentbtn text-white`) avec icône `play` au coin supérieur droit du bouton, cohérente avec celle des pastilles du chemin.
  - **Nom accessible (`labelBoutonAnnexes`)** : `aria-label` complet réunissant le nombre d'annexes (accordé au singulier/pluriel), le nom de la salle, le nombre d'annexes faites sur le total, l'état (`fermée` / `toutes fermées`, `à faire` / `N à faire`, `terminée` / `toutes faites`, `l’autre fermée` / `les autres fermées`) et `, séance commencée` le cas échéant.
  - **Liste `AnnexesSheet`** : ajout de la phrase d'explication (« Les annexes sont des salles bonus : elles s’ouvrent quand tu as découvert la salle à côté. ») ; suppression de `truncate` sur le titre des lignes pour afficher le nom entier des 163 annexes (jusqu'à 38 caractères) sans coupure même à 320 px ; signalement des annexes commencées par la pastille `play` sur `EtatSalle` et le badge `bg-accentbtn text-white` « à reprendre ».
  - **Raccords & nettoyage** : retrait de `grilleIlot`, `tailleIlot`, `GEO.bulle`, `GEO.pad`, `GEO.repli` et du repli `PRIORITE` / `plus: N` dans `carteParcours.js` ; retrait de `Ilot`, `etatBulle`, `chevron` / `chevrons` et de la prop devenue inutile `labels` dans `CarteParcours.jsx` et `AventurePage.jsx`. Les liens `?annexes=<id>` et `?salle=<id>` restent valides et centrent tous deux la carte sur la salle concernée.
- **Correspondance des tests dans `front/scripts/test-aventure.mjs`** :
  - `îlots : une suite touche toujours l’annexe dont elle dépend (2 colonnes ou 1)` (`grilleIlot`) → remplacé par `carte : les 163 annexes sont toutes atteignables depuis la carte, avec leur nom entier et dans l’ordre des suites` (vérifie sur les 33 configurations de fil rouge que les 163 annexes ont un nom entier et sont toutes atteignables soit sur le chemin soit via le bouton placé de leur salle, dans l'ordre des suites).
  - `carte : rien ne se chevauche, rien ne sort de l’écran, la route évite les îlots (6 largeurs × 33 fils × 5 états)` → adapté aux boutons d'annexes (`type: 'annexes'` dans `rectangles(carte)`, hauteur ≥ 44 px, marges, tige horizontale valide, distance route > 12 px sur les 990 cartes).
  - `carte : îlots repliés au-delà de 6 annexes (2 bulles utiles + « +N »), sinon toutes` → remplacé par `carte : bouton « N annexes » (singulier, compteur, états, annexe commencée, nom accessible)` (teste `resumeAnnexes` et `labelBoutonAnnexes` sur données réelles dont `califat` > 6 annexes non repliées et cas unitaires).
- **Preuve que le test des 990 cartes échoue si l'on retire la place réservée** :
  - En retirant l'écart réservé autour de la pastille et de la route dans `disposerCarte` (`const xIn = x` au lieu de `cote > 0 ? Math.max(x + r + 8, route1) : Math.min(x - r - 8, route0)`), `npm run data` échoue immédiatement :
    `❌ carte : rien ne se chevauche, rien ne sort de l’écran, la route évite les boutons d’annexes (6 largeurs × 33 fils × 5 états)`
    `   fil null, état 0, largeur 320 : salle union-europeenne chevauche annexes union-europeenne`
- **Commandes lancées et résultat exact** :
  - `npm run test:cible` → détection d'un `enCours` non nettoyé par l'aide `decouvrir` dans le nouveau test unitaire → remplacé par `terminerEtape`.
  - `npm run data` (vérification négative sans place réservée, puis rétablissement) → échec attendu ci-dessus constaté, puis place réservée rétablie.
  - `npm test` (état final) → **succès (code 0)** :
    - `eslint .` : `0 errors, 21 warnings` (warnings préexistants hors des fichiers du ticket) ;
    - `npm run data` : contenu valide (5 époques, 214 civilisations, 811 fiches, 5 dossiers), 214 chapitres valides, **98 tests unitaires Aventure réussis** ;
    - `vite build` : `✓ built in 5.94s` ;
    - `playwright test` : `6 passed (22.4s)`.
- **Reste à vérifier dans un navigateur (par Claude Code / testeur UX — critères 1, 2 et 6 laissés non cochés en relais sans serveur)** :
  - **Critère 1 (captures)** : prendre les captures à **390 × 844**, **360 × 640** et **320 px**, thèmes **clair et sombre**, sur **Préhistoire**, **Antiquité** et **Moyen Âge** (états fermée / ouverte / faite + pastille commencée, aucune annexe en initiales).
  - **Critère 2 (double toucher)** : vérifier dans le navigateur qu'un 1er toucher sur `[data-annexes="<id>"]` ouvre `AnnexesSheet` avec le nom entier de chaque annexe, la phrase d'explication et le badge « à reprendre » le cas échéant, et qu'un 2e toucher sur une ligne ouvre `SalleSheet`.
  - **Critère 6 (fluidité)** : mesurer le défilement de la carte sous processeur ralenti × 4 (aucune image > 50 ms ; le DOM et le SVG ont été allégés par la suppression des bulles multiples, des fonds d'îlots et des chevrons).
- **Vérifié par le chef de projet** : étapes de `npm test` rejouées (code 0, 98 tests unitaires, 6 e2e) ; écran regardé à 390 × 844, 360 × 640 et 320 px (clair, et sombre à 390) ; premier toucher : liste avec les noms entiers, second : panneau de la salle.

### Corrections (étape 8, après la revue et le test UX du 25/12/2026)
Remplace ci-dessus ce qui concerne la taille du bouton, le compteur, la phrase de la liste et les noms accessibles.
- **Phrase de la liste** : les deux textes de l'étape 8, choisis d'après le nombre d'annexes fermées (`resumeAnnexes().fermees`). Le panneau de chaque annexe fermée nomme bien la salle à découvrir : 163 / 163 sans rien de découvert, 56 / 56 avec tout le tronc découvert. Annexe ancrée : Maoris (à côté de Khmer) → « Lapita et premiers Polynésiens ». Suites : Aksoum → « Royaume de Koush (Nubie) », Confédération iroquoise → « Nouvelle-France ».
- **Bouton** : 100 × 48 px (90 avant). 2e ligne : cadenas + « fermées », « 1 / 4 faites », coche + « faites », accord sur le total. La limite de la mise en page est entre 104 et 108 px (à 108, le test des 990 cartes échoue à 320 px).
- **En-tête de la liste** : « 0 sur 10 faites · 5 à jouer » sous le nom de la salle, hors du petit texte en capitales. Seule la liste défile : en-tête et croix (44 × 44) restent en place tout en bas de Califat à 360 × 640.
- **Suites** : nouveau champ `apres` de `modeleCarte`, rempli seulement si la suite est fermée et si c'est l'annexe juste avant elle qui l'ouvre (raison donnée par `ouverture`).
- **Focus** : règle pure `focusApres` (`carteParcours.js`), appliquée par `AventurePage`. Les panneaux ne retiennent plus l'élément qui les a ouverts : cet élément pouvait avoir disparu, et la liste en train de se fermer rendait le focus à la carte derrière le panneau de la salle.
- **Noms lus** : « 4 annexes, salle Égypte antique, … » et « Annexes, salle Égypte antique ».
- **Restes** : trois variables CSS retirées dans les deux thèmes, commentaires mis à jour (`index.css`, `parcours.mjs`), `f.id === 'goryeo' ||` retiré.
- **Fichiers** : `carteParcours.js`, `CarteParcours.jsx`, `AnnexesSheet.jsx`, `SalleSheet.jsx`, `AventurePage.jsx`, `index.css`, `test-aventure.mjs`, `scripts/lib/parcours.mjs`.
- **Tests** : aucun test ajouté ni retiré (98). Les attentes suivent les nouveaux textes ; le test des 163 annexes vérifie en plus, pour chacune, la salle nommée, `apres` et le retour du focus. Preuve refaite sur le bouton de 100 px (`const xIn = x`) : « fil null, état 0, largeur 320 : salle union-europeenne chevauche annexes union-europeenne », puis code rétabli.
- **Résultats** : `verif.sh` (mêmes étapes que `npm test`) → code 0 en 19 s : ESLint 0 erreur, 21 alertes ; contenu et 214 chapitres valides ; 98 tests unitaires ; build ; 6 e2e. `npm test` lui-même n'a pas été relancé.
- **Mesures dans Chrome (app compilée, port 4207, serveur arrêté)** :
  - 43 boutons à 320, 360 et 390 px, clair et sombre, 5 états du joueur dont « toutes faites sauf une par salle » : aucun texte coupé, au moins 18 px libres dans le bouton, 48 px de haut, texte ≥ 12 px, contraste ≥ 5,76:1, aucun débordement de la page.
  - Lignes des 43 listes à 320 px : aucune coupée, toutes ≥ 44 px.
  - Focus, avec et sans « réduire les animations » : liste fermée par Échap ou « Retour » → bouton d'annexes ; liste → salle fermée par la croix, Échap ou le fond → bouton d'annexes d'origine ; liste → salle → « Retour » → ligne de l'annexe ; salle du chemin → sa pastille. Jamais `body`. Anneau de focus visible sur la ligne et le bouton.
  - Défilement, processeur × 4, toute la carte aller et retour, 2 passes : médiane 16,7 ms, maximum 16,8 ms, 0 image > 50 ms.
- **Captures** (dossier temporaire) : `/private/tmp/claude-501/s/559843344751/scratchpad/c105-{pre,ant,moy,liste,listebas,listeegypte}-{390-light,390-dark,360-light,360-dark,320-light}.png`.
- **Points d'attention** : la touche Tab peut sortir d'un panneau ouvert vers la page derrière (déjà le cas avant le ticket, non traité). `--carte-bulle-fermee-bord` garde son nom, car `CollectionsPage.jsx` l'utilise et n'est pas dans `fichiers`.

## Notes du testeur

### Verdict du 2026-12-25 : RENVOYÉ
- Tests : `npm test` (branche ticket/105) → code 0 : eslint 0 erreur / 21 alertes ; contenu valide (214 chapitres) ; 98 tests unitaires réussis ; build OK ; 6 e2e passés. Lancé deux fois (la première sortie était trop tronquée), même résultat.
- Critères :
  - 1 plus d'initiales pour les annexes ✅ (43 boutons, 48 × 90 px, aucun texte coupé ni hors écran à 390 clair et sombre et 320 px ; captures Préhistoire, Antiquité, Moyen Âge : `/private/tmp/claude-501/s/559843344751/scratchpad/t105-{pre,ant,moy}-{390-light,390-dark,320-light}.png`, dossier temporaire).
  - 2 premier toucher = liste, second = salle ✅ (vérifié au toucher sur l'app compilée).
  - 3 163 annexes atteignables ✅ (test sur les données ; dans l'interface : 163 lignes distinctes via les 43 boutons sans fil et avec un fil ; boutons + chemin = 163 pour les 32 autres configurations).
  - 4 non-chevauchement ✅ (preuve refaite : `const xIn = x` → « salle union-europeenne chevauche annexes union-europeenne », fil null, 320 px ; fichier rétabli, `git status` propre). Retirer la ligne de hauteur `haut = Math.max(haut, bas + hB)` ne fait rien échouer : elle est sans effet (48 px < diamètre de la pastille).
  - 5 nom accessible ✅ (« 4 annexes de Égypte antique, 1 faite sur 4, 3 à faire, séance commencée »).
  - 6 fluidité ✅ (processeur × 4, défilement de toute la carte dans les deux sens, 4 passes en alternance avec main : médiane 16,7 ms, maximum 16,8 ms, 0 image > 50 ms sur les deux).
  - Liens et navigation ✅ (`?annexes=` et `?salle=` ouvrent et centrent ; identifiant inconnu sans erreur ; « Retour » : salle → liste → carte ; liste fermée par X, Échap ou Retour : focus rendu au bon bouton).
  - Texte d'explication de la liste ❌ (faux pour une partie des annexes, voir correction 1).
- Tests remplacés : non affaiblis (ordre des suites, présence du bouton, ≥ 44 px, marges, tige, route ; même balayage 33 × 5 × 6).
- Diff : conforme au champ `fichiers` (+ ticket) ; aucun `.env`, aucun secret ; logique dans `src/lib/`.
- Relecture factuelle (contenu) : sans objet.
- Corrections demandées :
  1. `front/src/components/aventure/AnnexesSheet.jsx`, phrase sous le titre — « elles s’ouvrent quand tu as découvert la salle à côté » contredit `docs/REGLES_DU_JEU.md` l. 8 et `ouverture()` (`src/lib/aventure.js`) : c'est la salle **parente** qui compte, souvent une autre que la voisine (annexes ancrées, suites). Avec tout le tronc découvert, 56 des 163 annexes restent fermées (ex. Maoris, Tu’i Tonga, Rapa Nui à côté de Khmer : parent Lapita ; Sultanat de Delhi à côté de Mongols : parent Gupta). — Attendu (proposition) : « Les annexes sont des salles bonus. Touche une annexe fermée pour savoir quelle salle découvrir. » Le panneau de la salle donne déjà la bonne réponse (« S’ouvre quand la salle « X » est découverte »). La phrase actuelle vient de la spec : le chef de projet valide le nouveau texte (et le reporte dans la spec).
- Remarques non bloquantes (à traiter de préférence dans la même passe pour a et b) :
  a. Focus : liste → salle → « Fermer » laisse le focus sur `BODY` (`SalleSheet` retient une ligne de la liste, démontée). Déjà le cas sur main par « +N », mais désormais pour toutes les annexes (sur main, une bulle directe retrouvait le focus). Piste : rendre le focus au bouton `[data-annexes="<salle>"]`.
  b. « N annexes de Égypte antique » / « de Olmèques » / « de Califat islamique » : élision et article fautifs, déjà présents sur main (`Annexes de ${s.label}`), repris dans le nouveau nom accessible et dans celui de la liste. Piste : « 4 annexes, salle Égypte antique, … » et « Annexes, salle Égypte antique » (avec les tests).
  c. Restes hors du champ `fichiers` : variables `--carte-ilot`, `--carte-ilot-bord`, `--carte-bulle-fermee` inutilisées (`front/src/index.css`, garder `--carte-bulle-fermee-bord`, utilisée par `CollectionsPage`) ; commentaires « bulles » (`index.css` l. 259, `front/scripts/lib/parcours.mjs` l. 18). Aucun texte affiché périmé trouvé.
  d. `test-aventure.mjs` : `f.id === 'goryeo' ||` ajouté au test des îlots sans nécessité (sans effet sur sa force).

### Verdict du 2026-12-25 (2e revue, commit db9bc43) : VALIDÉ
- Tests : `verif.sh` (mêmes étapes que `npm test`, en parallèle) → code 0 en 30 s : ESLint 0 erreur / 21 alertes ; contenu et 214 chapitres valides ; 98 tests unitaires ; build ; 6 e2e passés.
- Critères : les six ✅ (initiales et double toucher revus ; 163 annexes, nom accessible « 4 annexes, salle Égypte antique, … » et non-chevauchement couverts par la suite ; défilement × 4 : maximum 16,8 ms, 0 image > 50 ms). La preuve « sans place réservée » sur le bouton de 100 px est reprise des Notes du développeur, non refaite (elle l'avait été sur 90 px).
- Correction bloquante levée ✅ : les deux textes sont vrais (avec cadenas / aucune fermée) ; panneaux : Maoris → « Lapita et premiers Polynésiens », Aksoum → « Royaume de Koush (Nubie) », Sultanat de Delhi → « Empire gupta », avec cadenas sur la ligne.
- « s'ouvre après … » ✅ : seulement sur une suite fermée, avec l'annexe précédente ; disparaît pour Aksoum quand Koush est découverte.
- Focus ✅ (croix, Échap, fond, « Retour ») : liste → bouton ; annexe → bouton d'origine, ou sa ligne après « Retour » ; salle du chemin → sa pastille ; liens directs `?salle=` et `?annexes=` → bouton ou pastille. Jamais `body`. `SalleSheet` n'est utilisée que par `AventurePage` : rien de perdu.
- Remarques a, b, c, d ✅ traitées ; les trois variables CSS retirées n'ont plus aucun usage.
- Tests adaptés, non affaiblis (attentes mises à jour, vérifications ajoutées sur les 163 annexes) ; aucune logique ne teste un libellé.
- Diff : conforme, hors `front/src/components/aventure/SalleSheet.jsx`, `front/src/index.css` et `front/scripts/lib/parcours.mjs`, absents du champ `fichiers` mais demandés par l'étape 8 (le champ est à compléter par le chef de projet) ; aucun `.env`.
- Relecture factuelle (contenu) : sans objet.
