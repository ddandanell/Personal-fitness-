# Logo home navigation and mobile pass — 20 December 2026

Layout-only change. All 121 URLs, titles, H1s, EN/ID copy and contact links stay the same. Full-viewport heroes from `860563d` stay in place.

The PersonalFitness.id mark in the sticky header, mobile drawer and footer now always goes to `/` on English pages and `/id` on Indonesian pages. A tap closes the mobile menu, and a second tap on the homepage returns to the top. Header, language, quote and menu controls keep a 44px tap height, with no horizontal overflow at 375×812 or 390×844.

Verification: Chrome measurements and logo clicks at 375×812, 390×844 and 1440×900 on the Vite app and the production preview; `npm run build`; `npm run check:release`. `npm run lint` still reports the same 7 pre-existing ESLint errors on `main` in files this change does not touch.
