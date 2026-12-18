---
id: 105
titre: Nom des annexes lisible sur la carte du parcours
statut: idee
executant: dev-front
ux: oui
contenu: non
taille: M
phase: 1
fichiers: [front/src/components/aventure/CarteParcours.jsx, front/src/lib/carteParcours.js, front/scripts/test-aventure.mjs]
---
## Contexte
Les bulles d'annexes n'affichent que des initiales (`front/src/components/aventure/CarteParcours.jsx:270` : « PS », « CN », « EN », « Mé ») : un débutant ne sait pas ce que c'est avant de toucher. La mise en page (`front/src/lib/carteParcours.js`, `disposerCarte`) est testée sur 990 cartes (aucun chevauchement, rien hors de l'écran). Voir `docs/ETAT_DES_LIEUX.md` §5.8.
Audit UX complet du 18/12/2026 (`docs/audit/ux-2026-12-18.md`, M3) : confirmé ; bulles de deux lettres à 11 px, dont des doublons (« Ch » et « Mé » deux fois), « +8 » et cadenas non expliqués ; noms courts des nœuds en 11-12 px.

## Spec
**Choix à trancher au cadrage** (proposition : A) :
- **A.** Nom court sous chaque bulle (nom court de `parcours.json` sinon nom tronqué proprement à 14 caractères), petit texte lisible (≥ 11 px, contraste AA), la mise en page réservant la place ; îlots repliés inchangés (« +N »).
- **B.** Initiales gardées, mais au premier affichage de la carte une bulle d'aide « Annexes : des salles bonus » et un nom qui apparaît au toucher long.
- Les tests de `disposerCarte` (33 fils × 5 états × 6 largeurs de 320 à 480 px) restent verts avec les étiquettes : aucun chevauchement entre étiquettes, bulles, salles et route.
- Hors périmètre : la forme du chemin, les salles du chemin (elles ont déjà leur nom).

## Critères d'acceptation
- [ ] À 390 × 844 et 320 px de large, chaque bulle d'annexe visible montre son nom (ou l'aide de B) ; captures dans les notes (Préhistoire, Antiquité, Moyen Âge avec un îlot replié).
- [ ] `npm test` → vert, dont les tests de non-chevauchement étendus aux étiquettes (le test échoue si l'on retire la place réservée : à montrer dans les notes).
- [ ] Défilement de la carte toujours fluide (processeur ralenti × 4 : aucune image > 50 ms, mesure dans les notes).

## Notes du développeur

## Notes du testeur
