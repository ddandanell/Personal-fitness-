# Remove visible illustration captions — 20 December 2026

Owner request: remove every visible illustration caption under session photos, and stack image-and-text blocks on phones so the image sits above the text. Alt text, headings, titles, meta, structured data, canonicals, and URLs are unchanged.

Removed captions:
- `Photos are illustrative. Your instructor is named on the quote.`
- `Foto bersifat ilustratif. Instruktur Anda disebutkan pada kutipan tertulis.`

These were rendered by the shared session image, editorial photo, article image, home and services grids, city service cards, solutions heroes, Indonesian heroes, partner hero, Villa Sora guest pages, and the partner menu PDF/PNG.

Body sentences that use “illustrative” or “illustrate” as ordinary copy were left in place. The editorial-policy meta description still says “label illustrative photos”.

Below 768px, heroes and other image-beside-text blocks put the image first, full width, 4:3, with rounded corners. Desktop side-by-side layout is unchanged.

## Checks

`npm run check:release` passed. Location pages stayed above 1,000 main-content words. Built HTML no longer contains the two caption strings. 155 routes at 375px: no caption text and no horizontal overflow. Sample widths 360, 375, 414, 768, and 1440 on home, Indonesian home, services, Bali, Canggu, solutions, and Villa Sora: no overflow. Mobile Lighthouse performance stayed within 5 points of the pre-change baseline: home 81 to 83, services 97 to 97, Canggu 92 to 90, Villa Sora 56 to 72.

PR #11 is not merged. This change was not deployed.
