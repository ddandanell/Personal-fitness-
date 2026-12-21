# Merge full-viewport heroes into the design upgrade — 20 December 2026

`origin/main` moved to `860563d` (PR #12). Merged that commit into `design/upgrade-all-pages` with a merge commit. Git merged `Primitives.tsx`, `CityPages.tsx`, `MorePages.tsx`, and `index.css` without conflict markers.

The automatic merge put the illustration caption back into `PageIntro`, because PR #12 added that caption while this branch had already removed `PHOTO_CAPTION`. The caption and the missing constants were removed again. The page-intro hero image from PR #12 stays, with the same alt text and eager loading.

Mobile image-first stacking stays. Hero image height stays with the PR #12 viewport rules so the hero still fills the screen under the header. No sticky bar. The EN | ID switch stays in the mobile menu. Copy, URLs, and meta are unchanged.

`npm run check:release` passed. At 375px and 1440px, checked heroes fill the remaining viewport, no horizontal overflow, the menu button stays on screen, no sticky bar, and no illustration caption. PR #11 is not merged. This merge was not deployed.
