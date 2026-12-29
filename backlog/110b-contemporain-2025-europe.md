---
id: 110b
titre: Europe jusqu'en 2025 (Allemagne, Espagne, France, Italie, pays nordiques, Pologne, Royaume-Uni, Union européenne)
statut: done
executant: redacteur
complexite: standard
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/content/civs/allemagne.json, front/content/civs/espagne-contemp.json, front/content/civs/france-contemp.json, front/content/civs/italie-contemp.json, front/content/civs/pays-nordiques.json, front/content/civs/pologne-contemp.json, front/content/civs/royaume-uni.json, front/content/civs/union-europeenne.json, front/src/data/revision/allemagne.js, front/src/data/revision/espagne-contemp.js, front/src/data/revision/france-contemp.js, front/src/data/revision/italie-contemp.js, front/src/data/revision/pays-nordiques.js, front/src/data/revision/pologne-contemp.js, front/src/data/revision/royaume-uni.js, front/src/data/revision/union-europeenne.js]
---
## Contexte
Deuxième lot du 110. Règles : `front/GUIDE_EDITION.md`, « Époque contemporaine : jusqu'en 2025 ». Décisions de l'utilisateur (sprint 011, 29/12/2026) : fiches mises à jour ; une carte de plus seulement pour un fait marquant, en `tier: 1` dans une annexe (Espagne, Italie, pays nordiques, Pologne) et en `tier: 2` dans une salle du tronc (Allemagne, France, Royaume-Uni, Union européenne).
À faire après : 110a.

Les textes ci-dessous sont **exacts : les recopier à la lettre**, sans rien ajouter. Dans les fiches, apostrophes courbes (’) ; dans les cartes (`body`, `caption`), garder l'apostrophe droite dans une chaîne entre guillemets doubles, comme le reste du fichier. Une question ajoutée se place juste avant la question `ordre` ; une source ajoutée, à la fin de `sources`, au format `{ "titre": …, "url": … }`.

## Spec
### Règle commune aux 8 fiches (`content/civs/<id>.json`)
`"period"` : « … à 2025 » ; `"end": 2025` ; chaque `"fin": 2020` d'une période, d'un régime ou d'une dynastie devient `"fin": 2025`. Les dirigeants suivent les listes ci-dessous. En tête des chapitres (`src/data/revision/<id>.js`), « – 2020 » ou « – aujourd'hui » devient « – 2025 ».

### 1. `allemagne` (tronc, pas de nouvelle carte)
- `reperes.population.valeur` : « Environ 83,6 millions en 2025 ».
- `datesCles`, à la fin : 2021, « Fin de l’ère Merkel », info « Olaf Scholz succède à Angela Merkel, chancelière pendant seize ans. »
- `dirigeants` : Angela Merkel `fin: 2021`, note « première femme chancelière » (garder `cle`) ; puis Olaf Scholz, « Chancelier », 2021 → 2025, `dynastie: "rfa"` ; puis Friedrich Merz, « Chancelier », 2025 → 2025, `dynastie: "rfa"`, note « en fonction fin 2025 ».
- `sources` : « Bundesregierung — The new Federal Government (2021) », https://www.bundesregierung.de/breg-en/service/archive/election-appointment-swearing-in-the-new-federal-government-1990064 ; « PBS / AP — Friedrich Merz becomes Germany’s chancellor (2025) », https://www.pbs.org/newshour/world/friedrich-merz-wins-on-second-ballot-to-become-germanys-chancellor
- Chapitre : commentaire d'en-tête seulement.

### 2. `espagne-contemp` (annexe, pas de nouvelle carte)
- `reperes.population.valeur` : « Environ 49 millions en 2025 » ; `reperes.duree` : « Près de 220 ans dans cette fiche ».
- dynastie `chefs` : `"fin": 2025`.
- `dirigeants` : Philippe VI `fin: 2025`, note « en fonction fin 2025 » ; puis Pedro Sánchez, « Président du gouvernement », 2018 → 2025, `dynastie: "chefs"`, note « en fonction fin 2025 ».
- Texte sur la Sagrada Família : « est toujours en construction. » → « est encore en construction fin 2025. »
- `sources` : « INE — Censo anual de población 2025 », https://www.ine.es/dyngs/Prensa/CensoVariables2025.htm
- Chapitre : commentaire d'en-tête seulement.

### 3. `france-contemp` (tronc)
- `reperes.population.valeur` : « Environ 68,6 millions en 2025 ».
- `datesCles`, à la fin : 2024, « L’IVG dans la Constitution », info « La liberté de recourir à l’avortement est inscrite dans la Constitution. »
- période « IVe et Ve Républiques », `evenements` : `{ "annee": 2024, "evenement": "L’IVG dans la Constitution" }`.
- `dirigeants` : Emmanuel Macron `fin: 2025`, note « réélu en 2022 ; en fonction fin 2025 ».
- `sources` : « Vie publique — Loi constitutionnelle du 8 mars 2024 », https://www.vie-publique.fr/loi/292357-liberte-recours-ivg-dans-la-constitution-avortement-loi-du-8-mars-2024 ; « Insee — Bilan démographique 2024 », https://www.insee.fr/fr/statistiques/8327319
- Chapitre, nouvelle carte à la fin de `cards` : `id: 'ivg'`, `tier: 2`, `type: 'text'`, `kicker: 'Droits'`, `title: 'L’IVG dans la Constitution'`, body :
  > En 1975, la loi Veil autorise l'avortement, ou interruption volontaire de grossesse (IVG). Le 4 mars 2024, députés et sénateurs, réunis à Versailles, votent l'inscription dans la Constitution de la liberté d'y avoir recours, par 780 voix contre 72. La France est le premier pays du monde à le faire explicitement.
- Chapitre, nouvelle question : `id: 'ivg'`, `carte: 'ivg'`, `type: 'mcq'`, prompt « Quelle liberté la France inscrit-elle dans sa Constitution en 2024 ? », options `['Le recours à l’IVG', 'La liberté de la presse', 'Le mariage pour tous', 'La liberté de réunion']`, `answer: 0`.

### 4. `italie-contemp` (annexe, pas de nouvelle carte)
- `reperes.population.valeur` : « Environ 59 millions en 2025 ».
- dynastie `gouvernement` : `"nom": "Quelques chefs de gouvernement"`, `"fin": 2025`.
- `datesCles`, à la fin : 2022, « Giorgia Meloni, présidente du Conseil », info « Elle est la première femme à diriger le gouvernement italien. »
- `dirigeants` : Sergio Mattarella `fin: 2025`, note « réélu en 2022 ; en fonction fin 2025 » ; puis Giorgia Meloni, « Présidente du Conseil », 2022 → 2025, `dynastie: "gouvernement"`, note « première femme à ce poste ; en fonction fin 2025 ».
- `sources` : « ANSA — Mattarella re-elected (2022) », https://ansa.it/english/news/2022/01/29/mattarella-re-elected-italian-president-for-second-term_fcdf68d7-b38a-4707-a99d-11adbe7939ef.html ; « Foreign Policy — Giorgia Meloni (2025) », https://foreignpolicy.com/2025/10/22/meloni-italy-politics-economy-eu-trump-far-right-france/ ; « Eurostat — EU population, 1 January 2025 », https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20250711-1
- Chapitre : commentaire d'en-tête seulement (« unification – aujourd'hui » → « unification – 2025 »).

### 5. `pays-nordiques` (annexe)
- `reperes.population.valeur` : « Environ 28 millions en 2025 » ; `reperes.duree` : « Environ 210 ans dans cette fiche ».
- `datesCles`, à la fin : 2023, « La Finlande dans l’OTAN », info « Après l’invasion de l’Ukraine par la Russie, la Finlande entre dans l’alliance ; la Suède la suit en 2024. »
- période « Le modèle nordique », `evenements` : `{ "annee": 2023, "evenement": "La Finlande entre dans l’OTAN" }, { "annee": 2024, "evenement": "La Suède entre dans l’OTAN" }`.
- `dirigeants` : Margrethe II `fin: 2024`, note « abdique en 2024 » (garder `cle`) ; Charles XVI Gustave `fin: 2025`, note « en fonction fin 2025 » ; puis Frederik X, « Roi de Danemark », 2024 → 2025, `dynastie: "danemark"`, note « fils de Margrethe II ; en fonction fin 2025 ».
- `diplomatie`, à la fin : ajouter « Après l’invasion de l’Ukraine par la Russie, la Finlande (2023) et la Suède (2024) entrent à leur tour dans l’OTAN. »
- `sources` : « PBS / AP — Sweden officially joins NATO (2024) », https://www.pbs.org/newshour/world/sweden-officially-joins-nato ; « PBS / AP — Frederik X proclaimed king of Denmark (2024) », https://www.pbs.org/newshour/world/frederik-x-proclaimed-king-of-denmark-after-his-mother-queen-margrethe-ii-abdicates ; « Nordic Statistics — The Nordic population 2025 », https://nordicstatistics.org/news/the-nordic-population-2025/
- Chapitre, carte `bernadotte` : « ses descendants règnent toujours. » → « ses descendants règnent encore en 2025. »
- Chapitre, nouvelle carte juste avant le commentaire « Niveau 2 » : `id: 'otan'`, `tier: 1`, `type: 'text'`, `kicker: 'Diplomatie'`, `title: 'La Suède et la Finlande dans l’OTAN'`, body :
  > L'OTAN est une alliance militaire entre l'Amérique du Nord et des pays d'Europe. Le Danemark, la Norvège et l'Islande en font partie dès 1949 ; la Suède et la Finlande restent longtemps à l'écart. En 2022, la Russie envahit l'Ukraine : elles demandent alors à y entrer. La Finlande devient membre en 2023, la Suède en 2024.
- Chapitre, nouvelle question : `id: 'raison-otan'`, `carte: 'otan'`, `type: 'mcq'`, prompt « Pourquoi la Suède et la Finlande demandent-elles à entrer dans l’OTAN en 2022 ? », options `['La Russie vient d’envahir l’Ukraine', 'L’Union européenne les y oblige', 'Le Danemark vient de quitter l’alliance', 'Elles sortent de l’Union européenne']`, `answer: 0`.

### 6. `pologne-contemp` (annexe, pas de nouvelle carte)
- `reperes.population.valeur` : « Environ 37 millions en 2025 » ; `reperes.duree` : « Un peu plus de 100 ans dans cette fiche ».
- `datesCles`, à la fin : 2022, « Accueil de réfugiés ukrainiens », info « Après l’invasion de l’Ukraine par la Russie, la Pologne accueille environ un million de réfugiés. »
- période « La démocratie », `evenements` : `{ "annee": 2022, "evenement": "Accueil de réfugiés ukrainiens" }`.
- `dirigeants` : Andrzej Duda `fin: 2025`, sans `note` ; puis Karol Nawrocki, « Président », 2025 → 2025, `dynastie: "chefs"`, note « en fonction fin 2025 ».
- `sources` : « Notes from Poland — President Karol Nawrocki (2025) », https://notesfrompoland.com/2025/08/06/poland-swears-in-new-president-karol-nawrocki/ ; « Eurostat — Temporary protection (2025) », https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20250310-2
- Chapitre : commentaire d'en-tête seulement.

### 7. `royaume-uni` (tronc)
- `reperes.population.valeur` : « Environ 69 millions en 2025 ».
- `datesCles`, à la fin : 2022, « Mort d’Élisabeth II », info « Après 70 ans de règne, son fils Charles III lui succède. »
- période « Après l’empire », `evenements` : `{ "annee": 2022, "evenement": "Mort d’Élisabeth II" }`.
- dynastie `premiers-ministres` : `"nom": "Quelques Premiers ministres"`, `"fin": 2025`.
- `dirigeants` : Élisabeth II `fin: 2022`, note « le plus long règne de l’histoire britannique » (garder `cle`) ; juste après, Charles III, « Roi », 2022 → 2025, `dynastie: "souverains"`, note « couronné en 2023 ; en fonction fin 2025 » ; à la fin, Keir Starmer, « Premier ministre », 2024 → 2025, `dynastie: "premiers-ministres"`, note « en fonction fin 2025 ».
- `sources` : « Institute for Government — Keir Starmer timeline », https://www.instituteforgovernment.org.uk/sites/default/files/2026-07/keir-starmer-timeline-2024-26.pdf ; « ONS — UK population, mid-2025 », https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationestimates/bulletins/annualmidyearpopulationestimates/mid2025 ; « NBC News — Queen Elizabeth II (2022) », https://www.nbcnews.com/news/world/queen-elizabeth-dead-are-plans-mourning-funeral-rcna46889
- Chapitre, nouvelle carte à la fin de `cards` : `id: 'charles-iii'`, `tier: 2`, `type: 'text'`, `kicker: 'Pouvoir'`, `title: 'Un nouveau roi'`, body :
  > Élisabeth II meurt le 8 septembre 2022, après 70 ans de règne, le plus long de l'histoire britannique. Son fils aîné devient aussitôt roi sous le nom de Charles III. Il est couronné à l'abbaye de Westminster, à Londres, le 6 mai 2023.
- Chapitre, nouvelle question : `id: 'charles-iii'`, `carte: 'charles-iii'`, `type: 'mcq'`, prompt « Qui succède à Élisabeth II en 2022 ? », options `['Charles III', 'Édouard VIII', 'George VI', 'Guillaume IV']`, `answer: 0`.

### 8. `union-europeenne` (tronc)
- `reperes.population.valeur` : « Environ 450 millions en 2025 » ; `reperes.monnaie.precision` : « adopté par 20 États en 2025 » ; `reperes.duree` : « Près de 75 ans ».
- `essentiel`, dernier point : ajouter à la fin « En 2022, l’Ukraine, envahie par la Russie, et la Moldavie deviennent candidates à l’entrée. »
- `datesCles`, à la fin : 2022, « L’Ukraine et la Moldavie candidates », info « Quatre mois après l’invasion de l’Ukraine par la Russie, l’Union leur accorde le statut de pays candidat. »
- période « L’Union européenne », `evenements` : `{ "annee": 2022, "evenement": "L’Ukraine et la Moldavie candidates" }`.
- `dirigeants` : Ursula von der Leyen `fin: 2025`, note « première femme à ce poste ; en fonction fin 2025 » (garder `cle`).
- `sources` : « Commission européenne — European Council conclusions, 23 June 2022 », https://enlargement.ec.europa.eu/news/european-council-conclusions-ukraine-membership-applications-ukraine-republic-moldova-and-georgia-2022-06-24_en ; « Eurostat — EU population, 1 January 2025 », https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20250711-1 ; « Eurostat — Temporary protection (2025) », https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20250310-2
- Chapitre, nouvelle carte à la fin de `cards` : `id: 'ukraine'`, `tier: 2`, `type: 'text'`, `kicker: 'Monde'`, `title: 'Face à la guerre en Ukraine'`, body :
  > En février 2022, la Russie envahit l'Ukraine, un pays voisin de l'Union. L'Union prend des sanctions contre la Russie et aide l'Ukraine. En juin 2022, elle accorde à l'Ukraine et à la Moldavie le statut de pays candidat. En 2025, plus de quatre millions de personnes qui ont fui l'Ukraine sont protégées dans l'Union.
- Chapitre, nouvelle question : `id: 'candidat-2022'`, `carte: 'ukraine'`, `type: 'mcq'`, prompt « En juin 2022, quel pays attaqué par la Russie devient candidat à l’entrée dans l’Union européenne ? », options `['L’Ukraine', 'La Turquie', 'La Biélorussie', 'La Norvège']`, `answer: 0`.

### 9. Corrections après la 1re revue (remplacent les textes des sections 3 à 8 ; sources ouvertes le 29/12/2026)
- `pays-nordiques.js`, carte `otan`, 1re phrase seulement : « L'OTAN est une alliance militaire entre l'Amérique du Nord et des pays d'Europe. » → « L'OTAN est une alliance militaire entre les États-Unis, le Canada et des pays d'Europe. »
- `france-contemp.json` : `reperes.population.valeur` → « Environ 69 millions en 2025 » ; dans `sources`, remplacer « Insee — Bilan démographique 2024 » et son lien par « Insee — Population au 1er janvier (1990-2026) », https://www.insee.fr/fr/statistiques/5225246 ; ajouter à la fin de `sources` « PBS / AP — Macron wins reelection (2022) », https://www.pbs.org/newshour/world/macron-is-the-projected-winner-in-frances-presidential-runoff-winning-a-second-term
- `italie-contemp.json`, à la fin de `sources` : « Stars and Stripes / Washington Post — Meloni sworn in as Italy’s first female prime minister (2022) », https://www.stripes.com/theaters/europe/2022-10-22/meloni-first-female-prime-minister-italy-7773278.html
- `royaume-uni.json`, à la fin de `sources` : « Westminster Abbey — The King and Queen crowned at the Abbey (2023) », https://www.westminster-abbey.org/abbey-news/their-majesties-the-king-and-queen-crowned-at-the-abbey-during-coronation
- `union-europeenne.json`, à la fin de `sources` : « Banque nationale de Croatie — Croatia to introduce the euro on 1 January 2023 », https://hnb.hr/en/-/croatia-to-introduce-the-euro-on-1-january-2023
- `union-europeenne.js`, question `candidat-2022`, `prompt` seulement : « En juin 2022, quel pays devient candidat à l’entrée dans l’Union européenne ? »

Hors périmètre : toute autre phrase, tout `id` existant, le code, le guide, les autres fiches.

### Deuxième source de chaque fait postérieur à 2020 (pour la relecture)
| Fait | Sources |
|---|---|
| Scholz élu le 8/12/2021 ; Merz le 6/05/2025 | Bundesregierung ; [Bundestag](https://www.bundestag.de/dokumente/textarchiv/2021/kw49-de-kanzlerwahl-870142) ; PBS / AP ; [NPR](https://www.npr.org/2025/05/06/nx-s1-5387525/friedrich-merz-chancellor-germany-parliament) |
| IVG : Congrès du 4/03/2024 (780 contre 72), loi du 8/03/2024, premier pays à l'inscrire explicitement | Vie publique ; [Amnesty](https://www.amnesty.fr/droits-sexuels/actualites/france-avortement-ivg-constitution-victoire-premier-pays-monde-liberte) ; [HRW](https://www.hrw.org/fr/news/2024/03/05/la-france-consacre-lavortement-comme-une-liberte-garantie-dans-sa-constitution) |
| Macron réélu le 24/04/2022 | [PBS](https://www.pbs.org/newshour/world/macron-is-the-projected-winner-in-frances-presidential-runoff-winning-a-second-term) ; [Fondation Robert Schuman](https://www.robert-schuman.eu/en/monitor/1920) |
| Mattarella réélu le 29/01/2022 ; Meloni, octobre 2022, première femme | ANSA ; [CBC](https://www.cbc.ca/lite/story/1.6332558) ; Foreign Policy ; [AIIA](https://www.internationalaffairs.org.au/australianoutlook/three-years-on-giorgia-melonis-blueprint-on-italian-domestic-and-international-outlooks/) |
| Finlande dans l'OTAN le 4/04/2023, Suède le 7/03/2024 | PBS / AP ; [CNBC](https://www.cnbc.com/amp/2023/04/04/finland-officially-becomes-a-member-of-the-military-alliance-nato.html) |
| Abdication de Margrethe II le 14/01/2024 | PBS / AP ; [ministère danois](https://um.dk/graekenland/en/news/proclamation-of-hm-king-frederik-x-on-14-january-2024/) |
| Nawrocki, 6/08/2025 | Notes from Poland ; [RTÉ](https://www.rte.ie/news/2025/0806/1527203-polish-president) |
| Réfugiés : environ 1 million en Pologne, 4,3 millions dans l'Union (protection temporaire) | [Eurostat, janvier 2025](https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20250310-2) ; [Eurostat, août 2025](https://ec.europa.eu/eurostat/en/web/products-eurostat-news/w/ddn-20251010-1) |
| Mort d'Élisabeth II le 8/09/2022, couronnement le 6/05/2023 | NBC ; [BBC](https://bbc.in/3d8OP7S) |
| Starmer : 5/07/2024 – 20/07/2026 (la fiche s'arrête à 2025) | Institute for Government ; [KPBS / NPR](https://www.kpbs.org/news/international/2026/07/20/keir-starmer-resigns-andy-burnham-becomes-u-k-prime-minister) |
| Ukraine et Moldavie candidates le 23/06/2022 | Commission européenne ; [SEAE](https://www.eeas.europa.eu/delegations/australia/european-council-grants-eu-candidate-status-ukraine_en) |
| 20 pays dans la zone euro en 2025 (Croatie en 2023, Bulgarie au 1/01/2026) | [Banque de Croatie](https://hnb.hr/en/-/croatia-to-introduce-the-euro-on-1-january-2023) ; [Banque de France](https://www.banque-france.fr/en/news/21st-member-euro-area-2026-bulgaria) |
| Pologne : 37,3 millions fin 2025 (GUS), 36,5 selon Eurostat | [Notes from Poland](https://notesfrompoland.com/2026/02/01/polands-population-decline-accelerated-in-2025-with-168000-more-deaths-than-births/) |

Liens que le contrôle automatique n'a pas pu ouvrir le 29/12/2026 (bloqués ou trop lents, à ouvrir par le testeur) : ONS, ANSA, Fondation Robert Schuman, Banque de France, AIIA.

## Critères d'acceptation
- [x] `grep -nE '"(end|fin)": 2020|en 2020"|période couverte' ` sur les 8 fiches → rien ; `period` se termine par 2025 partout.
- [x] Les textes ajoutés ou changés sont ceux de la spec, à la lettre ; rien d'autre n'a changé (diff).
- [x] Aucun `id` disparu ; 4 cartes de plus (`otan` en `tier: 1` ; `ivg`, `charles-iii` et `ukraine` en `tier: 2`) et 4 questions de plus.
- [x] `npm run data` → 0 erreur, 0 alerte ; `npm test` vert.
- [x] Relecture factuelle séparée (testeur sur Opus) : 0 erreur, 0 formulation partisane, règles « jusqu'en 2025 » du guide respectées.

## Journal de relais
Dernier moteur : agy-neon | Heure : 16:54 | En cours : terminé
- [x] Étape 1 : `allemagne.json`, puis `allemagne.js`
- [x] Étape 2 : `espagne-contemp.json`, puis `espagne-contemp.js`
- [x] Étape 3 : `france-contemp.json`
- [x] Étape 4 : `france-contemp.js`
- [x] Étape 5 : `italie-contemp.json`, puis `italie-contemp.js`
- [x] Étape 6 : `pays-nordiques.json`
- [x] Étape 7 : `pays-nordiques.js`
- [x] Étape 8 : `pologne-contemp.json`, puis `pologne-contemp.js`
- [x] Étape 9 : `royaume-uni.json`
- [x] Étape 10 : `royaume-uni.js`
- [x] Étape 11 : `union-europeenne.json`
- [x] Étape 12 : `union-europeenne.js`
- [x] Étape 13 : Notes du développeur, `npm run data`, `npm test`, statut `review`. Seules ces commandes sont autorisées, telles quelles ; toute autre (`node`, `grep`, `git`…) arrête le relais. Laisser décochés les critères qui demandent `grep`, le diff ou la relecture.
- [x] Étape 14 : `front/src/data/revision/pays-nordiques.js`, carte `otan` (section 9)
- [x] Étape 15 : `front/content/civs/france-contemp.json` (section 9)
- [x] Étape 16 : `front/content/civs/italie-contemp.json` (section 9)
- [x] Étape 17 : `front/content/civs/royaume-uni.json` (section 9)
- [x] Étape 18 : `front/content/civs/union-europeenne.json` (section 9)
- [x] Étape 19 : `front/src/data/revision/union-europeenne.js`, question `candidat-2022` (section 9)
- [x] Étape 20 : compléter les Notes du développeur, `npm run data`, `npm test`, statut `review` (mêmes commandes autorisées qu'à l'étape 13)

## Notes du développeur
- **Moteur / relais** : `agy-neon` (Gemini Neon) a réalisé l'ensemble des étapes 1 à 13.
- **Fichiers modifiés (16 fichiers du ticket + le ticket)** :
  - `front/content/civs/allemagne.json`, `front/src/data/revision/allemagne.js`
  - `front/content/civs/espagne-contemp.json`, `front/src/data/revision/espagne-contemp.js`
  - `front/content/civs/france-contemp.json`, `front/src/data/revision/france-contemp.js`
  - `front/content/civs/italie-contemp.json`, `front/src/data/revision/italie-contemp.js`
  - `front/content/civs/pays-nordiques.json`, `front/src/data/revision/pays-nordiques.js`
  - `front/content/civs/pologne-contemp.json`, `front/src/data/revision/pologne-contemp.js`
  - `front/content/civs/royaume-uni.json`, `front/src/data/revision/royaume-uni.js`
  - `front/content/civs/union-europeenne.json`, `front/src/data/revision/union-europeenne.js`
- **Chiffres avant → après** :
  - Cartes (total dépôt) : 2981 → 2985 (+4 : `otan` en `tier: 1` dans `pays-nordiques.js` ; `ivg` en `tier: 2` dans `france-contemp.js` ; `charles-iii` en `tier: 2` dans `royaume-uni.js` ; `ukraine` en `tier: 2` dans `union-europeenne.js`).
  - Questions (total dépôt) : 3895 → 3899 (+4 : `ivg` dans `france-contemp.js` [21 → 22], `raison-otan` dans `pays-nordiques.js` [17 → 18], `charles-iii` dans `royaume-uni.js` [21 → 22], `candidat-2022` dans `union-europeenne.js` [20 → 21]).
  - `allemagne.js`, `espagne-contemp.js`, `italie-contemp.js`, `pologne-contemp.js` : commentaire d'en-tête uniquement (cartes et questions inchangées).
- **Commandes lancées et résultats exacts** :
  - `npm run data` : code 0 ; 0 erreur, 0 alerte — `Contenu valide : 5 époques, 214 civilisations, 811 fiches liées (348 personnes, 269 événements, 194 découvertes), 5 dossier(s) de guerre` ; `Chapitres rédigés valides : 214 chapitres, 2985 cartes, 3899 questions (3899 reliées à une carte, 0 hors cartes) + 2104 générées depuis les cartes` ; `Aventure : 101 tests réussis`.
  - `npm test` : code 0 — `eslint .` : 0 erreur (19 warnings JSX préexistants hors périmètre) ; `npm run build` (inclut `npm run data`) : vert en 5.00s ; `playwright test` : 6 passed (14.7s).
- **Sources principales ajoutées** : celles fournies dans la spec (Bundesregierung, PBS / AP, INE, Vie publique, Insee, ANSA, Foreign Policy, Eurostat, Nordic Statistics, Notes from Poland, Institute for Government, ONS, NBC News, Commission européenne).
- **Points d'attention et vérifications restantes (Claude Code / testeur)** :
  - Dans `france-contemp.js`, il n'existe pas de question `id: 'ordre'` (seulement `id: 'regimes-ordre'` au milieu du niveau 1, liée à la carte `regimes`). La question `ivg` (niveau 2) a donc été placée en fin de `quiz`, juste après `euro` (niveau 2).
  - Dans `italie-contemp.json`, `Giorgia Meloni` (`dynastie: "gouvernement"`) a été ajoutée à la fin de `dirigeants`, juste après `Sergio Mattarella`, conformément à l'ordre de la spec (« Sergio Mattarella … ; puis Giorgia Meloni »).
  - Critères laissés décochés (commandes `grep`, `git diff`, rapports `questions-cartes` / `eclairs` / `links`, et relecture factuelle non autorisés ou hors périmètre de cette session relais) : à vérifier par Claude Code et par le testeur sur Opus (dont les liens mentionnés dans la spec comme inaccessibles au contrôle automatique : ONS, ANSA, Fondation Robert Schuman, Banque de France, AIIA).

**Vérifié par le chef de projet** : diff relu en entier, conforme à la spec ; `grep` du critère 1 sans résultat ; aucun `id` disparu, 4 cartes et 4 questions de plus (2985 et 3899) ; lint à 0 erreur et `test:e2e` (contenu, 101 tests unitaires, build, 6 e2e) verts.

### Corrections (section 9 — étapes 14 à 20)
- **Moteur / relais** : `agy-neon` (Gemini Neon) a réalisé les étapes 14 à 20.
- **Fichiers modifiés (6 fichiers du ticket + le ticket)** :
  - `front/src/data/revision/pays-nordiques.js` : 1re phrase de la carte `otan` corrigée (« entre les États-Unis, le Canada et des pays d'Europe »).
  - `front/content/civs/france-contemp.json` : `reperes.population.valeur` passé à « Environ 69 millions en 2025 » ; source Insee remplacée par « Insee — Population au 1er janvier (1990-2026) » ; source « PBS / AP — Macron wins reelection (2022) » ajoutée en fin de `sources`.
  - `front/content/civs/italie-contemp.json` : source « Stars and Stripes / Washington Post — Meloni sworn in as Italy’s first female prime minister (2022) » ajoutée en fin de `sources`.
  - `front/content/civs/royaume-uni.json` : source « Westminster Abbey — The King and Queen crowned at the Abbey (2023) » ajoutée en fin de `sources`.
  - `front/content/civs/union-europeenne.json` : source « Banque nationale de Croatie — Croatia to introduce the euro on 1 January 2023 » ajoutée en fin de `sources`.
  - `front/src/data/revision/union-europeenne.js` : `prompt` de la question `candidat-2022` corrigé (« En juin 2022, quel pays devient candidat à l’entrée dans l’Union européenne ? »).
- **Chiffres avant → après** : inchangés par rapport à la 1re passe (total dépôt : 2985 cartes, 3899 questions ; toujours +4 cartes et +4 questions par rapport à `main`, aucun `id` renommé ni supprimé).
- **Commandes lancées et résultats exacts** :
  - `npm run data` : code 0 ; 0 erreur, 0 alerte — `Contenu valide : 5 époques, 214 civilisations, 811 fiches liées (348 personnes, 269 événements, 194 découvertes), 5 dossier(s) de guerre` ; `Chapitres rédigés valides : 214 chapitres, 2985 cartes, 3899 questions (3899 reliées à une carte, 0 hors cartes) + 2104 générées depuis les cartes` ; `Aventure : 101 tests réussis`.
  - `npm test` : code 0 — `eslint .` : 0 erreur, 19 warnings JSX préexistants ; `npm run build` (inclut `npm run data`) : vert en 5.08s ; `playwright test` : 6 passed (16.3s).
- **Points d'attention / vérifications restantes** : les critères demandant la relecture du diff complet, les rapports non autorisés en relais (`questions-cartes`, `eclairs`, `links`, `biais`) et la 2e relecture factuelle (testeur sur Opus) restent décochés pour Claude Code et le testeur.

**Vérifié par le chef de projet après corrections (section 9)** : diff conforme, rien d'autre n'a changé ; cinq nouvelles sources ouvertes, faits lus dedans ; lint à 0 erreur et `test:e2e` (contenu, 101 tests unitaires, build, 6 e2e) verts.

## Notes du testeur

### Verdict du 2026-12-29 : RENVOYÉ
- Tests : `npm --prefix front run lint` → 0 erreur, 19 avertissements ; `npm --prefix front run test:e2e` → contenu et chapitres valides (214 chapitres, 2985 cartes, 3899 questions), 101 tests unitaires, build, 6 e2e réussis (16,3 s). (À eux deux : `npm test`.)
- Critères :
  - `grep` « 2020 | période couverte » ✅ (aucune ligne ; `period` et `end` à 2025 dans les 8 fiches)
  - Textes de la spec à la lettre, rien d'autre changé ✅ (diff lu en entier ; cartes et questions comparées à la spec par script)
  - Aucun `id` disparu, +4 cartes et +4 questions, `tier` conformes ✅ (comparé à `main` par script ; seule carte ancienne modifiée : `bernadotte`, prévue ; France, Royaume-Uni et Union européenne sont bien du tronc, pays nordiques une annexe)
  - Contenu et tests verts ✅
  - Relecture factuelle et règles du guide ❌ (3 points ci-dessous, tous venus de la spec, pas du rédacteur)
- Diff : conforme, 16 fichiers de contenu et le ticket.
- Relecture factuelle : tous les ajouts des 8 fiches, 4 cartes, 4 questions, plus les autres cartes et questions des chapitres concernés ; 3 points à corriger.
- Corrections demandées :
  1. `front/src/data/revision/pays-nordiques.js:107` (carte `otan`) — « entre l'Amérique du Nord et des pays d'Europe » : faux pris à la lettre, le Mexique n'est pas membre ; en Amérique du Nord, seuls les États-Unis et le Canada le sont — attendu, 1re phrase : `L'OTAN est une alliance militaire entre les États-Unis, le Canada et des pays d'Europe.` (reste de la carte inchangé)
  2. `front/content/civs/france-contemp.json:438` — « Environ 68,6 millions en 2025 » : chiffre provisoire de janvier 2025, révisé par l'Insee en janvier 2026 (68 852 milliers au 1er janvier 2025, 69 082 au 1er janvier 2026) — attendu : `"valeur": "Environ 69 millions en 2025"` ; et, lignes 588-589, remplacer la source « Insee — Bilan démographique 2024 » par `"titre": "Insee — Population au 1er janvier (1990-2026)"`, `"url": "https://www.insee.fr/fr/statistiques/5225246"`
  3. Règle du guide « deux sources, dont une au moins dans `sources` de la fiche » non respectée pour 4 faits postérieurs à 2020. À ajouter à la fin de `sources` (liens ouverts, fait lu dans la page) :
     - `france-contemp.json`, Macron réélu en 2022 : « PBS / AP — Macron wins reelection (2022) », https://www.pbs.org/newshour/world/macron-is-the-projected-winner-in-frances-presidential-runoff-winning-a-second-term
     - `italie-contemp.json`, Meloni « première femme » (l'article de Foreign Policy cité ne le dit pas) : « Stars and Stripes / Washington Post — Meloni sworn in as Italy’s first female prime minister (2022) », https://www.stripes.com/theaters/europe/2022-10-22/meloni-first-female-prime-minister-italy-7773278.html
     - `royaume-uni.json`, couronnement du 6 mai 2023 (l'article de NBC est de 2022) : « Westminster Abbey — The King and Queen crowned at the Abbey (2023) », https://www.westminster-abbey.org/abbey-news/their-majesties-the-king-and-queen-crowned-at-the-abbey-during-coronation
     - `union-europeenne.json`, 20 États dans la zone euro : « Banque nationale de Croatie — Croatia to introduce the euro on 1 January 2023 », https://hnb.hr/en/-/croatia-to-introduce-the-euro-on-1-january-2023
- Points sensibles, justes et à garder : `ivg` (« premier pays […] explicitement » : BBC et Amnesty ; 780 contre 72 : BBC et CNN ; texte de l'article 34 lu au Conseil constitutionnel) ; `ukraine` (Eurostat : près de 4,3 millions en janvier 2025, 4,37 en août) ; réfugiés en Pologne (Eurostat : 1,2 à 1,37 million à l'été 2022, 957 000 fin 2022, 993 000 en janvier 2025) ; Pologne « environ 37 millions » (GUS 37,3, Eurostat 36,5 : juste pour les deux) ; Royaume-Uni 69,48 millions (ONS) ; « fin de l’ère Merkel » (expression courante, sans jugement).
- Questions : une seule bonne réponse chacune, lue sur sa carte ; aucun doublon, aucune réponse donnée par une autre question ; `npm run biais` sur les 4 salles : 0 réponse nettement plus longue, 0 dans l'énoncé, 0 leurre suspect.
- Remarques non bloquantes :
  - `candidat-2022` : « attaqué par la Russie » rend la réponse évidente. Au choix : `En juin 2022, quel pays devient candidat à l’entrée dans l’Union européenne ?` (toujours une seule bonne réponse : la Moldavie n'est pas proposée, la Turquie est candidate depuis 1999).
  - `charles-iii` redit la carte `elisabeth` (70 ans, règne le plus long) : sans erreur.
- Liens : les 17 liens différents ajoutés dans les fiches répondent (200), aucun mort ni mal formé. ONS, ANSA, Fondation Robert Schuman et Banque de France s'ouvrent. Non lus : Vie publique (répond, mais page protégée par JavaScript ; faits recoupés ailleurs) et AIIA (403 ; cité dans la spec seulement).
- De ma connaissance, sans page ouverte : le nom de la loi Veil (l'année 1975 est confirmée par HRW), Danemark, Norvège et Islande dans l'OTAN dès 1949, Pedro Sánchez et les souverains d'Espagne et de Suède en fonction fin 2025.

### Verdict du 2026-12-29 (2e revue, commit 231401f) : VALIDÉ
- Tests : `npm --prefix front run lint` → 0 erreur, 19 avertissements ; `npm --prefix front run test:e2e` → code 0 : contenu et chapitres valides (2985 cartes, 3899 questions), 101 tests unitaires, build, 6 e2e réussis (17,6 s). (À eux deux : `npm test`.)
- Critères :
  - `grep` « 2020 | période couverte » ✅ (aucune ligne)
  - Textes conformes à la spec et à la section 9, rien d'autre changé ✅ (diff `e8f3fda..231401f` lu en entier)
  - Aucun `id` disparu, +4 cartes et +4 questions, `tier` conformes ✅ (comparé à `main` par script)
  - Contenu et tests verts ✅
  - Relecture factuelle et règles du guide ✅ : 0 erreur ; les 3 corrections de la 1re revue sont faites, chaque nouvelle source a été ouverte et le fait lu dedans
- Diff : conforme, 6 fichiers de contenu et le ticket depuis la 1re revue ; 16 fichiers de contenu et le ticket au total.
- Carte `otan`, relue en entier : juste. Dates d'entrée lues sur le site de l'OTAN (Danemark, Norvège et Islande 1949, Finlande 2023, Suède 2024), demande commune du 18 mai 2022 aussi.
- Question `candidat-2022`, nouvel énoncé : une seule bonne réponse parmi les options (la Moldavie, candidate le même jour, n'est pas proposée) ; réponse lue sur la carte `ukraine` ; aucune autre question du chapitre ne la donne. `npm run biais` (Union européenne, pays nordiques) : 0 réponse nettement plus longue, 0 dans l'énoncé, 0 leurre suspect.
- Réserve : aucune. Limite connue : page Vie publique non lue (JavaScript exigé), faits recoupés par la BBC, CNN et le Conseil constitutionnel.
