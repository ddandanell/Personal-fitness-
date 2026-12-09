# Blueprint, operating prompt and page matrix: action checklist (9 Dec 2026)

Inputs: SEO/CRO blueprint, Grok operating prompt and the 110-row page optimisation matrix that the owner sent on 9 Dec 2026.
Rules applied: the owner's decisions override the files (no prices or Rp amounts, no single-session option or wording, no commission wording, no guest travel fees, Jakarta pages stay, the keyword lock stays, short hero, villa management only in the footer, no fabricated proof, no merges or deletions in this pass).

Status key: **DONE** = shipped in this release · **TRUE** = already true on the live site · **OWNER** = blocked on owner input or evidence · **CONFLICT** = conflicts with an owner decision, not done · **DEFERRED** = safe in principle but not done in this pass.

## Shipped in this release

| # | Source | Action | Status | Change |
|---|---|---|---|---|
| 1 | Blueprint 4.5, 10.2 #1; matrix /contact, / | Quote form must not preselect a multi-session pack; add "Not sure" | DONE | Package select now defaults to "Not sure, please recommend an option". Options stay 3, 5 and 10 sessions. A `?programme=pack-N` prefill still works. No single-session option. |
| 2 | Blueprint 4.7 #1 | Responsive hero preload, not the full 1440px file | DONE | The prerender no longer adds a second, full-size `<link rel=preload>`. It moves React's responsive `imageSrcSet` preload into `<head>`, or builds one from the img's srcset and sizes. |
| 3 | Blueprint 9; matrix /resources/harga-personal-trainer-ke-rumah-jakarta | Indonesian article hreflang en-ID → id-ID | DONE | Pages with `lang="id"` now emit `hreflang="id-ID"`. There's no reciprocal English pair, because no real equivalent exists. |
| 4 | Blueprint 8.2; matrix what-your-quote-contains | Links to /resources/what-your-quote-contains from pricing, how-it-works, contact | DONE | One descriptive link on each of the three pages |
| 5 | Blueprint 4.5, 7.1; matrix / | Mobile homepage: shorter service catalogue, specific CTA, trust line | DONE | 3 core services shown first; the other 5 sit in a "View the other 5 services" disclosure that stays in the HTML. One photo caption instead of eight. Hero CTA is now "Get my written quote". Third hero button removed. Trust line: "Written quote before you pay · access checked first · no card details in WhatsApp". H1 and intro unchanged (short hero kept). |
| 6 | Blueprint 4.2; matrix /pricing | Resolve pricing intent honestly | DONE (within keyword lock) | Title: "Personal Trainer Prices Bali & Jakarta: How Quotes Work". The meta says packages of 3, 5 or 10 are quoted in writing and there's no public price list. Locked H1 and primary keyword unchanged. Logged in changelog.json, evaluate 2027-01-06. |
| 7 | Matrix /team | Replace the generic "Team" title | DONE | "PersonalFitness.id Team: How Coaches Are Matched". The meta now has the locked keyword and is 144 chars. Logged, evaluate 2027-01-06. |
| 8 | Owner rule (no guest travel fees) + blueprint 4.1 consistency | Remove guest-travel-fee mentions | DONE | Every "no guest travel fee / travel charge / travel line" sentence on public pages now says only that travel is included: the Ubud, Uluwatu, 2/3/4-week, Bali price, Jakarta price, private yoga price and Indonesian Jakarta price guides, the Ubud/Sanur/Uluwatu area editorial, the service-areas planning block and one queued guide |
| 9 | Blueprint 4.1; matrix /llms.txt | llms.txt in line with the public offer | DONE | Says packages are 3, 5 or 10 sessions quoted individually. Duplicate travel sentence removed. |
| 10 | Matrix partner PDF; blueprint 7.11 | X-Robots-Tag noindex on the partner PDF | DONE | vercel.json route header for /partners/villa-wellness-menu.pdf. The HTML partner page stays indexable. |
| 11 | Blueprint 4.1 | "See session prices" button on how-it-works implied a price list | DONE | Renamed "Packages and quotes" |

## Already true on the live site

- One canonical per URL; HTTP, non-www and trailing-slash variants redirect; a real 404 exists. Quote parameter URLs canonicalise to /contact. City, area and service prefill and the WhatsApp draft keep working.
- One H1 per page, plus unique titles and descriptions (check:keywords and verify:seo pass).
- No public prices or Rp amounts (owner decision 6 Dec). Packages are 3, 5 and 10 sessions across pricing, programmes, the form and llms.txt. No 6/9/12 programmes anywhere.
- No commission or single-session wording on public pages (check:policy).
- /partners/menu and /villademo are noindex; /villademo is disallowed in robots.txt.
- The sitemap holds only canonical indexable 200 URLs (check:urls, 106 URLs).
- `whatsapp_click` and `quote_request_used` events are in place.
- The lead coaches section (Viona, Putri, Indra) is already live.
- 2/3/4-week wording describes stay length and maps to the 3, 5 and 10 packs; it isn't a second package taxonomy.

## Blocked on owner input or evidence

- **Commercial source of truth record** (blueprint 4.1, 16 #2): an approved record covering services, areas, travel, packages, validity and cancellation, with an owner and effective dates. Copy is consistent today, but no signed-off record exists.
- **Real proof** (blueprint 4.6; matrix /team, service, city-service and area pages): consented real photos, verified credentials, sourced reviews and a redacted example quote. Nothing invented; placeholder captions stay until real assets exist.
- **Unique local evidence on the 10 city-service and 28 area pages** (blueprint 4.4, 7.4, 7.5): real access notes, local FAQs from enquiries and original photos. Needs operational input.
- **Service-city-zone gates** (two-deep supply, routes, economics) for every area page: needs owner data. No area page was noindexed.
- **Measurement**: GA4/CRM outcomes (qualified, quote sent, accepted, completed) and a 28-day baseline. Needs access and a non-sensitive CRM export.
- **Merge reviews** (train-in-a-bali-villa vs can-i-get-a-personal-trainer; jakarta-apartment-session vs first Jakarta session; Pilates-without-reformer vs mat Pilates at home; couples yoga vs Bali groups; programmes-versus-drop-in vs 2/3/4 weeks): need GSC and backlink evidence. No merges in this pass.
- **Quote form extras**: language and source/release ID fields need a privacy review first. The preferred window field already exists.
- **Persistent mobile quote CTA**: needs a usability test plan; not shipped untested.
- **Partner outreach, review requests, local profiles**: human owners required. No contact made.
- **Editorial author/reviewer identities**: need named, approved people.
- **Free-trial article** (free-introduction-vs-paid-first-session): keep or rewrite depending on query evidence.

## Needs an owner decision (indexation holds)

The files say to noindex boxing fitness and guided meditation and their support guides. Both are currently offered services (the owner policy of 18 Nov says all eight listed services are bookable), so they were **not** noindexed:
- https://www.personalfitness.id/boxing-fitness
- https://www.personalfitness.id/guided-meditation
- https://www.personalfitness.id/bali/boxing-fitness
- https://www.personalfitness.id/bali/guided-meditation
- https://www.personalfitness.id/jakarta/boxing-fitness
- https://www.personalfitness.id/jakarta/guided-meditation
- https://www.personalfitness.id/resources/private-boxing-fitness-at-home-what-pad-only-means
- https://www.personalfitness.id/resources/guided-meditation-at-home-what-the-hour-is-and-is-not

Area pages ("index only after supply/route/economics gates pass", 28 URLs): no change. Jakarta pages stay indexed.
Swimming, physiotherapy and nutrition are already held (not in the public offer).
The queued guide `src/data/blog/queue/single-session-deposit-or-full-upfront-pack-payment.md` has single-session in its slug and topic. It isn't published, and it needs an owner decision before the queue resumes.

## Conflicts with owner decisions (not done)

| Item | Source | Rule it conflicts with |
|---|---|---|
| Default the quote form to "Single session"; offer a single-session choice on /programmes; "single session vs programme" comparisons | Blueprint 4.5, 7.6, 10.2 #1, 16 #7; operating prompt (Conversion Designer); matrix /contact, /programmes | Owner removed the Single Session option and wording on 8 Dec |
| Publish an approved rate card, "from" prices, programme arithmetic with amounts, "See 60-minute rates" CTA; "update approved rates" in price guides | Blueprint 4.2, 4.5, 7.4, 7.6; matrix /pricing and price guides | No prices or Rp amounts anywhere (6 Dec) |
| In-zone/outer-zone travel supplements on pages | Blueprint 4.1, 4.2 | Never mention guest travel fees |
| Swap locked primaries to the matrix keywords (e.g. /pricing → "personal trainer prices Bali Jakarta", /bali → "personal trainer Bali") | Matrix primary_keyword column | Keyword lock; only title/meta improvements that keep the locked keyword were made |
| Hold all deploys until a source of truth and release owner are confirmed; human approval per release | Operating prompt "First task", Friday release | Owner instruction: push validated changes straight to main and Vercel |
| Create bounded Grok agents, weekly routines, outreach | Operating prompt, blueprint 15 | No new routines, agents or contacting anyone in this pass |
| Pause new articles | Blueprint 16 #1 | Owner asked for today's article; the blog routine stays paused, no change |

## Deferred technical items

- **Main JS bundle (about 1.18 MB raw)**: route-splitting with React.lazy would break the current renderToString prerender and hydration of the 132 static pages. It needs an SSR-aware split, which is a separate, tested change.
- **AVIF candidates**: WebP at 640 and 1440 already exist; AVIF would need a new image pipeline.
- **Google tag cost**: GTM is the only tag loader; changing consent and measurement needs GTM access.
- **Lighthouse three-run comparison**: not run in this pass (no browser). Validate with field CWV in Search Console.
