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
