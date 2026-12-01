---
id: 107
titre: Rapport des biais des questions rédigées (npm run biais)
statut: idee
executant: dev-moteur
ux: non
contenu: non
taille: M
phase: 1
fichiers: [front/scripts/rapport-biais.mjs, front/scripts/lib/biais.mjs, front/package.json, package.json, front/scripts/test-aventure.mjs]
---
## Contexte
Mesures du 20/11/2026 sur les 3 672 questions rédigées (`docs/ETAT_DES_LIEUX.md` §5.3) : bonne réponse la plus longue dans 49 % des QCM (25 % attendu), nettement (× 1,3) dans 17 % ; vrai / faux « vrai » à 70 % ; 27 questions dont un mot de la réponse est dans l'énoncé ; une cinquantaine de leurres absurdes ; ≈ 1 % de questions « pourquoi ». Il faut un outil qui mesure et liste, pour guider la passe de correction (ticket 108) et la tenir dans le temps.

## Spec
- `front/scripts/lib/biais.mjs` (pur, testé) : pour une question rédigée, renvoie ses signaux : `plusLongue` (bonne réponse strictement la plus longue et ≥ 1,3 × le 2e choix), `reponseDansEnonce` (mot de ≥ 5 lettres de la bonne réponse présent dans l'énoncé et absent de tous les leurres, accents et casse ignorés), `leurreSuspect` (leurre de la liste à fixer avec l'historien : « Personne », « Rien », « Aucun(e) », « Presque personne », « … uniquement », « Seulement … », mots anachroniques comme téléphone, avion, internet, football ; liste dans le fichier, commentée), `pourquoi` (énoncé de type cause / conséquence / rôle).
- `front/scripts/rapport-biais.mjs` → `front/reports/biais-questions.md` : totaux (% plus longue, % vrai parmi les vrai / faux, nombre par signal, % « pourquoi »), puis par salle (tronc d'abord) la liste des questions signalées (`civ:id`, énoncé, choix) ; option `-- <civ>` pour une salle.
- Scripts `"biais": "node scripts/rapport-biais.mjs"` (front) et relais à la racine.
- **Rapport seulement** : aucune alerte dans `npm run data` pour l'instant (elle bloquerait tout le monde) ; un ticket `idee` sera créé pour transformer les signaux en alertes après la passe 108.
- Hors périmètre : corriger des questions.

## Critères d'acceptation
- [ ] `npm run biais` écrit `front/reports/biais-questions.md` ; les totaux sont proches des mesures du 20/11 (49 %, 17 %, 70 %, 27) — écarts expliqués dans les notes.
- [ ] Tests unitaires de `biais.mjs` (au moins 1 cas positif et 1 négatif par signal, dont `tui-tonga:pays` et `carthage:fondateurs`) dans `npm test`.
- [ ] `npm run biais -- carthage` n'affiche que Carthage.
- [ ] `npm test` → vert ; `npm run data` → 0 erreur, 0 alerte.

## Notes du développeur

## Notes du testeur
