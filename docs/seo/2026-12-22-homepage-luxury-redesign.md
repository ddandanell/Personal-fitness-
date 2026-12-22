# Homepage luxury redesign — 22 December 2026

## Scope
Rebuilt the English homepage and hero of PersonalFitness.id into a limestone, basalt and bronze private-residence experience. Locked homepage H1 and hero intro stayed in place. `/id` and the existing SEO routes were not rewritten. Prices come only from `src/data/pricing.ts`. Bali included travel remains Canggu, Seminyak, Sanur and Ubud. Uluwatu stays on request after a timing check. Boxing fitness and guided meditation stay visible as bookable disciplines and do not link to their parked URLs.

## What changed
- Added `DESIGN.md` tokens, a first-visit split-curtain loader, `WellnessImage` shimmer, and Lenis/GSAP picture motion for the existing still photography. No `public/hero.mp4` was present.
- Added Hugeicons through `AppIcon`, a quick quote bar, pack and villa-group pricing, coverage tabs, lead-coach monograms, and a written-quote brief that can open WhatsApp or email.
- Saved Recraft bronze trust emblems in `public/assets/trust-coach-named.svg`, `trust-equipment.svg` and `trust-managed-desk.svg`.
- Kept both personal-pack and villa-group rates in the prerendered homepage HTML.

## Local checks
- `npm run check:release` passed: 156 prerendered pages, 122 sitemap URLs, 0 noindex leaks, prices passed, operating policy passed. Keyword map kept 18 existing backlog warnings.
- Local Playwright on `http://localhost:3000/` at 1440px and 390px: entrance loader visible at 200ms and gone after the curtain, Ken Burns scale advanced, clip-path settled to `inset(0%)`, 7 discipline cards, no parked discipline links, trust emblems loaded, `/id` switch reached the Indonesian homepage, console empty.
- Prerendered `dist/index.html` contains the living hero, both group rates (`Rp 1.800.000` and `Rp 2.800.000`), and no `/boxing-fitness` or `/guided-meditation` links.

## Publication
Pending. Live `https://www.personalfitness.id/build-info.json` was still `19e629de02ccb26c43c9c71dd9c97546b1986abf` before this commit.
