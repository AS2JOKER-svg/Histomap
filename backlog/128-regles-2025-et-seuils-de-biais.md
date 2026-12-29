---
id: 128
titre: Guide d'édition — règles pour étendre le Contemporain à 2025 et seuils de biais des questions
statut: en-cours
executant: redacteur   # rédigé par l'agent historien (Opus), sans relais
complexite: haute
ux: non
contenu: oui
taille: S
phase: 1
fichiers: [front/GUIDE_EDITION.md]
---
## Contexte
Le 110 (extension du Contemporain de 2020 à 2025, décidée le 01/12/2026) attend des règles dans `front/GUIDE_EDITION.md`. État au 29/12/2026 : 39 fiches ont `end: 2020` ; une trentaine de notes disent « toujours en fonction à la fin de la période couverte (2020) » ; `russie.json` et `ukraine.json` citent 2022 « après la période couverte » ; des cartes dépassent déjà 2020 (`mexique/alena`, `bresil/lula`, `ethiopie-contemp/depuis-1991`, `turquie/chypre-kurdes`…). Le 023 a besoin de seuils de biais écrits dans le guide (ligne « La bonne réponse n'est pas nettement plus longue… »).

## Spec
Section courte « Époque contemporaine : jusqu'en 2025 » (une page au plus) :
- borne : **2025**, avec une exception, un fait postérieur est cité s'il rend un texte faux (décision de l'utilisateur, 29/12/2026 ; exemple : `iran/regime`) ;
- dirigeants en fonction : formule unique pour les notes et les cartes, qui ne se périme pas ;
- conflits en cours ou récents : ton, choix des mots, responsabilité, ce qu'on n'écrit pas ;
- chiffres de victimes encore débattus : attribution (« selon l'ONU », « selon les autorités de… »), fourchettes, date du chiffre ;
- questions : ce qu'on ne demande jamais (bilan débattu, mandat en cours, fait non stabilisé) ;
- sources acceptées pour l'actualité récente ;
- cartes historiques : la dernière année disponible est 2010, rien d'inventé après.

Puis les seuils de biais validés au cadrage (voir 023), à la place de la ligne actuelle. Enfin, dans les notes du ticket (pas dans le guide) : découpage des 39 fiches en lots de 5 à 8 pour le 110, les plus sensibles à part.

Hors périmètre : toute fiche, tout chapitre, tout code, `docs/REGLES_DU_JEU.md`.

## Critères d'acceptation
- [ ] Chacun des 7 points a une règle applicable, avec un exemple tiré du contenu actuel.
- [ ] Les seuils du guide sont exactement ceux du 023.
- [ ] Le découpage couvre les 39 fiches, chacune une seule fois.
- [ ] Aucune contradiction avec le reste du guide ni avec les principes de `CLAUDE.md`.
- [ ] **L'utilisateur a lu et validé le texte avant la fusion.**

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : section « Époque contemporaine : jusqu'en 2025 »
- [ ] Étape 2 : seuils de biais
- [ ] Étape 3 : découpage du 110 dans les notes, statut `review`

## Notes du développeur

## Notes du testeur
