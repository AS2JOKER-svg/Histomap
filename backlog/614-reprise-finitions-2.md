---
id: 614
titre: Écran « Continuer sur un autre appareil » — finitions après le 606
statut: idee
executant: dev-front
complexite: standard
ux: oui
contenu: non
taille: S
phase: 6
fichiers: [front/src/pages/ReprendrePage.jsx]
---
## Contexte
Ce que le ticket 606 (sprint 004, 18/12/2026) a laissé, plus la réserve du testeur et les remarques du test UX (`docs/audit/ux-2026-12-18-ticket-606.md`) :
- **Réserve du testeur** : à 360 × 640, pour un joueur sans salle venu du Profil, seuls 19 px du haut du champ « J'ai un lien » dépassent au-dessus de la barre du bas. La cause principale est le titre de page sur 2 lignes (c2). Pistes : raccourcir le titre (texte à valider avec l'utilisateur) ou la consigne de 5 lignes.
- Mineur, causé par le 606 : depuis la bienvenue, à 360 × 640, la phrase « Colle d'abord le lien reçu. » est à moitié cachée par la barre du bas (il faut défiler d'environ 27 px). Piste : la mettre entre le champ et le bouton.
- Mineur, déjà là avant : en thème clair, le bord du champ est très pâle (environ 1,3 : 1) et le liseré visible se confond avec le fond.
- Cosmétique : sur l'écran de réussite, le titre (28 px) a la même taille que le titre de page.
- Restés du 606 : l'aperçu ne montre pas les listes « À revoir » (m4, qui touche `front/src/lib/reprise.js` : rôle `dev-moteur` pour cette partie) ; rouvrir `#/reprendre` après une reprise garde l'écran de réussite (comportement attendu à décider avec l'utilisateur, car « Annuler la reprise » y est proposé) ; la phrase sur les salles « à revoir » qui ne tiennent pas dans le lien (`aRevoirOmises > 0`) n'a jamais été vue à l'écran.
## Spec (à compléter au cadrage)
## Critères d'acceptation
## Notes du développeur
## Notes du testeur
