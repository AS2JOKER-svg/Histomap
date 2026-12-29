---
id: 110a
titre: Australie, Indonésie, Singapour, Thaïlande et Viêt Nam jusqu'en 2025
statut: done
executant: redacteur
complexite: standard
ux: non
contenu: oui
taille: M
phase: 1
fichiers: [front/content/civs/australie.json, front/content/civs/indonesie.json, front/content/civs/singapour.json, front/content/civs/thailande.json, front/content/civs/viet-nam.json, front/src/data/revision/australie.js, front/src/data/revision/indonesie.js, front/src/data/revision/singapour.js, front/src/data/revision/thailande.js, front/src/data/revision/viet-nam.js, front/content/people/lee-kuan-yew.json]
---
## Contexte
Premier lot du 110 (calme, pour essayer les règles). Règles : `front/GUIDE_EDITION.md`, « Époque contemporaine : jusqu'en 2025 ». Décisions de l'utilisateur (sprint 011, 29/12/2026) : fiches mises à jour ; une carte de plus seulement pour un fait marquant, en `tier: 2` ; conflit Thaïlande – Cambodge sans bilan humain ni question ; pas de nouvelle carte pour Singapour et le Viêt Nam.
À faire après : 130.

Les textes ci-dessous sont **exacts : les recopier à la lettre**, sans rien ajouter. Dans les fiches, apostrophes courbes (’) ; dans les cartes (`body`, `caption`), garder l'apostrophe droite dans une chaîne entre guillemets doubles, comme le reste du fichier.

## Spec
### Règle commune aux 5 fiches (`content/civs/<id>.json`)
`"period"` : « … à 2025 » ; `"end": 2025` ; chaque `"fin": 2020` d'une période, d'un régime ou d'une dynastie devient `"fin": 2025`. Les dirigeants suivent les listes ci-dessous. En tête des chapitres (`src/data/revision/<id>.js`), le commentaire « – 2020 » devient « – 2025 » (Indonésie et Singapour disent « aujourd'hui » : → « 2025 »).

### 1. `australie`
- `reperes.population` : valeur « Environ 27,6 millions en 2025 » ; précision « dont près de 4 % d’Aborigènes et d’insulaires du détroit de Torres (estimation de 2021) ».
- `reperes.duree` : « Environ 240 ans dans cette fiche ».
- `essentiel`, dernier point : ajouter à la fin « En 2023, un projet de « Voix » aborigène auprès du Parlement est rejeté par référendum. »
- `datesCles`, à la fin : 2023, « Référendum sur la « Voix » », info « Les Australiens refusent d’inscrire dans la Constitution un conseil représentant les Aborigènes et les insulaires du détroit de Torres. »
- période « Une société multiculturelle », `evenements` : `{ "annee": 2023, "evenement": "Référendum sur la « Voix »" }`.
- `dirigeants` : Scott Morrison `fin: 2022`, sans `note` ; puis Anthony Albanese, « Premier ministre », 2022 → 2025, `dynastie: "premiers"`, note « en fonction fin 2025 ».
- `sources`, à la fin : « Australian Parliament (PEO) — Aboriginal and Torres Strait Islander Voice referendum », https://peo.gov.au/understand-our-parliament/history-of-parliament/history-milestones/australian-parliament-history-timeline/events/aboriginal-and-torres-strait-islander-voice-referendum ; « Australian Bureau of Statistics — Population, June 2025 », https://www.abs.gov.au/media-centre/media-releases/population-15-june-2025
- Chapitre, nouvelle carte à la fin de `cards` : `id: 'voix'`, `tier: 2`, `type: 'text'`, `kicker: 'Droits'`, `title: 'Le référendum sur la « Voix »'`, body :
  > En 2023, les Australiens votent sur la « Voix » : un conseil inscrit dans la Constitution, qui aurait donné l'avis des Aborigènes et des insulaires du détroit de Torres au Parlement et au gouvernement. Environ 60 % des votants disent non : le projet est rejeté.
- Chapitre, nouvelle question juste avant `ordre` : `id: 'voix'`, `carte: 'voix'`, `type: 'mcq'`, prompt « Que décident les Australiens lors du référendum de 2023 ? », options `['Ils rejettent la « Voix » aborigène', 'Ils remplacent le roi par un président', 'Ils quittent le Commonwealth britannique', 'Ils adoptent un nouveau drapeau']`, `answer: 0`.

### 2. `indonesie`
- `reperes.population` : valeur « Environ 285 millions en 2025 » (précision inchangée).
- `reperes.capitale.precision` : « Yogyakarta pendant la guerre d’indépendance (1946-1949) ; une nouvelle capitale, Nusantara, est en chantier fin 2025 ».
- `essentiel`, dernier point : ajouter à la fin « En 2022, une loi prévoit une nouvelle capitale, Nusantara, sur l’île de Bornéo. »
- `datesCles`, à la fin : 2022, « Une nouvelle capitale », info « Une loi prévoit de déplacer la capitale de Jakarta à Nusantara, une ville à construire sur l’île de Bornéo. »
- période « L’« Ordre nouveau » puis la démocratie », `evenements` : `{ "annee": 2022, "evenement": "Loi sur la nouvelle capitale" }`.
- `dirigeants` : Joko Widodo `fin: 2024`, note « lance le projet d’une nouvelle capitale, Nusantara » ; puis Prabowo Subianto, « Président », 2024 → 2025, `dynastie: "presidents"`, note « ancien général ; en fonction fin 2025 ».
- `sources`, à la fin : « Al Jazeera — Indonesia names new capital Nusantara (2022) », https://www.aljazeera.com/news/2022/1/18/nusantara-indonesias-parliament-passes-law-to-relocate-capital ; « The Jakarta Post — Nusantara (2025) », https://www.thejakartapost.com/indonesia/2025/09/23/prabowo-gives-nusantara-certainty-with-new-regulation
- Chapitre, carte `iles`, `caption` : « L'Indonésie compte aujourd'hui environ 280 millions d'habitants : c'est le 4e pays le plus peuplé du monde. » → « En 2025, l'Indonésie compte environ 285 millions d'habitants : c'est le 4e pays le plus peuplé du monde. »
- Chapitre, carte `pancasila`, `body` : le début « L'Indonésie compte plus de musulmans que tout autre pays, mais » → « En 2020, l'Indonésie compte plus de musulmans que tout autre pays, mais » (le Pakistan est tout près : 227 millions contre 239, Pew Research Center).
- Chapitre, nouvelle carte à la fin de `cards` : `id: 'nusantara'`, `tier: 2`, `type: 'text'`, `kicker: 'Territoire'`, `title: 'Nusantara, une capitale à construire'`, body :
  > Jakarta est surpeuplée et s'enfonce dans le sol. En 2022, le Parlement vote une loi pour construire une nouvelle capitale, Nusantara, dans la forêt de l'île de Bornéo. Fin 2025, le chantier continue et Jakarta reste la capitale.
- Chapitre, nouvelle question juste avant `ordre` : `id: 'nusantara'`, `carte: 'nusantara'`, `type: 'mcq'`, prompt « Sur quelle île la loi de 2022 prévoit-elle de construire une nouvelle capitale ? », options `['Bornéo', 'Sumatra', 'Célèbes', 'Java']`, `answer: 0`.

### 3. `singapour`
- `reperes.population.valeur` : « Environ 6,1 millions en 2025 ».
- `reperes.regimes.precision` : « dominée à partir de 1959 par le Parti d’action populaire ».
- `dirigeants` : Lee Hsien Loong `fin: 2024`, note « fils de Lee Kuan Yew » (garder `cle`) ; juste après, Lawrence Wong, « Premier ministre », 2024 → 2025, `dynastie: "premiers-ministres"`, note « en fonction fin 2025 » ; Halimah Yacob `fin: 2023` ; juste après, Tharman Shanmugaratnam, « Président », 2023 → 2025, `dynastie: "presidents"`, note « en fonction fin 2025 ».
- `datesCles`, à la fin : 2024, « Lawrence Wong, Premier ministre », info « Il succède à Lee Hsien Loong, au pouvoir pendant vingt ans. »
- `sources`, à la fin : « PBS / AP — Singapore election (2025) », https://www.pbs.org/newshour/world/singapores-long-ruling-party-wins-another-election-landslide-in-boost-for-new-prime-minister ; « Singapore — Population in Brief 2025 », https://www.population.gov.sg/population-in-brief-2025-key-trends/ ; « Istana — Swearing-in of President Tharman (2023) », https://www.istana.gov.sg/newsroom/speech-by-president-tharman-shanmugaratnam-at-the-swearing-in-ceremony/
- Chapitre, carte `lky`, `description` : « toujours au pouvoir depuis 1959 » → « au pouvoir sans interruption de 1959 à 2025 au moins ».
- Chapitre, question `pap` : « de 1959 à 2020 » → « de 1959 à 2025 ».

### 4. `thailande`
- `reperes.population.valeur` : « Environ 72 millions en 2025 ».
- `essentiel`, dernier point : ajouter à la fin « En 2025, des combats opposent la Thaïlande et le Cambodge le long de leur frontière, contestée par endroits. »
- `datesCles`, à la fin : 2025, « Combats à la frontière du Cambodge », info « Les deux armées s’affrontent en juillet, puis en décembre ; un cessez-le-feu est signé le 27 décembre. »
- période « Militaires et monarchie constitutionnelle », `evenements` : `{ "annee": 2025, "evenement": "Combats à la frontière du Cambodge" }`.
- `dirigeants` : Prayut Chan-o-cha `fin: 2023`, note « général, auteur du coup d’État de 2014 » ; Vajiralongkorn (Rama X) `fin: 2025`, note « en fonction fin 2025 » ; puis, tous `dynastie: "premiers"` : Srettha Thavisin, « Premier ministre », 2023 → 2024, note « démis par la Cour constitutionnelle » ; Paetongtarn Shinawatra, « Première ministre », 2024 → 2025, note « démise par la Cour constitutionnelle » ; Anutin Charnvirakul, « Premier ministre », 2025 → 2025, note « en fonction fin 2025 ».
- `sources`, à la fin : « Al Jazeera — Thailand and Cambodia agree on ceasefire (27/12/2025) », https://www.aljazeera.com/news/2025/12/27/thailand-and-cambodia-agree-on-ceasefire-cambodia-defence-ministry-says ; « PBS / AP — Thailand and Cambodia sign new ceasefire agreement », https://www.pbs.org/newshour/world/thailand-and-cambodia-sign-new-ceasefire-agreement-to-end-fighting-over-border-disputes ; « CSIS — New Thai prime minister (2025) », https://www.csis.org/analysis/new-thai-prime-minister-and-fall-shinawatras
- Chapitre, nouvelle carte à la fin de `cards`, **sans question** : `id: 'frontiere-cambodge'`, `tier: 2`, `type: 'text'`, `kicker: 'Guerre'`, `title: 'Une frontière contestée'`, body :
  > La frontière avec le Cambodge, tracée à l'époque de l'Indochine française, reste contestée par endroits, surtout autour d'anciens temples khmers. En 2025, les deux armées s'y affrontent, et chaque pays accuse l'autre. Un premier cessez-le-feu est conclu en juillet, mais les combats reprennent en décembre. Un nouveau cessez-le-feu est signé le 27 décembre.

### 5. `viet-nam`
- `reperes.population.valeur` : « Environ 101 millions en 2025 ».
- `reperes.duree` : « Près de 170 ans dans cette fiche ».
- `dirigeants` : Nguyễn Phú Trọng `fin: 2024`, note « aussi président de 2018 à 2021 ; mort en fonction » ; puis Tô Lâm, « Secrétaire général du Parti communiste », 2024 → 2025, `dynastie: "communistes"`, note « aussi président de mai à octobre 2024 ; en fonction fin 2025 ».
- `sources`, à la fin : « PBS / AP — Vietnam’s president confirmed as new Communist Party chief (2024) », https://www.pbs.org/newshour/world/vietnams-president-confirmed-as-new-communist-party-chief-in-wake-of-predecessors-death
- Chapitre : commentaire d'en-tête seulement.

Hors périmètre : toute autre phrase, tout `id` existant, le code, le guide, les autres fiches.

### Deuxième source de chaque fait postérieur à 2020 (pour la relecture)
| Fait | Sources |
|---|---|
| Référendum australien du 14/10/2023 : 39,9 % de oui, majorité dans aucun État | PEO (Parlement) ; [Irish Times](https://www.irishtimes.com/world/australia/2023/10/14/australia-rejects-voice-referendum-to-recognise-indigenous-people-in-constitution) |
| Albanese : mai 2022, réélu le 3/05/2025 | [PM Transcripts](https://pmtranscripts.pmc.gov.au/node/41094) ; [PBS / AP](https://www.pbs.org/newshour/world/australian-prime-minister-albanese-wins-election-for-second-3-year-term) |
| Part des Aborigènes : 3,8 % en 2021 | [AIHW](https://www.aihw.gov.au/reports/australias-welfare/profile-of-australias-population) |
| Loi de janvier 2022 sur Nusantara ; Jakarta toujours capitale | Al Jazeera ; [BenarNews](https://www.benarnews.org/english/news/indonesian/indonesian-parliament-passes-law-to-move-capital-01182022135945.html) ; [Jakarta Post, 2026](https://www.thejakartapost.com/indonesia/2026/05/15/court-ruling-raises-further-questions-over-nusantaras-future.html) |
| Prabowo : octobre 2024 | Jakarta Post ; [SCMP](https://www.scmp.com/week-asia/politics/article/3327821/indonesias-grand-capital-plan-gets-downgrade-nusantara-redefined) |
| Musulmans en 2020 : Indonésie 239 millions, Pakistan 227 | [Pew Research Center](https://www.pewresearch.org/religion/2025/06/09/muslim-population-change/) |
| Lawrence Wong : mai 2024 ; PAP vainqueur le 3/05/2025 | PBS / AP ; [Al Jazeera](https://www.aljazeera.com/news/2025/5/3/governing-party-set-for-solid-win-in-singapore-vote-opposition-holds-firm) |
| Tharman : 14/09/2023 | Istana ; [SCMP](https://amp.scmp.com/week-asia/politics/article/3234574/singapores-tharman-shanmugaratnam-sworn-ninth-president-after-resounding-win-based-his-merits) |
| Srettha : 22/08/2023 – 14/08/2024 | [Al Jazeera](https://www.aljazeera.com/news/2023/8/22/srettha-thavisin-elected-thailand-pm-as-thaksin-returns-from-exile) ; [NBC](https://www.nbcnews.com/news/world/thai-court-dismisses-prime-minister-cabinet-appointment-rcna166523) |
| Paetongtarn démise le 29/08/2025 ; Anutin élu le 5/09/2025 | CSIS ; [Al Jazeera](https://www.aljazeera.com/news/2025/9/6/thailands-pm-elect-names-veterans-to-cabinet-in-bid-to-bring-confidence) |
| Combats de juillet et de décembre 2025, cessez-le-feu | Al Jazeera ; PBS / AP ; [RFA](https://rfa.org/english/cambodia/2025/07/28/cambodia-thailand-ceasefire-malaysia/) |
| Trọng, mort le 19/07/2024 ; Tô Lâm, secrétaire général le 3/08/2024 | PBS / AP ; [RFA](https://rfa.org/english/news/vietnam/general-secretary-nguyen-phu-trong-dies-07192024074323.html) |
| Lương Cường président le 21/10/2024 (fin de la présidence de Tô Lâm) | [ABC / AP](https://abcnews.go.com/International/wireStory/vietnam-appoints-army-general-new-president-after-months-114982116) (lien mort au 29/12/2026) ; [Jakarta Post](https://www.thejakartapost.com/world/2024/10/22/vietnam-parliament-elects-army-general-as-state-president) ; [RFA](https://www.rfa.org/english/news/vietnam/luong-cuong-president-10212024055719.html) |
| Populations 2025 (Indonésie 285,7 ; Thaïlande 71,6 ; Viêt Nam 101,6 millions) | [Banque mondiale](https://data.worldbank.org/?locations=VN-TH-ID), estimations de l'ONU |

### 6. Corrections après la 1re revue (décisions de l'utilisateur, 29/12/2026)
Les 5 salles sont des annexes : Approfondir n'y existe pas, une carte `tier: 2` ne serait jamais proposée. **Règle pour tous les lots du 110 : nouvelle carte en `tier: 1` dans une annexe, en `tier: 2` dans une salle du tronc.** Ce qui suit remplace les passages contraires ci-dessus.
- Cartes `voix` (`australie.js`), `nusantara` (`indonesie.js`) et `frontiere-cambodge` (`thailande.js`) : `tier: 1`, et l'objet de la carte est déplacé juste **avant** le commentaire « Niveau 2 » (à la fin des cartes de niveau 1). Textes inchangés.
- `viet-nam.json`, population : « Environ 102 millions en 2025 » (101,6 selon l'ONU).
- `indonesie.json`, fin de `description` : « l’Indonésie est devenue l’un des pays qui comptent le plus de musulmans au monde. »
- `front/content/people/lee-kuan-yew.json` : « au pouvoir depuis 1959 » → « au pouvoir à partir de 1959 ».

## Critères d'acceptation
- [x] `grep -nE "2020|période couverte" front/content/civs/{australie,indonesie,singapour,thailande,viet-nam}.json` → rien.
- [x] Les textes ajoutés ou changés sont ceux de la spec, à la lettre ; rien d'autre n'a changé (diff).
- [x] Aucun `id` disparu ; 3 cartes de plus (toutes `tier: 1`, 10 cartes dans Découvrir pour ces 3 salles) et 2 questions de plus ; aucune question ne porte sur `frontiere-cambodge`, générée ou rédigée.
- [x] `npm run data` → 0 erreur, 0 alerte ; `npm test` vert.
- [ ] Relecture factuelle séparée (testeur sur Opus) : 0 erreur, 0 formulation partisane, règles « jusqu'en 2025 » du guide respectées.

## Journal de relais
Dernier moteur : agy-neon | Heure : 16:36 | En cours : terminé
- [x] Étape 1 : `front/content/civs/australie.json`
- [x] Étape 2 : `front/src/data/revision/australie.js`
- [x] Étape 3 : `front/content/civs/indonesie.json`
- [x] Étape 4 : `front/src/data/revision/indonesie.js`
- [x] Étape 5 : `front/content/civs/singapour.json`
- [x] Étape 6 : `front/src/data/revision/singapour.js`
- [x] Étape 7 : `front/content/civs/thailande.json`
- [x] Étape 8 : `front/src/data/revision/thailande.js`
- [x] Étape 9 : `front/content/civs/viet-nam.json`
- [x] Étape 10 : `front/src/data/revision/viet-nam.js`
- [x] Étape 11 : Notes du développeur, `npm run data`, `npm test`, statut `review`. Seules ces commandes sont autorisées, telles quelles ; toute autre (`node`, `grep`, `git`…) arrête le relais. Laisser décochés les critères qui demandent `grep`, le diff ou la relecture.
- [x] Étape 12 : `front/src/data/revision/australie.js`, carte `voix` (section 6)
- [x] Étape 13 : `front/src/data/revision/indonesie.js`, carte `nusantara`
- [x] Étape 14 : `front/src/data/revision/thailande.js`, carte `frontiere-cambodge`
- [x] Étape 15 : `front/content/civs/viet-nam.json`, population
- [x] Étape 16 : `front/content/civs/indonesie.json`, `description`
- [x] Étape 17 : `front/content/people/lee-kuan-yew.json`
- [x] Étape 18 : compléter les Notes du développeur, `npm run data`, `npm test`, statut `review` (mêmes commandes autorisées qu'à l'étape 11)

## Notes du développeur
- **Moteur** : `agy-neon` (étapes 1 à 11).
- **Fichiers modifiés** :
  - `front/content/civs/australie.json`, `front/src/data/revision/australie.js`
  - `front/content/civs/indonesie.json`, `front/src/data/revision/indonesie.js`
  - `front/content/civs/singapour.json`, `front/src/data/revision/singapour.js`
  - `front/content/civs/thailande.json`, `front/src/data/revision/thailande.js`
  - `front/content/civs/viet-nam.json`, `front/src/data/revision/viet-nam.js`
  - `backlog/110a-contemporain-2025-asie-oceanie.md`
  - (Fichiers générés par `npm run data` dans `front/src/data/` non édités à la main.)
- **Avant / après chiffré (chapitres de révision)** :
  - `australie` : 14 → 15 cartes (+1 `tier: 2`, `voix`), 17 → 18 questions (+1 `voix`).
  - `indonesie` : 14 → 15 cartes (+1 `tier: 2`, `nusantara`), 18 → 19 questions (+1 `nusantara`).
  - `singapour` : 14 → 14 cartes, 18 → 18 questions.
  - `thailande` : 14 → 15 cartes (+1 `tier: 2`, `frontiere-cambodge`, type `text` sans `highlight` ni question), 16 → 16 questions.
  - `viet-nam` : 14 → 14 cartes, 17 → 17 questions.
  - Total des 5 chapitres : 70 → 73 cartes (+3, toutes `tier: 2`), 86 → 88 questions (+2). Aucun `id` existant modifié ou supprimé.
- **Sources ajoutées** : celles de la spec (PEO, ABS, Al Jazeera, The Jakarta Post, PBS / AP, Singapore Population in Brief 2025, Istana, CSIS).
- **Commandes lancées et résultat exact** :
  - `npm run data` → exit 0, 0 erreur, 0 alerte (`214 civilisations, 811 fiches liées, 214 chapitres, 2981 cartes, 3895 questions (3895 reliées à une carte, 0 hors cartes) + 2104 générées depuis les cartes ; 101 tests Aventure réussis`).
  - `npm test` → exit 0 (`eslint` : 0 erreur, 19 warnings préexistants hors fichiers touchés ; `npm run data` vert ; `vite build` vert en 5.05s ; `playwright test` : 6 passed en 17.5s).
- **Points d'attention / reste à vérifier par Claude Code et le testeur** :
  - Critères laissés décochés (commandes hors liste autorisée ou relecture séparée) :
    1. `grep -nE "2020|période couverte" front/content/civs/{australie,indonesie,singapour,thailande,viet-nam}.json` (contrôlé à la lecture : aucune occurrence restante ; à confirmer par `grep`).
    2. Vérification du diff git (exactitude à la lettre contre la spec, aucune modification hors périmètre, aucun `id` disparu).
    3. Rapports `npm --prefix front run questions-cartes`, `eclairs` et `links` (notamment confirmation qu'aucune question générée ne porte sur `frontiere-cambodge`).
    4. Relecture factuelle séparée par le testeur sur Opus.
  - Note : dans `front/src/data/revision/singapour.js`, la question `logement` mentionne « Vers 2020 » ; conservée telle quelle car hors spec (« Hors périmètre : toute autre phrase »).
  - Aucun point factuel incertain : tous les textes ont été recopiés à la lettre depuis la spec.
**Vérifié par le chef de projet** : `grep` du critère 1 → rien ; diff relu en entier, conforme à la spec ; aucun `id` retiré ; questions générées inchangées (2 104), donc aucune sur `frontiere-cambodge` ; lint et `test:e2e` (contenu à 0 erreur, 101 tests unitaires, build, 6 e2e) verts. Liens des sources ajoutées : 200, sauf PEO, ABS, CSIS, Istana et Population in Brief, qui bloquent les visites automatiques (trouvés par recherche, page non ouverte).

### Corrections (section 6, étapes 12 à 18)
- **Moteur** : `agy-neon` (étapes 12 à 18).
- **Fichiers modifiés** :
  - `front/src/data/revision/australie.js` : carte `voix` passée en `tier: 1` et déplacée juste avant `// ── Niveau 2 ──` (texte inchangé).
  - `front/src/data/revision/indonesie.js` : carte `nusantara` passée en `tier: 1` et déplacée juste avant `// ── Niveau 2 ──` (texte inchangé).
  - `front/src/data/revision/thailande.js` : carte `frontiere-cambodge` passée en `tier: 1` et déplacée juste avant `// ── Niveau 2 ──` (texte inchangé).
  - `front/content/civs/viet-nam.json` : `reperes.population.valeur` → « Environ 102 millions en 2025 ».
  - `front/content/civs/indonesie.json` : fin de `description` → « l’Indonésie est devenue l’un des pays qui comptent le plus de musulmans au monde. ».
  - `front/content/people/lee-kuan-yew.json` : « au pouvoir depuis 1959 » → « au pouvoir à partir de 1959 ».
  - `backlog/110a-contemporain-2025-asie-oceanie.md` (journal de relais, notes, statut `review`).
  - (Fichiers générés par `npm run data` dans `front/src/data/` non édités à la main.)
- **Avant / après chiffré (après corrections)** :
  - `australie`, `indonesie`, `thailande` : 9 → 10 cartes `tier: 1` (Découvrir) chacune, 5 cartes `tier: 2` chacune (15 cartes au total par chapitre).
  - Total des 5 chapitres : 70 → 73 cartes (+3, toutes `tier: 1`), 86 → 88 questions (+2). Aucun `id` renommé ou supprimé ; nombre de questions générées inchangé (2 104).
- **Commandes lancées et résultat exact** :
  - `npm run data` → exit 0, 0 erreur, 0 alerte (`5 époques, 214 civilisations, 811 fiches liées, 214 chapitres, 2981 cartes, 3895 questions (3895 reliées à une carte, 0 hors cartes) + 2104 générées depuis les cartes ; 101 tests Aventure réussis`).
  - `npm test` → exit 0 (`eslint` : 0 erreur, 19 warnings préexistants hors fichiers touchés ; `npm run data` vert ; `vite build` vert en 5.05s ; `playwright test` : 6 passed en 21.5s).
- **Points d'attention / reste à vérifier par Claude Code et le testeur** :
  - Critères laissés décochés (commandes hors liste autorisée ou relecture séparée) : vérification du diff git contre la spec, vérification par script qu'aucun `id` n'a disparu et qu'aucune question générée ou rédigée ne porte sur `frontiere-cambodge` (rapports `questions-cartes`, `eclairs`, `links` à relancer par Claude Code), relecture factuelle finale par le testeur sur Opus.
  - Aucun point factuel incertain : textes recopiés à la lettre depuis la section 6.

**Vérifié par le chef de projet après corrections (section 6)** : diff conforme, textes des 3 cartes inchangés, `tier: 1` et place avant « Niveau 2 » ; 10 cartes dans Découvrir pour ces 3 salles, 5 au niveau 2 comme avant ; lint et `test:e2e` (contenu à 0 erreur, 101 tests unitaires, build, 6 e2e) verts.

## Notes du testeur

### Verdict du 2026-12-29 : RENVOYÉ
- Tests : `npm --prefix front run lint` → 0 erreur, 19 avertissements ; `npm --prefix front run test:e2e` → code 0, 6 e2e réussis (17,8 s) ; `npm run data` → contenu et chapitres valides, 0 erreur, 101 tests réussis. (`npm test` = ces deux premières commandes.)
- Critères :
  - `grep` « 2020 | période couverte » ✅ (aucune ligne)
  - Textes conformes à la spec, rien d'autre changé ✅ (diff lu en entier)
  - Aucun `id` disparu, +3 cartes `tier: 2`, +2 questions, 0 question sur `frontiere-cambodge` ✅ (comparé à `main` par script, questions générées comprises)
  - `npm run data` et tests verts ✅
  - Relecture factuelle : 0 erreur ❌ (2 corrections ci-dessous, venues de la spec et d'une phrase ancienne, pas du rédacteur)
- Diff : conforme, 10 fichiers de contenu et le ticket.
- Relecture factuelle : 5 fiches et 5 chapitres lus en entier (3 cartes et 2 questions nouvelles comprises), 2 points à corriger. Carte `frontiere-cambodge` : neutre, sans bilan. Les 2 questions ont une seule bonne réponse, lue sur leur carte.
- Progression : rien n'est retiré au joueur (état d'une salle à ★★★ identique avant et après, vérifié avec `panneauSalle`).
- Corrections demandées :
  1. `front/content/civs/viet-nam.json:31` — « Environ 101 millions en 2025 » : l'ONU donne 101,6 millions (mi-2025) et l'office statistique vietnamien 102,3 ; les deux s'arrondissent à 102 (la Thaïlande, 71,6, est bien arrondie à 72) — attendu : `"population": { "valeur": "Environ 102 millions en 2025" },`
  2. `front/content/civs/indonesie.json:13` — fin de `description`, non datée : « l’Indonésie est devenue le pays qui compte le plus de musulmans au monde ». La carte `pancasila` a été datée de 2020 parce que le Pakistan est tout près (239 millions contre 227 en 2020, Pew, chiffres de la spec) et grandit plus vite ; la fiche va maintenant jusqu'en 2025 — attendu : « l’Indonésie est devenue l’un des pays qui comptent le plus de musulmans au monde. » (sans « 2020 », pour garder le critère 1 vrai)
- À trancher par l'utilisateur (hors correction) : les 5 salles sont des **annexes**, où Approfondir n'existe pas (`aventure.js`, `etapeAccessible`). Les 3 cartes `tier: 2` n'apparaissent donc dans aucune séance. `voix` et `nusantara` ne se voient qu'après une erreur, en défi ou à l'entraînement ; `frontiere-cambodge`, sans question, ne se voit jamais. Les faits restent lisibles dans les fiches.
- Remarques non bloquantes, hors `fichiers` : `front/content/people/lee-kuan-yew.json` dit encore « au pouvoir depuis 1959 » (contraire au guide) ; `aborigenes-australie` donne « environ 3 % » (recensement de 2021) et `australie` « près de 4 % » (estimation de 2021) : deux mesures justes, mais qui peuvent surprendre.
- Non vérifié sur la source citée : pages ABS, AIHW, CSIS et Population in Brief inaccessibles, PEO et Istana non ouvertes. Faits recoupés sur d'autres pages, sauf les 3,8 % d'Aborigènes, les 27,6 millions d'Australiens (Wikipédia : 27,8 en 2025) et les 227 millions de musulmans du Pakistan.

### Verdict du 2026-12-29 (2e revue, commit 9584d8d) : VALIDÉ
- Tests : `npm --prefix front run lint` → 0 erreur, 19 avertissements ; `npm --prefix front run test:e2e` → code 0 : contenu et chapitres valides, 101 tests unitaires, build, 6 e2e réussis (19,6 s). (À eux deux : `npm test`.)
- Critères :
  - `grep` « 2020 | période couverte » ✅ (aucune ligne)
  - Textes conformes à la spec et à la section 6, rien d'autre changé ✅ (diff `fc9aeab..9584d8d` lu en entier)
  - Aucun `id` disparu, +3 cartes `tier: 1` placées avant « Niveau 2 », 10 cartes dans Découvrir pour les 3 salles, +2 questions, 0 question sur `frontiere-cambodge` ✅ (script, questions générées comprises)
  - Contenu et tests verts ✅
  - Relecture factuelle ✅ : 0 erreur ; les 2 corrections de la 1re revue sont faites ; Lee Kuan Yew « au pouvoir à partir de 1959 » est juste et conforme au guide
- Diff : conforme, 11 fichiers de contenu et le ticket.
- Questions `voix` et `nusantara`, relues parmi toutes les questions de leur mini-épreuve (26 et 25) : une seule bonne réponse, leurres plausibles, aucun doublon, aucune autre question ne donne la réponse. `npm run biais` sur les 3 salles : 0 réponse nettement plus longue, 0 réponse dans l'énoncé, 0 leurre suspect.
- Remarque hors ticket (fonctionnement ancien du moteur) : **oui**, un joueur qui a déjà fini la salle peut recevoir une question sur une nouvelle carte qu'il n'a pas lue.
  - Cause : `niveauxVus` rend `[1]` pour toute annexe et `reservoirSalle` prend toutes les cartes de ce niveau, sans regarder lesquelles ont été lues ; le bouton d'une salle finie mène droit à la mini-épreuve.
  - Fréquence : `composerEpreuve` sert d'abord les questions jamais posées. Simulation (2 000 rejeux par cas) : 60 à 65 % des rejeux après 1 mini-épreuve faite avant l'ajout, 100 % après 2 ou 3.
  - Effet : aucune étoile perdue, et la carte est montrée après une erreur ; mais c'est contraire au principe 3 de `CLAUDE.md`. Même effet pour une séance commencée avant la mise à jour (liste de cartes déjà figée), et dans une salle du tronc.
  - `frontiere-cambodge` n'a pas de question : pas concernée, mais ces joueurs ne la verront pas non plus.
