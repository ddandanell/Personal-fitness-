# Remove the mobile sticky quote bar — 20 December 2026

Owner feedback: the fixed mobile bar with Get a Quote / Minta penawaran and WhatsApp takes too much screen space. Removed it from the shared layout on every English and Indonesian page. Removed the matching bottom padding, scroll padding, and the rule that hid the existing floating WhatsApp button. Copy, URLs, titles, meta, headings, structured data, and canonicals are unchanged. The narrow-phone menu still keeps EN | ID inside the menu.

The Villa Sora demo has no quote bar. Its guest tab bar was already on main and stays, with the existing bottom padding that keeps content clear of those tabs.

## Checks

`npm run check:release` passed on the local build. Home at 375px and 1440px, and `/id` at 375px: no `.mobile-cta-bar`, no horizontal overflow, footer ends at the page bottom, floating WhatsApp visible. Mobile menu opens and shows EN | ID. Local bundle after the change: `index-BWObwxbJ.js`.

Before screenshot: `/opt/cursor/artifacts/sticky-bar-removal/home-375-before.png`. After: `/opt/cursor/artifacts/sticky-bar-removal/home-375-after.png`.

## Publication

Commit `f027b89e5a2c16977e4835dbf474647d8bb358cb` is on `design/upgrade-all-pages`. PR #11 is not merged. At the time of this note, `https://www.personalfitness.id/build-info.json` still reported revision `f25d4ac6f1191c4f5b743a093e6aedbe283285ca`, and the live HTML still contained `mobile-cta-bar`. A direct production deploy was requested and blocked: the Vercel connection cannot create a production deployment for project `personalfitness` until team access is approved.
