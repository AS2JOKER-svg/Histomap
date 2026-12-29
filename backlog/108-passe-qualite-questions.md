---
id: 108
titre: Passe de qualité sur les questions rédigées (par époque, 108a à 108e)
statut: done
executant: redacteur
ux: non
contenu: oui
taille: L
phase: 1
fichiers: [front/src/data/revision/<chapitres de l'époque du sous-ticket>.js]
---
## Contexte
Outil disponible depuis le sprint 002 : `npm run biais` (ticket 107) — totaux et questions signalées salle par salle (`front/reports/biais-questions.md`, ou `npm run biais -- <civ>`). Remarques du testeur du 107 : `nettementPlusLongue` signale aussi des écarts normaux (nom propre long) ; `reponseDansEnonce` a des faux positifs de nom propre (`kongo:capitale`, `maurya:fondateur`) ; le test garde-fou « 27 `reponseDansEnonce` » de `test-aventure.mjs` sera à mettre à jour par cette passe.
Corriger ce que signale le rapport du ticket 107 (`front/reports/biais-questions.md`). À faire après : 107, et la règle « qualité des questions » écrite par l'historien dans `front/GUIDE_EDITION.md` (leurres plausibles, longueur équilibrée, vrai / faux équilibrés, pas d'indice dans l'énoncé, pas d'érudition gratuite). Découpage : 108a Préhistoire (10 salles ; ticket créé, sprint 005), 108b Antiquité (50), 108c Moyen Âge (74), 108d Temps modernes (35), 108e Contemporain (45) ; un sous-ticket par sprint au plus. Candidat `agy` (`gemini-4-carbon-high`, repli : redacteur) pour 108c, à décider au cadrage selon le quota.

**108a fait** (sprint 005, 25/12/2026, `agy-carbon` puis 3 passes de l'agent `redacteur`). À reprendre pour 108b à 108e : le testeur relit **toutes** les questions des salles du lot dès la première revue, pas seulement les questions modifiées (deux des quatre erreurs bloquantes étaient dans des questions non modifiées) ; pour un outil ou une invention, vérifier que le leurre n'est pas un second usage réel et que la date vaut pour le lieu indiqué. Finitions de la Préhistoire : 118.

**108b découpé au sprint 006** (25/12/2026) en 5 lots de 10 salles, 108b1 à 108b5, avec les questions « pourquoi » du 109 dans les mêmes lots. La règle « un sous-ticket par sprint au plus » est levée par l'utilisateur pour ce sprint.

**108b fait** (sprint 006, 26/12/2026) : 50 salles, 0 question injustifiée au rapport. Leçons pour 108c à 108e : bilan de `backlog/sprints/sprint-006.md` ; specs des 108b4 et 108b5 à reprendre comme modèle.

**108c découpé au sprint 007** (26/12/2026) en 8 lots, 108c1 à 108c8 (74 salles), avec les questions « pourquoi » du 109.

**108c fait** (sprint 007, 27/12/2026) : 74 salles, 216 questions signalées → 0, bonne réponse la plus longue 48 % → 21 %, « vrai » 128 → 82 sur 177. Restent 108d (Temps modernes, 35 salles) et 108e (Contemporain, 45). Leçons : bilan de `backlog/sprints/sprint-007.md` ; specs et notes des 108c6 à 108c8 à reprendre comme modèle.

**108d découpé au sprint 008** (28/12/2026) en 4 lots, 108d1 à 108d4 (35 salles), avec les questions « pourquoi » du 109.

**108d fait** (sprint 008, 28/12/2026) : 35 salles, 85 questions signalées → 0, bonne réponse la plus longue 50 % → 22 %, « vrai » 63 → 43 sur 87. Reste 108e (Contemporain, 45 salles). Leçons : bilan de `backlog/sprints/sprint-008.md` ; specs et notes des 108d3 et 108d4 à reprendre comme modèle.

**108e découpé au sprint 009** (28/12/2026) en 5 lots, 108e1 à 108e5 (45 salles), avec les questions « pourquoi » du 109 : dernière époque de la passe.

**108e fait** (sprint 009, 29/12/2026) : 45 salles, 90 questions signalées → 0, bonne réponse la plus longue 51 % → 27 %, « vrai » 73 sur 98 → 53 sur 100. **Passe 108 terminée** (108a à 108e). Suite possible : 023 (alertes du validateur).

## Spec
Pour chaque question signalée des chapitres de l'époque :
- bonne réponse nettement la plus longue → raccourcir la bonne réponse ou allonger les leurres, à sens égal ;
- réponse lisible dans l'énoncé → reformuler l'énoncé (même `id`, même fait) ;
- leurre absurde → leurre plausible de la même époque et du même type, jamais vrai d'après une autre carte du chapitre ;
- vrai / faux : amener la part de « faux » vers 40-50 % de l'époque en réécrivant des « vrai » en « faux » plausibles (avec `explanation` qui rétablit le fait) ;
- question d'érudition gratuite (savant qui identifie un site, capitale d'un royaume secondaire…) → remplacée par une question sur une idée de la même carte (même `id` si le fait change peu, sinon nouvel `id` et ancienne question gardée seulement si elle reste juste).
**Aucun `id` renommé ni supprimé** sans le dire dans les notes ; chaque question garde une `carte` où sa réponse se lit.

## Critères d'acceptation
- [ ] Avant / après de l'époque (rapport 107) : % plus longue (cible < 30 %), % « vrai » (cible ≤ 55 %), réponses dans l'énoncé (0), leurres suspects (0), dans les notes.
- [ ] `npm run data` → 0 erreur, 0 alerte ; `npm run questions-cartes` : aucune salle sous le seuil ; aucun `id` de question perdu (script de comparaison avec `main` cité).
- [ ] Relecture factuelle séparée du testeur (Opus) : 0 erreur.

## Notes du développeur

## Notes du testeur
