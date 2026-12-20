# Full-screen heroes — 20 December 2026

Layout-only change. All 121 URLs, titles, H1s, EN/ID copy and contact links stay the same.

Every public hero now fills the viewport under the sticky header (`100svh` / `100dvh` minus header and safe-area). Templates covered: `.sales-hero` (home, `/id`, `/pricing`, travel), `.sol-hero` (group sessions, solutions, Indonesian money pages), `.page-intro` (programmes, services, locations, about, contact, resources, legal), `.partner-hero` if that template is rendered, and `.not-found`.

Assigned page images that previously sat under the intro now render inside the hero so the first screen still shows the photo, caption, headline and CTAs. Mobile type, image height and the homepage facts row were tightened so 375×812 and 390×844 keep the full hero in view.

Verification: local Chrome measurements at 375×812, 390×844 and 1440×900 across representative EN/ID routes; `npm run check:release`.
