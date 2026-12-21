# Desktop nav, contrast, contact form, heroes and language toggle — 21 December 2026

Desktop navigation now uses the same five groups as the mobile drawer: Book, Solutions, Sessions, Plan & Info and Locations, with Indonesian equivalents on `/id`. Hover, click and keyboard open a dropdown of the same catalog links. The mobile drawer from PR #17 stays: one sticky header logo, compact accordion, no duplicate drawer logo.

The homepage Coverage paragraph was inheriting the dark-hero cream colour `#e4e0d8` on the light `#faf8f4` surface. Light-section lead copy now uses charcoal `#3a3f3b`. Dark heroes keep the light overlay text.

The contact and quote forms now ask for a name, WhatsApp or email, a place pill and an optional session pill plus a short note. `/contact` and the new `/id/kontak` page both use that form. Public heroes, including Contact, FAQ, legal pages, 404 and 410, render a full-bleed photo with the dark overlay.

The header language control is a compact `EN` / `ID` corner toggle. First visit shows a small picker stored in `localStorage`.

Search Console and GA4 were not used.
