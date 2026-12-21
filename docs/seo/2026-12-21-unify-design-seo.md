# Unify design upgrade with main — 21 December 2026

`design/upgrade-all-pages` (`912cd9d`, later merged with `main` at `392d370`) was unified onto `main` (`ea1be6a`). The accordion menu, design tokens, full-bleed dark-overlay heroes, caption removal, and sticky-bar removal stay. Logo home links, 44px tap targets, bilingual buyer copy, FAQ schema, and leaked-note fixes from PR #13 and PR #14 stay.

Service-page H2s that repeated between the short overview and the longer pack guide were renamed on the guide side. Prices, pack sizes, fees, URLs, and Indonesian policy copy were not changed.

On the mobile homepage hero, the trust line now keeps right and bottom clearance so the floating WhatsApp button does not cover the text.

## Checks

- `npm run build` and `npm run check:release` passed. 121 sitemap URLs, 0 leaked internal notes, unique titles and descriptions, one H1, self-canonicals, matching FAQ schema, and logo links to `/` or `/id`.
- Duplicate H2s are gone on `/personal-training`, `/private-yoga`, and the other service pages.
- At 375×812 the homepage trust-line text no longer intersects the floating WhatsApp button. Header logo, drawer logo, and Indonesian logo still return home.
- `npm run lint` still reports the existing ESLint findings already present on `main` and `design/upgrade-all-pages`. This pass did not add new lint files.

Search Console and GA4 were not used.
