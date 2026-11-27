[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Sasikianlarasati/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Sasikianlarasati/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# Real Deal Friday — Black Friday deals, checked

A static Black Friday deal finder: 26 real Black Friday 2026 deals, each
price checked on 27 November 2026 at the store or in a deals source that
names the store, with an honest verdict on whether it is really a deal.

- **Search and filters that work** — by text, category, store, verdict
  (Best price ever / Strong deal / Routine sale) and minimum discount,
  plus sorting by verdict, discount or price. Filtered views are linkable,
  e.g. `#/?verdict=best-ever&sort=discount`.
- **Every deal shows its product, store, sale price, usual price,
  discount, check time and source**, and a link to the product at the
  store. The deal page adds the saving, the evidence behind the verdict,
  and the same product's price at other stores where it was compared.
- **No network requests.** The site is plain static files under `app/`
  (index.html, style.css, main.js, views.js, filters.js, data.js) and
  opens on desktop and phone with no build step.

## How a deal earns its verdict

- **Best price ever** — a source states it is the lowest price it has
  seen (9 deals, e.g. AirPods Pro 3 at $149).
- **Strong deal** — a deep cut with no record claim (15 deals).
- **Routine sale** — a modest cut, or a lower price seen before
  (2 deals: Beats Solo 4, Switch 2 bundle). These stay on the board
  with the warning attached, instead of being dressed up as bargains.

Prices move during Black Friday — the site tells shoppers to verify the
price at the store before buying.

## Run it

```sh
node serve.ts        # serves app/ on http://localhost:8080
```

Hand the site in (writes `app/` + `screenshots/` + `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Built for the [make.fun Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01).
