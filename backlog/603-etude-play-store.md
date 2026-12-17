---
id: 603
titre: Étude Play Store — TWA ou Capacitor, adresse du site, étapes jusqu'à la sortie
statut: review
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

## Notes du testeur
