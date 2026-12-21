# Full-bleed heroes — 20 December 2026

Hero photos on the public site are now full-bleed backgrounds. The headline, copy, badges, and buttons sit on a dark overlay. Breadcrumbs sit over the photo in light text. Hero text, headings, URLs, metadata, structured data, and alt text are unchanged. No new images were added. Hero images stay `<img>` elements with `loading="eager"`, `fetchpriority="high"`, and the same `srcset`. Villa Sora is unchanged.

`origin/main` was already included (`860563d`). `npm run check:release` passed. At 360, 375, 390, 414, 768, 1024, and 1440 there was no horizontal overflow. The menu button stayed visible at 360px, the accordion still opened one group at a time, and EN | ID still switched language. axe reported 0 failures on the checked heroes.

Mobile Lighthouse performance, measured on this branch before the redesign, then after: home 82 / 81, personal training 86 / 85, Canggu 90 / 88, solutions 85 / 84, Indonesian home 87 / 88. Each after score is within 5 points of the owner's reference scores (83, 86, 90, 84, 87).

## Templates

- `sales-hero`: `/`, `/id`, `/pricing`, `/travel-personal-trainer`, `/yacht-personal-trainer`
- `sol-hero`: `/solutions`, `/solutions/corporate`, `/solutions/property-managers`, `/solutions/remote-indonesia`, `/solutions/retreats`, `/solutions/travel-agencies`, `/group-sessions`, `/id/harga`, `/id/paket-personal`, `/id/sesi-grup`, `/id/solusi`, `/id/solusi/agen-perjalanan`, `/id/solusi/perusahaan`, `/id/solusi/property-manager`, `/id/solusi/remote-indonesia`, `/id/solusi/retreat`
- `page-intro` with a registered photo: service pages, city and area pages, `/about`, `/how-it-works`, `/programmes`, `/professional-standards`, `/service-areas`, and the `/resources/` guides that have a page image
- `page-intro` with no registered photo, dark full-height panel: `/contact`, `/faq`, `/resources`, `/services`, `/team`, `/partner-terms`, `/privacy`, `/terms`, `/refunds-rescheduling`, `/safety`, `/editorial-policy`, `/nutrition-consultation`, `/physiotherapy`, `/swimming`
- `not-found`: `/410` and the 404 page

`/villa-hotel-partners` and `/id/mitra-villa` redirect to the property-manager solution pages. The unused partner hero component was updated so a full-bleed photo would still load eagerly if that template is shown again.

PR #11 is not merged. This change was not deployed.
