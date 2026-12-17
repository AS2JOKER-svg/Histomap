---
id: 602
titre: Écran « Continuer sur un autre appareil » — créer le lien, l'ouvrir, vérifier, fusionner
statut: ready
executant: dev-front
complexite: haute
ux: oui
contenu: non
taille: M
phase: 6
fichiers: [front/src/pages/ReprendrePage.jsx, front/src/App.jsx, front/src/layouts/AppShell.jsx, front/src/pages/ProfilPage.jsx, front/src/pages/BienvenuePage.jsx, front/tests/e2e/parcours.spec.js]
---
## Contexte
À faire après : 601 (`front/src/lib/reprise.js`, actions `appliquerReprise` / `annulerReprise` du store). Cas principal de l'utilisateur : « je suis plus avancé sur mobile, je veux continuer sur PC ». Décisions (cadrage du sprint 003) : lien, fusion en gardant le meilleur.

Vérifié le 17/12/2026 (commit cdd248d) : sous-pages du Profil = `front/src/components/profil/SousPage.jsx` (`SousPage`, `TitreSection`, `LigneLien`) ; 4 entrées dans `front/src/pages/ProfilPage.jsx` ; partage natif puis copie : `partagerLien` dans `front/src/pages/DefiPage.jsx:47` (titre « Défi HistoMap » en dur : ne pas le réutiliser tel quel) ; onglet actif : `NAV` de `front/src/layouts/AppShell.jsx:18` ; la bienvenue s'ouvre depuis `/` tant que `onboarding` est faux (`AventurePage.jsx:174`) ; étape 0 de la bienvenue : bouton « Commencer » ; messages : `useUI().showToast`.

## Spec
1. **Route `/reprendre`** (`App.jsx`, chargée à la demande, ajoutée au plan du site en commentaire) ; `'/reprendre'` dans `match` de l'onglet Profil. Elle marche **sans** passer par la bienvenue.
2. **`ReprendrePage.jsx`**, dans `SousPage` (titre « Continuer sur un autre appareil ») :
   - **Sans lien reçu**, deux sections :
     - « Emporter ma progression » : phrase « Crée un lien avec ta progression, envoie-le-toi, puis ouvre-le sur l'autre appareil. », résumé (salles, étoiles, niveau), bouton principal « Partager mon lien » si `navigator.share` existe, et « Copier le lien » dans tous les cas. Si la copie échoue, le lien s'affiche dans un champ sélectionnable. Dessous : « Ce lien contient ta progression : garde-le pour toi. Refais-en un chaque fois que tu changes d'appareil. » Si `aRevoirOmises > 0` : « Les erreurs à revoir de n salles anciennes ne sont pas dans le lien. » Aucune salle découverte et 0 XP → pas de bouton, « Joue d'abord une salle : tu pourras ensuite l'emporter. »
     - « J'ai un lien » : champ de texte avec étiquette visible, bouton « Voir ma progression » (désactivé si vide).
   - **Lien reçu** (`?c=…` ou champ) : **rien n'est enregistré avant l'accord du joueur**. Aperçu en trois lignes, « Dans le lien », « Sur cet appareil », « Après » : salles, étoiles, niveau. Phrase : « On garde le meilleur des deux : rien n'est perdu. » Boutons « Continuer avec cette progression » et « Annuler ». Si le lien n'apporte rien : « Cet appareil est déjà à jour. » et un bouton vers l'Aventure.
   - **Lien illisible** : `abime` ou `vide` → « Ce lien est incomplet ou abîmé. Copie-le en entier, ou refais-en un. » ; `version` → « Ce lien vient d'une version plus récente de HistoMap. Recharge la page, puis réessaie. » Le champ reste disponible.
   - **Après l'accord** : fusion, adresse remplacée par `/reprendre` sans le code (bouton retour compris), message « C'est bon, tu peux continuer », résumé, bouton principal « Reprendre l'Aventure » (→ `/`) et bouton « Annuler la reprise » (remet l'état d'avant ; proposé seulement sur cet écran).
   - Ouvrir un autre lien quand la page est déjà ouverte met l'aperçu à jour.
3. **`ProfilPage.jsx`** : 5e entrée, avant « Réglages » : « Continuer sur un autre appareil », détail « Téléphone, tablette ou ordinateur », icône `monitor`.
4. **`BienvenuePage.jsx`**, étape 0 seulement : sous « Commencer », un lien discret (≥ 44 px) « J'ai déjà une progression » → `/reprendre`.
5. **`parcours.spec.js`** : un nouveau parcours (6e) : passer la bienvenue, découvrir une salle ou préparer une progression v5 dans le `localStorage`, récupérer le lien, l'ouvrir dans un **second contexte vide**, vérifier l'aperçu, accepter, vérifier salles et niveau dans le Profil, et l'absence du code dans l'adresse.
- Accessibilité : boutons ≥ 44 px, messages d'erreur et de réussite annoncés (`role="alert"` / `role="status"`), focus placé sur le titre du nouvel état, aperçu lisible par un lecteur d'écran (vrai tableau ou liste de définitions), contraste AA dans les deux thèmes, « réduire les animations » respecté. Joueur tutoyé, classes de thème uniquement.
- Hors périmètre : QR code (idée 604), mise en page PC des autres écrans (idée 605), nom Musaeum (phase 5).

## Critères d'acceptation
- [ ] Parcours complet observé entre deux contextes de navigateur séparés (390 × 844 → 1440 × 900) : salles, étoiles, niveau et « à revoir » identiques à l'arrivée.
- [ ] Ouvrir un lien puis « Annuler » : `localStorage.histomap_progress` inchangé. « Annuler la reprise » : `aventure`, `fiches`, `chapters` et `quizzes` redeviennent ceux d'avant.
- [ ] Sur un navigateur vide, `#/reprendre?c=<code>` montre l'aperçu sans passer par la bienvenue, puis `#/` ouvre la carte du parcours à la bonne salle.
- [ ] Lien coupé au milieu → message d'erreur, aucune erreur de console, rien d'enregistré.
- [ ] Après l'accord, l'adresse ne contient plus `c=`, et le bouton retour ne repropose pas la fusion.
- [ ] À 360 × 640, 390 × 844 et 1440 × 900, clair et sombre : aucun défilement horizontal, boutons ≥ 44 px.
- [ ] `git diff main --stat` → seulement les 6 fichiers du ticket (et le ticket).
- [ ] `npm test` → vert, 6 parcours e2e.

## Journal de relais
Dernier moteur : - | Heure : - | En cours : étape 1
- [ ] Étape 1 : `front/src/App.jsx` (route) et `front/src/layouts/AppShell.jsx` (onglet Profil)
- [ ] Étape 2 : `front/src/pages/ReprendrePage.jsx` — « Emporter ma progression » et « J'ai un lien »
- [ ] Étape 3 : `front/src/pages/ReprendrePage.jsx` — aperçu, erreurs, accord, annulation
- [ ] Étape 4 : `front/src/pages/ProfilPage.jsx` (entrée) et `front/src/pages/BienvenuePage.jsx` (lien de l'étape 0)
- [ ] Étape 5 : `front/tests/e2e/parcours.spec.js` — parcours entre deux contextes
- [ ] Étape 6 : Notes du développeur, `npm test`, statut `review`

## Notes du développeur

## Notes du testeur
