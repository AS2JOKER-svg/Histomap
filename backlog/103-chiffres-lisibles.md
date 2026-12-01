---
id: 103
titre: Grands chiffres lisibles (chiffres alignés dans les titres Cormorant)
statut: idee
executant: dev-front
ux: oui
contenu: non
taille: S
phase: 1
fichiers: [front/src/index.css]
---
## Contexte
Cormorant Garamond dessine par défaut des chiffres elzéviriens : le score du résultat (« 1 / 12 », `front/src/pages/SallePage.jsx:616`) se lit « I / I2 », « Le monde en 1279 » (`front/src/pages/MapPage.jsx:165`, déjà en `tabular-nums`, ce qui ne suffit pas) se lit « I279 ». Le sprint 32 n'a corrigé que le Profil et le sceau du niveau. Voir `docs/ETAT_DES_LIEUX.md` §5.7.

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
