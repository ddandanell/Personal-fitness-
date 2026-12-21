import { areas, services, type City } from './catalog'
import { blogPosts } from './blog'
import { resources } from './content'
import { CITY_SERVICE_RELEASED, CORE_SERVICE_SLUGS, HELD_SERVICE_SLUGS, INDEXABLE_CITY_SERVICES, isIndexableServiceSlug, isNoindexPath } from './publicOffer'
import editorial from './location-editorial.json'
import { seoOverride } from './seoOverrides'
import keywordMap from './seo/keyword-map.json' with { type: 'json' }
import { getRedirectTarget, isIndexablePath, whereIndexable } from './seo/governance'

export type SeoLink = { to: string; label: string }
export type SeoRecord = {
  path: string
  primaryKeyword: string
  title: string
  description: string
  group: 'page' | 'post'
  lastmod: string
  related: SeoLink[]
  crumbs: SeoLink[]
}

const TODAY = '2026-11-14'

function cityServiceDescription(slug: string, city: City) {
  const place = city === 'Bali' ? 'villa or home' : 'home or apartment'
  if (slug === 'personal-training') return `Personal trainer at your ${place} in ${city} for 60 minutes in published clusters. Written quote before payment.`
  if (slug === 'private-yoga') return `Private yoga at your ${place} in ${city}, for one or two people. Written quote before payment.`
  if (slug === 'mat-pilates') return `Private mat Pilates at your ${place} in ${city}. No reformer. Written quote before payment.`
  if (slug === 'boxing-fitness') return `Pad-only boxing fitness at your ${place} in ${city}. One guest, with a space check before the written quote.`
  if (slug === 'guided-meditation') return `Private guided meditation at your ${place} in ${city} for one or two people. A calm, guided hour.`
  return `Private ${slug.replace(/-/g, ' ')} at your ${place} in ${city}. Written quote before payment.`
}
/** Hand-picked supporting guides linked from a money page, with the locked anchor text. */
const FEATURED_GUIDES: Record<string, SeoLink[]> = {
  '/bali/personal-training': [{ to: '/resources/can-i-get-a-personal-trainer-to-my-villa-bali', label: 'Can I get a trainer to my villa?' }],
}
const SPECIALISMS = new Set(['nutrition-consultation', 'physiotherapy', 'occupational-therapy', 'speech-therapy', 'psychology', 'acupuncture', 'lactation-support', 'birth-and-postpartum-support'])
const HOME: SeoLink = { to: '/', label: 'Home' }
const SERVICES: SeoLink = { to: '/services', label: 'Services' }
const AREAS: SeoLink = { to: '/service-areas', label: 'Service areas' }
const BLOG: SeoLink = { to: '/resources', label: 'Blog' }

const hubs: SeoRecord[] = [
  {
    path: '/',
    primaryKeyword: 'personal trainer at home Bali Jakarta',
    title: 'Personal Trainer at Home in Bali & Jakarta',
    description: 'An instructor at your villa or home in Bali and Jakarta. Private strength training, yoga and Pilates. Written quote before you pay.',
    group: 'page', lastmod: TODAY,
    related: [
      { to: '/personal-training', label: 'Private Strength Training at home' },
      { to: '/private-yoga', label: 'Private yoga at your villa' },
      { to: '/mat-pilates', label: 'Mat Pilates at home' },
      { to: '/mobility-coaching', label: 'Mobility coaching at home' },
      { to: '/services', label: 'All private fitness services' },
      { to: '/programmes', label: '3, 5 and 10 session packs' },
      { to: '/bali', label: 'Private fitness in Bali' },
      { to: '/jakarta', label: 'Home private strength training in Jakarta' },
      { to: '/resources', label: 'Private fitness guides' },
      { to: '/id', label: 'Personal trainer datang ke rumah' },
    ],
    crumbs: [HOME],
  },
  {
    path: '/id',
    primaryKeyword: 'personal trainer datang ke rumah',
    title: 'Personal Trainer Datang ke Rumah di Bali dan Jakarta',
    description: 'Personal trainer datang ke villa atau rumah di Bali dan Jakarta. Kutipan tertulis sebelum bayar.',
    group: 'page', lastmod: '2026-11-16',
    related: [
      { to: '/id/paket-personal', label: 'Paket personal' },
      { to: '/id/sesi-grup', label: 'Sesi grup' },
      { to: '/id/harga', label: 'Harga dan penawaran' },
      { to: '/id/solusi', label: 'Perusahaan dan mitra' },
      { to: '/resources/harga-personal-trainer-ke-rumah-jakarta', label: 'Biaya latihan di Jakarta' },
    ],
    crumbs: [{ to: '/id', label: 'Bahasa Indonesia' }],
  },
  {
    path: '/services',
    primaryKeyword: 'private wellness services at home',
    title: 'Private Fitness Sessions at Home',
    description: 'Private Strength Training, private yoga, mat Pilates, mobility, boxing fitness and guided meditation at your villa or home in Bali and Jakarta, quoted before you pay.',
    group: 'page', lastmod: TODAY,
    related: [
      { to: '/personal-training', label: 'Private Strength Training' },
      { to: '/private-yoga', label: 'Private yoga' },
      { to: '/mat-pilates', label: 'Mat Pilates' },
      { to: '/mobility-coaching', label: 'Mobility coaching' },
      { to: '/zumba-dance-fitness', label: 'Zumba & dance fitness' },
      { to: '/bali', label: 'Private fitness in Bali' },
      { to: '/jakarta', label: 'Home training in Jakarta' },
      { to: '/programmes', label: '3, 5 and 10 session packs' },
      { to: '/pricing', label: 'Packages and quotes' },
    ],
    crumbs: [HOME, SERVICES],
  },
  {
    path: '/bali',
    primaryKeyword: 'personal trainer Bali',
    title: 'Personal Trainer Bali: Villa & Home Sessions',
    description: 'In-villa private strength training in Canggu and Seminyak, plus yoga, Pilates, boxing and meditation. Travel included for Ubud and Sanur.',
    group: 'page', lastmod: TODAY,
    related: [
      { to: '/bali/personal-training', label: 'Private Strength Training in Bali' },
      { to: '/bali/private-yoga', label: 'Private yoga in Bali' },
      { to: '/bali/mat-pilates', label: 'Mat Pilates in Bali' },
      { to: '/bali/canggu', label: 'Personal trainer in Canggu' },
      { to: '/bali/seminyak', label: 'Private yoga & training in Seminyak' },
      { to: '/bali/ubud', label: 'Personal trainer in Ubud' },
      { to: '/bali/sanur', label: 'Personal trainer in Sanur' },
      { to: '/resources/personal-trainer-in-bali-what-a-managed-in-villa-session-includes', label: 'What a Bali villa session includes' },
    ],
    crumbs: [HOME, AREAS, { to: '/bali', label: 'Bali' }],
  },
  {
    path: '/jakarta',
    primaryKeyword: 'home personal training Jakarta',
    title: 'Home Personal Trainer Jakarta | PersonalFitness.id',
    description: 'Home private strength training in South and Central Jakarta. Yoga, Pilates, boxing and meditation at your apartment, with access on the quote.',
    group: 'page', lastmod: TODAY,
    related: [
      { to: '/jakarta/personal-training', label: 'Private Strength Training in Jakarta' },
      { to: '/jakarta/private-yoga', label: 'Private yoga in Jakarta' },
      { to: '/jakarta/mat-pilates', label: 'Mat Pilates in Jakarta' },
      { to: '/jakarta/scbd', label: 'Personal trainer in SCBD' },
      { to: '/jakarta/senopati', label: 'Personal trainer in Senopati' },
      { to: '/jakarta/thamrin', label: 'Personal trainer in Thamrin' },
      { to: '/resources/home-personal-training-in-jakarta-how-to-set-up-your-first-session', label: 'Set up a Jakarta home session' },
      { to: '/bali', label: 'Private fitness in Bali' },
    ],
    crumbs: [HOME, AREAS, { to: '/jakarta', label: 'Jakarta' }],
  },
  {
    path: '/service-areas',
    primaryKeyword: 'private fitness service areas Bali Jakarta',
    title: 'Service Areas in Bali and Jakarta',
    description: 'Travel included in Canggu, Seminyak, Sanur and Ubud. South and Central Jakarta in-zone; North, West and East by request.',
    group: 'page', lastmod: TODAY,
    related: [
      { to: '/bali', label: 'Bali private fitness' },
      { to: '/jakarta', label: 'Jakarta home training' },
      { to: '/bali/personal-training', label: 'Private Strength Training in Bali' },
      { to: '/jakarta/personal-training', label: 'Private Strength Training in Jakarta' },
      { to: '/resources/personal-trainer-in-seminyak-petitenget-villas-and-in-zone-rates', label: 'Personal trainer in Seminyak' },
      { to: '/pricing', label: 'Packages and quotes' },
      { to: '/contact', label: 'Check availability' },
    ],
    crumbs: [HOME, AREAS],
  },
  {
    path: '/pricing',
    primaryKeyword: 'personal trainer Bali prices',
    title: 'Personal Trainer Prices Bali & Jakarta',
    description: 'Personal trainer prices in Bali and Jakarta depend on the package, the place and the dates. See how packages work and get a written quote.',
    group: 'page', lastmod: TODAY,
    related: [
      { to: '/personal-training', label: 'Private Strength Training' },
      { to: '/bali', label: 'Private fitness in Bali' },
      { to: '/jakarta', label: 'Home training in Jakarta' },
      { to: '/resources/personal-trainer-bali-prices-how-to-compare-quotes-like-for-like', label: 'Compare Bali trainer quotes' },
      { to: '/resources/extra-people-and-pair-pricing-yoga-training-and-boxing', label: 'Extra people and pair pricing' },
      { to: '/programmes', label: '3, 5 and 10 session programmes' },
    ],
    crumbs: [HOME, { to: '/pricing', label: 'Pricing' }],
  },
  {
    path: '/programmes',
    primaryKeyword: 'two three four week fitness programme',
    title: '2, 3 and 4 Week Fitness Programmes',
    description: 'Prepaid 3, 5 and 10 session blocks for Bali stays and Jakarta residents, quoted in writing before you pay.',
    group: 'page', lastmod: TODAY,
    related: [
      { to: '/pricing', label: 'Request a quote' },
      { to: '/services', label: 'All private services' },
      { to: '/bali', label: 'Private fitness in Bali' },
      { to: '/jakarta', label: 'Home training in Jakarta' },
      { to: '/resources/two-three-or-four-weeks-choosing-a-fitness-programme-for-your-stay', label: 'Choose a 2, 3 or 4 week block' },
      { to: '/contact', label: 'Check availability' },
    ],
    crumbs: [HOME, { to: '/programmes', label: 'Programmes' }],
  },
  {
    path: '/wellness-plan',
    primaryKeyword: 'private wellness schedule at home',
    title: 'Build a Private Wellness Schedule',
    description: 'Mix training, yoga, Pilates, boxing and meditation into one private schedule at your Bali villa or Jakarta home, then ask for a programme quote.',
    group: 'page', lastmod: TODAY,
    related: [
      { to: '/programmes', label: 'Prepaid programmes' },
      { to: '/services', label: 'All wellness services' },
      { to: '/how-it-works', label: 'How a visit works' },
    ],
    crumbs: [HOME, { to: '/wellness-plan', label: 'Wellness plan' }],
  },
  {
    path: '/how-it-works',
    primaryKeyword: 'how to book a personal trainer at home Bali',
    title: 'How to Book a Personal Trainer at Home',
    description: 'Six steps from your first WhatsApp to a coach at your villa or home. Clear written quote before you pay.',
    group: 'page', lastmod: TODAY,
    related: [
      { to: '/contact', label: 'Check availability' },
      { to: '/pricing', label: 'Packages and quotes' },
      { to: '/resources/what-to-put-in-a-whatsapp-enquiry-for-a-home-trainer', label: 'What to put in the WhatsApp' },
      { to: '/professional-standards', label: 'Our professional standards' },
    ],
    crumbs: [HOME, { to: '/how-it-works', label: 'How it works' }],
  },
  {
    path: '/professionals',
    primaryKeyword: 'private fitness professionals Bali Jakarta',
    title: 'Private Fitness Professionals in Bali and Jakarta',
    description: 'Trainers, yoga teachers, Pilates coaches and wellness specialists for private visits. Availability is confirmed on your quote.',
    group: 'page', lastmod: TODAY,
    related: [
      { to: '/personal-training', label: 'Personal trainers' },
      { to: '/private-yoga', label: 'Yoga teachers' },
      { to: '/professional-standards', label: 'Professional standards' },
    ],
    crumbs: [HOME, { to: '/professionals', label: 'Professionals' }],
  },
  {
    path: '/resources',
    primaryKeyword: 'personal trainer Bali guide',
    title: 'Bali & Jakarta Fitness Guides | PersonalFitness.id',
    description: 'Guides to in-villa private strength training, Canggu access, Jakarta home yoga, mobility coaching, boxing, meditation, quotes and programmes.',
    group: 'page', lastmod: TODAY,
    related: [
      { to: '/resources/personal-trainer-in-seminyak-petitenget-villas-and-in-zone-rates', label: 'Personal trainer in Seminyak' },
      { to: '/resources/extra-people-and-pair-pricing-yoga-training-and-boxing', label: 'Extra people and pair pricing' },
      { to: '/resources/mobility-coaching-at-home-what-it-is-and-is-not', label: 'Mobility coaching at home' },
      { to: '/resources/what-to-put-in-a-whatsapp-enquiry-for-a-home-trainer', label: 'WhatsApp enquiry template' },
      { to: '/pricing', label: 'Packages and quotes' },
      { to: '/', label: 'Private fitness homepage' },
    ],
    crumbs: [HOME, BLOG],
  },
  {
    path: '/contact',
    primaryKeyword: 'book personal trainer Bali WhatsApp',
    title: 'Contact & Book on WhatsApp | PersonalFitness.id',
    description: 'Book a private session at your villa or home in Bali or Jakarta. WhatsApp +62 811-3803-488 or hello@personalfitness.id.',
    group: 'page', lastmod: TODAY,
    related: [
      { to: '/pricing', label: 'Packages and quotes' },
      { to: '/how-it-works', label: 'How booking works' },
      { to: '/resources/what-to-put-in-a-whatsapp-enquiry-for-a-home-trainer', label: 'What to put in the WhatsApp' },
      { to: '/resources/extra-people-and-pair-pricing-yoga-training-and-boxing', label: 'Extra people and pair pricing' },
      { to: '/faq', label: 'Common questions' },
    ],
    crumbs: [HOME, { to: '/contact', label: 'Contact' }],
  },
  {
    path: '/id/kontak',
    primaryKeyword: 'hubungi personalfitness.id whatsapp',
    title: 'Hubungi Kami via WhatsApp Bali Jakarta | PersonalFitness.id',
    description: 'Hubungi PersonalFitness.id via WhatsApp atau email untuk sesi privat di Bali dan Jakarta. Kutipan tertulis sebelum Anda membayar. Balasan 08.00-20.00 WITA.',
    group: 'page', lastmod: '2026-12-21',
    related: [{ to: '/id', label: 'Beranda Indonesia' }, { to: '/id/harga', label: 'Harga' }, { to: '/id/paket-personal', label: 'Paket personal' }, { to: '/contact', label: 'English contact' }],
    crumbs: [{ to: '/id', label: 'Bahasa Indonesia' }, { to: '/id/kontak', label: 'Kontak' }],
  },
  {
    path: '/about',
    primaryKeyword: 'PersonalFitness.id private fitness company',
    title: 'About PersonalFitness.id',
    description: 'A company-managed mobile fitness and wellness service for homes and villas in Bali and Jakarta, a managed private service.',
    group: 'page', lastmod: TODAY,
    related: [{ to: '/professional-standards', label: 'Standards' }, { to: '/contact', label: 'Contact' }, { to: '/solutions/property-managers', label: 'Villa & property managers' }],
    crumbs: [HOME, { to: '/about', label: 'About' }],
  },
  {
    path: '/faq',
    primaryKeyword: 'personal trainer Bali FAQ',
    title: 'Personal Trainer Bali and Jakarta FAQ',
    description: 'Quotes, Canggu and Seminyak, South and Central Jakarta, extra people, cancellation and payment. Written quote before you pay.',
    group: 'page', lastmod: TODAY,
    related: [{ to: '/pricing', label: 'Packages and quotes' }, { to: '/resources/extra-people-and-pair-pricing-yoga-training-and-boxing', label: 'Extra people and pair pricing' }, { to: '/contact', label: 'Ask a coordinator' }],
    crumbs: [HOME, { to: '/faq', label: 'FAQ' }],
  },
  {
    path: '/reviews',
    primaryKeyword: 'private fitness Bali reviews',
    title: 'Private Fitness Visit Notes',
    description: 'What guests notice when the quote, access and private session at home actually match.',
    group: 'page', lastmod: TODAY,
    related: [{ to: '/how-it-works', label: 'How it works' }, { to: '/contact', label: 'Request a quote' }],
    crumbs: [HOME, { to: '/reviews', label: 'Guest notes' }],
  },
  {
    path: '/partner-terms',
    primaryKeyword: 'villa partner terms Bali',
    title: 'Villa Partner Terms | PersonalFitness.id',
    description: 'Attribution, pilot and guest privacy for villa managers working with PersonalFitness.id.',
    group: 'page', lastmod: '2026-11-16',
    related: [{ to: '/solutions/property-managers', label: 'Partner programme' }, { to: '/id/solusi/property-manager', label: 'Pengelola villa & properti' }, { to: '/contact', label: 'Contact' }],
    crumbs: [HOME, { to: '/solutions/property-managers', label: 'Villa & property managers' }, { to: '/partner-terms', label: 'Terms' }],
  },
  {
    path: '/travel-personal-trainer',
    primaryKeyword: 'travel personal trainer',
    title: 'Travel Personal Trainer | Island Stays & Yacht Charters',
    description: 'A travel personal trainer for one-week, two-week and custom island, residence or yacht stays. Scope, logistics and total agreed in one written proposal.',
    group: 'page', lastmod: '2026-12-09',
    related: [{ to: '/yacht-personal-trainer', label: 'Yacht personal trainer' }, { to: '/personal-training', label: 'Private Strength Training' }, { to: '/programmes', label: 'Programmes' }, { to: '/pricing', label: 'Packages and quotes' }, { to: '/contact#service=travel-assignment', label: 'Travel enquiry' }],
    crumbs: [HOME, SERVICES, { to: '/travel-personal-trainer', label: 'Travel personal trainer' }],
  },
  {
    path: '/yacht-personal-trainer',
    primaryKeyword: 'yacht personal trainer',
    title: 'Yacht Personal Trainer for Private Charters',
    description: 'A yacht personal trainer for private charters: vessel, itinerary, professional, scope and full price reviewed and agreed in writing before you commit.',
    group: 'page', lastmod: '2026-12-09',
    related: [{ to: '/travel-personal-trainer', label: 'Travel personal trainer' }, { to: '/pricing', label: 'Packages and quotes' }, { to: '/safety', label: 'Safety' }, { to: '/contact#service=travel-assignment', label: 'Charter enquiry' }],
    crumbs: [HOME, SERVICES, { to: '/travel-personal-trainer', label: 'Travel personal trainer' }, { to: '/yacht-personal-trainer', label: 'Yacht' }],
  },
  {
    path: '/team',
    primaryKeyword: 'PersonalFitness.id team',
    title: 'PersonalFitness.id Team: Our Own Instructors',
    description: 'PersonalFitness.id team: our own instructors deliver villa and home sessions in Bali and Jakarta. The coach who arrives is named on your written quote.',
    group: 'page', lastmod: '2026-11-16',
    related: [{ to: '/about', label: 'About' }, { to: '/professional-standards', label: 'Standards' }, { to: '/solutions/property-managers', label: 'Villa & property managers' }],
    crumbs: [HOME, { to: '/team', label: 'Team' }],
  },
  {
    path: '/id/harga',
    primaryKeyword: 'harga paket personal trainer bali',
    title: "Harga Paket Personal Trainer Bali & Jakarta",
    description: "Harga paket personal trainer Bali & Jakarta: paket 3, 5 atau 10 sesi dan sesi grup dengan satu harga tetap. Penawaran tertulis sebelum Anda membayar.",
    group: 'page', lastmod: '2026-12-16',
    related: [{ to: '/id', label: 'Beranda Indonesia' }, { to: '/id/sesi-grup', label: 'Sesi grup' }, { to: '/id/paket-personal', label: 'Paket personal' }, { to: '/id/solusi', label: 'Solusi' }, { to: '/pricing', label: 'Versi bahasa Inggris' }],
    crumbs: [{ to: '/id', label: 'Bahasa Indonesia' }, { to: '/id/harga', label: 'Harga' }],
  },
  {
    path: '/id/sesi-grup',
    primaryKeyword: 'sesi kebugaran grup di villa bali',
    title: "Sesi Kebugaran Grup di Villa Bali | PersonalFitness.id",
    description: "Sesi kebugaran grup di villa Bali untuk hingga 10 orang: yoga, Pilates, kekuatan atau dance fitness dengan satu harga grup tetap. Instruktur datang ke Anda.",
    group: 'page', lastmod: '2026-12-16',
    related: [{ to: '/id', label: 'Beranda Indonesia' }, { to: '/id/harga', label: 'Harga' }, { to: '/id/paket-personal', label: 'Paket personal' }, { to: '/id/solusi', label: 'Solusi' }, { to: '/group-sessions', label: 'Versi bahasa Inggris' }],
    crumbs: [{ to: '/id', label: 'Bahasa Indonesia' }, { to: '/id/sesi-grup', label: 'Sesi grup' }],
  },
  {
    path: '/id/paket-personal',
    primaryKeyword: 'paket latihan personal bali jakarta',
    title: "Paket Latihan Personal Bali & Jakarta: 3, 5, 10 Sesi",
    description: "Paket latihan personal Bali & Jakarta: paket 3, 5 atau 10 sesi untuk masa tinggal Anda, dengan penawaran tertulis sebelum membayar. Hubungi kami via WhatsApp.",
    group: 'page', lastmod: '2026-12-16',
    related: [{ to: '/id', label: 'Beranda Indonesia' }, { to: '/id/harga', label: 'Harga' }, { to: '/id/sesi-grup', label: 'Sesi grup' }, { to: '/id/solusi', label: 'Solusi' }, { to: '/programmes', label: 'Versi bahasa Inggris' }],
    crumbs: [{ to: '/id', label: 'Bahasa Indonesia' }, { to: '/id/paket-personal', label: 'Paket personal' }],
  },
  {
    path: '/id/solusi',
    primaryKeyword: 'solusi kebugaran wellness indonesia',
    title: "Solusi Kebugaran & Wellness Indonesia | PersonalFitness.id",
    description: "Solusi kebugaran dan wellness Indonesia untuk perusahaan: sesi tim, retreat, sesi tamu pengelola properti, paket agen perjalanan dan lokasi terpencil.",
    group: 'page', lastmod: '2026-12-16',
    related: [{ to: '/id/solusi/perusahaan', label: 'Wellness perusahaan' }, { to: '/id/solusi/retreat', label: 'Retreat' }, { to: '/id/solusi/property-manager', label: 'Pengelola villa & properti' }, { to: '/id/solusi/agen-perjalanan', label: 'Agen perjalanan' }, { to: '/id/solusi/remote-indonesia', label: 'Indonesia terpencil' }, { to: '/solutions', label: 'Versi bahasa Inggris' }],
    crumbs: [{ to: '/id', label: 'Bahasa Indonesia' }, { to: '/id/solusi', label: 'Solusi' }],
  },
  {
    path: '/id/solusi/perusahaan',
    primaryKeyword: 'program wellness perusahaan jakarta',
    title: "Program Wellness Perusahaan Jakarta & Bali",
    description: "Program wellness perusahaan Jakarta dan Bali: sesi tim rutin di kantor, mulai dengan sesi percobaan lalu langganan bulanan dengan faktur gabungan.",
    group: 'page', lastmod: '2026-12-16',
    related: [{ to: '/id/solusi', label: 'Semua solusi' }, { to: '/id/solusi/retreat', label: 'Retreat' }, { to: '/id/solusi/property-manager', label: 'Pengelola villa & properti' }, { to: '/solutions/corporate', label: 'Versi bahasa Inggris' }],
    crumbs: [{ to: '/id', label: 'Bahasa Indonesia' }, { to: '/id/solusi', label: 'Solusi' }, { to: '/id/solusi/perusahaan', label: 'Wellness perusahaan' }],
  },
  {
    path: '/id/solusi/retreat',
    primaryKeyword: 'tim fitness retreat bali',
    title: "Tim Fitness Retreat Bali | PersonalFitness.id",
    description: "Tim fitness retreat Bali dan Indonesia: instruktur dari beberapa disiplin, peralatan portabel dan pengaturan di lokasi. Proposal tertulis untuk retreat Anda.",
    group: 'page', lastmod: '2026-12-16',
    related: [{ to: '/id/solusi', label: 'Semua solusi' }, { to: '/id/solusi/perusahaan', label: 'Wellness perusahaan' }, { to: '/id/solusi/property-manager', label: 'Pengelola villa & properti' }, { to: '/solutions/retreats', label: 'Versi bahasa Inggris' }],
    crumbs: [{ to: '/id', label: 'Bahasa Indonesia' }, { to: '/id/solusi', label: 'Solusi' }, { to: '/id/solusi/retreat', label: 'Retreat' }],
  },
  {
    path: '/id/solusi/property-manager',
    primaryKeyword: 'mitra wellness pengelola properti bali',
    title: "Mitra Wellness Pengelola Villa & Properti Bali",
    description: "Mitra wellness pengelola villa & properti di Bali: kami menjalankan sesi grup dan paket personal untuk tamu villa Anda, dan Anda mendapat komisi bulanan.",
    group: 'page', lastmod: '2026-12-16',
    related: [{ to: '/id/solusi', label: 'Semua solusi' }, { to: '/id/solusi/perusahaan', label: 'Wellness perusahaan' }, { to: '/id/solusi/retreat', label: 'Retreat' }, { to: '/solutions/property-managers', label: 'Versi bahasa Inggris' }],
    crumbs: [{ to: '/id', label: 'Bahasa Indonesia' }, { to: '/id/solusi', label: 'Solusi' }, { to: '/id/solusi/property-manager', label: 'Pengelola villa & properti' }],
  },
  {
    path: '/id/solusi/agen-perjalanan',
    primaryKeyword: 'mitra wellness agen perjalanan bali',
    title: "Mitra Wellness Agen Perjalanan Bali | PersonalFitness.id",
    description: "Mitra wellness agen perjalanan Bali dan DMC: paket kebugaran grup dan keluarga selama perjalanan tamu di satu atau beberapa lokasi di Indonesia.",
    group: 'page', lastmod: '2026-12-16',
    related: [{ to: '/id/solusi', label: 'Semua solusi' }, { to: '/id/solusi/perusahaan', label: 'Wellness perusahaan' }, { to: '/id/solusi/retreat', label: 'Retreat' }, { to: '/solutions/travel-agencies', label: 'Versi bahasa Inggris' }],
    crumbs: [{ to: '/id', label: 'Bahasa Indonesia' }, { to: '/id/solusi', label: 'Solusi' }, { to: '/id/solusi/agen-perjalanan', label: 'Agen perjalanan' }],
  },
  {
    path: '/id/solusi/remote-indonesia',
    primaryKeyword: 'personal trainer lokasi terpencil indonesia',
    title: "Personal Trainer Lokasi Terpencil Indonesia",
    description: "Personal trainer lokasi terpencil Indonesia untuk pulau pribadi, yacht, resor dan estate. Instruktur kami datang untuk masa tinggal singkat atau panjang.",
    group: 'page', lastmod: '2026-12-16',
    related: [{ to: '/id/solusi', label: 'Semua solusi' }, { to: '/id/solusi/perusahaan', label: 'Wellness perusahaan' }, { to: '/id/solusi/retreat', label: 'Retreat' }, { to: '/solutions/remote-indonesia', label: 'Versi bahasa Inggris' }],
    crumbs: [{ to: '/id', label: 'Bahasa Indonesia' }, { to: '/id/solusi', label: 'Solusi' }, { to: '/id/solusi/remote-indonesia', label: 'Indonesia terpencil' }],
  },
  {
    path: '/professional-standards',
    primaryKeyword: 'private trainer vetting Bali',
    title: 'Professional Standards for Private Trainers',
    description: 'How PersonalFitness.id checks, prepares and backs up the professional who arrives at your home or villa.',
    group: 'page', lastmod: TODAY,
    related: [{ to: '/about', label: 'About' }, { to: '/safety', label: 'Session safety' }],
    crumbs: [HOME, { to: '/professional-standards', label: 'Standards' }],
  },
  {
    path: '/privacy',
    primaryKeyword: 'PersonalFitness.id privacy',
    title: 'Privacy Notice',
    description: 'What this website stores, what WhatsApp is for, and what never belongs in chat.',
    group: 'page', lastmod: TODAY, related: [{ to: '/terms', label: 'Terms' }, { to: '/contact', label: 'Contact' }],
    crumbs: [HOME, { to: '/privacy', label: 'Privacy' }],
  },
  {
    path: '/terms',
    primaryKeyword: 'PersonalFitness.id service terms',
    title: 'Service Terms',
    description: 'Scope, quotes, payment, liability and the line between fitness and healthcare.',
    group: 'page', lastmod: TODAY, related: [{ to: '/privacy', label: 'Privacy' }, { to: '/refunds-rescheduling', label: 'Refunds' }],
    crumbs: [HOME, { to: '/terms', label: 'Terms' }],
  },
  {
    path: '/refunds-rescheduling',
    primaryKeyword: 'personal training cancellation policy',
    title: 'Refunds and Rescheduling',
    description: '24-hour rule, professional no-show, unused programme sessions and refunds to the original payment method.',
    group: 'page', lastmod: TODAY, related: [{ to: '/faq', label: 'FAQ' }, { to: '/pricing', label: 'Pricing' }],
    crumbs: [HOME, { to: '/refunds-rescheduling', label: 'Refunds' }],
  },
  {
    path: '/safety',
    primaryKeyword: 'private session safety',
    title: 'Session Safety',
    description: 'Screening limits, emergencies, children and when we stop a private fitness or wellness visit.',
    group: 'page', lastmod: TODAY, related: [{ to: '/professional-standards', label: 'Standards' }, { to: '/faq', label: 'FAQ' }],
    crumbs: [HOME, { to: '/safety', label: 'Safety' }],
  },
  {
    path: '/editorial-policy',
    primaryKeyword: 'PersonalFitness.id editorial policy',
    title: 'Editorial Policy',
    description: 'How PersonalFitness.id pages are written, reviewed and corrected, including quotes, photographs and the difference between a quote and marketing copy.',
    group: 'page', lastmod: TODAY, related: [{ to: '/resources', label: 'Blog' }],
    crumbs: [HOME, { to: '/editorial-policy', label: 'Editorial policy' }],
  },
  {
    path: '/solutions',
    primaryKeyword: 'fitness and wellness solutions Indonesia',
    title: 'Fitness & Wellness Solutions in Indonesia',
    description: 'Fitness and wellness solutions across Indonesia: team sessions, retreats, guest sessions for property managers, travel agency packages and remote stays.',
    group: 'page', lastmod: '2026-12-16',
    related: [
      { to: '/solutions/retreats', label: 'Retreat fitness teams & equipment' },
      { to: '/solutions/corporate', label: 'Corporate wellness programs' },
      { to: '/solutions/travel-agencies', label: 'Travel agencies & DMC partner' },
      { to: '/solutions/remote-indonesia', label: 'Remote Indonesia assignments' },
      { to: '/solutions/property-managers', label: 'Villa & property managers' },
      { to: '/contact', label: 'Request a proposal' },
    ],
    crumbs: [HOME, { to: '/solutions', label: 'Solutions' }],
  },
  {
    path: '/solutions/retreats',
    primaryKeyword: 'retreat fitness team Bali',
    title: 'Retreat Fitness Teams & Gear in Bali | PersonalFitness.id',
    description: 'Turnkey retreat fitness teams, portable equipment supply and on-site wellness logistics in Bali and Indonesia. Written proposal from setup to pack-down.',
    group: 'page', lastmod: '2026-12-15',
    related: [
      { to: '/solutions', label: 'All B2B solutions' },
      { to: '/solutions/corporate', label: 'Corporate wellness programs' },
      { to: '/solutions/travel-agencies', label: 'Travel agencies & DMCs' },
      { to: '/solutions/remote-indonesia', label: 'Remote Indonesia assignments' },
      { to: '/services', label: 'Session disciplines' },
      { to: '/contact', label: 'Request a retreat proposal' },
    ],
    crumbs: [HOME, { to: '/solutions', label: 'Solutions' }, { to: '/solutions/retreats', label: 'Retreats' }],
  },
  {
    path: '/solutions/corporate',
    primaryKeyword: 'corporate wellness program Bali Jakarta',
    title: 'Corporate Wellness Programs in Bali & Jakarta',
    description: 'Managed corporate wellness programs and weekly staff fitness in Bali and Jakarta. Qualified coaches, equipment and monthly invoicing handled in writing.',
    group: 'page', lastmod: '2026-12-15',
    related: [
      { to: '/solutions', label: 'All B2B solutions' },
      { to: '/solutions/retreats', label: 'Retreat fitness teams' },
      { to: '/solutions/travel-agencies', label: 'Travel agencies & DMCs' },
      { to: '/jakarta', label: 'Jakarta home & office areas' },
      { to: '/bali', label: 'Bali coverage areas' },
      { to: '/contact', label: 'Request a corporate proposal' },
    ],
    crumbs: [HOME, { to: '/solutions', label: 'Solutions' }, { to: '/solutions/corporate', label: 'Corporate wellness' }],
  },
  {
    path: '/solutions/travel-agencies',
    primaryKeyword: 'travel agency wellness partner Bali',
    title: 'Travel Agency & DMC Wellness Partner in Bali',
    description: 'Dedicated travel agency and DMC wellness partner in Bali and Indonesia. Coordinated group and family fitness packages across multi-stop guest stays.',
    group: 'page', lastmod: '2026-12-15',
    related: [
      { to: '/solutions', label: 'All B2B solutions' },
      { to: '/solutions/retreats', label: 'Retreat fitness teams' },
      { to: '/solutions/remote-indonesia', label: 'Remote Indonesia assignments' },
      { to: '/solutions/property-managers', label: 'Villa & property managers' },
      { to: '/travel-personal-trainer', label: 'Travel personal trainer' },
      { to: '/contact', label: 'Request trade packages' },
    ],
    crumbs: [HOME, { to: '/solutions', label: 'Solutions' }, { to: '/solutions/travel-agencies', label: 'Travel agencies & DMCs' }],
  },
  {
    path: '/solutions/remote-indonesia',
    primaryKeyword: 'remote personal trainer Indonesia',
    title: 'Remote Personal Trainer Indonesia | PersonalFitness.id',
    description: 'Remote personal trainer in Indonesia for private islands, yachts, resorts and estates. Our own instructors travel to you for short or long stays.',
    group: 'page', lastmod: '2026-12-16',
    related: [
      { to: '/solutions', label: 'All B2B solutions' },
      { to: '/solutions/retreats', label: 'Retreat fitness teams' },
      { to: '/solutions/travel-agencies', label: 'Travel agencies & DMCs' },
      { to: '/yacht-personal-trainer', label: 'Yacht personal trainer' },
      { to: '/travel-personal-trainer', label: 'Travel personal trainer' },
      { to: '/contact', label: 'Ask about a remote assignment' },
    ],
    crumbs: [HOME, { to: '/solutions', label: 'Solutions' }, { to: '/solutions/remote-indonesia', label: 'Remote Indonesia' }],
  },
  {
    path: '/solutions/property-managers',
    primaryKeyword: 'property manager wellness partner Bali',
    title: "Villa & Property Manager Wellness Partner Bali",
    description: "Wellness partner for villa & property managers in Bali: in-villa group sessions and personal packs for your guests. You earn commission, paid monthly.",
    group: 'page', lastmod: '2026-12-16',
    related: [
      { to: '/solutions', label: 'All solutions' },
      { to: '/group-sessions', label: 'Group sessions' },
      { to: '/programmes', label: 'Personal training packs' },
      { to: '/partner-terms', label: 'Partner terms' },
      { to: '/contact', label: 'Request the rate card' },
    ],
    crumbs: [HOME, { to: '/solutions', label: 'Solutions' }, { to: '/solutions/property-managers', label: 'Villa & property managers' }],
  },
  {
    path: '/group-sessions',
    primaryKeyword: 'group fitness session villa Bali',
    title: 'Group Fitness Sessions at Your Villa in Bali',
    description: 'Group fitness session at your villa in Bali for up to 10 people: yoga, Pilates, strength or dance at one flat group price. Our instructor comes to you.',
    group: 'page', lastmod: '2026-12-16',
    related: [
      { to: '/programmes', label: 'Personal training packs' },
      { to: '/pricing', label: 'Pricing' },
      { to: '/solutions/corporate', label: 'Regular team sessions for companies' },
      { to: '/private-yoga', label: 'Private yoga' },
      { to: '/zumba-dance-fitness', label: 'Zumba & dance fitness' },
      { to: '/contact', label: 'Quote a group session' },
    ],
    crumbs: [HOME, { to: '/group-sessions', label: 'Group sessions' }],
  },
]

const serviceKeyword: Record<string, { keyword: string; title: string; description: string }> = {
  'personal-training': {
    keyword: 'personal trainer at home',
    title: 'Private Strength Training at Home',
    description: 'Private 60-minute strength training at your villa or home. Packs of 3, 5 and 10 sessions are available. Written quote, then payment.',
  },
  'private-yoga': {
    keyword: 'private yoga at home',
    title: 'Private Yoga at Your Villa or Home',
    description: 'Private yoga for one or two people in Bali and Jakarta, in your own space. Written quote before payment.',
  },
  'mat-pilates': {
    keyword: 'mat pilates at home',
    title: 'Private Mat Pilates at Home',
    description: 'Mat-based Pilates in Bali and Jakarta. No reformer. Private living-room sessions.',
  },
  'mobility-coaching': {
    keyword: 'mobility coaching at home',
    title: 'Private Mobility Coaching at Home',
    description: 'Non-clinical mobility and assisted stretching in Bali and Jakarta, at your home or villa.',
  },
  'massage-and-bodywork': {
    keyword: 'private massage at home Bali',
    title: 'Private Massage at Home in Bali',
    description: 'In-villa and at-home massage and bodywork in Bali and Jakarta, quoted with setup, duration and access.',
  },
  'boxing-fitness': {
    keyword: 'private boxing fitness at home',
    title: 'Pad-Only Boxing Fitness at Home',
    description: 'Pad-only boxing fitness in Bali and Jakarta, after a space check. No sparring.',
  },
  swimming: {
    keyword: 'private swimming lessons Bali',
    title: 'Private Swimming Lessons in Bali',
    description: '45-minute private swim coaching in a pool you have permission to use, in Bali.',
  },
  'guided-meditation': {
    keyword: 'private guided meditation at home',
    title: 'Private Guided Meditation at Home',
    description: 'A quiet 60-minute guided sit for one or two people in Bali and Jakarta. A calm, guided hour.',
  },
  'bodywork-recovery': {
    keyword: 'bodywork and recovery at the villa',
    title: 'Bodywork and Recovery at Your Villa',
    description: 'Assisted stretching, myofascial release and relaxation at your villa or home. Wellness only, 60 minutes.',
  },
  'zumba-dance-fitness': {
    keyword: 'zumba and dance fitness at the villa',
    title: 'Zumba and Dance Fitness at Your Villa',
    description: 'High-energy dance fitness at your villa or home, 60 minutes. A fun cardio session, confirmed in writing.',
  },
}

const areaKeyword: Record<string, { keyword: string; title: string; description: string }> = {
  canggu: {
    keyword: 'personal trainer Canggu',
    title: 'Personal Trainer in Canggu',
    description: 'In-villa private strength training, private yoga, boxing fitness and mat Pilates in Canggu, Berawa, Pererenan and Echo Beach. In-zone travel included.',
  },
  seminyak: {
    keyword: 'private yoga Seminyak',
    title: 'Private Yoga and Training in Seminyak',
    description: 'Private yoga, private strength training, boxing fitness and mat Pilates at Seminyak and Petitenget villas. In-zone for core sessions.',
  },
  ubud: {
    keyword: 'private yoga Ubud',
    title: 'Private Yoga and Training in Ubud',
    description: 'Private training, yoga and Pilates at Ubud villas, with travel included. Check property access and instructor availability before booking.',
  },
  sanur: {
    keyword: 'personal trainer Sanur',
    title: 'Personal Trainer in Sanur',
    description: 'Private training, yoga and mat Pilates at Sanur villas and apartments, with travel included. Your instructor and total are confirmed in writing.',
  },
  uluwatu: {
    keyword: 'personal trainer Uluwatu',
    title: 'Personal Trainer in Uluwatu',
    description: 'Private training, yoga and Pilates at Uluwatu, Pecatu and Bingin villas, available on request after the address is checked. A clear quote confirms your instructor and time.',
  },
  'south-jakarta': {
    keyword: 'personal trainer South Jakarta',
    title: 'Personal Trainer in South Jakarta',
    description: 'Home private strength training, yoga, boxing fitness and mat Pilates in Kebayoran, Senopati, Kemang and Cilandak. In-zone for core sessions.',
  },
  'central-jakarta': {
    keyword: 'personal trainer Central Jakarta',
    title: 'Personal Trainer Central Jakarta | PersonalFitness.id',
    description: 'Private training, yoga and Pilates at Menteng, Gondangdia and Thamrin homes, with building access on the quote.',
  },
  'north-jakarta': {
    keyword: 'personal trainer North Jakarta',
    title: 'Personal Trainer in North Jakarta',
    description: 'Private wellness at Kelapa Gading, Sunter and Pluit homes, available by request after availability checks.',
  },
  'west-jakarta': {
    keyword: 'personal trainer West Jakarta',
    title: 'Personal Trainer in West Jakarta',
    description: 'Home training and private yoga enquiries for Puri Indah, Kebon Jeruk and nearby West Jakarta addresses.',
  },
  'east-jakarta': {
    keyword: 'personal trainer East Jakarta',
    title: 'Personal Trainer in East Jakarta',
    description: 'Private training and yoga at East Jakarta homes, confirmed after a local supply and access check.',
  },
  kemang: {
    keyword: 'personal trainer Kemang',
    title: 'Personal Trainer in Kemang',
    description: 'Home private strength training and private yoga in Kemang, South Jakarta. In-zone for core sessions when we can time the session.',
  },
  senopati: {
    keyword: 'personal trainer Senopati',
    title: 'Personal Trainer in Senopati',
    description: 'Home private strength training in Senopati apartments, with lobby access on the quote. In-zone South Jakarta.',
  },
  scbd: {
    keyword: 'personal trainer SCBD',
    title: 'Personal Trainer in SCBD',
    description: 'Private training, yoga and boxing fitness at SCBD residences. In-zone South Jakarta after a building-access check.',
  },
  kebayoran: {
    keyword: 'personal trainer Kebayoran',
    title: 'Personal Trainer in Kebayoran',
    description: 'Home private strength training in Kebayoran Baru and nearby South Jakarta streets. In-zone when we can time the session.',
  },
  cilandak: {
    keyword: 'personal trainer Cilandak',
    title: 'Personal Trainer in Cilandak',
    description: 'Private training and yoga at Cilandak houses and compounds. In-zone South Jakarta for core sessions.',
  },
  'pondok-indah': {
    keyword: 'personal trainer Pondok Indah',
    title: 'Personal Trainer in Pondok Indah',
    description: 'In-home private strength training in Pondok Indah, South Jakarta. Estate access on the quote. In-zone when we can time the session.',
  },
  kuningan: {
    keyword: 'personal trainer Kuningan Jakarta',
    title: 'Personal Trainer in Kuningan',
    description: 'Home private strength training at Kuningan residences. In-zone South Jakarta with SCBD and Setiabudi streets we can time.',
  },
  menteng: {
    keyword: 'personal trainer Menteng',
    title: 'Personal Trainer in Menteng',
    description: 'Home private strength training and private yoga in Menteng, Central Jakarta. In-zone for core sessions.',
  },
  gondangdia: {
    keyword: 'personal trainer Gondangdia',
    title: 'Personal Trainer in Gondangdia',
    description: 'Private training at Gondangdia homes next to Menteng. In-zone Central Jakarta.',
  },
  thamrin: {
    keyword: 'personal trainer Thamrin',
    title: 'Personal Trainer in Thamrin',
    description: 'Home private strength training at Thamrin residences and serviced apartments. In-zone Central Jakarta after lobby access is confirmed.',
  },
  'kelapa-gading': {
    keyword: 'personal trainer Kelapa Gading',
    title: 'Personal Trainer in Kelapa Gading',
    description: 'Private training and yoga enquiries in Kelapa Gading, available by request after North Jakarta availability checks.',
  },
  sunter: {
    keyword: 'personal trainer Sunter',
    title: 'Personal Trainer in Sunter',
    description: 'Home training enquiries in Sunter, North Jakarta, confirmed after an availability check.',
  },
  pluit: {
    keyword: 'personal trainer Pluit',
    title: 'Personal Trainer in Pluit',
    description: 'Private wellness at Pluit homes, available by request after North Jakarta access and availability checks.',
  },
  pik: {
    keyword: 'personal trainer PIK',
    title: 'Personal Trainer in Pantai Indah Kapuk',
    description: 'Home training enquiries in PIK, North Jakarta. Estate access is confirmed. Not in-zone South Jakarta.',
  },
  'puri-indah': {
    keyword: 'personal trainer Puri Indah',
    title: 'Personal Trainer in Puri Indah',
    description: 'Home training and private yoga enquiries in Puri Indah, West Jakarta, after availability checks.',
  },
  'kebon-jeruk': {
    keyword: 'personal trainer Kebon Jeruk',
    title: 'Personal Trainer in Kebon Jeruk',
    description: 'Private training enquiries in Kebon Jeruk, West Jakarta. No in-zone coverage is assumed.',
  },
  rawamangun: {
    keyword: 'personal trainer Rawamangun',
    title: 'Personal Trainer in Rawamangun',
    description: 'Home training and yoga enquiries in Rawamangun, East Jakarta, confirmed after a local supply check.',
  },
  pulomas: {
    keyword: 'personal trainer Pulomas',
    title: 'Personal Trainer in Pulomas',
    description: 'Private training enquiries in Pulomas, East Jakarta, quoted after availability and access checks.',
  },
}

function uniqueLinks(links: SeoLink[]) {
  const seen = new Set<string>()
  return links.filter((link) => {
    if (seen.has(link.to)) return false
    seen.add(link.to)
    return true
  })
}

function serviceRecords(): SeoRecord[] {
  return services.filter((service) => (CORE_SERVICE_SLUGS as readonly string[]).includes(service.slug)).map((service) => {
    const locked = serviceKeyword[service.slug]
    const siblings = services.filter((item) => (CORE_SERVICE_SLUGS as readonly string[]).includes(item.slug) && isIndexableServiceSlug(item.slug) && item.slug !== service.slug)
    const posts = blogPosts.filter((post) => !isNoindexPath('/resources/' + post.slug) && (post.landingPage.includes(service.slug) || post.service.toLowerCase() === service.title.toLowerCase())).slice(0, 3)
    const related: SeoLink[] = [
      ...siblings.map((item) => ({ to: '/' + item.slug, label: item.title })),
      ...service.cities.map((city) => ({ to: '/' + city.toLowerCase(), label: city + ' training packs & group sessions' })),
      ...posts.map((post) => ({ to: '/resources/' + post.slug, label: post.primaryQuery })),
      { to: '/services', label: 'All private fitness services' },
      { to: '/pricing', label: 'Packages and quotes' },
      { to: '/programmes', label: 'Plan my sessions' },
    ]
    return {
      path: '/' + service.slug,
      primaryKeyword: locked?.keyword || (service.title.toLowerCase() + ' at home'),
      title: locked?.title || service.title,
      description: locked?.description || (service.short + ' Private visits in Bali and Jakarta, quoted before you pay.'),
      group: 'page' as const,
      lastmod: TODAY,
      related: uniqueLinks(related).filter((link) => link.to !== '/' + service.slug).slice(0, 8),
      crumbs: [HOME, SERVICES, { to: '/' + service.slug, label: service.title }],
    }
  })
}

function cityServiceRecords(): SeoRecord[] {
  return (['bali', 'jakarta'] as const).flatMap((city) =>
    CITY_SERVICE_RELEASED.map((slug) => {
      const service = services.find((item) => item.slug === slug)
      const locked = serviceKeyword[slug]
      const label = city === 'bali' ? 'Bali' : 'Jakarta'
      const cityTitles: Record<string, string> = {
        'personal-training': city === 'bali' ? 'Private Personal Trainer in Bali' : 'Home Personal Trainer in Jakarta',
        'private-yoga': city === 'bali' ? 'Private Yoga at Your Villa in Bali' : 'Private Yoga at Home in Jakarta',
        'mat-pilates': 'Private Mat Pilates in ' + label,
        'boxing-fitness': 'Private Boxing Fitness in ' + label,
        'guided-meditation': 'Private Guided Meditation in ' + label,
      }
      const posts = blogPosts.filter((post) =>
        !isNoindexPath('/resources/' + post.slug) &&
        (post.landingPage === '/' + slug || post.service.toLowerCase() === (service?.title || '').toLowerCase()) &&
        (post.city === label || post.city.includes(label) || post.city.includes('Bali & Jakarta'))
      ).slice(0, 2)
      const cityHubBackfill: SeoLink[] = city === 'bali'
        ? [{ to: '/bali/canggu', label: 'Personal trainer in Canggu' }, { to: '/bali/seminyak', label: 'Private training in Seminyak' }, { to: '/bali/ubud', label: 'Personal trainer in Ubud' }, { to: '/bali/sanur', label: 'Personal trainer in Sanur' }]
        : [{ to: '/jakarta/scbd', label: 'Personal trainer in SCBD' }, { to: '/jakarta/senopati', label: 'Personal trainer in Senopati' }, { to: '/jakarta/thamrin', label: 'Personal trainer in Thamrin' }]
      return {
        path: '/' + city + '/' + slug,
        primaryKeyword: (locked?.keyword || slug.replace(/-/g, ' ')) + ' ' + label,
        title: cityTitles[slug] || (service?.title || slug) + ' in ' + label,
        description: cityServiceDescription(slug, label),
        group: 'page' as const,
        lastmod: TODAY,
        related: uniqueLinks([
          ...(isIndexableServiceSlug(slug) ? [{ to: '/' + slug, label: service?.title || slug }] : []),
          { to: '/' + city, label: 'Private fitness in ' + label },
          ...(FEATURED_GUIDES['/' + city + '/' + slug] || []),
          ...posts.map((post) => ({ to: '/resources/' + post.slug, label: post.primaryQuery })),
          ...INDEXABLE_CITY_SERVICES.filter((item) => item !== slug).slice(0, 3).map((item) => {
            const sibling = services.find((row) => row.slug === item)
            return { to: '/' + city + '/' + item, label: (sibling?.title || item) + ' in ' + label }
          }),
          ...cityHubBackfill.slice(0, 2),
          { to: '/services', label: 'All services' },
          { to: '/programmes', label: 'Session packs' },
          { to: '/pricing', label: 'Packages and quotes' },
          { to: '/contact', label: 'Check availability' },
        ]).slice(0, 8),
        crumbs: [HOME, { to: '/' + city, label }, { to: '/' + city + '/' + slug, label: service?.title || slug }],
      }
    }),
  )
}


function locationDescription(area: (typeof areas)[number]) {
  const local = (editorial as Record<string, string[]>)[area.slug]
  if (!local) throw new Error('Missing local content: ' + area.slug)
  const travel = area.travelQuote ? 'Available by request.' : 'In-zone travel included.'
  return 'Private training, yoga and mat Pilates at your ' + area.name + ' ' + (area.city === 'Bali' ? 'villa or home. ' : 'home or apartment. ') + travel + ' View session options and request a quote.'
}

function areaRecords(): SeoRecord[] {
  return areas.map((area) => {
    const cityPath = '/' + area.city.toLowerCase()
    const locked = areaKeyword[area.slug]
    const parent = area.parent ? areas.find((item) => item.slug === area.parent) : undefined
    const siblings = parent
      ? [parent, ...areas.filter((item) => item.parent === parent.slug && item.slug !== area.slug)].slice(0, 4)
      : [...areas.filter((item) => item.parent === area.slug).slice(0, 3), ...areas.filter((item) => item.city === area.city && !item.parent && item.slug !== area.slug).slice(0, 2)]
    const related: SeoLink[] = [
      { to: cityPath, label: 'Private fitness in ' + area.city },
      ...INDEXABLE_CITY_SERVICES.filter((slug) => area.services.includes(slug)).slice(0, 5).map((slug) => {
        const service = services.find((item) => item.slug === slug)
        return { to: cityPath + '/' + slug, label: area.city + ' ' + (service?.title.toLowerCase() || slug) + ' details' }
      }),
      ...siblings.map((item) => ({ to: cityPath + '/' + item.slug, label: item.name })),
      { to: '/services', label: 'All services' },
      { to: '/programmes', label: '3, 5 and 10 session packs' },
      { to: '/service-areas', label: 'All service areas' },
    ]
    return {
      path: cityPath + '/' + area.slug,
      primaryKeyword: locked?.keyword || ('personal trainer ' + area.name),
      title: locked?.title || ('Private Wellness in ' + area.name),
      description: locationDescription(area),
      group: 'page' as const,
      lastmod: TODAY,
      related: uniqueLinks(related).slice(0, 8),
      crumbs: [HOME, AREAS, { to: cityPath, label: area.city }, ...(parent ? [{to: cityPath + '/' + parent.slug, label: parent.name}] : []), { to: cityPath + '/' + area.slug, label: area.name }],
    }
  })
}

const GUIDE_TITLES: Record<string, string> = {
  '/resources/personal-trainer-jakarta-prices-studio-home-and-managed-service-costs': 'Personal Trainer Jakarta Prices: Studio vs Home',
  '/resources/free-introduction-vs-paid-first-session-what-personalfitness-id-offers': 'Free Intro vs Paid First Session',
  '/resources/mat-pilates-prices-why-mat-reformer-studio-and-home-sessions-differ': 'Mat Pilates Prices: Mat, Reformer, Home',
  '/resources/private-yoga-in-bali-one-to-one-couples-and-villa-groups-explained': 'Private Yoga in Bali: Solo, Couples, Groups',
  '/resources/two-three-or-four-weeks-choosing-a-fitness-programme-for-your-stay': '2, 3 or 4 Week Fitness Programme for Your Stay',
  '/resources/home-personal-training-in-jakarta-how-to-set-up-your-first-session': 'Home Private Strength Training Jakarta: First Session',
  '/resources/private-yoga-in-a-jakarta-apartment-space-access-and-pair-pricing': 'Private Yoga in a Jakarta Apartment',
  '/resources/personal-trainer-in-bali-what-a-managed-in-villa-session-includes': 'Personal Trainer in Bali: In-Villa Sessions',
  '/resources/personal-trainer-bali-prices-how-to-compare-quotes-like-for-like': 'Personal Trainer Bali Prices Compared',
  '/resources/personal-trainer-in-seminyak-petitenget-villas-and-in-zone-rates': 'Personal Trainer Seminyak & Petitenget Villas',
  '/resources/personal-trainer-in-ubud-travel-access-and-outer-zone-rates': 'Personal Trainer in Ubud: Travel & Access',
  '/resources/private-yoga-prices-in-bali-duration-travel-and-group-size': 'Private Yoga Prices in Bali',
  '/resources/personal-trainer-in-canggu-villa-access-and-in-zone-rates': 'Personal Trainer in Canggu: Villa Sessions',
  '/resources/extra-people-and-pair-pricing-yoga-training-and-boxing': 'Pair & Group Pricing: Yoga, Training, Boxing',
  '/resources/mat-pilates-at-home-what-you-need-and-what-you-do-not': 'Mat Pilates at Home: What You Need',
  '/resources/guided-meditation-at-home-what-the-hour-is-and-is-not': 'Guided Meditation at Home: What to Expect',
  '/resources/private-yoga-or-mat-pilates-choosing-a-home-session': 'Private Yoga or Mat Pilates at Home?',
  '/resources/sixty-or-ninety-minutes-how-home-session-duration-is-quoted': '60 or 90 Minute Home Sessions: Pricing',
  '/resources/what-to-put-in-a-whatsapp-enquiry-for-a-home-trainer': 'How to Book a Home Trainer on WhatsApp',
  '/resources/private-boxing-fitness-at-home-what-pad-only-means': 'Private Boxing Fitness at Home',
  '/resources/mobility-coaching-at-home-what-it-is-and-is-not': 'Mobility Coaching at Home: What to Expect',
  '/resources/what-your-quote-contains': 'What Your Quote Contains | PersonalFitness.id',
  '/resources/train-in-a-bali-villa': 'How to Set Up a Villa for a Session',
  '/resources/programmes-versus-drop-in': 'Session Packs: Which Is Better Value?',
}

function postRecords(): SeoRecord[] {
  const posts: SeoRecord[] = blogPosts.map((post) => {
    const landing = canonicalPath(post.landingPage)
    const cityPath = post.city.includes('Bali') && !post.city.includes('Jakarta') ? '/bali' : post.city.includes('Jakarta') && !post.city.includes('Bali') ? '/jakarta' : undefined
    const related: SeoLink[] = [
      ...(!isNoindexPath(landing) ? [{ to: landing, label: post.landingLabel || post.service }] : [{ to: '/services', label: 'All private fitness services' }]),
      ...(cityPath ? [{ to: cityPath, label: post.city + ' sessions' }] : []),
      { to: '/', label: 'Private fitness homepage' },
      { to: '/pricing', label: 'Packages and quotes' },
      ...blogPosts.filter((item) => item.slug !== post.slug && !isNoindexPath('/resources/' + item.slug) && (item.service === post.service || item.city === post.city || item.service === 'Booking')).slice(0, 3).map((item) => ({ to: '/resources/' + item.slug, label: item.primaryQuery })),
    ]
    return {
      path: '/resources/' + post.slug,
      primaryKeyword: post.primaryQuery,
      title: GUIDE_TITLES['/resources/' + post.slug] || post.title,
      description: post.description,
      group: 'post' as const,
      lastmod: post.date,
      related: uniqueLinks(related).slice(0, 8),
      crumbs: post.lang === 'id'
        ? [{ to: '/id', label: 'Beranda' }, { to: '/resources', label: 'Panduan (EN)' }, { to: '/resources/' + post.slug, label: post.title }]
        : [HOME, BLOG, { to: '/resources/' + post.slug, label: post.title }],
    }
  })
  const notes: SeoRecord[] = resources.map((item) => ({
    path: '/resources/' + item.slug,
    primaryKeyword: item.title.toLowerCase(),
    title: GUIDE_TITLES['/resources/' + item.slug] || item.title,
    description: item.summary.length < 120 ? item.summary + ' Practical steps for a villa or home session in Bali or Jakarta, with a written quote before you pay.' : item.summary,
    group: 'post' as const,
    lastmod: TODAY,
    related: [
      { to: '/resources', label: 'All guides' },
      { to: '/', label: 'Homepage' },
      { to: '/contact', label: 'Use this in an enquiry' },
      { to: '/resources/what-to-put-in-a-whatsapp-enquiry-for-a-home-trainer', label: 'WhatsApp enquiry template' },
      { to: '/pricing', label: 'Packages and quotes' },
    ],
    crumbs: [HOME, BLOG, { to: '/resources/' + item.slug, label: item.title }],
  }))
  return [...posts, ...notes]
}

const allRecords: SeoRecord[] = [...hubs, ...serviceRecords(), ...cityServiceRecords(), ...areaRecords(), ...postRecords()]
const byPath = new Map(allRecords.map((item) => [item.path, item]))

export function canonicalPath(pathname: string) {
  const clean = pathname.replace(/\/$/, '') || '/'
  const redirect = getRedirectTarget(clean)
  if (redirect) return redirect
  const parts = clean.split('/').filter(Boolean)
  if (parts[0] === 'services' && parts[1]) return '/' + parts[1]
  if ((parts[0] === 'bali' || parts[0] === 'jakarta') && (parts[1] === 'mobility' || parts[1] === 'mobility-coaching')) return '/mobility-coaching'
  if (clean === '/blog') return '/resources'
  if (clean === '/locations') return '/service-areas'
  if (clean === '/professionals') return '/professional-standards'
  if (clean === '/wellness-plan' || clean === '/fitness-programmes') return '/programmes'
  return clean
}

export function getSeo(pathname: string): SeoRecord | undefined {
  const path = canonicalPath(pathname)
  const record = byPath.get(path)
  const override = seoOverride(path)
  if (!record || !override) return record
  return { ...record, title: override.title || record.title, description: override.description || record.description }
}

/** Support guides locked to a money page in src/data/seo/keyword-map.json (docs/SEO_SYSTEM.md). */
const SUPPORT_BY_TARGET = new Map<string, string[]>()
for (const [path, entry] of Object.entries((keywordMap as { pages: Record<string, { type: string; target?: string }> }).pages)) {
  if (entry.type === 'support' && entry.target) SUPPORT_BY_TARGET.set(entry.target, [...(SUPPORT_BY_TARGET.get(entry.target) || []), path])
}

/** Published guides that support this money page, newest first, as related-guide links. */
export function supportGuidesFor(pathname: string): SeoLink[] {
  return (SUPPORT_BY_TARGET.get(canonicalPath(pathname)) || [])
    .filter((path) => !isNoindexPath(path))
    .map((path) => getSeo(path))
    .filter((record): record is SeoRecord => Boolean(record))
    .sort((a, b) => b.lastmod.localeCompare(a.lastmod))
    .map((record) => ({ to: record.path, label: record.title.replace(/ \| PersonalFitness\.id$/, '') }))
}

export function relatedFor(pathname: string) {
  const record = getSeo(pathname)
  if (!record) return []
  return uniqueLinks([...supportGuidesFor(pathname).slice(0, 3), ...record.related]).filter((link) => {
    const base = canonicalPath(link.to.split(/[?#]/)[0])
    return base !== canonicalPath(pathname) && !isNoindexPath(base)
  })
}

export function crumbsFor(pathname: string) {
  return getSeo(pathname)?.crumbs || [HOME]
}

export function indexableSeoRecords() {
  const held = new Set<string>(HELD_SERVICE_SLUGS)
  const core = new Set<string>(CORE_SERVICE_SLUGS)
  const cityReleased = new Set<string>(CITY_SERVICE_RELEASED)
  return whereIndexable(allRecords, (item) => item.path).filter((item, index, list) => {
    if (list.findIndex((entry) => entry.path === item.path) !== index) return false
    if (isNoindexPath(item.path) || !isIndexablePath(item.path)) return false
    const parts = item.path.split('/').filter(Boolean)
    if (item.path === '/reviews' || item.path === '/professionals' || item.path === '/wellness-plan') return false
    if (parts[0] === 'professionals') return false
    const serviceSlug = parts[0] === 'services' || parts[0] === 'bali' || parts[0] === 'jakarta' ? parts[1] : parts[0]
    if (serviceSlug && held.has(serviceSlug)) return false
    if (serviceSlug && services.some((entry) => entry.slug === serviceSlug) && !core.has(serviceSlug) && !held.has(serviceSlug)) return false
    if ((parts[0] === 'bali' || parts[0] === 'jakarta') && parts[1] && core.has(parts[1]) && !cityReleased.has(parts[1])) return false
    return true
  })
}

export const specialismSlugs = SPECIALISMS
