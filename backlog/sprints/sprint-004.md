# Sprint 004 — Accessibilité et bienvenue (18/12/2026)

## Cadrage
- Tickets validés par l'utilisateur : **608** (cibles tactiles à 44 px partout et contraste des cartes de salle, `dev-front`, `standard`, M, testeur UX) et **024** (finitions de la bienvenue, `dev-front`, `standard`, S, testeur UX) ; **606** (finitions de l'écran de reprise) en option, seulement s'il reste de la marge. Specs du 606 à écrire avant de le lancer.
- Ordre : 608, puis 024, puis 606 (option).
- Décisions du cadrage :
  - 024 : textes « Carte 1 sur 2 », « Lis ces 2 cartes, puis réponds à 2 questions dessus. » ; au fil rouge, « Continuer » grisé sans choix et un lien discret « Choisir plus tard ».
  - 608 : une teinte de salle sous 4,5 : 1 avec le texte blanc est foncée **pour la carte de salle seulement**, jamais la couleur de la civilisation sur la carte du monde.
  - Seuil d'arrêt : on s'arrête quand il reste **5 % de la semaine** Claude (et à 85 % de la fenêtre de 5 h, règle du relais).
  - Développement sur Claude Code (palier 3), agents sur **Sonnet** (`complexite: standard`), testeur et testeur UX sur Sonnet.
- Validation : fusion automatique sur `main` si `done` sans réserve, **sans push**.

## Budget au cadrage
- Claude Pro : 66 % libres sur la fenêtre de 5 h (3 h 45 restantes), **18 % libres sur la semaine** pour 2 jours (82 % consommés, au-delà du seuil d'alerte de 80 % : pas de ticket lourd).
- Antigravity : les deux réserves à 0 % sur la semaine (retour : Claude/GPT le 19/12 vers 10 h 25, Gemini le 20/12 vers 10 h 25) ; aucun moteur en pause dans le relais ; il les saute seul.

## Comptes rendus des tickets
