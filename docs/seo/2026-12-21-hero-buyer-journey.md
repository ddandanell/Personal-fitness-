# Hero type, buyer journey and homepage without price tables — 21 December 2026

Hero H1s on the public templates are larger on mobile and desktop. Mobile hero copy now sits in a more even vertical band instead of the bottom-left corner, while the full-screen photo, white sticky header, logo-home links and WhatsApp trust-line clearance stay.

The English and Indonesian homepages no longer open with pack price tables. They follow a six-step journey: hero, who we are, why choose us, what we do and how we work, coverage across Indonesia, then lead coaches, FAQs and a quote CTA. Pack numbers remain available through `/pricing` and `/id/harga`.

`/personal-training` and `/private-yoga` use the same journey with service-specific copy. Prices, pack sizes, URLs, titles, H1s and the written-quote booking flow are unchanged. Coach facts stay limited to Viona, Putri and Indra as already published.

## Checks

- `npm run build` and `npm run check:release` passed. 121 sitemap URLs, unique titles and descriptions, one H1, self-canonicals, matching FAQ schema, and reciprocal `en-ID` / `id-ID` hreflang.
- Built HTML: 0 leaked internal notes. Duplicate H2s: 0 on `/`, `/id`, `/personal-training` and `/private-yoga`.
- Homepage HTML has no rupiah amounts or pack price tables.
- 5-gram overlap `/personal-training` vs `/private-yoga`: 20.7%. Flesch: 78.2 and 77.7.
- Mobile homepage H1 is 32.8px at 375px; desktop homepage H1 is 69.1px at 1440px. WhatsApp float does not cover the trust line.
- `npm run lint` still reports the existing ESLint findings already present on `main`. This pass did not add new lint errors in the edited page files.

Search Console and GA4 were not used for this pass.
