# PersonalFitness.id — Design System (`DESIGN.md`)

> Aesthetic Direction: **Tropical Architectural Wellness Luxury** — sunlit limestone, volcanic basalt, and teak-bronze restraint for private in-villa and in-residence coaching in Bali and Jakarta. Think Aman, Como Shambhala, and a quiet sanctuary, not a public gym.

---

## 1. Anti-Slop Guardrails (Mandatory)
- **No generic AI tells:** Keep the limestone / basalt / bronze palette below. Never swap to neon gym green, default SaaS blue, or purple gradients.
- **No `.mobile-cta-bar`:** Owner explicitly removed the fixed mobile sticky quote bar (`2026-12-20`). Keep only the clean floating WhatsApp button (`WhatsAppFloat`).
- **No fake proof:** Never invent ratings, review counts, testimonials, named coaches not approved on quotes, certifications, office addresses, or map links.
- **No coach portraits from session photos:** Public Team stays without stock photos labeled as named staff. Lead-coach cards use monograms until real consented portraits exist. Do not add a visible photo caption.
- **No SVG text wrapping:** Interactive cards and labels use native HTML/CSS text.
- **Zero-price leak rule:** Public price labels come strictly from `src/data/pricing.ts` (`Rp 1.300.000` format). Never compute or display unconfigured combined sums, and keep hero intros `<= 35` words with no prices.
- **Policy accuracy:** Included Bali travel = `Canggu, Seminyak, Sanur and Ubud. Other areas on request.` Uluwatu stays on request after a timing check. Always state the 24-hour rescheduling policy accurately. Never use `vetted`, `10%`, `single session`, or `payment link`.
- **Homepage language:** English homepage UI copy, headings, and this file stay in polished English. Do not rewrite the 11 Bahasa Indonesia pages.

---

## 2. Semantic Color Tokens

| Role | Token | Hex / Value | Usage |
| :--- | :--- | :--- | :--- |
| Primary Surface | `--bg` | `#F5F2EB` | Sunlit limestone page background |
| Secondary Surface | `--surface-stone` | `#ECE7DD` | Warm travertine editorial bands |
| Elevated Card | `--surface-card` | `#F5F2EB` | Cards and structured comparison tables |
| Primary Ink | `--ink` | `#191C1A` | Headings, strong labels, primary body copy |
| Lead Charcoal | `--ink-soft` | `#2C302C` | Section lead paragraphs on light surfaces |
| Muted Ink | `--muted` | `#4E554F` | Captions and helper copy (AA ≥ 4.5:1) |
| Brand Primary | `--brand` | `#191C1A` | Basalt CTAs and active chips |
| Brand Hover | `--brand-hover` | `#111312` | Hover/pressed state for primary buttons |
| Warm Accent | `--accent` | `#B8895A` | Teak / terracotta-bronze eyebrows and markers |
| Accent Dark | `--accent-dark` | `#8A6238` | High-contrast bronze text on light surfaces |
| Sage Status | `--sage` | `#5E7163` | Subtle status badges and travel-included labels |
| Dark Editorial Band | `--dark-bg` | `#111312` | Deep volcanic basalt band |
| Dark Surface | `--dark-surface` | `#191C1A` | Cards inside dark editorial bands |
| Dark Ink | `--dark-ink` | `#F5F2EB` | Headings/body inside dark editorial bands |
| Hairline Border | `--line` | `rgba(24, 26, 24, 0.09)` | Crisp dividers and card borders |

---

## 3. Typography Scale

- **Display / Editorial Serif (`--serif`):** `Cormorant Garamond`, Georgia, serif — calm authority for `h1`, `h2`, pull quotes.
- **UI & Body Sans (`--sans`):** `Plus Jakarta Sans`, system-ui, sans-serif — navigation, cards, tables, buttons, and body prose.
- **Figures:** `font-variant-numeric: tabular-nums` on Rp prices, pack counts, hours, and the entrance counter.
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
- **Radii:** `--radius-sm: 6px`, `--radius-md: 10px`, `--radius-lg: 14px`, `--radius-pill: 999px`.
- **Motion Physics (GPU `transform` & `opacity` only, plus `clip-path` reveals):**
  - `--duration-fast: 150ms`
  - `--duration-base: 220ms`
  - `--duration-slow: 400ms`
  - `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`
  - **`@media (prefers-reduced-motion: reduce)`:** Zero motion durations and static final states.

---

## 5. Loading System

1. **Split-curtain entrance (`EntranceLoader`):** First visit only. Deep-basalt curtain, `PersonalFitness.id` / `YOUR WELLNESS`, breathing bronze hairline, `00 — 100%` counter, about one second, then a split reveal. Skipped for `sessionStorage`, `prefers-reduced-motion`, and crawler user agents. Prerendered HTML stays in the document.
2. **Photo shimmer (`WellnessImage`):** Warm-stone compositor shimmer, reserved width/height, cross-fade into the loaded WebP, no layout shift.
3. **Micro-loading:** Coverage tabs, pack/group toggles, and WhatsApp draft buttons show a short busy state.

---

## 6. Key Components & Interactive Architecture
- `src/components/Layout.tsx` — Sticky header, EN/ID switch, WhatsApp, quote CTA, compact mobile drawer, floating WhatsApp. Reply hours stay in page copy, not in the navigation. No sticky mobile quote bar.
- `src/components/AppIcon.tsx` — Hugeicons Stroke Rounded wrapper. Named imports only. Decorative icons are `aria-hidden`.
- `src/components/BriefBar.tsx` — Above-the-fold city, format, discipline, and headcount, then written quote or WhatsApp draft.
- `src/components/QuoteRequest.tsx` — Written-quote brief. Homepage mode also collects area, headcount, and a two-hour window. Never asks for card details, ID photos, or health data.
- `src/components/ContactCTA.tsx` — Always `/contact#...` in order `city`, `area`, `service`, `programme`, `participants`.
- `src/homepage-luxury.css` — Entrance, shimmer, living hero, brief bar, coverage, pricing, B2B, hover lift.
- `src/components/SmoothScrollEngine.tsx` — Lenis + GSAP ScrollTrigger via `useGSAP()`. Desktop fine-pointer only. Reduced motion exits early.
- `src/components/PictureMotion.tsx` — `clip-path` inset reveals and inner-frame parallax on `[data-picture]`.
- `src/components/HeroAmbientLayer.tsx` + `UnicornScene.tsx` — Warm light-ray / grain overlay and an optional Unicorn Studio slot.

---

## 7. Homepage Conversion Flow (`src/pages/public/Home.tsx`)

Locked SEO: H1 `Personal trainer at your villa or home in Bali and Jakarta`. Intro stays under 35 words and contains no prices.

1. **Living hero:** Existing villa photography with Ken Burns (`scale: 1.0 → 1.11`), scroll parallax, and mouse tilt. No quote-preview card and no photo caption. No `public/hero.mp4` is required.
2. **Quick quote bar:** Bali / Jakarta → Personal pack / Villa group / Retreat and corporate → Discipline → headcount.
3. **Who we are:** Company-managed private fitness and wellness at villas, homes, and hotels. Not a public trainer directory and not a clinical medical service.
4. **Trust:** Coach named on the quote, equipment delivered, written quote before payment, 24-hour rescheduling if supply allows. Bronze seals in `public/assets/`.
5. **Seven disciplines:** Strength, yoga, mat Pilates, mobility, boxing, Zumba, guided meditation. Each session is 60 minutes.
6. **Pricing comparator:** Personal packs of 3, 5, or 10 sessions, plus villa group sessions for 3–5 or 6–10 guests. Figures from `pricing.ts` only.
7. **How we work:** Share brief → space check and written quote → coach arrives with gear.
8. **Coverage:** Bali and Jakarta tabs. In-zone travel included versus timing check. Archipelago assignments stay on request.
9. **Lead coaches:** Viona, Putri, and Indra as monogram cards with credential and language pills.
10. **B2B grid:** Retreats, corporate wellness, travel trade, property managers, yacht and island assignments.
11. **Quote request + final CTA.**

### Offer facts the homepage must keep
- Personal packs start at three sessions. Tier 1 from Rp 1.300.000 / Rp 1.200.000 / Rp 1.100.000 per session. Preserve Tier 2 and Tier 3 from `/pricing`.
- Group sessions: Rp 1.800.000 for 3–5 people, Rp 2.800.000 for 6–10 people, maximum 10 guests.
- WhatsApp `+62 811-3803-488`. Email `hello@personalfitness.id`. Replies 08:00–20:00 Bali time.
- Never ask for card details or ID photos in WhatsApp.

### Icon Standard
Homepage, header, language switch, brief bar, disciplines, packs, coverage, coaches, and CTAs use Hugeicons Stroke Rounded through `AppIcon`. Other public pages may keep their existing icon set until a later migration.

### Motion Engine
- Ken Burns on the hero photograph.
- ScrollTrigger parallax inside overflow-hidden frames.
- Clip-path curtain reveals on discipline, coverage, and B2B photography.
- Hover lift and warm bronze border on pointer devices.
- Reduced motion disables Lenis, Ken Burns, tilt, shimmer animation, and curtain travel.
