# Rapport de livraison — refonte du site WILDR (v3)

Date : 2026-11-27 · Prod : https://getwildr.github.io/ (branche `main`, commit 84159d4)

## Lighthouse (Chrome headless, site en production)

| Page | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| `/` (FR) | 98 | 100 | 96 | 100 |
| `/en/` (EN) | 100 | 100 | 96 | 100 |
| `/transparence/` | 100 | 100 | 100 | 100 |
| `/legal/` | 100 | 100 | 100 | 100 |

LCP 1,3–1,8 s · poids total ~97 Kio · JS total ~3,8 Kio (100 % inline, 0 requête JS externe) · CLS 0.
JSON brut : `lighthouse-home.json`, `lighthouse-en.json`. Log de build : `build.log`.

## Métriques pool vérifiées live (Koios, epoch 670)

Live stake 18 772 ADA · 25 délégateurs · marge 0 % · coût fixe 340 ADA/epoch ·
18 blocs lifetime (dernier à l'epoch 664) · saturation 0,02 % · pledge déclaré 6 000 ADA / live 12 298 ADA.
Le site affiche ces valeurs lues via API (build + tentative live côté client), jamais en dur.

## Notes

- `meta/meta.json` et `extended.json` servis **byte-identical** (hash on-chain CIP-6 inchangé).
  Le `homepage` pointe encore vers l'ancien site Wix : à changer via transaction `cardano-cli`
  quand tu voudras (recalculer le hash).
- Backup de l'ancien site : branche `backup/v1-2026-11-27`.
- Rafraîchissement auto des métriques : workflow GitHub Actions (cron toutes les 6 h) + push sur `source`.
