# Étude Play Store — deux visions, web et application Android (ticket 603)

> Écrit le 17/12/2026 (sprint 003). Pages 2 à 6 et 8 à 15 ouvertes ce jour-là, à la rédaction ou à la relecture ; pages 1 et 7 lues seulement dans les résultats de recherche. « À confirmer » = pas vérifié dans une source officielle ou sur un appareil. Ce document recommande ; l'utilisateur décide.

## En bref
- **Recommandation : Capacitor** pour l'application Android, et le site actuel pour le PC et le navigateur. Un seul code, deux emballages.
- La raison principale est la **publicité récompensée**, qui fait partie du modèle économique. Si elle était abandonnée, la TWA redeviendrait le choix le plus simple.
- **L'utilisateur travaille avec Android Studio** sur une autre application (17/12/2026), pas avec Capacitor. Capacitor produit un projet Android qui s'ouvre, se compile et se publie comme n'importe quelle app Android, depuis Android Studio [13] [14] : cette partie est donc connue, seul Capacitor lui-même est nouveau.
- Le délai à anticiper : **12 testeurs pendant 14 jours d'affilée**. Le compte (personnel, créé il y a environ un an) est concerné par la règle ; il a déjà publié une app, et nous n'avons pas trouvé de texte officiel disant si la deuxième en est dispensée. À vérifier dans la Play Console.
- Définitif dès le premier envoi : l'**identifiant de l'app**. Le nom Musaeum doit donc être vérifié avant.

## 1. TWA ou Capacitor
**TWA** : une app Android très légère qui ouvre le site dans Chrome, en plein écran. **Capacitor** : une app Android qui contient le site et peut appeler des fonctions natives.

| Besoin | TWA | Capacitor |
|---|---|---|
| Publicité récompensée | AdMob ne s'affiche pas dans la page, d'après des retours de développeurs [1] ; une solution publicitaire web reste possible, à confirmer | Extension AdMob de la communauté : pub récompensée, recueil du consentement, option « publicités non personnalisées » (`npa`) [2] |
| Paiement unique | Possible : Digital Goods API et Payment Request, dans Chrome 101 et plus [3] | Possible avec une extension de paiement Google Play (laquelle : à confirmer) |
| Hors ligne | Oui, par le service worker actuel, après une première ouverture en ligne | Oui dès l'installation, car les fichiers sont dans l'app |
| Rappels | Ceux d'aujourd'hui, heure non garantie (`docs/HISTORIQUE.md`, décision 25) | Notifications locales natives, plus fiables (à confirmer par un essai) |
| Vibrations | Celles de Chrome, muettes en mode silencieux | Natives (comportement en silencieux à confirmer) |
| Mises à jour | Immédiates avec le site | Un envoi sur Google Play à chaque version |
| Taille | Très petite | Plus grosse : tout le contenu et les cartes sont dans l'app (à mesurer) |
| Entretien | Faible | Plus lourd : Android Studio, extensions, une version majeure à suivre régulièrement. Android Studio est déjà connu de l'utilisateur, Capacitor non |
| Niveau d'API exigé (36) | Dépend de l'outil de création de l'app (à confirmer) | Capacitor 8 vise l'API 36 ; la version 9, sortie depuis, vise l'API 37 [4] |
| Risque de refus | Google refuse les apps dont le but principal est d'afficher un site **sans l'accord de son propriétaire** [5]. Ce n'est pas notre cas, mais une app doit offrir une vraie expérience | Même règle ; jeu complet hors ligne et fonctions natives : dossier plus solide |

**Et une app écrite entièrement dans Android Studio (Kotlin) ?** Possible, mais il faudrait réécrire les écrans, les règles du jeu et les cartes, puis faire chaque évolution deux fois, pour le web et pour Android. Écarté : contraire à l'idée d'un seul code pour les deux visions.

Ce choix remplacerait la décision 25 du 16/11/2026 (« on reste PWA/TWA »), prise avant la publicité récompensée.

## 2. Conséquences pour le code commun
- **Adresse des liens partagés** : dans Capacitor, la page s'ouvre sur une adresse interne (`localhost` par défaut [6]). Les défis (`front/src/lib/defi.js`) et le lien de reprise (ticket 601) prennent l'adresse de la page : il faudra une constante avec l'adresse publique du site, sinon les liens envoyés depuis l'app ne marcheront pas. **Indispensable avant la première version Android.**
- **Chemin de base** : le site est servi sous `/Histomap/` (`front/vite.config.js`) ; l'app aura besoin d'un chemin relatif ou de `/`. Une variante de build suffit.
- **Service worker** : utile sur le web, sans doute à désactiver dans l'app, où les fichiers sont déjà locaux (à confirmer).
- **Progression** : l'app Capacitor a son propre stockage, séparé de Chrome. Un joueur du site qui installe l'app repart de zéro, sauf avec le **lien de reprise**. Dans l'app, le stockage web peut être effacé par le système (à confirmer) : prévoir une copie dans le stockage natif.
- **Ouvrir un lien de reprise dans l'app** plutôt que dans Chrome demande de relier le site et l'app par un fichier `/.well-known/assetlinks.json`, à la racine du domaine ; c'est vrai pour Capacitor [15] comme pour une TWA [7]. En attendant, le champ « J'ai un lien » suffit.

## 3. Adresse du site
Constat du 17/12/2026 : `knightborn-studio.fr` répond, sans fichier `assetlinks.json` ; le jeu est sur `as2joker-svg.github.io/Histomap/`.

| Option | Pour | Contre |
|---|---|---|
| Rester sur `github.io` | Rien à faire | Adresse peu présentable ; la racine du domaine n'est pas dans ce dépôt, il en faudrait un second pour `assetlinks.json` |
| **Sous-domaine du studio**, par exemple `musaeum.knightborn-studio.fr` (recommandé) | Adresse propre, racine à nous, hébergement GitHub gardé | Un réglage DNS à faire par l'utilisateur ; nouvelle adresse = nouveau stockage |
| Dossier de `knightborn-studio.fr` | Un seul domaine | Il faut déployer sur un autre hébergeur, en dehors de notre chaîne de vérification |

**Changer d'adresse remet la progression des testeurs à zéro**, car le navigateur range la sauvegarde par adresse. Ordre à respecter : le lien de reprise en ligne d'abord, un message aux testeurs sur l'ancienne adresse ensuite, puis le déménagement, en une seule fois et avec le nom définitif.

**Les anciens liens** (`as2joker-svg.github.io/Histomap/#/…`, défis et liens de reprise compris) doivent continuer à marcher (principe n° 4 de `CLAUDE.md`), alors que le chemin passerait de `/Histomap/` à `/`. GitHub Pages redirige en principe l'ancienne adresse vers le domaine personnalisé ; à confirmer, avec la partie après le `#`, par un essai avant d'annoncer la nouvelle adresse. Attention : si cette redirection est immédiate, le joueur ne peut plus ouvrir l'ancienne adresse pour y créer son lien de reprise. Il faudra donc **prévenir les testeurs avant** le déménagement, ou garder l'ancien site ouvert pendant une période de transition.

## 4. Ce que Google demande
- **Test fermé** : compte personnel créé après le 13/11/2023 → au moins 12 testeurs inscrits sans interruption pendant les 14 jours qui précèdent la demande, puis un questionnaire sur le test et l'app [8]. Le compte de l'utilisateur a environ un an, donc la règle le concerne. **Une app y est déjà publiée : faut-il refaire ce test pour chaque nouvelle app ?** La page officielle ne le dit pas clairement et les sites tiers se contredisent. Vérification sûre : créer la fiche de la nouvelle app dans la Play Console et regarder si « Production » est ouvert ou demande un test fermé. Par prudence, prévoir les 12 testeurs.
- **Niveau d'API** : une nouvelle app doit viser Android 16 (API 36) ou plus [9].
- **Âge du public** : la tranche 13-15 ans « peut être considérée comme incluant des enfants » dans certains pays [10]. Dans ce cas, la politique Familles s'applique, avec des outils publicitaires certifiés pour les enfants et les utilisateurs d'âge inconnu. La tranche d'âge se déclare dès la création de l'app [10] : **à trancher avant le test fermé**, pas seulement avant la pub. Les réglages d'AdMob en découleront.
- **Paiement** : un achat numérique dans l'app passe par la facturation de Google Play, sauf programmes particuliers [11].
- **Fiche** : déclaration des publicités, politique de confidentialité en ligne, sécurité des données. Avec AdMob, « aucune donnée collectée » ne sera plus vrai pour l'app Android : à écrire honnêtement, et à comparer au principe n° 6 de `CLAUDE.md`.

## 5. Étapes jusqu'à la sortie
| # | Étape | Qui |
|---|---|---|
| 1 | Lien de reprise en ligne (601, 602) | nous |
| 2 | Vérifier que le nom Musaeum est libre (Play Store, INPI, EUIPO, domaine) | l'utilisateur, avec notre aide |
| 3 | Choisir TWA ou Capacitor, l'adresse du site, l'identifiant de l'app et les tranches d'âge déclarées | l'utilisateur |
| 4 | Trouver au moins 12 testeurs Android (en viser 15 à 20, pour absorber les départs) | l'utilisateur |
| 5 | Adresse publique dans les liens, nom dans l'app, déménagement du site | nous + réglage DNS |
| 6 | Première version Android **sans pub ni paiement**, essayée sur un vrai téléphone | nous + l'utilisateur |
| 7 | Test interne, puis test fermé de 14 jours | l'utilisateur (envois), nous (corrections) |
| 8 | Pub et Premium, une fois leurs règles écrites dans `docs/REGLES_DU_JEU.md` | nous |
| 9 | Fiche complète, demande de publication | l'utilisateur, textes préparés par nous |

Le test fermé peut commencer bien avant la fin des phases 2 à 5 : il ne rend pas l'app publique. La sortie, elle, reste prévue quand toutes les phases seront finies (`docs/FEUILLE_DE_ROUTE.md`).

**Définitif** : l'identifiant de l'app (« unique et permanent », il ne peut être ni supprimé ni réutilisé [12]). Le nom affiché, lui, peut changer. Identifiant proposé : `fr.knightbornstudio.musaeum`, à valider après l'étape 2.

## 6. Premium acheté sur Android, et le web ?
L'achat passe par Google Play [11], pas par un compte chez nous. Notre raisonnement, à confirmer dans la documentation de Play Billing au moment de la phase 6 : sans compte ni serveur, le site **n'a aucun moyen sûr de vérifier** cet achat, car les outils de paiement de Google ne marchent sur le web que dans une TWA [3]. Trois voies :
1. **Premium sur Android seulement** ; le web garde le contenu gratuit. Simple et honnête.
2. **Le lien de reprise débloque aussi le web** : facile à contourner, un seul lien partagé donnerait le Premium à tous. Déconseillé, et exclu du ticket 601.
3. **Un petit serveur** qui vérifie l'achat : fiable, mais il revient sur « aucun serveur ».

Recommandation : la voie 1 à la sortie. À décider avec le game-designer, avant d'annoncer le prix.

## Décisions à prendre par l'utilisateur
1. ~~Capacitor ou TWA~~ : **Capacitor**, décidé par l'utilisateur le 17/12/2026, une fois les sprints terminés.
2. Adresse : sous-domaine de `knightborn-studio.fr` (recommandé) ou autre.
3. Identifiant de l'app, après vérification du nom.
4. Tranches d'âge déclarées à Google (avant le test fermé) et conséquence sur la publicité.
5. Premium : Android seulement (recommandé) ou aussi sur le web.

## Sources
1. [Forum AdMob : pubs dans une PWA](https://groups.google.com/g/google-admob-ads-sdk/c/PeonG5OcoKY) et [copie de Stack Overflow : AdMob dans une TWA](https://kiwix.lema.org/stackoverflow.com_en_all_2023-11/questions/60899706/is-there-a-way-to-add-admob-to-a-trusted-web-activity) (forums, pas de source officielle trouvée)
2. [capacitor-community/admob](https://github.com/capacitor-community/admob)
3. [Play Billing dans une TWA](https://developer.chrome.com/docs/android/trusted-web-activity/receive-payments-play-billing?hl=en)
4. [Capacitor : niveau d'API visé](https://capacitorjs.com/docs/android/setting-target-sdk)
5. [Règles Google Play : webviews et spam d'affiliation](https://support.google.com/googleplay/android-developer/answer/9899034?hl=en)
6. [Configuration de Capacitor (`server.hostname`)](https://capacitorjs.com/docs/config)
7. [TWA à plusieurs origines : Digital Asset Links](https://developer.chrome.com/docs/android/trusted-web-activity/multi-origin)
8. [Test obligatoire des nouveaux comptes personnels](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en)
9. [Niveau d'API exigé](https://support.google.com/googleplay/android-developer/answer/11926878?hl=en)
10. [Public cible et contenu de l'app](https://support.google.com/googleplay/android-developer/answer/9867159?hl=en)
11. [Règles de paiement](https://support.google.com/googleplay/android-developer/answer/9858738?hl=en)
12. [Créer et configurer une app](https://support.google.com/googleplay/android-developer/answer/9859152?hl=en)
13. [Capacitor Android](https://capacitorjs.com/docs/android)
14. [Capacitor : publier sur Google Play](https://capacitorjs.com/docs/android/deploying-to-google-play)
15. [Capacitor : liens profonds (App Links)](https://capacitorjs.com/docs/guides/deep-links)
