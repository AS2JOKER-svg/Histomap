# Sprint 003 — Continuer sur un autre appareil, préparation du Play Store (phases 6 et 1)

Ouvert le 17/12/2026. Chef de projet : conversation principale (Opus).

## Avant le sprint
- **Push des 29 commits du sprint 002** (accord de l'utilisateur) : `8f21fed..cdd248d`, vérification complète verte sur GitHub, site en ligne.

## Tickets
| ordre | id | titre | rôle | complexite | taille | UX | testeur Opus | statut |
|---|---|---|---|---|---|---|---|---|
| 1 | 601 | Moteur du lien de reprise | dev-moteur | haute | M | non | non | done (e370e33) |
| 2 | 602 | Écran « Continuer sur un autre appareil » | dev-front | haute | M | oui | non | done (abb9de0) |
| 3 | 603 | Étude Play Store (document) | dev-moteur (écrit par le chef de projet, voir le ticket) | haute | S | non | non | done (facb0bc) |
| 4 | 026 | Guide d'édition, ligne 364 et règle du lien de reprise | redacteur | standard | S | non | non | done (e874dcc) |
| 5 | - | Audit UX téléphone + PC (testeur-ux, mode audit) | - | - | - | - | - | fait (`docs/audit/ux-2026-12-18.md`) |

## Décisions du cadrage (17/12/2026)
- **Deux visions, web et mobile**, à partir du même code. Le compte Play Console est validé, compte **personnel**.
- **Reprise par lien**, sans compte ni serveur. Un code court à taper demanderait un serveur : écarté pour l'instant.
- **Fusion en gardant le meilleur des deux** ; l'XP prend le plus haut total, sans addition.
- **Nom : Musaeum** (choix de l'utilisateur). Le changement dans l'app reste en phase 5, après vérification de disponibilité ; à faire avant le premier envoi sur Google Play (identifiant définitif).
- **Refonte visuelle** : l'utilisateur donnera son retour d'ensemble plus tard, une fois les sprints terminés ; pas de maquette d'ici là. L'audit UX servira de base.
- `front/GUIDE_EDITION.md` : modification de la ligne 364 autorisée.
- Passe de qualité des questions (108) repoussée.
- Validation : 4 tickets et audit, développement avec Claude Code, fusion automatique sur `main` si `done` sans réserve, **sans push**.

## Budget au cadrage
- Claude Pro : 100 % libres sur 5 h, **27 % libres sur la semaine** (73 % consommés ; seuil d'alerte du projet : 80 %).
- Antigravity : les deux réserves à 0 % sur la semaine (retour : Claude/GPT le 19/12, Gemini le 20/12, vers 10 h 25) ; le relais passe donc au palier 3.

## Idées créées
604 (QR code), 605 (mise en page PC), 606 (finitions de l'écran de reprise) ; après l'audit : 607 (carte du monde plein écran sur téléphone), 608 (cibles à 44 px et contraste des cartes de salle), 609 (PC : clavier et souris), 610 (moins d'écrans de transition), 611 (petites finitions). Complétées par l'audit : 024, 025, 105, 605.

## Comptes rendus des tickets

### 601 — Moteur du lien de reprise (relais : palier 3, Claude Code Opus)
- Relais : `agy-claude` et `agy-carbon` sautés (réserves à 0 %) → `CONFIRM_QUOTA_CLAUDE`, quota de 5 h confirmé par l'utilisateur → agent `dev-moteur` sur Opus.
- Fait : `front/src/lib/reprise.js` (créer, lire, fusionner, aperçu) et `front/src/lib/ordreReprise.js` (listes en ajout seul), actions `appliquerReprise` / `annulerReprise` du store ; `VERSION` reste 5, aucune dépendance. Tests unitaires 85 → **95**.
- Tailles du code : 411 caractères (8 salles), 590 (tout fini), 2 000 au plus ; au-delà, les plus anciennes salles « à revoir » restent sur l'appareil et leur nombre est donné.
- Relancé par le chef de projet : diff relu, `npm test` vert. Testeur : **validé sans réserve** (600 paires de progressions, plus de 91 000 lectures de codes abîmés sans exception, store essayé pour de vrai) ; les 3 écarts à la spec sont acceptés.
- Le testeur avait écrit ses notes sur la version `main` du ticket, statut resté `ready` : notes reportées sur la branche et statut passé à `done` par le chef de projet, d'après son verdict.
- Fusion identique à la branche testée (règle 3) : `npm test` non relancé. Fusion : e370e33.
- À retenir pour le 602 : dire au joueur combien de salles « à revoir » ne passent pas ; un vieux lien rouvert ramène des erreurs déjà corrigées ; ce qui est joué entre la reprise et son annulation serait perdu.
- À voir avec l'utilisateur : ajouter dans `front/GUIDE_EDITION.md` qu'une nouvelle salle ou un nouveau titre s'ajoute à la fin de `ORDRE_REPRISE` / `TITRES_REPRISE` (un test échoue en cas d'oubli).

### 603 — Étude Play Store (`docs/audit/play-store.md`)
- Recherche et rédaction par le chef de projet (les agents développeurs n'ont pas accès au web). Aucun fichier de `front/` touché.
- **Recommandation : Capacitor** pour Android, le site actuel pour le PC ; **pas encore confirmée par l'utilisateur**. Raison principale : la publicité récompensée. Tout réécrire dans Android Studio (Kotlin) est écarté : deux codes à entretenir.
- Informations de l'utilisateur : il travaille avec **Android Studio** sur une autre app (pas Capacitor, corrigé en cours de route) ; son compte Play personnel a environ un an et a déjà publié une app. Dispense des 12 testeurs pour une 2e app : aucun texte officiel trouvé, à vérifier dans la Play Console.
- Testeur : 1re revue validée avec 6 réserves mineures → une correction → 2e revue **sans réserve**. Le lien [4] signalé en remarque est corrigé sur `main`.
- Fusion sans code : `npm test` non relancé. Fusion : facb0bc.
- Décisions à prendre par l'utilisateur, plus tard : Capacitor ou TWA, adresse du site, identifiant de l'app, tranches d'âge déclarées (avant le test fermé), Premium sur Android seulement ou aussi sur le web.

### 026 — Guide d'édition (relais : palier 3, Claude Code Sonnet)
- `agy-neon` sauté (réserve Gemini à 0 %) → agent `redacteur` sur Sonnet. Deux modifications, textes acceptés par l'utilisateur : la bienvenue (« 2 cartes, 2 questions ») et la règle « une nouvelle salle ou un nouveau titre s'ajoute à la fin » des listes du lien de reprise.
- Diff relu par le chef de projet. Testeur : **validé sans réserve**. Document seul : `npm test` non lancé. Fusion : e874dcc.

### 602 — Écran « Continuer sur un autre appareil » (relais : palier 3, Claude Code Opus)
- Avancé au 18/12 sur demande de l'utilisateur (absent samedi et dimanche), sans attendre le retour d'Antigravity. Relais : `agy-claude` et `agy-carbon` sautés (réserves à 0 %) → `CONFIRM_QUOTA_CLAUDE` (relevé de quota absent) → agent `dev-front` sur Opus.
- Fait : écran `#/reprendre` (`ReprendrePage.jsx`, chargé à la demande) avec deux blocs, « Emporter ma progression » (partager ou copier le lien) et « J'ai un lien » (ouvrir ou coller) ; aperçu « Sur l'autre appareil / Sur cet appareil / Après la reprise » ; **rien n'est enregistré avant « Continuer avec cette progression »** ; « Annuler la reprise » sur l'écran de réussite ; le code disparaît de l'adresse après l'accord. Entrées : Profil (5e ligne) et bienvenue (« J'ai déjà une progression »). 6e parcours e2e : progression du téléphone (390 px) ouverte sur un ordinateur vide (1440 px).
- Testeur, 1re revue : validé. Testeur UX, 1er passage : **MAJEUR** (M1 : depuis la bienvenue, le nouvel appareil voyait « Emporter ma progression » sans savoir quoi faire) → **une boucle de correction** : seulement « J'ai un lien » depuis la bienvenue, surtitres « Sur l'ancien appareil / Sur le nouvel appareil », phrase d'aide qui donne le chemin, lien illisible gardé dans le champ, libellés du tableau précisés.
- 2e revue : testeur **validé sans réserve** (`npm test` vert en 51 s, 95 tests unitaires, 6 e2e) ; testeur UX **OK**, rien de bloquant ni de majeur. Diff relu et `npm test` relancé par le chef de projet : vert.
- Fusion identique à la branche testée (règle du 14/12) : `npm test` non relancé. Fusion : abb9de0.
- Remarques non bloquantes regroupées dans l'idée **606** (lien de la bienvenue sous la ligne de flottaison à 360 × 640, onglet Profil surligné depuis la bienvenue, bloc « Emporter » vide, cas des salles « à revoir » qui ne tiennent pas dans le lien jamais vu à l'écran…).

## Point d'étape (17/12/2026)
- Fusionnés : 601, 603, 026. Restent : **602** et l'audit UX, après le 602.
- **602 : reprise le 19/12/2026 après 10 h 25**, au retour de la réserve Claude d'Antigravity (choix de l'utilisateur). Dans cette conversation : « lance le 602 » ; vérifier d'abord `scripts/relais.sh --status`.
- **Capacitor choisi** pour l'app Android, à faire une fois tous les sprints terminés. Les autres questions de sortie (pub, Premium, adresse, âge, testeurs) sont reportées après la grosse mise à jour : ne pas les reposer d'ici là.
- Rien n'est poussé depuis `cdd248d`.

### Audit UX complet, téléphone + PC (18/12/2026)
- Testeur UX (Sonnet), mode audit, sur `main` (ed74a1a) : 360 × 640, 390 × 844 et 1440 × 900, deux thèmes, joueur neuf et joueur avancé. 12 captures. Rapport : `docs/audit/ux-2026-12-18.md`.
- Bilan : **0 bloquant, 5 majeurs, 9 mineurs, 5 cosmétiques**. Contraste : aucun défaut mesuré (14 écrans × 2 thèmes) ; aucun débordement à 360 px ; aucune erreur de console.
- Majeurs : (M1) sur PC, chaque page est une colonne étroite de largeur différente (Aventure 480 px, Épreuve avec 600 px de vide) → idée 605 complétée ; (M2) sur téléphone, le curseur d'année de la carte du monde est caché sous la barre du bas → 607 ; (M3) carte de l'Aventure et jargon incompréhensibles seuls pour un débutant → 025 et 105 complétées ; (M4) cibles de moins de 44 px sur onglets, filtres et commandes de carte (principe 5) → 608 ; (M5) sur PC, rien n'est pensé pour le clavier et la souris → 609.
- Pistes pour la refonte : 8 pistes classées dans le rapport. Elles serviront au retour d'ensemble de l'utilisateur sur la refonte visuelle (phase 4).

## Bilan (18/12/2026)
- **Tous les tickets du sprint sont faits** : 601, 602, 603, 026 fusionnés, et l'audit UX est rendu. Une seule boucle de correction (602, après le test UX).
- Pour le joueur : depuis Profil › Continuer sur un autre appareil, il crée un lien et l'ouvre sur un autre appareil (téléphone, tablette, PC) ; sa progression y arrive en gardant le meilleur des deux, sans compte ni serveur. Le nouvel appareil y accède depuis la bienvenue (« J'ai déjà une progression »).
- Tests : 85 → **95** tests unitaires, 5 → **6** parcours e2e ; `npm test` d'environ 50 s (budget : 90 s). Compteurs mis à jour dans `CLAUDE.md`, `docs/ARCHITECTURE.md` et les agents.
- Décisions prises en route : Capacitor pour l'app Android, à faire une fois tous les sprints passés ; questions de sortie (publicité, Premium, adresse, âge, testeurs) reportées après la grosse mise à jour ; 602 avancé au 18/12 au lieu du 19/12 (l'utilisateur est absent samedi et dimanche).
- Antigravity : les deux réserves sont restées à 0 % tout le sprint (retour : Claude/GPT le 19/12, Gemini le 20/12, vers 10 h 25) ; tout le développement est passé par Claude Code (palier 3).
- **Push des 26 commits** (accord de l'utilisateur, 18/12/2026) : `cdd248d..12b4efd`, vérification complète et déploiement verts sur GitHub, site en ligne.
