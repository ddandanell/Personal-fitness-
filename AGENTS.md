# PersonalFitness.id

Live site: https://www.personalfitness.id
Repository: ddandanell/Personal-fitness-, production branch main, Vercel Git deployment.

Read docs/SEO_SYSTEM.md (keyword lock: src/data/seo/keyword-map.json is the source of truth for which keyword each page targets), docs/seo/AUTOPILOT.md, docs/seo/WEBSITE_CHANGES_PROMPT.md, src/config/partner.ts, seo-keyword-lock.json and the latest docs/seo records before changes. The live commercial goal is villa-manager partners first. Never publish placeholder values from partner.ts; hide blocks whose founder fields are still null.

## Content and location requirements

Preserve existing URLs and their primary keyword owners. Give each new supporting guide a distinct useful question, a commercial owner and contextual links. Review intent overlap rather than spelling alone. No location-swapped blog batches or invented search volumes.

Every existing location page, city hub and city-specific service page must retain at least 1,000 main-content words, excluding navigation and footers. Keep bespoke local access notes, practical examples, actual travel rules, service choices and a direct enquiry route. Do not add padding to meet a quota.

The live public offer is the eight listed services in src/data/publicOffer.ts. Preserve held services, existing prices, participant limits, confirmation rules and the true availability conditions. North, West and East Jakarta are by request. Do not invent offices, professional supply, credentials, testimonials, clinical results or guarantees.

Session images should show Indonesian adult male and female instructors working with international adult clients. Use a distinct relevant primary image for each substantive page. Photographs do not establish staff identity, real attendance or property availability. Add the visible caption: Photos are illustrative. The professional for your hour is named on the quote. Do not portray pictured people as named staff. Keep accurate alt text, responsive WebP assets and the page image registry. The professional who arrives is named on the written quote.

## Release

Run npm ci --ignore-scripts when dependencies are missing, then npm run check:release. Check the actual diff, including word counts, links and images. Do not regenerate seo-keyword-lock.json as a way to dismiss a failed ownership check.

The owner authorises routine reversible website, SEO and content improvements, pushing validated changes to main and publication through the existing Vercel integration without another confirmation. Preserve concurrent changes, check the remote head and use a normal non-force push. Respect any repository protection or actual permission block.

Verify the exact commit through GitHub deployment status and the public build-info.json. Check changed public HTML, images, navigation, metadata and sitemap. A push, a successful old deployment or an HTTP 200 with stale content is not proof of a new publication.

Keep dated thin operation records in docs/seo. Report actual checks and any exact blocker. Missing Search Console or GA4 data is unavailable evidence, never proof of zero traffic or a ranking gain. Do not contact clients or staff or send live test enquiries.

## Owner approved policy update 18 November 2026

The latest explicit owner brief overrides older commercial text in this repository. Free rescheduling until 24 hours if supply allows; inside 24 hours charged. A 50% deposit confirms bookings; packs paid in full upfront. Bali travel included Canggu, Seminyak, Sanur, Ubud, Uluwatu; others on request. Jakarta travel rules unchanged. No guest travel fees for the five Bali areas. Boxing one guest only. All eight listed services are available to book. Confirm the appointment time, instructor and location in the written quote. Yoga and meditation include a pair. Partner commission is 10% of what the guest paid, settled monthly by bank transfer with a statement. Reply 08:00-20:00 Bali time. Use payment instructions on the quote, never promise a merchant link. Use instructors named on the quote, not an unverified vetted or lawful-work claim. Keep public Team empty until real consented photos and certificates exist. Publish WhatsApp and email as contact details. Omit legal-name placeholders, office locations and map links from public pages, structured data and partner materials. Keep pages, PDFs, estimator, guides, queued content and llms.txt consistent with these rules.

## Permanent SEO Guardrails (see `SEO_GUARDRAILS.md`)

- Always use `<ContactCTA />` / `buildContactHref()` (`/contact#...`), never literal `/contact?...`, in deterministic order (`city`, `area`, `service`, `programme`, `participants`).
- Always filter menus, grids, related links, sitemaps, and `hreflang` through `whereIndexable()` (`src/data/seo/governance.ts` + `src/data/seo/seo-governance.json`).
- Never delete or rename a published slug without adding a flattened single-hop `301` in `src/data/seo/seo-redirects.json` and `vercel.json` (`node scripts/sync-seo-redirects.mjs --write`).
- Insert bulk new pages as `seo_status: 'queued'` so `/api/cron/seo-drip` controls indexation velocity (Rule 7 blocks >12 new indexable URLs per deploy unless `ALLOW_BULK_SEO_LAUNCH=true`).
- Do NOT rewrite copy on the 11 Bahasa Indonesia (`/id/*`, `/resources/harga-personal-trainer-ke-rumah-jakarta`) pages and do NOT pad word counts on the 5 concise policy pages (`/refunds-rescheduling`, `/professional-standards`, `/partner-terms`, `/safety`, `/editorial-policy`).
