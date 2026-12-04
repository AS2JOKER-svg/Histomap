---
id: 016
titre: Espaces insécables avant « % », « : », « ? »… dans le contenu (alerte du validateur)
statut: idee
executant: dev-moteur
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/scripts/validate-revision.mjs, front/scripts/validate-content.mjs, front/src/data/revision/*.js]
---
## Contexte
Remarque du développeur et du testeur sur le ticket 103 (sprint 001, 04/12/2026) : `front/src/data/revision/hominides-est.js:34` contient « Environ 40 % » avec une espace ordinaire ; depuis le 103 (chiffres alignés, plus larges), la ligne se coupe entre « 40 » et « % ». Défaut préexistant, probablement répandu (typographie française : espace insécable avant `%`, `:`, `;`, `!`, `?`, `»`, après `«`, et dans les nombres « 2 400 000 »).

## Spec (à compléter au cadrage)
- Mesurer d'abord (script) combien de textes sont concernés.
- Piste A : conversion automatique à la compilation (`build-content.mjs`), sans toucher les sources. Piste B : alerte du validateur + correction des sources (redacteur ou `agy` Hydrogen). Règle à faire écrire par l'historien dans `front/GUIDE_EDITION.md` si besoin.

## Critères d'acceptation
- [ ] (à écrire au cadrage)

## Notes du développeur

## Notes du testeur
