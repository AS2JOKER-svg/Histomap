---
id: 023
titre: Transformer les signaux de biais en alertes du validateur (après la passe 108)
statut: idee
executant: dev-moteur
complexite: standard
ux: non
contenu: non
taille: S
phase: 1
fichiers: [front/scripts/validate-revision.mjs, front/scripts/test-aventure.mjs]
---
## Contexte
Ticket 107 (sprint 002) : `npm run biais` est un **rapport seulement** ; une alerte dans `npm run data` bloquerait tout le monde tant que les questions ne sont pas corrigées. Une fois la passe 108 terminée et les seuils tranchés par l'utilisateur (propositions de l'historien : bonne réponse la plus longue ≤ 35 % par chapitre, aucune `nettementPlusLongue` non justifiée, 40-60 % de « vrai », au moins 1 « pourquoi » par salle du tronc), `validate-revision.mjs` pourra lever des alertes à partir de `signauxBiais` (`front/scripts/lib/biais.mjs`) pour tenir la qualité dans le temps.
À faire après : 108.

## Spec (à compléter au cadrage)
- Seuils validés par l'utilisateur, écrits dans `front/GUIDE_EDITION.md` (historien) avant le code.
- Liste d'exceptions justifiées (faux positifs connus : nom propre dans l'énoncé, écart de longueur normal).

## Critères d'acceptation

## Notes du développeur

## Notes du testeur
