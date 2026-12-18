# SEO Guardrails — Permanent Multi-Agent Rules (`personalfitness.id`)

Every human editor and AI coding agent (Grok Bot, Cursor, etc.) MUST follow these five permanent rules. Automated gates (`npm run lint` -> `scripts/lint-seo-templates.mjs` and `npm run build` -> `scripts/seo-firewall.mjs`) will **abort the Vercel deployment** if any rule is violated.

## 1. Never emit `/contact?...` links — always use `<ContactCTA />` or `/contact#...`
- Use `<ContactCTA city="..." area="..." service="..." programme="..." participants="..." />` (from `src/components/ContactCTA.tsx`) or `buildContactHref()` (from `src/lib/contactHref.ts`).
- Always use deterministic hash parameter order: `city`, `area`, `service`, `programme`, `participants`.
- Never write literal `/contact?` anywhere in templates, components, data files, or markdown guides.
- Legacy external `/contact?...` links are automatically converted via single-hop `301` in root `middleware.ts`.

## 2. Always query links, menus, grids, sitemaps, and `hreflang` through `whereIndexable()`
- `src/data/seo/seo-governance.json` is the single source of truth for route status (`seo_status`: `draft | queued | indexable | noindex_parked | redirected | retired_410`).
- Filter all internal links, navigation menus, service grids, related clusters, XML sitemaps, and `hreflang` pairs through `whereIndexable()` / `isIndexablePath()` from `src/data/seo/governance.ts`.
- Never hardcode internal links or `hreflang` references to `noindex_parked`, `redirected`, or `retired_410` paths.

## 3. Never delete or rename a published slug without recording a flattened `301`
- Record every permanent slug change in `src/data/seo/seo-redirects.json` and `vercel.json`, and update its status to `redirected` in `src/data/seo/seo-governance.json`.
- Run `node scripts/sync-seo-redirects.mjs --write` to automatically flatten redirect chains (`A -> B -> C` becomes `A -> C`) and verify zero loops.
- Run `node scripts/sanitize-seo-content.mjs` to rewrite any internal markdown links directly to the final destination.

## 4. Control indexation velocity with `seo_status: 'queued'` + `/api/cron/seo-drip`
- Never publish more than `12` new `indexable` URLs in a single deploy (`scripts/seo-firewall.mjs` Rule 7 blocks spikes unless `ALLOW_BULK_SEO_LAUNCH=true` is explicitly set in Vercel).
- Insert bulk new pages as `seo_status: 'queued'` with `publish_priority` in `src/data/seo/seo-governance.json`; `/api/cron/seo-drip` promotes up to `4` routes per run.

## 5. Respect Do-Not-Touch copy guardrails
- **11 Bahasa Indonesia pages** — do NOT rewrite copy for readability or alter tone:
  `/id`, `/resources/harga-personal-trainer-ke-rumah-jakarta`, `/id/paket-personal`, `/id/harga`, `/id/sesi-grup`, `/id/solusi`, `/id/solusi/agen-perjalanan`, `/id/solusi/perusahaan`, `/id/solusi/property-manager`, `/id/solusi/remote-indonesia`, `/id/solusi/retreat`.
- **5 concise legal/policy pages (<200 words)** — do NOT pad word counts:
  `/refunds-rescheduling`, `/professional-standards`, `/partner-terms`, `/safety`, `/editorial-policy`.
