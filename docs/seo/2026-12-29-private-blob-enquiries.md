# Private Blob enquiry persistence, 29 December 2026

Replace the Supabase enquiry write path with independent private JSON records in Vercel Blob. All four validated enquiry kinds retain their complete submission and structured fields. Email delivery and the optional Google Sheets copy keep their existing behaviour. No public read endpoint is added, and visitor information is absent from object paths.

The private Blob store is already connected to Production and Preview. Existing Supabase records are not migrated or deleted. The old database connection is retained; deploying this code stops application requests to it. The older Supabase fallback in PR #21 must not be reintroduced.

Validation: enquiry regressions and focused ESLint passed. The installed Blob SDK was exercised with intercepted HTTP requests for all four enquiry kinds, private access, non-overwrite behaviour, rejected writes and email fallback. Leftover Supabase configuration produces no requests. The full release suite passed: 156 rendered pages, 122 sitemap paths, content, links, SEO, prices and operating policy. The keyword check retains 18 backlog warnings. Full `npm run lint` reports eight existing errors across seven unchanged frontend files (photo/load effects, analytics, service exports and the villa demo); changed-file ESLint passes. No live email or enquiry was sent, and no real Blob record was created.

The change is prepared for pull-request deployment; this note does not assert production rollout or successful live storage writes. Historical export and any provider cancellation remain separate operations.
