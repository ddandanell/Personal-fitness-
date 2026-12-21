# Unify design upgrade with main — 21 December 2026

`design/upgrade-all-pages` (`912cd9d`, later merged with `main` at `392d370`) was unified onto `main` (`ea1be6a`). The accordion menu, design tokens, full-bleed dark-overlay heroes, caption removal, and sticky-bar removal stay. Logo home links, 44px tap targets, bilingual buyer copy, FAQ schema, and leaked-note fixes from PR #13 and PR #14 stay.

Service-page H2s that repeated between the short overview and the longer pack guide were renamed on the guide side. Prices, pack sizes, fees, URLs, and Indonesian policy copy were not changed.

On the mobile homepage hero, the trust line now keeps right and bottom clearance so the floating WhatsApp button does not cover the text.

Checks for this pass are recorded after `npm run lint`, `npm run build`, and `npm run check:release`.
