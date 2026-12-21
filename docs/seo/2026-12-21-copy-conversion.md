# Service copy, FAQ schema and location consistency — 21 December 2026

Buyer-facing rewrite of templated service pages and city variants. Prices, pack sizes, coverage rules and the written-quote booking flow are unchanged.

## What changed

- Removed leaked catalog notes from rendered yoga and strength guides, including “Do not create a duplicate generic SEO page” and “Style variant on the existing private yoga page”.
- Rewrote national service pages and Bali/Jakarta service variants with unique headings, inclusions, local access notes, lead-coach facts and visible FAQs.
- Added matching `FAQPage` JSON-LD only where those questions render on the page.
- Added visible FAQs and matching schema to Indonesian pack, price, group, solutions and property-manager pages.
- Grouped Berawa, Batu Bolong, Pererenan and Echo Beach with Canggu, and Petitenget with Seminyak.
- Fixed the Canggu grammar error, the repeated Canggu sentence, and doubled “private” alt text.

## Checks

- `npm run build` and `npm run check:release` passed.
- Built HTML for all 121 sitemap URLs: 0 leaked internal notes, unique titles and descriptions, one H1, self-canonicals, FAQ schema matched visible copy.
- 5-gram overlap: `/personal-training` vs `/private-yoga` 56.4% → 19.6%; `/bali/personal-training` vs `/jakarta/personal-training` 70.8% → 28.5%.
- Flesch: `/personal-training` 45.5 → 68.9; `/private-yoga` 45.7 → 68.9; Bali personal training 43.8 → 62.3; Jakarta personal training 41.1 → 60.6.

Search Console and GA4 were not used for this copy pass.
