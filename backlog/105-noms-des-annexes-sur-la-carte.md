---
id: 105
titre: Annexes compréhensibles sur la carte du parcours
statut: ready
executant: dev-front
ux: oui
contenu: non
complexite: haute
taille: M
phase: 1
fichiers: [front/src/components/aventure/CarteParcours.jsx, front/src/components/aventure/AnnexesSheet.jsx, front/src/lib/carteParcours.js, front/src/lib/aventure.js, front/src/pages/AventurePage.jsx, front/scripts/test-aventure.mjs, front/GUIDE_EDITION.md]
---
## Contexte
Les bulles d'annexes n'affichent que des initiales (`front/src/components/aventure/CarteParcours.jsx:270` : « PS », « CN », « EN », « Mé ») : un débutant ne sait pas ce que c'est avant de toucher. La mise en page (`front/src/lib/carteParcours.js`, `disposerCarte`) est testée sur 990 cartes (aucun chevauchement, rien hors de l'écran). Voir `docs/ETAT_DES_LIEUX.md` §5.8.
Audit UX complet du 18/12/2026 (`docs/audit/ux-2026-12-18.md`, M3) : confirmé ; bulles de deux lettres à 11 px, dont des doublons (« Ch » et « Mé » deux fois), « +8 » et cadenas non expliqués ; noms courts des nœuds en 11-12 px.

## Spec
**Choix de l'utilisateur (25/12/2026) : un bouton « N annexes » par salle**, à la place de l'îlot de bulles. Il ouvre la liste qui existe déjà (`AnnexesSheet`), où chaque annexe a son nom entier, sa date, son continent et son état. Raison : l'îlot ne fait que 94 px de large et 85 des 163 annexes ont un nom de plus de 14 caractères (jusqu'à 38). Le bouton indique aussi le nombre déjà fait (« 2 / 5 »).

Détail :
- Toute salle qui a au moins une annexe a un bouton (≥ 44 px de haut, texte ≥ 12 px, contraste AA dans les deux thèmes), relié à sa salle par le pointillé actuel, du côté opposé à la route. « 1 annexe » au singulier.
- États visibles sans ouvrir : toutes fermées (cadenas, bord pointillé), au moins une à faire (bord plein), toutes faites (doré) ; pastille quand une annexe est commencée.
- `AnnexesSheet` : la liste montre aussi les annexes commencées (« à reprendre ») ; une phrase explique le mot : « Les annexes sont des salles bonus : elles s'ouvrent quand tu as découvert la salle à côté. » (conforme à `docs/REGLES_DU_JEU.md`, l. 8).
- Les liens `?annexes=<id>` et `?salle=<id>` restent valides.
- Mise en page : `disposerCarte` place le bouton ; les tests de non-chevauchement (33 fils × 5 états × 6 largeurs) restent, adaptés au bouton. Les tests propres aux bulles repliées et à `grilleIlot` sont remplacés par ceux de la nouvelle règle, la correspondance étant donnée dans les notes. Le code devenu inutile est retiré.
- `front/GUIDE_EDITION.md` (l. 311-318) : remplacer seulement les mentions des bulles à initiales et des îlots repliés par le bouton (accord de l'utilisateur au cadrage).
- Hors périmètre : route, pastilles et initiales des salles du chemin, règles d'ouverture des annexes.

## Critères d'acceptation
- [ ] À 390 × 844 et 320 px, plus aucune annexe réduite à des initiales ; captures dans les notes (Préhistoire, Antiquité, Moyen Âge).
- [ ] Un toucher sur le bouton ouvre la liste avec le nom entier de chaque annexe ; un second ouvre la salle.
- [ ] Les 163 annexes sont toutes atteignables depuis la carte (test sur les données).
- [ ] `npm test` vert, dont le non-chevauchement sur les 990 cartes (le test échoue si l'on retire la place réservée : à montrer dans les notes).
- [ ] Nom accessible du bouton : salle, nombre d'annexes, nombre faites, état.
- [ ] Défilement fluide (processeur ralenti × 4 : aucune image > 50 ms, mesure dans les notes).

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `carteParcours.js` : modèle et place du bouton
- [ ] Étape 2 : `test-aventure.mjs` : tests adaptés
- [ ] Étape 3 : `CarteParcours.jsx` : bouton à la place des bulles
- [ ] Étape 4 : `AnnexesSheet.jsx` : phrase d'explication, « à reprendre »
- [ ] Étape 5 : `AventurePage.jsx` et `aventure.js` : raccords, code inutile retiré
- [ ] Étape 6 : `GUIDE_EDITION.md` : mentions des bulles
- [ ] Étape 7 : captures et mesures, Notes du développeur, `npm test`, statut `review`

## Notes du développeur

## Notes du testeur
