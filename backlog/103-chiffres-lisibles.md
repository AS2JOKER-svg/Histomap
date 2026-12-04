---
id: 103
titre: Grands chiffres lisibles (chiffres alignés dans les titres Cormorant)
statut: ready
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
- [ ] Captures avant / après à 390 × 844 des 6 écrans ci-dessus dans les notes : tous les « 1 » sont des chiffres alignés.
- [ ] Aucun autre changement visuel (comparaison des captures).
- [ ] `npm test` → vert.

## Notes du développeur

## Notes du testeur
