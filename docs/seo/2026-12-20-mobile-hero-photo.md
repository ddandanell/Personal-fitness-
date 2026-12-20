# Mobile hero photo — 20 December 2026

On screens below 768px the hero photo was capped at 140px tall, so the session was hard to see. The photo now fills a 58svh area, edge to edge, and the headline, copy, and actions sit on the panel below it. Breadcrumbs stay above the photo. A few wide session photos use a horizontal crop so both faces stay in frame. Hero text, headings, URLs, and metadata are unchanged. Layouts from 768px up are unchanged.

`origin/main` was already included (`860563d`). `npm run check:release` passed. At 360, 375, 390, 414, 768, and 1440 there was no horizontal overflow, the menu button stayed visible, and the accordion still opened one group at a time.

Mobile Lighthouse performance, before then after: home 81 / 83, personal training 85 / 86, Canggu 90 / 90, solutions 87 / 84, Indonesian home 88 / 87.

PR #11 is not merged. This change was not deployed.
