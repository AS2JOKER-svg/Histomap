# Budget des outils

## Antigravity (`agy`, forfait Pro depuis le 04/12/2026)
- Crédits remis à zéro **toutes les 5 h** (plus de quota hebdomadaire). L'utilisateur veut qu'on s'en serve largement, en mélangeant crédits Claude et crédits Antigravity.
- Modèles (règles dans `CLAUDE.md`) : **Carbon** (`gemini-4-carbon-high`, le plus gros : code avec tests, questions, traductions) ; **Neon** (`gemini-4-neon-high` : travail mécanique à spec exacte) ; **Hydrogen** (`gemini-4-hydrogen-medium` : conversions, données en volume). Repli : `claude-opus-5-5-high` / `claude-sonnet-5-5-high` via Antigravity, puis l'agent Claude du ticket.
- Crédits de la fenêtre épuisés : attendre la remise (5 h) ou passer au repli.
- Historique : plan Starter (≈ 20 grosses requêtes par semaine) jusqu'au 04/12/2026, jamais utilisé.
- L'utilisateur a autorisé le lancement d'`agy` sans redemander (la validation du ticket au cadrage reste nécessaire).

## Claude Code
- Abonnement **Claude Pro** : limites par fenêtre de 5 h et par semaine, renouvelées chaque semaine.
- 01/12/2026 (mise en place) : 75 % de marge sur la semaine.
- 04/12/2026 (cadrage du sprint 001) : 100 % de marge sur la semaine.
- Règle : qualité avant économie ; Opus pour le chef de projet, les développeurs, le rédacteur et la relecture du contenu ; Sonnet pour la revue du code et l'UX ; haiku jamais pour du code ni du contenu. Au-delà de 80 % de la semaine consommés, le chef de projet le signale et propose de reporter les tickets lourds.

## Journal de calibrage (une ligne par ticket `agy`)
| date | ticket | exécutant | quota consommé | remarque |
|---|---|---|---|---|
