---
id: 027
titre: Tests des biais — exemples écrits dans le test, garde-fou qui ne bloque plus une baisse
statut: en-cours
executant: dev-moteur
complexite: standard
ux: non
contenu: non
taille: S
phase: 0
fichiers: [front/scripts/test-aventure.mjs]
---
## Contexte
Les tests « biais » de `front/scripts/test-aventure.mjs` (l. 1695 à 1791) s'appuient sur de vraies questions du jeu, choisies parce qu'elles ont un défaut : `tui-tonga/pays` (réponse dans l'énoncé), `avars/tributs` (leurre « Rien »), `rapa-nui/moai` (« Des extraterrestres »), `carthage/fondateurs`. Corriger ces questions (tickets 108c1 et 108c6) casserait les tests. Le garde-fou exige exactement 24 `reponseDansEnonce` : chaque amélioration le casse aussi (déjà vécu aux 108b3 et 108b4).

## Spec
- Dans les tests « biais : longueur… », « biais : leurres suspects… » et « biais : questions « pourquoi »… », remplacer chaque `questionRedigee(…)` par un objet question écrit dans le test, copie exacte de la question actuelle (énoncé, options, réponse). Mêmes vérifications, même nombre d'assertions. Le vrai / faux pris dans `HANDWRITTEN.carthage` devient aussi un objet fixe.
- Retirer `questionRedigee` si plus rien ne l'utilise.
- Garde-fou `reponseDansEnonce` : `total <= 24` au lieu de l'égalité, avec un message qui donne le total ; commentaire : le plafond ne fait que baisser.
- Hors périmètre : `scripts/lib/biais.mjs`, les chapitres, les autres tests.

## Critères d'acceptation
- [ ] `grep -c "questionRedigee" front/scripts/test-aventure.mjs` → 0.
- [ ] Nombre d'assertions des quatre tests « biais » inchangé (compte avant / après dans les notes) ; 98 tests unitaires.
- [ ] Preuve que les tests protègent encore : dans une copie de travail non commitée, neutraliser tour à tour `plusLongue`, `reponseDansEnonce`, `leurreSuspect` et `pourquoi` dans `biais.mjs` fait échouer au moins un test (résultats dans les notes, fichier rétabli).
- [ ] `npm test` vert ; seul `front/scripts/test-aventure.mjs` change (hors ticket).

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : tests « longueur » et « leurres suspects »
- [ ] Étape 2 : test « pourquoi » et vrai / faux
- [ ] Étape 3 : garde-fou, retrait de `questionRedigee`
- [ ] Étape 4 : preuves par neutralisation, Notes du développeur, `npm test`, statut `review`

## Notes du développeur
## Notes du testeur
