# Third-party notices

Design patterns in this branch were adapted from publicly documented, commercially usable sources. Runtime packages already in the repo stay as they were, except where noted.

## Self-hosted fonts

The site serves the Latin variable fonts [Plus Jakarta Sans](https://www.npmjs.com/package/@fontsource-variable/plus-jakarta-sans) and [Cormorant Garamond](https://www.npmjs.com/package/@fontsource-variable/cormorant-garamond) from Fontsource 5.3.1. Both use the SIL Open Font License 1.1. The original copyright and licence files are in `public/assets/fonts/`.

## Lucide

- Source: https://github.com/lucide-icons/lucide
- Licence: ISC (Feather-derived icons also MIT)
- Use: existing icon set; stroke and size aligned site-wide

## Magic UI — Blur Fade (adapted)

- Source: https://github.com/magicuidesign/magicui
- Component: https://magicui.design/docs/components/blur-fade
- Licence: MIT
- Use: fade + rise on section entry. Reimplemented in CSS without the Motion runtime and without blur, so animation stays on transform/opacity.

## shadcn/ui — Card

- Source: https://github.com/shadcn-ui/ui
- Docs: https://ui.shadcn.com/docs/components/card
- Licence: MIT
- Use: hairline card border, inset highlight, consistent radius. No shadcn runtime added.

## Origin UI / coss ui

- Source: https://github.com/cosscom/ui (formerly Origin UI)
- Catalogue: https://coss.com/origin
- Licence: MIT for the component catalogues
- Use: 44px control sizing and quiet button/input treatment. No Origin runtime added.

## Radix Primitives

- Source: https://github.com/radix-ui/primitives
- Licence: MIT
- Use: accessibility patterns only (focus trap, Escape, labelled icon buttons). Package not added; existing menu markup kept.

## Motion

- Source: https://github.com/motiondivision/motion
- Licence: MIT
- Use: not added as a dependency. Timing and easing follow the same transform/opacity discipline.

## Aceternity UI

- Source: https://ui.aceternity.com
- Licence: Aceternity License (commercial end products allowed; no redistribution of the components)
- Use: visual reference only for restrained glass on the sticky header and CTA. No Aceternity source copied.

## Aman.com (visual reference)

- Source: https://www.aman.com
- Use: photography-first hero, quiet chrome, generous section pauses. No Aman code or assets copied.
