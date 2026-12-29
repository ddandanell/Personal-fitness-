# PersonalFitness.id public website

A React and TypeScript website for private fitness and wellness at homes and villas in Bali and Jakarta. The live public offer contains six core private fitness sessions. Legacy research data retains the wider catalogue and profile records, which do not establish live service availability or verified public staff assignments.

## Run locally

```bash
npm ci --ignore-scripts
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`. The build pre-renders every known route to complete HTML, creates the canonical sitemap and produces a genuine 404 page. `vercel.json` serves those files through clean URLs without a catch-all homepage rewrite. The preview command uses a matching static server with proper missing-page status codes.

## Quality checks

```bash
npm run build
npm run verify
```

Verification checks catalogue counts, unique offer IDs, image and service references, the 500-word minimum for every profile and service article, rendered metadata and meaningful quote edge cases. The quote checks cover participant validation, 45-minute swimming, custom specialist quotes and programme discounts that do not reduce travel charges.

With the production preview running on `127.0.0.1:4173`, the two scripts in `scripts/` provide browser-based route, responsive, accessibility, interaction and PWA checks through `playwright-cli run-code`.

## Enquiry behaviour

Quote, schedule and villa-partner forms post to `/api/enquiry`. The server emails `hello@personalfitness.id` from `src/data/company.ts`, with the visitor's address as Reply-To. WhatsApp drafts and copy remain available. A submission does not process payment or confirm a booking. Each validated enquiry is also saved as a separate private JSON file in Vercel Blob; the optional Google Sheets copy is unchanged. A successful save counts as accepted even if email is unavailable. If neither email nor storage succeeds, the form shows `hello@personalfitness.id`. Supabase is no longer contacted. See `.env.example` for the Vercel variables. Unpriced specialist requests state that a written quote is required rather than generating a zero-price estimate.

## Content and imagery

`src/data/wellness-services.json` owns the service families and 140 format records. `service-articles.json` contains the longer service content. `professional-profiles.json` and `professional-articles.json` contain the 26 professional profiles and their detailed copy. All profile articles exceed 500 words.

Professional photographs are under `public/images/professionals/`, with service-specific imagery under `public/images/services/`. Availability, scope and qualifications are confirmed on the written quote. Individual profile pages and gated specialist pages are excluded from the indexable sitemap.

## Research and implementation handoff

`docs/AI_AGENT_BLUEPRINT.md`, `SERVICE_CATALOGUE.json`, `RESEARCH_SOURCES.json`, `PREMIUM_PRICING.md` and `QA_CHECKLIST.md` retain the researched service expansion and future maintenance specification. New prices are indicative planning guides unless they are an existing published core rate. Chef and equipment prices require a supplier quote; no automatic clinical booking was added.

## Wellness schedule and hospitality partnerships

The upgraded public site adds `/wellness-plan`, `/villa-hotel-partners` and a rebuilt `/how-it-works` flow. The partner page is linked from the footer only. Desktop and mobile location navigation expose five Bali areas and the five Jakarta municipalities. North, West and East Jakarta require a professional availability and travel quote. All 53 service guides exceed 1,000 words, and city service views include the complete guide with a consolidated canonical URL.

`src/lib/wellnessPlan.ts` calculates a mixed weekly schedule, applies one eligible 6/9/12-visit discount and keeps travel and excluded services outside the discount. It rejects invalid inputs and flags overlapping visits. Partner and schedule forms can email the same draft and still open a WhatsApp draft. Practical notes for an agreed programme stay with the coordinator. There is no automatic subscription, checkout or health-data storage in these public forms.

Run `npm run lint`, `npm run build`, `npm run verify` and `node scripts/verify-links.mjs`. The content verification includes mixed-plan pricing, unknown travel, participant validation and overlap checks. The link audit checks every prerendered page, internal link, image reference and JSON-LD block.

## SEO and location maintenance, November 2026

Read AGENTS.md and docs/seo/AUTOPILOT.md before changes. The 28 area pages, both city hubs, service-area directory and ten city service pages have at least 1,000 main-content words. Location pages use self canonicals and appear in the generated sitemap. Run npm run check:release before publishing. The audit covers 92 rendered pages, metadata, keyword ownership, links, image assets, pricing cases and location word counts.

The page image registry owns distinct primary illustrations, responsive WebP variants and alt text. The daily maintenance automation replenishes useful content and validates changes. A backup GitHub workflow releases at most one queued guide per Bali date after the same release checks. Check production build-info.json against the exact GitHub revision before claiming publication.

### Private enquiry storage

Connect a **private** Vercel Blob store to the project for Production and Preview before deploying this change. The server uses `@vercel/blob` with `BLOB_STORE_ID` and Vercel-managed OIDC credentials. Do not expose Blob credentials with a `VITE_` prefix. For local server use, connect Development and refresh the environment, or set a server-only `BLOB_READ_WRITE_TOKEN`.

Records are independent JSON files under `enquiries/YYYY-MM-DD/`, with a timestamp, kind, full validated submission, and structured inquiry or partner fields. Paths contain no visitor names or addresses. There is no public read endpoint or shared JSON file to overwrite, and no SQL or user-account system is introduced. Authorized store administrators can download the JSON files from Blob storage. The optional Sheets copy remains available for tabular operations.

Deploying this change stops all Supabase writes, even if old `SUPABASE_*` variables remain. Existing Supabase records are **not migrated or deleted**. Keep the old database intact until any required historical export has been completed. The connection and provider billing are separate from whether this application uses it. PR #21's older email-first Supabase fallback is superseded by this storage change; do not merge that fallback back into the app.
