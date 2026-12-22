# PersonalFitness.id — Design System (`DESIGN.md`)

> Aesthetic Direction: **Equinox meets Aman / Six Senses** — quiet luxury performance, warm architectural minimalism, and high-trust editorial restraint tailored for private in-villa and in-residence training in Bali and Jakarta.

---

## 1. Anti-Slop Guardrails (Mandatory)
- **No generic AI tells:** Keep the authentic brand palette below (Deep Forest Pine + Alabaster + Travertine Stone + Warm Bronze). Never swap to acid-green-on-black, default SaaS blue gradients, or identical heavy drop shadows.
- **No `.mobile-cta-bar`:** Owner explicitly removed the fixed mobile sticky quote bar (`2026-12-20`). Keep only the clean floating WhatsApp button (`WhatsAppFloat`).
- **No fake proof:** Never invent ratings, review counts, testimonials, named coaches not approved on quotes, certifications, office addresses, or map links.
- **No SVG text wrapping:** Interactive cards and labels use native HTML/CSS text (and native `Text` + `Rectangle` objects in Exode `.exode` blueprints).
- **Zero-price leak rule:** Public price labels come strictly from `src/data/pricing.ts` (`Rp 1.300.000` format). Never compute or display unconfigured combined sums, and keep hero intros `<= 35` words with no prices.
- **Policy accuracy:** Included Bali travel = `Canggu, Seminyak, Sanur and Ubud. Other areas on request.` Always state 24-hour rescheduling policy accurately. Never use `vetted`, `10%`, `single session`, or `payment link`.

---

## 2. Semantic Color Tokens

| Role | Token | Hex / Value | Usage |
| :--- | :--- | :--- | :--- |
| Primary Surface | `--bg` | `#FAF8F4` | Page background (warm alabaster) |
| Secondary Surface | `--surface-stone` | `#F2EFE9` | Alternating editorial bands (travertine stone) |
| Elevated Card | `--surface-card` | `#FFFFFF` | Cards, planner panel, structured comparison tables |
| Primary Ink | `--ink` | `#181A18` | Headings, strong labels, primary body copy |
| Lead Charcoal | `--ink-soft` | `#2C302C` / `#3A3F3B` | Section lead paragraphs on light surfaces |
| Muted Ink | `--muted` | `#555A55` | Captions, metadata, helper copy (AA ≥ 4.5:1) |
| Brand Primary | `--brand` | `#1F332B` | Deep Forest Pine — CTAs, active chips, scroll progress |
| Brand Hover | `--brand-hover` | `#162620` | Hover/pressed state for primary buttons |
| Brand Tint | `--brand-soft` | `#EBF0ED` | Soft active badge, selected pill background |
| Warm Accent | `--accent` | `#9E5A3C` | Warm Bronze — eyebrows, step numerals, key markers |
| Accent Dark | `--accent-dark` | `#7F462D` | High-contrast bronze text on light surfaces |
| Dark Editorial Band | `--dark-bg` | `#161E1B` | Deep forest slate band for high-contrast sections |
| Dark Surface | `--dark-surface` | `#1F2A25` | Cards inside dark editorial bands |
| Dark Ink | `--dark-ink` | `#F5F2EC` | Headings/body inside dark editorial bands |
| Hairline Border | `--line` | `rgba(24, 26, 24, 0.09)` | Crisp dividers and card borders |

---

## 3. Typography Scale

- **Display / Editorial Serif (`--serif`):** `Cormorant Garamond`, Georgia, serif — restrained editorial authority for `h1`, `h2`, pull quotes.
- **UI & Body Sans (`--sans`):** `Plus Jakarta Sans`, system-ui, sans-serif — crisp legibility for navigation, cards, tables, buttons, and body prose.
- **Fluid Scale (`clamp`):**
  - `--text-4xl` (`h1`): `clamp(2.25rem, 1.7rem + 2.6vw, 3.75rem)`, `line-height: 1.15`, `text-wrap: balance`
  - `--text-3xl` (`h2`): `clamp(1.875rem, 1.5rem + 1.6vw, 2.75rem)`, `line-height: 1.18`, `text-wrap: balance`
  - `--text-xl` (`h3`): `clamp(1.25rem, 1.15rem + 0.5vw, 1.5rem)`, `line-height: 1.28`
  - `--text-base` (`body`): `1rem` (`16px` minimum everywhere including inputs), `line-height: 1.6`
  - Body measure: `max-width: 65ch`

---

## 4. Spacing, Radii, Elevation & Motion

- **Container:** `max-width: 1200px`, fluid gutter `clamp(1rem, 4vw, 2rem)`.
- **Section Rhythm:** `clamp(2.5rem, 6vw, 6rem)` vertical padding (`clamp(2rem, 4.5vw, 4rem)` compact).
- **Tap Targets:** Minimum `44px × 44px` on every interactive link, button, chip, and toggle (`48px` primary buttons).
- **Radii:** `--radius-sm: 6px`, `--radius-md: 10px`, `--radius-lg: 16px`, `--radius-xl: 24px`, `--radius-pill: 999px`.
- **Elevation:**
  - `--shadow-sm`: `0 1px 2px rgb(24 26 24 / 0.05)`
  - `--shadow-md`: `0 4px 12px rgb(24 26 24 / 0.08)`
  - `--shadow-lg`: `0 12px 32px rgb(24 26 24 / 0.12)`
- **Motion Physics (GPU `transform` & `opacity` only):**
  - `--duration-fast: 150ms` (chip selection, `:active` press `scale(0.98)`)
  - `--duration-base: 220ms` (card hover lift, dropdown reveal from `transform-origin: top left`)
  - `--duration-slow: 400ms` (panel transitions, accordions)
  - `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`
  - **`@media (prefers-reduced-motion: reduce)`:** Zero motion durations and static final states.

---

## 5. Key Components & Interactive Architecture
- `src/components/Layout.tsx` — Sticky frosted header, 2px GPU scroll-progress hairline (`.pf-scroll-progress`), 5-group desktop dropdowns, compact mobile drawer, breadcrumbs, related guides, floating WhatsApp.
- `src/components/InteractiveSessionPlanner.tsx` — Interactive session & pack configurator backed by the Exode blueprint (`design/exode/session-planner-card.exode`). Pure `src/data/pricing.ts` amounts + deterministic `<ContactCTA />` (`/contact#...`).
- `src/components/PriceTables.tsx` — Authoritative pack & group tables (paired cleanly with `InteractiveSessionPlanner`).
- `src/design-upgrade.css` — Token layer, `.pf-answer-box` (AI-citation / Answer-First summary cards), `.pf-compare-table` (clean mobile-scrollable comparison tables), `.pf-planner-*` (interactive state machine styles), `.pf-scroll-progress`.
- `design/exode/session-planner-card.exode` — Lightweight native-object Exode blueprint (Rectangle + Text only, Boolean inputs `isHovered` + `isActive`, Hover/Click interaction rules, zero effects).
