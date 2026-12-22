# Design Flow, Exode Interactive Planner & P1 SEO Upgrade — 22 December 2026

## Scope
Applied `/design`, `/design-flow`, `/mcp:design-flow_df-exode:create_interactive_component`, and `/seo-page-rewriter` Batch #1 to PersonalFitness.id without altering any locked `<title>`, `H1`, meta description, hero intro, URL, or Bahasa Indonesia page. Dec 21 active hold-window pages (`/`, `/id`, `/personal-training`, `/private-yoga`, `/id/kontak`) remain untouched.

## Design System & Interactive Component
- Added root `DESIGN.md` documenting the "Equinox meets Aman / Six Senses" semantic tokens, typography scale, motion physics, and anti-slop guardrails (including no `.mobile-cta-bar`).
- Added `design/exode/session-planner-card.exode` — standalone native-object Exode v7.6 blueprint (`Rectangle` + `Text` only, zero SVG text wrapping, Boolean state inputs `isHovered`/`isActive`, Hover/Click interaction rules, transform/opacity keyframes, zero visual effects). *Note: live ExodeUI MCP `validate_artboard`/`critique_artboard` requires `npx @exodeui/cli login`.*
- Added `src/components/InteractiveSessionPlanner.tsx` translating that state machine into zero-bloat accessible React + GPU CSS transitions (`prefers-reduced-motion` supported). Displays only exact configured retail amounts from `src/data/pricing.ts` (never computing unconfigured combined pair sums) and emits deterministic `<ContactCTA />` (`/contact#...`) links.
- Added subtle `2px` GPU scroll-progress hairline (`.pf-scroll-progress`) and frosted `.site-header.is-scrolled` refinement in `src/components/Layout.tsx` and `src/design-upgrade.css`, plus `.pf-answer-box` and `.pf-compare-table` editorial components.

## P1 Money Pages Upgraded (90-Day GSC `sc-domain:personalfitness.id`, `2026-09-21` → `2026-12-20`)
1. **`/pricing`** (258 impr, 0.78% CTR, pos 21.0): Mounted `InteractiveSessionPlanner`, added Answer-First cost summary addressing `personal trainer session cost` / `rates` / `fee` queries, linked Bahasa `harga personal trainer` intent to `/id/harga`, and added pack-vs-group comparison table.
2. **`/jakarta/personal-training`** (220 impr, 9 clicks, pos 13.2): Mounted `InteractiveSessionPlanner` (`defaultCity="Jakarta"`), added Answer-First South/Central Jakarta home-visit block + Living Room / Condo Gym / Landed House comparison table.
3. **`/bali/personal-training`** (163 impr, 5 clicks, pos 19.8): Mounted `InteractiveSessionPlanner` (`defaultCity="Bali"`), added Answer-First Bali villa block routing area-specific intent cleanly to `/bali/canggu`, `/bali/seminyak`, `/bali/ubud`, `/bali/sanur` + villa venue comparison table.
4. **`/bali/private-yoga`** (2 impr, pos 57.0): Mounted `InteractiveSessionPlanner` (`defaultCity="Bali"`, `defaultService="private-yoga"`), added Answer-First solo/pair/group block and upgraded comparison table to `.pf-compare-table`.
5. **`/bali/canggu`** (5 impr, 1 click, pos 7.4): Mounted `InteractiveSessionPlanner` (`defaultCity="Bali"`, `defaultArea="canggu"`), added Answer-First Canggu pocket block (Berawa, Batu Bolong, Pererenan, Echo Beach) to consolidate commercial authority above supporting guides.

## Policy & Data Cost
- DataForSEO API spend: `$0` (first-party GSC only).
- Included Bali travel copy preserved verbatim (`Canggu, Seminyak, Sanur and Ubud. Other areas on request.`).
- Zero unconfigured prices, zero `vetted` / `10%` / `single session` / `payment link` strings, zero `.mobile-cta-bar`.
