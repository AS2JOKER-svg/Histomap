---
id: 603
titre: Étude Play Store — TWA ou Capacitor, adresse du site, étapes jusqu'à la sortie
statut: done
executant: dev-moteur
complexite: haute
ux: non
contenu: non
taille: S
phase: 6
fichiers: [docs/audit/play-store.md]
---
## Contexte
Le compte développeur Play Console de l'utilisateur est validé (17/12/2026), compte **personnel**. Deux visions à partir du même code : **web** (PC et navigateur) et **application Android**. `docs/ARCHITECTURE.md` (phase 6) laisse ouvert « TWA ou enveloppe native » ; la décision 25 (« on reste PWA/TWA », `docs/HISTORIQUE.md:155`) date d'avant la publicité récompensée.

Vérifié le 17/12/2026 : `knightborn-studio.fr` répond (Apache), `/.well-known/assetlinks.json` absent sur ce domaine et sur `as2joker-svg.github.io` ; l'app est servie sous `/Histomap/` (`base` de `front/vite.config.js`) ; aucune requête externe.

**Exception de méthode** : les agents développeurs n'ont pas d'accès au web ; le chef de projet fait la recherche et écrit le document, le testeur le relit comme les autres tickets.

## Spec
`docs/audit/play-store.md`, sans aucun code, chaque affirmation sur Google ou Android **sourcée** (lien officiel de préférence, date de consultation, « à confirmer » sinon) :
1. TWA et Capacitor comparés sur nos besoins : pub récompensée, paiement unique, hors ligne, notifications et vibrations, mises à jour, taille, travail d'entretien, risque de refus. Une recommandation.
2. Conséquences pour le code commun web + Android (adresse des liens partagés, `base`, service worker, stockage de la progression).
3. Adresse du site : options, effet sur la progression des testeurs actuels, lien avec le ticket 601.
4. Exigences d'un compte personnel (test fermé, niveau d'API, fiche, confidentialité, âge du public).
5. Étapes ordonnées jusqu'à la sortie : qui fait quoi (l'utilisateur / nous), ce qui est définitif (identifiant de l'app, nom).
6. Le Premium acheté sur Android et le web : ce qui est possible sans compte.
- Hors périmètre : choisir à la place de l'utilisateur, modifier `docs/ARCHITECTURE.md`, installer quoi que ce soit.

## Critères d'acceptation
- [ ] Les 6 parties sont présentes ; toute exigence de Google a un lien ; ce qui n'est pas vérifié est marqué « à confirmer ».
- [ ] Une recommandation claire et la liste des décisions à prendre par l'utilisateur.
- [ ] Aucun fichier de `front/` modifié.

## Journal de relais
Dernier moteur : chef de projet (Claude Code) | En cours : terminé (2/2)
- [x] Étape 1 : recherche et sources
- [x] Étape 2 : `docs/audit/play-store.md`

## Notes du développeur
- Recherche et rédaction par le chef de projet (exception prévue au Contexte). Pages officielles de Google, Chrome et Capacitor ouvertes le 17/12/2026 pour les sources 2, 5, 6 et 8 à 12 (le contenu utile a été extrait par script) ; sources 1, 3, 4 et 7 connues par les résultats de recherche seulement.
- Seule affirmation importante sans source officielle : AdMob absent d'une TWA (forums). Elle est signalée comme telle dans le document.
- Informations données par l'utilisateur après le cadrage : il travaille avec Android Studio sur une autre app (il avait d'abord dit Capacitor, puis corrigé) ; son compte personnel a environ un an et a déjà publié une application. Le choix de Capacitor n'est pas encore confirmé : le document le recommande seulement.

- Après la 1re revue (validé avec 6 réserves) : les 6 points sont repris dans le document (source App Links de Capacitor, tranche d'âge à décider avant le test fermé, raisonnement sur le Premium marqué à confirmer, sort des anciens liens, Capacitor 9, sources 13 à 15). La source [1] reste un forum, signalé comme tel.

## Notes du testeur
### Verdict du 2026-12-17 : VALIDÉ (avec réserves non bloquantes)
- Tests : aucun `npm test` (document seul, demandé ainsi). `git diff main...ticket/603 --stat` : seulement `docs/audit/play-store.md` et le ticket ; aucun fichier de `front/`. Version relue : après le commit `0635a95` (correction « Android Studio et non Capacitor »).
- Critères :
  - 6 parties présentes, exigences de Google liées, non vérifié marqué « à confirmer » ✅ (parties 1 à 6 ; 12 sources ; « à confirmer » aux endroits non prouvés)
  - Recommandation claire + liste des décisions de l'utilisateur ✅ (« En bref » et 5 décisions numérotées)
  - Aucun fichier de `front/` modifié ✅
- Vérification des sources (pages ouvertes par curl le 17/12/2026) :
  - [8] 12 testeurs, 14 jours consécutifs, comptes créés après le 13/11/2023, questions de la demande de production : exact. La page ne dit rien d'une 2e app : l'incertitude du document est honnête.
  - [9] API 36 pour les nouvelles apps et mises à jour à partir du 31/08/2026 : exact.
  - [10] 13-15 ans « may be considered to include children in some locales » ; Familles, SDK publicitaires auto-certifiés : exact. [11] facturation Google Play obligatoire pour les contenus numériques, programmes alternatifs : exact.
  - [12] « unique and permanent… can't be deleted or re-used », nom modifiable : exact. [5] webviews sans permission du propriétaire : exact.
  - [3] Digital Goods API et Payment Request, Chrome 101+ : exact. [4] Capacitor 8.x = API 36 : exact. [6] `localhost` par défaut, `server.hostname` : exact. [2] AdMob communautaire : rewarded, consentement UMP, option `npa` : exact.
  - Code : `defi.js:36` et `reprise.js:287` prennent bien `location.href` sans le `#` ; `vite.config.js:87` `base: '/Histomap/'` ; `HISTORIQUE.md:155` décision 25 « On reste PWA/TWA », validée le 16/11/2026 ; `assetlinks.json` en 404 sur `knightborn-studio.fr` (Apache) et `as2joker-svg.github.io` ; `/Histomap/` en 200.
  - Passages corrigés : « Capacitor produit un projet Android qui s'ouvre, se compile et se signe dans Android Studio » : la doc Capacitor dit « Capacitor Android apps are configured and managed through Android Studio », donne `open` dans Android Studio et le lancement depuis Android Studio ; la page de publication dit que l'app se déploie « just like any other native Android app ». « Se signe » n'est pas écrit mot pour mot (déduit de cette phrase), et ces pages ne sont pas citées dans les sources du document. Paragraphe Kotlin : raisonnement sans fait externe, cohérent avec la recommandation. Ligne « Entretien » : cohérente avec la puce de « En bref ».
- Diff : conforme (aucun `front/`, aucun `.env`).
- Relecture factuelle (contenu) : sans objet (document d'étude) ; environ 25 affirmations vérifiées, 0 erreur factuelle.
- Réserves (non bloquantes) :
  1. Section 2, dernière puce : l'exigence de `/.well-known/assetlinks.json` pour ouvrir un lien dans l'app Capacitor cite la source [7], qui ne parle que des TWA à plusieurs origines. Vrai pour les Android App Links en général, non vérifié ici pour Capacitor : ajouter « à confirmer » ou citer la page Android « App Links ».
  2. Section 4 (âge) : la source [10] dit que la tranche d'âge cible se déclare à la création de l'app. La décision 4 doit donc être prise avant le test fermé (étape 7), pas seulement « avant de brancher la pub » ; l'étape 3 de la section 5 pourrait la mentionner.
  3. Section 6 : « l'achat est lié au compte Google Play du joueur » et « le site ne peut pas vérifier l'achat sans serveur » sont du raisonnement, sans source : ajouter « à confirmer » ou un lien Play Billing.
  4. Source [1] (forums AdMob/TWA) : la copie kiwix répond 401 à curl, le fil Google Groups est rendu en JavaScript et n'a pas pu être relu. L'affirmation reste correctement marquée comme venant de forums.
  5. Section 3 : un sous-domaine change aussi le chemin (`/Histomap/` vers `/`) ; préciser le sort des anciens liens `github.io/Histomap/#/…` (principe 4 de `CLAUDE.md`).
  6. Capacitor est maintenant en version 9 (API 37, page `setting-target-sdk` courante) ; le document cite la version 8 (API 36). Sans conséquence (37 est au moins 36), mais à mettre à jour. Ajouter aussi aux sources les pages `capacitorjs.com/docs/android` et `.../deploying-to-google-play` pour la phrase sur Android Studio.
- Corrections demandées : aucune bloquante.

### Second verdict du 2026-12-17 (relecture limitée au commit d71f8da) : VALIDÉ
- Tests : aucun `npm test` (document seul) ; `git show HEAD --stat` : seulement `docs/audit/play-store.md` et le ticket, aucun fichier de `front/`.
- Réserves de la première revue :
  1. assetlinks et Capacitor ✅ : source [15] (page Capacitor sur les App Links) ouverte, elle décrit bien `.well-known/assetlinks.json` pour Android ; [7] garde son rôle pour les TWA.
  2. Tranche d'âge avant le test fermé ✅ : section 4, étape 3 de la section 5 et décision 4 sont cohérentes entre elles et avec [10].
  3. Premium ✅ : le raisonnement est présenté comme « notre raisonnement, à confirmer » ; [11] (facturation Google Play) et [3] (outils de paiement dans une TWA) disent bien ce qui leur est attribué.
  4. Source [1] : forum déjà signalé comme tel et marqué « sans source officielle » ; je ne la tiens plus pour une réserve.
  5. Anciens liens ✅ : le paragraphe de la section 3 est juste et prudent (redirection de GitHub Pages « à confirmer » par un essai, risque de ne plus pouvoir créer son lien de reprise sur l'ancienne adresse, prévenir les testeurs avant).
  6. Capacitor 9 / API 37 ✅ (fait vérifié sur la page courante : 9.x = 37) ; sources [13] et [14] ouvertes, elles disent ce que la phrase sur Android Studio leur attribue (« se publie comme n'importe quelle app Android » remplace « se signe », plus fidèle).
- Remarque non bloquante : dans le tableau, « la version 9 vise l'API 37 [4] » renvoie vers la page `/docs/v8/…`, qui ne liste que la 8.x (36). Le fait est exact sur la page non versionnée `https://capacitorjs.com/docs/android/setting-target-sdk` : remplacer le lien de [4] par celui-là à la prochaine retouche.
- Corrections demandées : aucune.
