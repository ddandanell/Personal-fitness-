# 2026-12-16 Higher-value deals restructure

Owner brief (relayed 2026-12-16): sell group sessions and multi-session personal packs plus B2B instead of single visits.

- Home and /id: two booking paths (group sessions, personal packs with minimum 3 sessions) under the hero; disciplines renamed "What we offer"; small "For companies & partners" link to /solutions.
- Nav: Services | Group sessions | Personal packs (/programmes) | Solutions | Pricing | Contact.
- New pages: /group-sessions (primary "group fitness session villa Bali"), /solutions/property-managers (primary "property manager wellness partner Bali"). Logged in keyword-map.json, seo-keyword-lock.json, changelog.json, page-images.json, sitemap/prerender.
- Prices: single config src/data/pricing.ts, all null, rendered as "Rate on request". check-no-prices.mjs allows only configured amounts.
- Commission wording allowed only on /solutions/property-managers (no percentage); check-operating-policy.mjs updated.
- Default WhatsApp text: "I'd like a quote for a 3+ session package or a group/corporate program" (Indonesian equivalent on /id).
- Quote form: 3+ guests / group option; package defaults to the 3-session pack.
- FAQ: minimum 3 sessions; "every session" removed from the price answer.
- /jakarta: "Office & company sessions in Jakarta" section linking /solutions/corporate.
- Mediator wording (match/coordinator matches/staffing/dispatch/mencocokkan) replaced sitewide; /solutions and /solutions/remote-indonesia primary keywords changed (no GSC data yet, pages launched 2026-12-15).
- Checks: npm run check:release passed.
