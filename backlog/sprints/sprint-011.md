# Sprint 011 — L'histoire jusqu'en 2025, premiers lots (29/12/2026)

## Cadrage
- Tickets validés par l'utilisateur (« ok reco de tout, go », 29/12/2026), dans cet ordre : **130** (fin de l'époque contemporaine à 2025, `dev-moteur`, `standard`, S), **129** (bilan d'Hiroshima dans le dossier de guerre, `redacteur`, `standard`, S), **110a** (Australie, Indonésie, Singapour, Thaïlande, Viêt Nam, `redacteur`, `standard`, M), **110b** (8 fiches d'Europe, `redacteur`, `standard`, M à L).
- Testeur sur Sonnet et testeur UX pour le 130 ; testeur sur Opus pour les trois autres.
- Décisions de l'utilisateur :
  - **arrêt après le 110a** : il lit le résultat avant le 110b ;
  - lots du 110 : chaque fiche mise à jour (dirigeants, population, dates clés) ; une carte de plus seulement pour un fait marquant, dans « Approfondir » (`tier: 2`), pour ne pas rallonger « Découvrir » ;
  - nouvelles cartes du 110a : Australie (référendum de 2023 sur la « Voix »), Indonésie (projet de nouvelle capitale, Nusantara), Thaïlande (conflit frontalier de 2025 avec le Cambodge) ; aucune pour Singapour et le Viêt Nam ;
  - conflit Thaïlande – Cambodge : dates et cessez-le-feu de juillet et de décembre 2025, **sans bilan humain ni question** ;
  - textes exacts et sources écrits dans la spec par le chef de projet, appliqués par le relais, sans lecture préalable par l'utilisateur ;
  - `agy-claude` en pause pendant le sprint (il coûte trop cher) ;
  - si le relais s'arrête, passage à Claude Code sans redemander (`CONFIRM_QUOTA_CLAUDE` accepté pour ce sprint) ;
  - deuxième renvoi venu uniquement d'un texte proposé par le testeur : correction et nouveau contrôle sans arrêt ; pour toute autre raison, arrêt ;
  - push de `main` à la fin du sprint, `npm test` vert.
- Validation : fusion automatique sur `main` si `done` sans réserve.
- Les specs du 110a puis du 110b sont complétées sur `main` pendant le sprint, avant leur lancement (faits vérifiés, deux sources par fait postérieur à 2020).

## Budget au cadrage
- Claude : marge non précisée par l'utilisateur ; relevé automatique absent.
- Antigravity : Gemini 96 % sur la semaine et 83 % sur 5 h ; Claude/GPT 59 % et 19 %. `agy-claude` en pause.

## Comptes rendus des tickets

### 130 — Fin de l'époque contemporaine à 2025 (relais : `agy-neon`)
- La page de l'époque et la frise vont jusqu'en 2025 (« 1789 → 2025 », 236 ans). Dans les quiz express, 9 questions de date ont d'autres leurres ; aucun `id` ni aucune bonne réponse ne change, aucune date après 2025.
- Revue (Sonnet) : **validé sans réserve** du premier coup. UX : rien de bloquant, majeur ni mineur causé par le ticket. Les fiches encore à 2020 laissent environ 16 px vides à droite, le temps des lots du 110.
- Tests : vert (101 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : 42110a7.
- Idée créée : 131 (frise d'une époque : noms coupés au bord, petites dates).

### 129 — Bilan d'Hiroshima et Nagasaki dans le dossier de guerre (relais : `agy-neon`)
- Le dossier de la Seconde Guerre mondiale donne la même fourchette que la fiche et la carte du Japon : 110 000 à 210 000 morts environ d'ici la fin de 1945. Source ajoutée (*Bulletin of the Atomic Scientists*, 2020).
- Revue (Opus) : **validé sans réserve** du premier coup, source ouverte et vérifiée.
- Tests : vert (101 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : 93a1698.
- Remarque non bloquante reportée dans le 110 (lot 110e) : la fiche de l'événement dit « capitule le 15 août », jour de l'annonce.

### 110a — Australie, Indonésie, Singapour, Thaïlande et Viêt Nam jusqu'en 2025 (relais : `agy-neon`, deux passages)
- Cinq fiches à jour fin 2025 (dirigeants, population, dates clés) et trois cartes de plus : référendum sur la « Voix » (Australie), Nusantara (Indonésie), frontière contestée avec le Cambodge (Thaïlande, sans bilan humain ni question).
- **Décision de l'utilisateur après lecture (« ok pour tout », 29/12/2026)** : les trois cartes passent dans « Découvrir ». Le choix du cadrage (`tier: 2`), conseillé par le chef de projet, était mauvais : ces salles sont des annexes, sans étape Approfondir, et les cartes n'auraient presque jamais été vues. **Règle pour tous les lots du 110 : nouvelle carte en `tier: 1` dans une annexe, en `tier: 2` dans une salle du tronc.**
- Revue (Opus) : renvoyé une fois (population du Viêt Nam arrondie à 101 au lieu de 102 millions ; Indonésie « l'un des pays qui comptent le plus de musulmans »), puis **validé sans réserve**. Fiche de Lee Kuan Yew corrigée au passage (« au pouvoir à partir de 1959 »).
- Sources que le testeur n'a pas pu ouvrir : listées dans son verdict.
- Tests : vert (101 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : ebef4e8.
- Idée créée : 132 (question possible sur une carte ajoutée après coup et jamais lue ; à trancher par l'utilisateur).

### 110b — Huit fiches d'Europe jusqu'en 2025 (relais : `agy-neon`, deux passages)
- Allemagne, Espagne, France, Italie, pays nordiques, Pologne, Royaume-Uni et Union européenne à jour fin 2025. Quatre cartes et quatre questions de plus : l'IVG dans la Constitution (France), la mort d'Élisabeth II et le couronnement de Charles III (Royaume-Uni), la guerre en Ukraine vue de l'Union (Union européenne), toutes trois dans « Approfondir » ; la Suède et la Finlande dans l'OTAN (pays nordiques, annexe) dans « Découvrir ».
- Revue (Opus) : renvoyé une fois, puis **validé sans réserve**. Les trois corrections venaient de la spec du chef de projet, pas du relais : OTAN « entre l'Amérique du Nord et des pays d'Europe » (le Mexique n'est pas membre), population de la France révisée par l'Insee (environ 69 millions), quatre faits sans source dans leur fiche.
- Tests : vert (101 tests unitaires, 6 e2e). Fusion identique à la branche testée : tests non relancés. Fusion : cca3598.
- Remarques non bloquantes : la page Vie publique citée dans la fiche France n'a pas pu être lue par le testeur (JavaScript exigé ; faits recoupés ailleurs) ; la carte `charles-iii` redit en partie la carte `elisabeth`.

## Bilan
- **4 tickets sur 4 `done` et fusionnés** : 130 (42110a7), 129 (93a1698), 110a (ebef4e8), 110b (cca3598). 13 fiches contemporaines vont jusqu'en 2025 ; 7 cartes et 6 questions de plus.
- Idées créées : 131 (frise d'une époque), 132 (question possible sur une carte ajoutée après coup et jamais lue).
- **Décision de l'utilisateur (29/12/2026)** : `main` est poussé en fin de sprint ; le 132 est réglé au sprint 012, en proposant d'abord les cartes ajoutées (détail à cadrer). `agy-claude` reste en pause.
- Leçons pour les prochains lots : vérifier si une salle est du tronc ou une annexe avant de choisir le `tier` ; prendre la dernière révision d'un chiffre de population, pas la première publication ; donner dans la spec une source de fiche pour chaque fait postérieur à 2020, notes des dirigeants comprises.
- Moteurs : `agy-neon` pour les quatre tickets, six passages, aucun arrêt ; `agy-claude` en pause sans date (décision de l'utilisateur).
