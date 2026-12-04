---
id: 103
titre: Grands chiffres lisibles (chiffres alignés dans les titres Cormorant)
statut: done
executant: dev-front
ux: oui
contenu: non
taille: S
phase: 1
fichiers: [front/src/index.css]
---
## Contexte
Cormorant Garamond dessine par défaut des chiffres elzéviriens : le score du résultat (« 1 / 12 », calculé `front/src/pages/SallePage.jsx:616`, affiché en `font-display` l. 660, 693 et 723) se lit « I / I2 », « Le monde en 1279 » (`front/src/pages/MapPage.jsx:164-166` : `h1.font-display` avec l'année dans un `span.tabular-nums`, ce qui ne suffit pas) se lit « I279 ». Le sprint 32 n'a corrigé que le Profil et le sceau du niveau (`front/src/components/celebration/elements.jsx:70`, `fontVariantNumeric: 'lining-nums'`). Voir `docs/ETAT_DES_LIEUX.md` §5.7.

Vérifié le 04/12/2026 (commit b64d7c6) :
- La classe de la police de titre est bien `font-display` (Tailwind, `front/tailwind.config.js:24`), 85 usages ; aucun `font-feature-settings` dans `front/src`.
- Piège : l'utilitaire Tailwind `tabular-nums` réécrit toute la propriété `font-variant-numeric` (variables `--tw-numeric-*` remises à zéro sur chaque élément), donc un `font-variant-numeric: lining-nums` posé sur `.font-display` est annulé par un `tabular-nums` sur le même élément (ex. `MapPage.jsx:205`, `RevisionCard.jsx:110` et `:124`, `ExpressQuiz.jsx:103`) ou sur un enfant (`MapPage.jsx:165`). La propriété `font-feature-settings` (`"lnum"`), elle, est héritée et se cumule avec `tabular-nums` : piste à vérifier par le développeur.
- À faire après : 006 (conseillé : les captures avant / après se font alors avec les polices locales, mêmes fichiers que Google Fonts).

## Spec
- Dans `front/src/index.css`, faire en sorte que tout texte en police de titre (`.font-display` ou la classe réellement utilisée : vérifier) affiche des **chiffres alignés** (`font-variant-numeric: lining-nums`, combiné avec `tabular-nums` quand une classe le demande déjà : vérifier que l'un n'annule pas l'autre).
- Vérifier visuellement : résultat d'une Épreuve, « +50 XP » de la bienvenue, « Le monde en 1279 », célébrations de rang, fin de Découvrir, Profil.
- Hors périmètre : changer de police, toucher aux textes en DM Sans.

## Critères d'acceptation
- [x] Captures avant / après à 390 × 844 des 6 écrans ci-dessus dans les notes : tous les « 1 » sont des chiffres alignés.
- [x] Aucun autre changement visuel (comparaison des captures).
- [x] `npm test` → vert.

## Notes du développeur
**Fichier touché** : `front/src/index.css` (une règle de 1 ligne + commentaire, après le bloc `@layer utilities`) ; ce ticket.

**Changement** : `.font-display { font-feature-settings: "lnum" 1; }`.
- Classe vérifiée : `font-display` (Tailwind, `fontFamily.display` = Cormorant Garamond) ; aucune autre voie vers Cormorant en CSS (pas de `@apply`, pas de règle `h1`). Hors CSS : le SVG du sceau (`elements.jsx:70`, déjà en `lining-nums`) et l'image de partage dessinée au canevas (`src/lib/partage.js`, voir points d'attention).
- Pourquoi `font-feature-settings` et pas `font-variant-numeric: lining-nums` : posé sur `.font-display` (règle placée après les utilitaires), `font-variant-numeric` écraserait `tabular-nums` sur le même élément ; et un enfant `span.tabular-nums` (`MapPage.jsx:165`) le réécrirait de toute façon (variables `--tw-numeric-*` remises à zéro sur chaque élément). `font-feature-settings` est hérité et se cumule. Vérifié dans le navigateur (styles calculés, carte 1279) : `h1.font-display` → `ffs="lnum"`, `span.tabular-nums` enfant → `ffs="lnum"` + `fvn=tabular-nums`, `p.font-display.tabular-nums` (année en surimpression) → `ffs="lnum"` + `fvn=tabular-nums`.
- Polices : fonctionnalité OpenType `lnum` vérifiée dans les fichiers `@fontsource/cormorant-garamond` 5.3.0 (lecture de la table GSUB) : présente dans `latin` (avec `tnum`) et `latin-ext`, graisses 500, 600, 700. DM Sans (`@fontsource/dm-sans`) n'a pas de `lnum` (chiffres déjà alignés) : l'héritage sur un enfant en DM Sans est sans effet, confirmé par les captures.

**Vérification visuelle** (script Playwright jetable hors dépôt, app compilée + `vite preview`, Chrome, mouvement réduit, hasard figé, particules masquées et animations figées pour comparer au pixel près ; bruit mesuré entre deux captures « avant » : 0 px sauf 4 px sur le Profil). Captures dans `/private/tmp/claude-501/-Users-lechevalier-Downloads-KBS-Histomap/f96f911a-e020-4fc6-8b32-3a563ef795e1/scratchpad/103/` : `avant/<thème>-<largeur>/` et `apres/<thème>-<largeur>/` (light-390, dark-390, light-360, dark-360 ; 390 × 844 et 360 × 640), cartes des différences en rouge dans `diff/<…>/` et résumés `diff/<…>.txt`. Écrans : `1-bienvenue-xp`, `2-fin-decouvrir`, `3a-combo-epreuve` (en plus), `3-resultat-epreuve`, `4-celebration-rang` (rang Apprenti, niveau 5), `5-carte-1279`, `6-profil`.
- Bienvenue « +50 » : aligné (était elzévirien, « 5 » et « 0 » de bas de casse).
- Résultat d'Épreuve « 12 / 12 » : se lisait « I2 / I2 », désormais « 12 / 12 ».
- Célébration de rang : grand « 5 » aligné sur la ligne de base (il descendait sous la ligne).
- « Le monde en 1279 » (titre) et « 1279 » en surimpression sur la carte : se lisaient « I279 », désormais « 1279 » (avec `tabular-nums` conservé).
- En plus : pastille du combo (« ×5 », « +30 ») et énoncés de question (en Cormorant) : « 1974 », « 1,10 m », « 40 % » désormais alignés (« I,IO m » auparavant).
- Fin de Découvrir et Profil : 0 px de différence (pas de chiffre en Cormorant sur le premier ; le Profil avait déjà `lining-nums`, sprint 32).
- Aucun autre changement : sur les 4 jeux, les seules zones modifiées sont les chiffres en Cormorant (et le retour à la ligne des énoncés qui en contiennent, la largeur des chiffres changeant). Les deux thèmes donnent les mêmes zones.

**Tests** : `npm test` (racine) → exit 0 : lint `0 errors, 21 warnings` (avertissements déjà présents, aucun CSS linté), `✅ Aventure : 73 tests réussis`, build `✓ built`, e2e `5 passed (12.7s)`. Un premier lancement a échoué avant les e2e parce que le port 4173 était pris par un `vite preview` d'un autre projet (`KBS/Connect`) ; relancé une fois le port libéré, vert.

**Points d'attention**
- Image de partage (`src/lib/partage.js`, hors périmètre) : la note « 12/12 » y est dessinée au canevas en Cormorant 150 px, hors de toute classe `font-display` : elle reste sans doute en chiffres elzéviriens (non vérifié, l'image n'a pas été générée). À traiter dans un ticket à part (le contexte 2D n'expose pas `font-variant-numeric` : vérifier si le canevas suit le `font-feature-settings` de son élément, sinon dessiner les chiffres dans une autre police).
- Énoncés de questions : « Environ 40 % » contient une espace ordinaire avant « % » ; avec les chiffres alignés (plus larges), la ligne se coupe désormais entre « 40 » et « % » à 390 px (question « Qui est-ce ? » de Lucy, Hominidés d'Afrique de l'Est). Défaut de contenu préexistant (espace insécable manquante), à signaler au rédacteur ; non corrigé ici (hors fichiers du ticket).

## Notes du testeur
### Verdict du 2026-12-04 : VALIDÉ
- Tests : `npm test` (racine) -> exit 0 : lint 0 erreur (21 avertissements préexistants), 73 tests Aventure réussis, build OK, 5 tests e2e passés (16.7 s).
- Critères : captures avant/après 390 x 844 des 6 écrans ✅ (relues : « 12 / 12 », « 1279 » titre et surimpression, « +50 », « 5 » du rang alignés ; Fin de Découvrir 0 px de différence, Profil 4 px de bruit) ; aucun autre changement visuel ✅ (zones différentes = uniquement des chiffres en Cormorant, diff/*.txt) ; `npm test` vert ✅.
- Diff : conforme (front/src/index.css : une règle `.font-display { font-feature-settings: "lnum" 1; }` + commentaire ; plus le ticket). Aucun .env, aucun contenu, aucun test touché.
- Conflits CSS : grep `font-feature-settings|fontFeatureSettings|ss01|smcp|font-variant` dans front/src et tailwind.config.js : aucun autre réglage (seul `fontVariantNumeric: 'lining-nums'` du sceau, elements.jsx:70, en SVG, sans `.font-display`, compatible). Aucune règle plus spécifique n'écrase la nouvelle, la nouvelle n'écrase aucun réglage existant ; cumul avec `tabular-nums` confirmé par les captures (1279 conservé).
- Hors périmètre signalés par le développeur : réels et non causés par le ticket. (1) front/src/lib/partage.js dessine la note en Cormorant 700 150 px sur canevas (l. 68-75), hors `.font-display` : chiffres sans doute encore elzéviriens (non vérifié, image non générée) ; ticket à part. (2) front/src/data/revision/hominides-est.js:34 contient « Environ 40 % » avec espace ordinaire, préexistant ; le ticket le rend visible par le changement de chasse ; à corriger par le rédacteur (espace insécable).
- Relecture factuelle : sans objet (ticket sans contenu).
