# Navigation accordion — 20 December 2026

The mobile drawer and the desktop Locations and Solutions groups now use a single-open Radix accordion. Groups start collapsed. Opening one group closes the other. Link targets, labels, URLs, and SEO are unchanged. Accordion panels stay mounted so the prerendered HTML still contains the menu links.

The drawer no longer locks page scroll, and the drawer itself scrolls when the content is tall. The menu button stays on screen at 360px.

`npm run check:release` passed. Open, close, single-open, keyboard, overflow, and axe were checked at 360, 375, 414, 768, and 1440. Home mobile Lighthouse was 82 before and 81 after. The main JavaScript bundle grew by 27,302 bytes uncompressed.

PR #11 is not merged. This change was not deployed.
