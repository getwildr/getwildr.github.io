# WILDR — site du stake pool (v3)

Site statique du stake pool Cardano **WILDR** (`pool127jufnlxk4n6he84qjf8ppzmxs9sjnqlhulnuzsk0uc0whtl9sn`).

- **Stack** : Astro 5 (SSG) + Tailwind CSS v4 + TypeScript. Aucun runtime framework côté client (un seul island pour les métriques live).
- **Hébergement** : GitHub Pages, branche `main` (racine). La branche `source` contient le code ; la branche `backup/v1-2026-11-27` conserve l'ancien site V1/Wix.
- **Métriques live** : API publique [Koios](https://api.koios.rest), lues côté client (`POST /pool_info`, `GET /tip`, `GET /pool_blocks`). Aucune valeur hardcodée ; état « données indisponibles » prévu.
- **i18n** : FR par défaut (`/`), EN (`/en/`), hreflang + sitemap multilingue.
- **Confidentialité** : aucun cookie, aucun tracker, aucune analytics.
- **Contenu éditorial** : FAQ et causes en content collections (`src/content/**`), modifiables sans toucher au code.

## Développer

```bash
git checkout source
npm ci
npm run dev      # http://localhost:4321
```

## Déployer sur GitHub Pages (branche main = build)

```bash
npm run deploy   # build + copie dist/ sur main + push
```

Voir `scripts/deploy.sh`. Ne **jamais** modifier `public/meta/meta.json` à la main : le hash est enregistré on-chain (CIP-6). Toute évolution du meta.json passe par une transaction `cardano-cli` + mise à jour du hash.

## Mettre à jour le contenu

- FAQ : ajouter/éditer un fichier dans `src/content/faq/fr/` (ou `en/`), frontmatter `lang`, `order`, `question` ; la réponse est le corps du fichier.
- Causes : idem dans `src/content/causes/`.
- Textes d'interface : dictionnaire `src/i18n/ui.ts` (fr + en).
- Pool IDs / liens : `src/data/pool.ts`.

## Arborescence

```
src/
  components/    Layout, Header, Footer, Logo, Home, MetricsDashboard
  content/       faq/, causes/ (content collections, fr + en)
  i18n/ui.ts     tout le copy FR/EN
  lib/           metrics.client.ts (Koios), clipboard.client.ts
  pages/         index (fr), en/, transparence, legal, 404
  data/pool.ts   IDs du pool, explorateurs, réseaux sociaux
public/          meta/ (CIP-6, inchangé), assets/, favicon, robots.txt
scripts/deploy.sh
```
