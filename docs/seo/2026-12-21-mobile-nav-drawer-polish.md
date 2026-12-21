# Mobile navigation drawer polish — 21 December 2026

Layout-only change. URLs, titles, H1s, EN/ID copy and contact links stay the same.

The opened mobile drawer no longer repeats the PersonalFitness.id logo. The sticky header logo stays visible and clickable while the drawer is open, returns to `/` on English pages and `/id` on Indonesian pages, and closes the drawer. Drawer CTA buttons, accordion headers, sub-links and the language switcher use tighter padding, type and heights so the menu stays compact on 375×812 and 390×844 without horizontal overflow. Single-open accordion behaviour and desktop navigation are unchanged.

`npm run build` and `npm run check:release` passed. At 375×812 and 390×844 the opened drawer shows one logo in the sticky header, no horizontal overflow, and the header logo still returns to `/` or `/id` and closes the menu. Desktop navigation is unchanged. `npm run lint` still reports the same pre-existing ESLint findings already present on `main`.
