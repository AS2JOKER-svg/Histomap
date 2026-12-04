---
id: 014
titre: Hors ligne avec `vite preview` — l'app reste blanche (`Vary: Origin`)
statut: idee
executant: dev-moteur
ux: non
contenu: non
taille: S
phase: 0
fichiers: [front/sw/sw.js, front/vite.config.js]
---
## Contexte
Repéré par dev-front sur le ticket 006 (sprint 001, 04/12/2026), confirmé préexistant par le testeur : avec `npm run preview`, l'app reste blanche hors ligne. Le serveur de preview renvoie `Vary: Origin`, et le service worker ne retrouve plus les scripts JS dans son cache (`caches.match` respecte `Vary`). Avec un serveur statique simple, le hors-ligne fonctionne. GitHub Pages n'envoie sans doute pas ce `Vary` (à vérifier en ligne), donc la production n'est probablement pas touchée ; mais `CLAUDE.md` dit de tester le hors-ligne avec `npm run preview`.

## Spec (à compléter au cadrage)
- Pistes : `ignoreVary: true` dans les `caches.match` de `sw.js`, ou `preview: { cors: false }` dans `vite.config.js`. Vérifier les en-têtes réels de GitHub Pages (`curl -I`).
- Test e2e hors ligne possible (Playwright `context.setOffline(true)` après installation du service worker).

## Critères d'acceptation
- [ ] (à écrire au cadrage)

## Notes du développeur

## Notes du testeur
