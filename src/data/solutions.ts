import { SITE_ORIGIN } from '@/data/company'

export type SolutionSlug = 'general' | 'retreats' | 'corporate' | 'travel-agencies' | 'remote-indonesia' | 'property-managers'

export type SolutionPhoto = {
  src: string
  alt: string
  width: number
  height: number
}

export type SolutionPillar = {
  slug: Exclude<SolutionSlug, 'general'>
  path: string
  tag: string
  title: string
  summary: string
  deliverables: string[]
  ctaLabel: string
  featured?: boolean
}

export type SolutionCardItem = {
  tag?: string
  title: string
  body: string
  bullets?: string[]
  featured?: boolean
}

export type SolutionStep = {
  number: string
  title: string
  body: string
}

export type SolutionFaq = readonly [string, string]

export const SOLUTION_PHOTOS: Record<SolutionSlug, SolutionPhoto> = {
  general: {
    src: '/images/editorial/villa-wellness-revenue-guest-training-pavilion.webp',
    alt: 'Open-air Bali training pavilion prepared with mats and portable strength equipment for a private group session',
    width: 1440,
    height: 1080,
  },
  retreats: {
    src: '/images/editorial/private-wellness-villa-estate-buyout-2.webp',
    alt: 'Private villa estate terrace in Bali arranged for a multi-day retreat fitness and movement programme',
    width: 1440,
    height: 960,
  },
  corporate: {
    src: '/images/editorial/hotel-gym-personal-training-bali.webp',
    alt: 'Structured strength and conditioning space prepared for a recurring corporate team training session',
    width: 1440,
    height: 1080,
  },
  'travel-agencies': {
    src: '/images/editorial/travel-training-couples-and-groups-2.webp',
    alt: 'Private instructor guiding a small family and guest group on a shaded terrace during a Bali villa stay',
    width: 1440,
    height: 960,
  },
  'remote-indonesia': {
    src: '/images/editorial/raja-ampat-remote-wellness-logistics-2.webp',
    alt: 'Portable training kit and coaching setup prepared for a remote island and yacht assignment in Indonesia',
    width: 1440,
    height: 960,
  },
  'property-managers': {
    src: '/images/editorial/villa-yoga-instructor-ubud-pavilion.webp',
    alt: 'Indonesian yoga instructor guiding a guest through a seated stretch in an open villa pavilion above Ubud rice terraces',
    width: 1440,
    height: 1080,
  },
}

export function solutionBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: SITE_ORIGIN + item.path,
    })),
  }
}

export function solutionServiceJsonLd(opts: {
  name: string
  description: string
  path: string
  serviceType: string
  areaServed: string[]
  photo: SolutionPhoto
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': SITE_ORIGIN + opts.path + '#service',
    name: opts.name,
    description: opts.description,
    url: SITE_ORIGIN + opts.path,
    image: SITE_ORIGIN + opts.photo.src,
    serviceType: opts.serviceType,
    provider: {
      '@id': SITE_ORIGIN + '/#business',
      '@type': 'Organization',
      name: 'PersonalFitness.id',
      url: SITE_ORIGIN,
    },
    areaServed: opts.areaServed.map((name) => ({
      '@type': 'AdministrativeArea',
      name,
    })),
  }
}

/* -------------------------------------------------------------------------- */
/*  SOLUTIONS HUB (/solutions)                                                */
/* -------------------------------------------------------------------------- */

export const HUB_PILLARS: SolutionPillar[] = [
  {
    slug: 'corporate',
    path: '/solutions/corporate',
    tag: 'HR, People Ops & Founders',
    title: 'Corporate Wellness & Company Training',
    summary:
      'Structured weekly staff fitness integrated into company health policy in Bali and Jakarta, with every logistical detail managed for you.',
    deliverables: [
      '1x or 2x/week recurring schedules or custom company cadences',
      'Consistent lead coach with screened backup cover and portable gear brought on site',
      'Inclusive mixed-level scaling with consolidated monthly invoicing',
    ],
    ctaLabel: 'Explore Corporate Wellness',
  },
  {
    slug: 'retreats',
    path: '/solutions/retreats',
    tag: 'Retreat Hosts & Venues',
    title: 'Retreat Training Teams & Equipment',
    summary:
      'Turnkey coaching rosters, commercial-grade portable equipment supply, and on-site wellness coordination for retreats across Bali and Indonesia.',
    deliverables: [
      'Multi-disciplinary roster across strength, yoga, Pilates, mobility, and recovery',
      'Full portable equipment load-in, daily setup, and post-retreat pack-down',
      'Dedicated on-site coordinator managing run-of-show and backup cover',
    ],
    ctaLabel: 'Explore Retreat Solutions',
    featured: true,
  },
  {
    slug: 'property-managers',
    path: '/solutions/property-managers',
    tag: 'Property Managers & Villa Companies',
    title: 'Guest Sessions for Property Managers',
    summary:
      'You recommend us to your guests. We deliver group sessions and personal training packs at your properties, with a monthly statement for you.',
    deliverables: [
      'An extra service for your guests at no work for your team',
      'Group sessions for up to 10 guests and 3, 5 or 10-session personal packs',
      'Monthly statement and payment to you',
    ],
    ctaLabel: 'Explore Property Manager Partnership',
  },
  {
    slug: 'travel-agencies',
    path: '/solutions/travel-agencies',
    tag: 'Travel Agencies, DMCs & Concierges',
    title: 'Travel Agency & Group Packages',
    summary:
      'One wellness partner for agencies, DMCs and concierges, with our own instructors delivering sessions across guest itineraries.',
    deliverables: [
      'Custom package proposals for families, private groups, and incentive trips',
      'Seamless continuity across single-villa stays or multi-stop itineraries',
      'Pre-checked venue suitability, rapid WhatsApp desk, and agency-friendly billing',
    ],
    ctaLabel: 'Explore Agency Partnerships',
  },
  {
    slug: 'remote-indonesia',
    path: '/solutions/remote-indonesia',
    tag: 'Yachts, Islands & Remote Estates',
    title: 'Remote Indonesia Assignments',
    summary:
      'Our experienced, English-speaking instructors travel anywhere across the Indonesian archipelago for short- or long-term assignments.',
    deliverables: [
      'Short charters (3–14 days), seasonal residencies (1–3 months), or embedded placements',
      'Built for phinisi yachts, private islands, remote resorts, and project sites',
      'Travel logistics, portable equipment kits, and discretion protocols coordinated end to end',
    ],
    ctaLabel: 'Explore Remote Assignments',
  },
]

export const HUB_STANDARDS: SolutionCardItem[] = [
  {
    tag: '01 · Coaching Roster',
    title: 'Multi-disciplinary, screened professionals',
    body: 'Certified, English-speaking instructors across strength, conditioning, yoga, mat Pilates, mobility, boxing, and guided recovery — named in writing before confirmation.',
  },
  {
    tag: '02 · Equipment & Logistics',
    title: 'Gear delivered, spaces verified',
    body: 'We assess terraces, pavilions, offices, and yacht decks in advance, then supply and transport the portable equipment suited to the venue and headcount.',
  },
  {
    tag: '03 · Account Coordination',
    title: 'One coordinator, consolidated invoicing',
    body: 'A single operational contact handles scheduling, coach briefings, itinerary shifts, and backup cover, paired with clear consolidated billing.',
  },
  {
    tag: '04 · Written Scope',
    title: 'Clear written proposals before commitment',
    body: 'Every engagement begins with a detailed written proposal outlining deliverables, schedule, equipment, inclusions, exclusions, and cancellation terms.',
  },
]

/* -------------------------------------------------------------------------- */
/*  RETREATS (/solutions/retreats)                                            */
/* -------------------------------------------------------------------------- */

export const RETREAT_SUPPLY: SolutionCardItem[] = [
  {
    tag: 'Coaching Team',
    title: 'Multi-disciplinary retreat roster',
    body: 'Assemble the exact blend of disciplines your curriculum calls for without sourcing individual freelancers.',
    bullets: [
      'Strength, functional conditioning, and HIIT sessions',
      'Vinyasa, Hatha, Yin, and restorative yoga',
      'Mat Pilates, mobility coaching, and pad-only boxing',
      'Guided breathwork, meditation, and assisted recovery',
    ],
    featured: true,
  },
  {
    tag: 'Equipment Supply',
    title: 'Commercial-grade portable gear & setup',
    body: 'We transport, stage, sanitize, and pack down all training hardware required for your retreat group size.',
    bullets: [
      'Kettlebells, adjustable dumbbells, and slam balls',
      'High-density mats, yoga blocks, straps, and bolsters',
      'Resistance bands, suspension straps, and boxing mitts',
      'Foam rollers, mobility tools, and recovery accessories',
    ],
  },
  {
    tag: 'On-Site Operations',
    title: 'Dedicated lead coordinator & backup cover',
    body: 'Your retreat host stays focused on guests while our coordinator runs daily transitions and contingency plans.',
    bullets: [
      'Pre-retreat venue walk-through and floor assessment',
      'Daily run-of-show timing and wet-weather space switches',
      'Pre-assigned backup instructors on standby',
      'White-label or co-branded coach presentation',
    ],
  },
]

export const RETREAT_FORMATS: SolutionCardItem[] = [
  {
    tag: 'Fitness-Forward',
    title: 'Performance & Training Retreats',
    body: 'Structured twice-daily training blocks pairing progressive strength and conditioning with targeted mobility and recovery sessions.',
  },
  {
    tag: 'Leadership',
    title: 'Executive & Founder Offsites',
    body: 'Morning movement, breathwork, and high-energy group sessions woven cleanly around strategy workshops and boardroom agendas.',
  },
  {
    tag: 'Active Travel',
    title: 'Surf, Dive & Adventure Camps',
    body: 'Sport-specific pre-surf warm-ups, shoulder and hip mobility, core conditioning, and sunset restorative recovery.',
  },
  {
    tag: 'Private Groups',
    title: 'Luxury Villa Estate Buyouts',
    body: 'Bespoke 3- to 14-day wellness calendars tailored for milestone celebrations, family gatherings, and private host groups.',
  },
]

export const RETREAT_STEPS: SolutionStep[] = [
  {
    number: '01',
    title: 'Program brief & venue audit',
    body: 'Share your dates, venue location, expected headcount, and daily rhythm. We review indoor and outdoor training zones and wet-weather options.',
  },
  {
    number: '02',
    title: 'Roster, gear manifest & proposal',
    body: 'Receive one written proposal naming the proposed coaching disciplines, full equipment manifest, schedule, and total package fee.',
  },
  {
    number: '03',
    title: 'Pre-retreat load-in & daily execution',
    body: 'Our team delivers and stages equipment before guest arrival, then manages daily coaching transitions, sanitization, and timing on site.',
  },
  {
    number: '04',
    title: 'Post-retreat pack-down & wrap',
    body: 'Equipment is cleared cleanly after the final session, leaving the villa or resort grounds exactly as found.',
  },
]

export const RETREAT_FAQS: SolutionFaq[] = [
  [
    'What group sizes can you coach and equip for a retreat?',
    'We support intimate villa retreats of 6–12 guests as well as larger resort buyouts of 30–60+ participants. Coach-to-guest ratios and equipment counts are scaled in the written proposal so every guest receives attentive form coaching.',
  ],
  [
    'Do we need an on-site gym at our retreat venue?',
    'No. Most retreats we support take place at private estates, shalas, or boutique resorts without dedicated gyms. We inspect your shaded terraces, lawns, or indoor halls in advance and supply portable commercial-grade equipment matched to the surface.',
  ],
  [
    'How far in advance should retreat hosts request a proposal?',
    'For multi-day retreats with equipment delivery, we recommend reaching out 4 to 12 weeks ahead of arrival. Shorter lead times in Bali can often be accommodated depending on dates and discipline mix.',
  ],
  [
    'Can your coaches operate under our retreat brand?',
    'Yes. Our instructors can present in neutral athletic attire or your retreat apparel, following your guest communication guidelines while maintaining PersonalFitness.id operational standards behind the scenes.',
  ],
  [
    'How is pricing structured for turnkey retreat teams?',
    'Every retreat is quoted as a custom package in writing before commitment. The proposal itemizes coaching hours, equipment supply and transport, venue load-in, coordinator support, and clear change and cancellation terms.',
  ],
]

/* -------------------------------------------------------------------------- */
/*  CORPORATE WELLNESS (/solutions/corporate)                                 */
/* -------------------------------------------------------------------------- */

export const CORPORATE_CADENCES: SolutionCardItem[] = [
  {
    tag: 'Most Requested',
    title: 'Ongoing Weekly Company Sessions',
    body: '1x or 2x/week recurring group training held at your office, rooftop, courtyard, or nearby partner venue — built directly into your company wellness policy.',
    featured: true,
  },
  {
    tag: 'Leadership',
    title: 'Executive & Leadership Coaching',
    body: 'Private 1-on-1 strength, mobility, or stress-recovery sessions scheduled around senior calendars at the office or home residence.',
  },
  {
    tag: 'Events',
    title: 'Quarterly Wellness Days & Offsites',
    body: 'Half-day or full-day active programming for team summits, company retreats in Bali, and quarterly health initiatives.',
  },
  {
    tag: 'Distributed Teams',
    title: 'Multi-Office & Hybrid Schedules',
    body: 'Coordinated programmes spanning offices in South or Central Jakarta and regional hubs in Bali under one account and one invoice.',
  },
]

export const CORPORATE_LOGISTICS: string[] = [
  'Consistent lead coach assigned to your team, backed by screened substitute cover so sessions never drop.',
  'Portable equipment delivered and cleared after each session — no office gym build-out or storage burden required.',
  'Inclusive programming scaled live for beginners, desk-bound staff, and experienced athletes in the same room.',
  'Consolidated monthly corporate invoicing and optional attendance summaries for HR and People Ops reporting.',
  'Pre-launch office space and safety check covering floor surface, ventilation, and acoustic considerations.',
  'Clear 24-hour rescheduling terms and a single coordinator contact on WhatsApp and email.',
]

export const CORPORATE_SIZES: SolutionCardItem[] = [
  {
    tag: '5 – 15 Staff',
    title: 'Boutique Teams & Studios',
    body: 'High-touch small-group strength, Pilates, or mobility sessions held in a studio meeting room, terrace, or courtyard with a single dedicated coach.',
  },
  {
    tag: '15 – 50 Staff',
    title: 'Growing Offices & Agencies',
    body: 'Structured weekly classes split by discipline or timing window (pre-work, lunch, or post-work) to maximize staff participation without crowding.',
  },
  {
    tag: '50+ Staff',
    title: 'Enterprise & Multi-Group Rotations',
    body: 'Parallel multi-coach rotations, rotating discipline calendars across the month, and dedicated HR coordinator reporting across departments.',
  },
]

export const CORPORATE_STEPS: SolutionStep[] = [
  {
    number: '01',
    title: 'Policy & headcount brief',
    body: 'Share your company size, office location in Bali or Jakarta, target cadence (1x or 2x/week), and employee health policy goals.',
  },
  {
    number: '02',
    title: 'Site check & pilot option',
    body: 'We assess your training space, confirm equipment needs, and can run a structured trial session or 4-week pilot to gauge team engagement.',
  },
  {
    number: '03',
    title: 'Recurring schedule & monthly billing',
    body: 'Lock in your weekly slots, named lead coach, backup protocol, and consolidated monthly corporate invoicing.',
  },
]

export const CORPORATE_FAQS: SolutionFaq[] = [
  [
    'Where can corporate fitness sessions take place if our office has no gym?',
    'We run sessions in cleared boardrooms, open-plan studios, covered terraces, office courtyards, building function rooms, or nearby partner venues in Bali and Jakarta. We confirm floor space and noise boundaries before starting.',
  ],
  [
    'What happens if our regular coach is unwell or unavailable?',
    'Continuity is built into our corporate agreements. A screened backup coach familiar with your group profile steps in automatically so HR never has to chase replacements or cancel on employees.',
  ],
  [
    'Can employees with very different fitness levels train together?',
    'Yes. Our coaches design modular sessions with scaled regressions and progressions so complete beginners and regular lifters train safely side by side without feeling singled out.',
  ],
  [
    'How does corporate billing work?',
    'We provide a written package proposal based on cadence, coach count, and location, followed by consolidated monthly invoicing suitable for company finance and HR health budgets.',
  ],
  [
    'What is the rescheduling policy for weekly sessions?',
    'Sessions can be rescheduled up to 24 hours in advance subject to coach availability. Full programme terms and public holiday adjustments are set out clearly in your written agreement.',
  ],
]

/* -------------------------------------------------------------------------- */
/*  TRAVEL AGENCIES & DMCs (/solutions/travel-agencies)                       */
/* -------------------------------------------------------------------------- */

export const AGENCY_CAPABILITIES: SolutionCardItem[] = [
  {
    tag: 'Package Proposals',
    title: 'Custom group & family package pricing',
    body: 'Quote-based multi-day and multi-session package structures tailored for travel agencies, DMCs, and luxury concierges — written clearly for easy integration into client itineraries.',
    featured: true,
  },
  {
    tag: 'Itinerary Continuity',
    title: 'Single-location or multi-stop coverage',
    body: 'Keep your guests training seamlessly across one villa stay or a multi-stop route — for example, Ubud to Seminyak, Uluwatu, and onward to Lombok or remote islands.',
  },
  {
    tag: 'Scalable Capacity',
    title: 'Private families to large incentive groups',
    body: 'Scale effortlessly from a multi-generational family of four in a private villa to a 40-guest corporate incentive group requiring parallel morning wellness tracks.',
  },
]

export const AGENCY_SERVICES: string[] = [
  'In-villa private strength training and functional conditioning',
  'Private yoga (Vinyasa, Hatha, Yin, restorative) for individuals, couples, or villa groups',
  'Mat Pilates and core conditioning with portable props supplied',
  'Mobility coaching, assisted stretching, and post-flight recovery',
  'Pad-only boxing fitness for one-on-one high-output sessions',
  'Guided meditation and breathwork sessions',
  'Dedicated touring trainer accompanying multi-stop itineraries on request',
]

export const AGENCY_SCENARIOS: SolutionCardItem[] = [
  {
    tag: 'Family Stay · 7 Days',
    title: 'Multi-generational villa week',
    body: 'Morning strength for parents, gentle mobility and yoga for grandparents, and an energetic family movement session — all timed around driver pickups and excursions.',
  },
  {
    tag: 'Multi-Stop · 10–14 Days',
    title: 'Ubud -> Seminyak -> Uluwatu -> Lombok',
    body: 'One coordinated itinerary sheet across four properties. Either our local instructors at each stop or one accompanying trainer travelling with the party.',
  },
  {
    tag: 'Incentive Group · 20–50 Guests',
    title: 'Luxury incentive morning wellness',
    body: 'Parallel sunrise yoga, strength circuits, and recovery stations staged at a resort lawn or beachfront pavilion before conference or leisure departures.',
  },
]

export const AGENCY_WHY: string[] = [
  'Dedicated trade coordinator with prompt WhatsApp turnaround between 08:00 and 20:00 Bali time.',
  'Pre-checked villa, resort, and venue suitability so guests never face awkward setup delays.',
  'White-label or co-branded guest presentation aligned with your agency hospitality standard.',
  'Instructors named on the written quote before confirmation — zero last-minute guesswork.',
  'Agency-friendly consolidated invoicing per itinerary or monthly trade account.',
]

export const AGENCY_FAQS: SolutionFaq[] = [
  [
    'How do travel agencies and DMCs receive package pricing?',
    'Share the guest count, locations, dates, and requested disciplines. We return a tailored written trade proposal with package pricing, inclusions, and itinerary timing — never a public retail rate card.',
  ],
  [
    'Can you handle multi-location itineraries across Bali and neighbouring islands?',
    'Yes. We coordinate seamless handovers between coaches in Canggu, Seminyak, Ubud, Sanur, and Uluwatu, and can deploy travelling staff for Lombok, Sumba, Komodo, and other Indonesian destinations.',
  ],
  [
    'Do you work directly with our concierge team or with the end guest?',
    'Your choice. Most agencies and DMCs prefer us to coordinate logistics exclusively through the trip designer or butler team, with our coaches arriving discreetly under your itinerary schedule.',
  ],
  [
    'What lead time do you need for group or family packages?',
    'For standard Bali villa stays, 48–72 hours is often sufficient. For multi-stop itineraries, peak holiday weeks, or groups above 12 guests, we recommend 2 to 4 weeks notice.',
  ],
  [
    'How are itinerary changes or flight delays handled?',
    'Standard sessions can be rescheduled up to 24 hours ahead subject to availability. Multi-stop and group proposals include explicit weather, flight-delay, and itinerary-change terms in writing.',
  ],
]

/* -------------------------------------------------------------------------- */
/*  REMOTE INDONESIA ASSIGNMENTS (/solutions/remote-indonesia)                   */
/* -------------------------------------------------------------------------- */

export const REMOTE_ENVIRONMENTS: SolutionCardItem[] = [
  {
    tag: 'Maritime & Charters',
    title: 'Phinisi Yachts & Superyacht Charters',
    body: 'Experienced trainers briefed on maritime etiquette, deck space limitations, vessel motion, and operating strictly under the captain’s authority across Komodo, Raja Ampat, Alor, and the Banda Sea.',
    featured: true,
  },
  {
    tag: 'Islands & Resorts',
    title: 'Private Islands & Remote Luxury Resorts',
    body: 'Embedded coaching and wellness coverage for remote eco-resorts and private islands across Sumba, Sumbawa, Lombok, Mentawai, and the Anambas archipelago.',
  },
  {
    tag: 'Private Estates',
    title: 'Remote Villas & Family Compounds',
    body: 'Discreet resident trainers placed at secluded coastal or highland estates for extended family holidays, sabbaticals, and seasonal stays.',
  },
  {
    tag: 'Industry & Projects',
    title: 'Remote Corporate & Project Sites',
    body: 'Structured health, strength, and fatigue-recovery coaching for remote executive teams, film productions, and long-term operational sites across Indonesia.',
  },
]

export const REMOTE_DURATIONS: SolutionCardItem[] = [
  {
    tag: '3 – 14 Days',
    title: 'Short-Term Charters & Island Stays',
    body: 'A dedicated professional travelling with your charter or staying on-island for focused daily guest training, mobility, and recovery.',
  },
  {
    tag: '1 – 3 Months',
    title: 'Seasonal Residencies & Peak Cover',
    body: 'Resident instructors on site for high-season resort programmes, extended estate residencies, or multi-leg yacht itineraries.',
  },
  {
    tag: '3 – 12+ Months',
    title: 'Long-Term Embedded Placements',
    body: 'Full-cycle instructor cover with scheduled rotation, performance continuity, and ongoing remote management from our Bali coordination hub.',
  },
]

export const REMOTE_PROTOCOL: string[] = [
  'Thorough screening for technical certifications, remote adaptability, hospitality etiquette, and fluent English.',
  'Discretion and NDA readiness for high-profile guests, private families, and ultra-luxury vessels.',
  'Portable equipment kits curated to weight and luggage limits (suspension systems, bands, travel mats, mobility tools, or freighted free weights).',
  'Domestic flight, speedboat transfer, accommodation, meal, and working-hour boundaries agreed clearly in writing before travel.',
  'Continuous coordinator support from Bali for itinerary shifts, weather delays, or rotation planning.',
]

export const REMOTE_STEPS: SolutionStep[] = [
  {
    number: '01',
    title: 'Assignment brief & feasibility review',
    body: 'Share destination or embarkation port, dates, guest or crew profile, available spaces, and staff accommodation details.',
  },
  {
    number: '02',
    title: 'Curated profile shortlist & written proposal',
    body: 'We choose from our own qualified instructors for the terrain and disciplines required, presenting one written proposal covering fees, travel, kit, and terms.',
  },
  {
    number: '03',
    title: 'Confirmed travel & ongoing support',
    body: 'Your assigned professional arrives briefed and equipped, backed by our Bali coordinator throughout the deployment.',
  },
]

export const REMOTE_FAQS: SolutionFaq[] = [
  [
    'Which regions of Indonesia can your instructors travel to?',
    'We plan assignments nationwide — including Komodo and Flores, Raja Ampat, Sumba, Sumbawa, Lombok, Mentawai, Java, Kalimantan, Sulawesi, and private islands subject to transport feasibility.',
  ],
  [
    'Who arranges flights, transfers, and accommodation for travelling instructors?',
    'Travel, transfers, private staff accommodation, and meals are scoped explicitly in the written proposal. They can either be arranged directly by the vessel/property or coordinated and itemized by PersonalFitness.id.',
  ],
  [
    'Can a travelling trainer work on a yacht without an onboard gym?',
    'Yes. We design deck, salon, and shore-based programmes using compact travel kits (bands, suspension trainers, mats, and bodyweight progressions), always following the captain’s approved spaces and timings.',
  ],
  [
    'Are travelling instructors available 24/7 while on site?',
    'No. Every remote placement specifies clear daily session windows, working hours, and rest periods in the written proposal so coaching quality remains high throughout the trip or residency.',
  ],
  [
    'Can you provide rotation cover for multi-month placements?',
    'Yes. For 3- to 12-month resort, estate, or project placements, we build planned rotation handovers and continuity notes into the written agreement.',
  ],
]
