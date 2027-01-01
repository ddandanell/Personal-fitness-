import { isIndexablePath } from '@/data/seo/governance'
import { waGeneral, waGroup, waPack } from '@/data/whatsapp'
import { PolicySummary } from '@/components/PolicyLines'
import { responsiveSource } from '@/components/EditorialPhoto'
import { ArrowUpRight, Check, Plus, ShieldCheck } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import { Eyebrow, IntroText, PageIntro, ParallaxImage, SectionTitle } from '@/components/Primitives'
import { CtaBand, LocationClusters, ProgrammeGrid, Prose } from '@/components/SiteBlocks'
import { TravelTeaser } from './TravelTraining'
import QuoteRequest from '@/components/QuoteRequest'
import WellnessSchedule from '@/components/WellnessSchedule'
import { DirectoryPlanningGuide } from '@/components/DirectoryPlanningGuide'
import { areas, cancellationRules } from '@/data/catalog'
import { indexableServices, publicServices, allowsGroup, sessionPhoto } from '@/data/publicOffer'

import { COMPANY_EMAIL, COMPANY_EMAIL_HREF } from '@/data/company'
import { faqs, getResource, resources } from '@/data/content'
import StructuredData from '@/components/StructuredData'
import { packServiceJsonLd, priceCatalogJsonLd, collectionJsonLd, contactPageJsonLd, faqJsonLd } from '@/lib/schema'
import { trackChoice, trackWhatsApp } from '@/lib/analytics'
import { WHATSAPP_DISPLAY } from '@/lib/whatsapp'
import NotFound from './NotFound'
import { MIN_PERSONAL_SESSIONS, PACK_SIZES, PRICING, formatPrice } from '@/data/pricing'
import { PackPriceTable, GroupPriceTable } from '@/components/PriceTables'
import { InteractiveSessionPlanner } from '@/components/InteractiveSessionPlanner'
import { seoOverride } from '@/data/seoOverrides'

const PRICING_SEO = seoOverride('/pricing')

const travelZones = [
  ['Bali in-zone', 'Included', 'Canggu and Seminyak. Travel is already included.'],
  ['Canggu, Seminyak, Sanur and Ubud', 'Travel included', 'Travel is included in these areas. For other areas, send your address and we confirm travel in your written quote.'],
  ['Jakarta in-zone', 'Included', 'South and Central Jakarta. Building access is collected before confirmation.'],
  ['North, West, East Jakarta', 'By quote', 'Send your address; we confirm instructor availability for it.'],
]

const quoteSteps = [
  ['Service and format', 'The session type, such as strength training, yoga or Pilates, and the format you choose.'],
  ['People and length', 'How many people take part, how long each session runs and how many sessions you want.'],
  ['Travel', 'Travel is included in the four named Bali areas. South and Central Jakarta include travel; for other Jakarta areas, send your address and we confirm instructor availability.'],
  ['Package', 'Blocks of 3, 5 and 10 sessions, and larger packages for villas and retreats, are quoted together so the written quote shows one clear total.'],
]

const pricingFaqWording: Record<string, string> = {
  'Which Bali areas are in-zone?': 'Travel is included across Canggu (including Berawa, Batu Bolong, Pererenan and Echo Beach), Seminyak (including Petitenget), Sanur and Ubud. For other areas, send your address and we confirm travel in your written quote.',
  'Which Jakarta areas are in-zone?': 'South Jakarta pockets including Kemang, Senopati, SCBD, Kebayoran, Cilandak, Pondok Indah and Kuningan, plus Central Jakarta pockets including Menteng, Gondangdia and Thamrin, are in-zone. For North Jakarta (Kelapa Gading, Sunter, Pluit, PIK), West Jakarta (Puri Indah, Kebon Jeruk) and East Jakarta (Rawamangun, Pulomas), send your address and we confirm instructor availability. BSD is outside DKI and is quoted or declined.',
  'Do you cover the whole of Bali or Jakarta?': 'No. We publish clusters we can honour. Travel is included in the four named Bali areas; for other Bali areas, send your address and we confirm travel in your written quote. Jakarta coverage and travel follow its published clusters.',
}
const priceFaqKeys = [
  'How do I book a personal trainer in Bali on WhatsApp?',
  'Is Canggu in-zone for a personal trainer?',
  'What should I write in the first WhatsApp?',
  'Can I book a personal trainer in South Jakarta?',
  'How much does a session cost?',
  'Is the quote the final price?',
  'Which Bali areas are in-zone?',
  'Which Jakarta areas are in-zone?',
  'Can two people share a session?',
  'How do programmes work?',
  'Do you cover the whole of Bali or Jakarta?',
  'How do I pay?',
]

export function Programmes() {
  return (
    <>
      <StructuredData data={packServiceJsonLd()} />
      <PageIntro eyebrow="Personal packs · Minimum 3 sessions" title="Personal training packs: 3, 5 or 10 sessions." description="Personal training comes in packs of 3, 5 or 10 sessions. Minimum 3 sessions. Every pack is quoted in writing for your dates.">
        <a href="#schedule-builder" className="button button-primary">Plan my sessions<ArrowUpRight size={16} /></a>
      </PageIntro>
      <section className="section">
        <div className="shell">
          <div className="pf-answer-box" style={{ marginBottom: '2rem' }}>
            <p className="eyebrow">Packages Direct Answer</p>
            <h2>Which personal training package fits your Bali or Jakarta stay?</h2>
            <p>Personal training packages come in 3, 5 or 10 prepaid 60-minute sessions with one named instructor assigned across your dates and a clear validity window written on your quote. Choose a 3-session pack for a short visit, 5 sessions for one to two weeks, or 10 sessions for the lowest published per-session rate on longer stays and resident routines. Training with 3 to 10 people at once? Book a flat-rate group session instead.</p>
            <div className="pf-answer-grid">
              <div>
                <strong>Mix disciplines on request</strong>
                <span>Ask to combine strength, yoga, Pilates or mobility inside one written stay block.</span>
              </div>
              <div>
                <strong>Two-address flexibility</strong>
                <span>Moving between Canggu, Seminyak, Sanur or Ubud mid-pack? We re-check the second address in writing.</span>
              </div>
              <div>
                <strong>24-hour rescheduling</strong>
                <span>Free rescheduling up to 24 hours before your session, if supply allows. Inside 24 hours, the session is charged.</span>
              </div>
            </div>
          </div>
          <div style={{ marginBottom: '2.25rem' }}>
            <InteractiveSessionPlanner
              defaultCity="Bali"
              heading="Compare 3, 5 and 10-session personal packs."
              subheading="Switch between Bali and Jakarta, pick a discipline and preview exact published pack totals."
            />
          </div>
          <ProgrammeGrid /><div style={{ marginTop: 28 }}><h2>Pack prices by discipline</h2><PackPriceTable /><p className="small muted mix-note">Want to mix disciplines in one pack? Tell us when you ask for your written quote.</p></div><p className="small muted" style={{ marginTop: 18 }}>Personal training is sold in packs only, minimum 3 sessions. For 3 or more people at once, book a <Link to="/group-sessions">group session</Link> at one flat price.</p></div></section>
      <section className="section-compact section-light">
        <div className="shell split-feature">
          <div>
            <h2>What you are actually buying.</h2>
            <p style={{ marginTop: 18 }}><Link to="/resources/two-three-or-four-weeks-choosing-a-fitness-programme-for-your-stay" className="text-link">How to choose a 2, 3 or 4 week block<ArrowUpRight size={15} /></Link></p>
          </div>
          <ul className="check-list large-list">
            {['A named session count, not an open membership', 'The instructor is named on the written quote', 'A validity window for unused sessions, written on the quote', 'Free rescheduling up to 24 hours before your session, if supply allows. Inside 24 hours, the session is charged. Your written quote confirms the payment terms for your pack.'].map((item) => <li key={item}><Check size={19} />{item}</li>)}
          </ul>
        </div>
      </section>
      <section className="section-compact">
        <div className="shell split-feature">
          <div>
            <Eyebrow>Packs vs. ad-hoc drop-ins</Eyebrow>
            <h2>Why structured packs deliver better results than isolated drop-ins.</h2>
            <p className="large-copy">Booking 3, 5 or 10 sessions as one written pack lets your assigned instructor track loads, posture, and recovery from visit one instead of restarting an intake every time.</p>
          </div>
          <div className="pf-compare-wrap" tabIndex={0}>
            <table className="pf-compare-table">
              <thead>
                <tr>
                  <th scope="col">Factor</th>
                  <th scope="col">Personal Pack (3, 5 or 10)</th>
                  <th scope="col">Ad-Hoc Drop-In Approach</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Coach continuity</th>
                  <td>Same assigned instructor confirmed across your dates, with backup cover if needed.</td>
                  <td>Rotating availability and repeated warm-up assessments.</td>
                </tr>
                <tr>
                  <th scope="row">Progression &amp; value</th>
                  <td>Lower per-session price on 5- and 10-session packs with planned progression.</td>
                  <td>Higher administrative overhead per visit and no multi-week arc.</td>
                </tr>
                <tr>
                  <th scope="row">3+ guests together</th>
                  <td>Book a flat-price <Link to="/group-sessions">group session</Link> for 3–10 guests instead.</td>
                  <td>Often billed unpredictably per head on arrival.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <TravelTeaser light={false} eyebrow="Travel assignment" title="One week, two weeks or a custom travel assignment." copy="For an island stay, private residence or yacht charter, a travel assignment replaces a session pack: one professional, one plan for the whole stay, with sessions planned around arrival days and excursions. Everything is agreed in writing in one proposal." />
      <section className="section">
        <div className="shell">
          <div className="section-title"><div><Eyebrow>Planner</Eyebrow><h2>Build a weekly rhythm, then continue in WhatsApp.</h2></div></div>
          <WellnessSchedule />
        </div>
      </section>
      <CtaBand dark title="Quote a 3, 5 or 10 session block." copy="Pick the city and service first, then ask for a written quote for the block." to="/pricing" label="Request a quote" />
    </>
  )
}

export function ServiceAreas() {
  const bali = areas.filter((area) => area.city === 'Bali' && !area.parent)
  return (
    <>
      <PageIntro
        eyebrow="Service areas"
        title="Clusters, not island-wide coverage."
        description="Travel is included in our core Bali and Jakarta areas. Extended neighbourhoods are quoted after a timing check, and remote Indonesia assignments are coordinated nationwide."
      >
        <div className="cluster">
          <Link to="/bali" className="btn-primary">
            Bali areas
            <ArrowUpRight size={16} />
          </Link>
          <Link to="/jakarta" className="btn-secondary">
            Jakarta areas
          </Link>
          <Link to="/solutions/remote-indonesia" className="btn-ghost">
            Remote Indonesia
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </PageIntro>

      <section className="sol-section sol-section--dark">
        <div className="shell sol-split">
          <div>
            <Eyebrow light>Travel treatment</Eyebrow>
            <h2>Where travel is included, and how extended routes work.</h2>
            <p className="sol-lead" style={{ color: 'rgba(245, 242, 236, 0.82)' }}>
              We publish honest area boundaries so coaches arrive punctually and refreshed. If a route cannot be honoured reliably, we tell you upfront.
            </p>
          </div>
          <ul className="check-list large-list">
            {[
              'Bali in-zone: travel is included in Canggu, Seminyak, Sanur and Ubud. Other Bali areas on request.',
              'Jakarta in-zone: travel is included in South and Central Jakarta (Kemang, Senopati, SCBD, Menteng, Thamrin and surrounds).',
              'North, West and East Jakarta: available by request after a timing check.',
              'Parking, building access fees and pool entry stay extra only where a property charges them.',
            ].map((item) => (
              <li key={item}>
                <Check size={19} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sol-section">
        <div className="shell">
          <div className="sol-section-head">
            <div>
              <Eyebrow>Bali</Eyebrow>
              <h2>Villa and home clusters we publish.</h2>
              <p className="sol-lead">Open the Bali hub for session formats, or select your neighbourhood below for villa access and travel notes.</p>
            </div>
            <Link to="/bali" className="text-link">
              Bali overview
              <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="area-grid">
            {bali.map((area) => (
              <Link to={'/bali/' + area.slug} className="area-card" key={area.slug}>
                <p className="eyebrow">{area.cluster}</p>
                <h3>{area.name}</h3>
                <p>{area.travelQuote ? 'Available by request after a timing check' : 'In-zone travel included'}</p>
              </Link>
            ))}
          </div>
          <div className="cluster" style={{ marginTop: 28 }}>
            {isIndexablePath('/group-sessions') && <Link to="/group-sessions" className="text-link">Group sessions at your villa<ArrowUpRight size={15} /></Link>}
              <Link to="/bali/personal-training" className="text-link">Private Strength Training in Bali<ArrowUpRight size={15} /></Link>
            <Link to="/bali/private-yoga" className="text-link">Private yoga in Bali<ArrowUpRight size={15} /></Link>
            <Link to="/pricing" className="text-link">Packages and quotes<ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="sol-section sol-section--stone">
        <div className="shell">
          <div className="sol-section-head">
            <div>
              <Eyebrow>Jakarta</Eyebrow>
              <h2>Home and apartment clusters we publish.</h2>
              <p className="sol-lead">South and Central Jakarta are in-zone, including named neighbourhood pages. Other municipalities are quoted by request.</p>
            </div>
            <Link to="/jakarta" className="text-link">
              Jakarta overview
              <ArrowUpRight size={15} />
            </Link>
          </div>
          <LocationClusters city="Jakarta" />
          <div className="cluster" style={{ marginTop: 28 }}>
            <Link to="/jakarta/personal-training" className="text-link">Private Strength Training in Jakarta<ArrowUpRight size={15} /></Link>
            <Link to="/jakarta/private-yoga" className="text-link">Private yoga in Jakarta<ArrowUpRight size={15} /></Link>
            <Link to="/contact" className="text-link">Check a building<ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="sol-section">
        <div className="shell sol-split">
          <div>
            <Eyebrow>Nationwide &amp; Archipelago</Eyebrow>
            <h2>Nationwide &amp; Remote Indonesia Assignments.</h2>
            <p className="sol-lead">
              Beyond Bali and Jakarta, we deploy qualified personal trainers and wellness specialists to private islands, superyachts, phinisi charters, remote eco-resorts and private estates across Lombok, Sumba, Komodo, Raja Ampat, Sumbawa and Mentawai.
            </p>
            <div className="cluster" style={{ marginTop: '1.5rem' }}>
              <Link to="/solutions/remote-indonesia" className="btn-primary">
                Explore Remote Indonesia Assignments
                <ArrowUpRight size={16} />
              </Link>
              <Link to="/travel-personal-trainer" className="btn-secondary">
                Travel personal trainer
              </Link>
              <Link to="/yacht-personal-trainer" className="btn-ghost">
                Yacht personal trainer
              </Link>
            </div>
          </div>
          <div className="sol-card">
            <p className="sol-card-tag">Remote Assignment Formats</p>
            <h3>Short charters, seasonal stays or long-term placements.</h3>
            <ul className="sol-checklist">
              <li><Check size={17} /><span>3–14 day private yacht charters and island stays</span></li>
              <li><Check size={17} /><span>1–3 month seasonal residencies for boutique resorts and retreats</span></li>
              <li><Check size={17} /><span>Long-stay instructors for private estates and remote sites</span></li>
              <li><Check size={17} /><span>Travel, accommodation, portable equipment kit and schedule agreed in one written proposal</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand title="Check your address or destination." copy="Area name and venue type are enough. A pin can wait until we prepare your written quote." to="/contact" label="Check availability" />
      <DirectoryPlanningGuide />
    </>
  )
}

export function Standards() {
  return (
    <>
      <PageIntro eyebrow="Standards" title="The right professional for the exact service." description="A professional is not “on the team” in the abstract. They are approved for a service, a city cluster, a language and a commercial term. That approval expires and can be suspended." />
      <section className="section">
        <div className="content-shell process-list">
          {[
            ['01', 'Identity and work eligibility', 'We confirm who is arriving at your door. Identity and work-eligibility documents are collected before a first session.'],
            ['02', 'Discipline competence', 'Private Strength Training, yoga, mat Pilates, mobility, boxing and meditation are separate approvals.'],
            ['03', 'Practical delivery', 'A session in a real villa or apartment, not only a studio CV.'],
            ['04', 'Safety and conduct', 'Safeguarding, data conduct and a way to suspend someone quickly.'],
            ['05', 'Backup', 'A backup instructor is named where available. We will not confirm a session we cannot staff.'],
          ].map(([n, t, c]) => <article key={n}><span className="process-number">{n}</span><div><h2>{t}</h2><p>{c}</p></div></article>)}
          <p>See how <Link to="/team">our team</Link> matches coaches to <Link to="/services">individual services</Link> and read our <Link to="/safety">session safety guidance</Link>.</p>
        </div>
      </section>
      <CtaBand dark title="Ask who would be sent." copy="You can name a preference. Confirmation still waits on the diary and a written quote." to="/contact" label="Check availability" />
    </>
  )
}

export function Resources() {
  return (
    <>
      <PageIntro eyebrow="Guides" title="Practical pages, not keyword filler." description="Villa setup, Jakarta access, how a quote is built, beginners, pairs and programmes." />
      <section className="section">
        <div className="shell resource-grid">
          {resources.map((item) => (
            <Link to={`/resources/${item.slug}`} className="resource-card" key={item.slug}>
              <p className="eyebrow">{item.eyebrow} · {item.minutes} min</p>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}

export function ResourceArticle() {
  const { slug } = useParams()
  const article = slug ? getResource(slug) : undefined
  if (!article) return <NotFound />
  return (
    <>
      <PageIntro eyebrow={article.eyebrow} title={article.title} description={article.summary} />
      <section className="section">
        <div className="content-shell privacy-prose">
          {article.body.map((p) => <p key={p}>{p}</p>)}
          <Link to="/contact" className="button button-primary">Use this in an enquiry<ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </>
  )
}

const solutionsFaqs: [string, string][] = [
  [
    'Do you supply complete coaching teams and equipment for retreats in Bali or Indonesia?',
    'Yes. Our Retreat Solutions cover multi-disciplinary coaches (strength, yoga, mat Pilates, mobility, recovery and pad work), portable commercial-grade equipment delivery and an on-site lead coordinator—agreed in one written proposal.',
  ],
  [
    'Can you run ongoing weekly corporate wellness sessions for our office in Bali or Jakarta?',
    'Yes. We structure recurring 1x or 2x/week company fitness programs, executive sessions and quarterly wellness days with a consistent lead coach, guaranteed backup cover and consolidated monthly invoicing.',
  ],
  [
    'How do travel agencies, DMCs and concierges work with PersonalFitness.id?',
    'Travel agencies, DMCs and villa management groups receive one dedicated trade coordinator for private family stays, group packages and multi-stop itineraries across Bali and Indonesia, with clear written proposals and agency-friendly billing.',
  ],
  [
    'Can your personal trainers travel to yachts, private islands or remote resorts?',
    'Yes. Through Remote Indonesia Assignments, our qualified, English-speaking instructors travel for short-term charters (3–14 days), seasonal residencies (1–3 months) or long-term embedded placements anywhere in Indonesia, including Komodo, Raja Ampat, Sumba and Lombok.',
  ],
]

const b2bSolutionCards = [
  {
    tag: 'Retreats',
    title: 'Retreat Teams & Gear',
    copy: 'Multi-disciplinary coaching rosters, portable equipment supply and daily on-site coordination for retreats.',
    to: '/solutions/retreats',
    cta: 'Retreat solutions',
  },
  {
    tag: 'Corporate',
    title: 'Corporate Wellness',
    copy: 'Ongoing weekly staff fitness (1x–2x/week or custom) for Bali and Jakarta offices with backup cover.',
    to: '/solutions/corporate',
    cta: 'Corporate programs',
  },
  {
    tag: 'Travel Trade',
    title: 'Travel Agencies & DMCs',
    copy: 'Group and family wellness packages across single-stay or multi-stop itineraries throughout Indonesia.',
    to: '/solutions/travel-agencies',
    cta: 'Travel agency packages',
  },
  {
    tag: 'Archipelago',
    title: 'Remote Indonesia Assignments',
    copy: 'Our instructors on yachts, private islands, remote resorts and private estates, short or long term.',
    to: '/solutions/remote-indonesia',
    cta: 'Remote assignments',
  },
]

export function FaqPage() {
  return (
    <>
      <StructuredData data={faqJsonLd([...faqs, ...solutionsFaqs])} />
      <PageIntro
        eyebrow="Questions"
        title="Personal trainer Bali and Jakarta, common questions."
        description="Practical answers on written quotes, in-zone areas, equipment, 24-hour rescheduling, private session packs and turnkey B2B wellness solutions across Indonesia."
      >
        <div className="cluster">
          <Link to="/pricing" className="btn-primary">
            Packages &amp; quotes
            <ArrowUpRight size={16} />
          </Link>
          <Link to="/contact" className="btn-secondary">
            Check availability
          </Link>
        </div>
      </PageIntro>

      <section className="sol-section">
        <div className="content-shell sol-faq-list">
          <div className="section-title">
            <div>
              <Eyebrow>Private sessions</Eyebrow>
              <h2>Quotes, areas, equipment and booking rules.</h2>
              <p>For one or two people, <Link to="/programmes">compare private packs</Link>. For three or more, see <Link to="/group-sessions">group sizes and session prices</Link>. Read <Link to="/how-it-works">how to confirm a booking</Link>.</p>
            </div>
          </div>
          {faqs.map(([q, a]) => (
            <details className="faq-item sol-faq-item" key={q}>
              <summary>
                <span>{q}</span>
                <Plus size={20} />
              </summary>
              <div className="faq-body">
                <p>{a}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="sol-section sol-section--stone" id="solutions-faq">
        <div className="content-shell sol-faq-list">
          <div className="section-title">
            <div>
              <Eyebrow>B2B &amp; Group Operations</Eyebrow>
              <h2>Solutions, Retreats, Corporate &amp; Remote Assignments.</h2>
              <p>Common questions for retreat hosts, HR leads, travel agencies, DMCs and remote property or yacht operators.</p>
            </div>
          </div>
          {solutionsFaqs.map(([q, a]) => (
            <details className="faq-item sol-faq-item" key={q}>
              <summary>
                <span>{q}</span>
                <Plus size={20} />
              </summary>
              <div className="faq-body">
                <p>{a}</p>
              </div>
            </details>
          ))}
          <div className="cluster" style={{ marginTop: '1.5rem' }}>
            <Link to="/solutions" className="btn-primary">
              Explore all Solutions
              <ArrowUpRight size={16} />
            </Link>
            <Link to="/solutions/retreats" className="btn-secondary">Retreats</Link>
            <Link to="/solutions/corporate" className="btn-secondary">Corporate</Link>
            <Link to="/solutions/travel-agencies" className="btn-secondary">Travel Agencies</Link>
            <Link to="/solutions/remote-indonesia" className="btn-secondary">Remote Indonesia</Link>
          </div>
        </div>
      </section>

      <CtaBand
        dark
        title="Have a specific question about your venue or itinerary?"
        copy={`Send your discipline, city, area, dates and headcount via Contact, WhatsApp ${WHATSAPP_DISPLAY}, or ${COMPANY_EMAIL}. Keep health records, ID photos and card numbers out of chat.`}
      />
    </>
  )
}

export function ServicesHub() {
  return (
    <>
      <StructuredData
        data={collectionJsonLd(
          'Private fitness sessions at home',
          '/services',
          'Private Strength Training, private yoga, mat Pilates, mobility coaching, boxing fitness, dance fitness and guided meditation at your villa or home in Bali and Jakarta.',
          indexableServices.map((service) => ({ name: service.title, url: '/' + service.slug })),
        )}
      />
      <PageIntro
        eyebrow="Private disciplines"
        title="Private sessions at your villa or home."
        description="Seven tailored disciplines: strength training, private yoga, mat Pilates, mobility coaching, dance fitness, pad-only boxing and guided meditation. Portable equipment brought to you, quoted in writing before payment."
      >
        <div className="cluster">
          <Link to="/pricing" className="btn-primary">
            Packages &amp; quotes
            <ArrowUpRight size={16} />
          </Link>
          <Link to="/contact" className="btn-secondary">
            Request availability
          </Link>
        </div>
      </PageIntro>

      <section className="sol-section">
        <div className="shell">
          <h2>Choose an activity for your goal</h2>
          <p className="sol-lead">For a stronger lifting routine, start with strength training. For control on the mat, try Pilates. Choose yoga for a flowing practice, mobility for a focused range of motion, or dance fitness for a workout set to music.</p>
          <div className="service-card-grid">
            {indexableServices.map((service, index) => (
              <Link to={`/${service.slug}`} className="service-card" key={service.slug}>
                <div className="service-card-image">
                  <img
                    src={sessionPhoto(service.slug, service.image)}
                    srcSet={responsiveSource(sessionPhoto(service.slug, service.image))}
                    sizes="(max-width: 700px) 90vw, 24vw"
                    alt={service.imageAlt}
                    width="800"
                    height="870"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <span className="service-index">0{index + 1}</span>
                <h3>{service.title}</h3>
                <p>Bali · Jakarta · {service.durationMin} min</p>
                <span className="text-link">
                  Explore {service.title.toLowerCase()}
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sol-section">
        <div className="shell">
          <h2>Which activities can you book together?</h2>
          <p className="sol-lead">Choose a <Link to="/programmes">private pack</Link> for three or more visits or book one <Link to="/group-sessions">group session</Link> at a time.</p>
          <div className="price-scroll" tabIndex={0}>
            <table className="wellness-price-table">
              <thead><tr><th scope="col">Activity</th><th scope="col">Private pack</th><th scope="col">Group of 3+</th></tr></thead>
              <tbody>{publicServices.map(service => (
                <tr key={service.slug}>
                  <th scope="row">{service.title}</th>
                  <td>{service.slug === 'boxing-fitness' ? 'One guest' : 'One or two guests'}</td>
                  <td>{allowsGroup(service.slug) ? 'Available' : 'Private only'}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
          <p>A second guest costs extra per private visit. <Link to="/pricing">Compare pack totals and group prices</Link>. We confirm the space, equipment and instructor in writing before payment.</p>
        </div>
      </section>

      <section className="sol-section sol-section--stone">
        <div className="shell sol-split">
          <div>
            <Eyebrow>Session scope &amp; equipment</Eyebrow>
            <h2>Tailored to your space, goals and headcount.</h2>
            <p className="sol-lead">
              A shaded terrace, garden lawn, living area or residential gym is all you need. Your coach brings the agreed mats, bands or portable gear for the discipline you choose.
            </p>
            <p>
              Private strength training, private yoga, mat Pilates, mobility coaching, Zumba &amp; Dance Fitness and guided meditation are for one or two guests; a second guest costs extra per private visit. Boxing fitness is pad work for one guest only.
            </p>
            <div className="cluster" style={{ marginTop: '1.25rem' }}>
              <Link to="/bali" className="text-link">Bali areas<ArrowUpRight size={15} /></Link>
              <Link to="/jakarta" className="text-link">Jakarta areas<ArrowUpRight size={15} /></Link>
              {isIndexablePath('/group-sessions') && <Link to="/group-sessions" className="text-link">Compare group sessions<ArrowUpRight size={15} /></Link>}
              <Link to="/programmes" className="text-link">3, 5 &amp; 10-session packs<ArrowUpRight size={15} /></Link>
            </div>
          </div>
          <div className="sol-card">
            <p className="sol-card-tag">What is coordinated for you</p>
            <ul className="sol-checklist">
              {[
                'A qualified instructor for your discipline, named on the written quote',
                'Portable mats, bands, pads or recovery tools brought as agreed',
                'Venue suitability and villa or apartment access checked before confirmation',
                'One or two guests on private visits, second guest extra. Boxing is for one guest',
                'Free rescheduling up to 24 hours before your session, as supply allows',
              ].map((item) => (
                <li key={item}>
                  <Check size={17} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sol-section sol-section--dark">
        <div className="shell sol-split">
          <div>
            <Eyebrow light>Solutions for Organizations &amp; Groups</Eyebrow>
            <h2>Hosting a retreat, corporate program or group itinerary?</h2>
            <p className="sol-lead" style={{ color: 'rgba(245, 242, 236, 0.82)' }}>
              Scale any combination of our disciplines into a managed multi-coach program with portable equipment supply and a single coordinator across Bali, Jakarta and remote Indonesia.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', justifyContent: 'center' }}>
            <div className="cluster">
              <Link to="/solutions" className="button button-light">
                Explore Solutions Hub
                <ArrowUpRight size={16} />
              </Link>
              <Link to="/solutions/retreats" className="button button-outline-light">Retreats</Link>
              <Link to="/solutions/corporate" className="button button-outline-light">Corporate</Link>
              <Link to="/solutions/travel-agencies" className="button button-outline-light">Travel Agencies</Link>
            </div>
          </div>
        </div>
      </section>

      <TravelTeaser
        light={false}
        title="Travel and onboard personal training."
        copy="Staying on an island, at a private residence or on a yacht charter beyond Bali and Jakarta? We coordinate dedicated coaches for one week, two weeks or custom itineraries, agreed in one written proposal."
      />

      <CtaBand
        dark
        title="Check availability for your preferred window."
        copy="Share your city, area, discipline and a two-hour window. We reply with availability and a written quote."
        to="/contact"
        label="Request a written quote"
      />
    </>
  )
}

export function PricingPage() {
  return (
    <>
      <StructuredData data={priceCatalogJsonLd('en')} />
      <section className="sales-hero">
        <div className="shell sales-hero-grid">
          <div className="sales-hero-copy">
            <Eyebrow light>Packages &amp; written quotes · Bali, Jakarta &amp; Indonesia</Eyebrow>
            <h1>{PRICING_SEO?.h1 || 'Personal trainer prices in Bali and Jakarta'}</h1>
            <p className="hero-lede">
              {PRICING_SEO?.intro ? (
                <IntroText text={PRICING_SEO.intro} />
              ) : (
                'Clear packages and written quotes tailored to your stay, group or organization. You see the named coach, full inclusions and 24-hour terms in writing before you commit.'
              )}
            </p>
            <div className="cluster">
              <a href="#quote-request" className="btn-primary">
                Request a Written Quote
                <ArrowUpRight size={17} />
              </a>
              <Link to="/solutions" className="button button-outline-light">
                B2B &amp; Group Proposals
              </Link>
            </div>
            <p className="hero-micro">
              <ShieldCheck size={16} />
              Written quote before payment · Coach named in advance · No hidden fees
            </p>
          </div>
          <ParallaxImage
            src="/images/sessions/real/pricing-indra.webp"
            alt="Indra coaching a client one to one on a cable machine in a villa gym"
            eager
            className="hero-session-image"
          />
        </div>
        <div className="shell hero-facts">
          <div>
            <strong>Personal Training Packs</strong>
            <span>3, 5 or 10-session blocks tailored to your stay.</span>
          </div>
          <div>
            <strong>Written Quote First</strong>
            <span>Full total, named instructor and terms before you pay.</span>
          </div>
          <div>
            <strong>Group Sessions</strong>
            <span>One flat price for up to {PRICING.groupSession.maxGuests} people.</span>
          </div>
        </div>
      </section>

      <section className="sol-section" id="rates">
        <div className="shell">
          <div className="sol-section-head">
            <div>
              <Eyebrow>Rates</Eyebrow>
              <h2>Group sessions and personal training packs.</h2>
              <p className="sol-lead">Book a group session one at a time, or personal training in packs of 3, 5 or 10 sessions. Minimum {MIN_PERSONAL_SESSIONS} sessions for personal training.</p>
            </div>
          </div>
          <div style={{ marginBottom: '2.25rem' }}>
            <InteractiveSessionPlanner
              defaultCity="Bali"
              neutralTravelWording
              heading="Preview your personal pack or group quote."
              subheading="Select your city, discipline and format to see exact published rates and open a pre-filled enquiry."
            />
          </div>
          <div className="pf-answer-box" style={{ marginBottom: '2.25rem' }}>
            <p className="eyebrow">Quick Answer</p>
            <h2>How much does a personal trainer session cost in Bali and Jakarta?</h2>
            <p>A 60-minute private session in a personal pack is priced by discipline tier and pack size (3, 5 or 10 visits), with lower per-session rates on 5- and 10-session blocks. For 3 to 10 people training together, one flat group-session fee covers the whole group. Every booking receives a written quote naming the instructor, total and 24-hour rescheduling terms before payment.</p>
            <div className="pf-answer-grid">
              <div>
                <strong>Personal packs (1–2 adults)</strong>
                <span>Choose 3, 5 or 10 visits. Add a second adult for {formatPrice(PRICING.secondPersonPerSession)} per session (boxing is 1 person only).</span>
              </div>
              <div>
                <strong>Group sessions (3–10 adults)</strong>
                <span>One flat price for 60 minutes on eligible disciplines. Over 10 guests is quoted separately in writing.</span>
              </div>
              <div>
                <strong>Bahasa Indonesia rates</strong>
                <span>Looking for Indonesian pricing? View the <Link to="/id/harga" className="text-link">Indonesian pricing guide</Link> for exact pack totals.</span>
              </div>
            </div>
          </div>
          <div className="pf-compare-wrap" style={{ marginBottom: '2.25rem' }} tabIndex={0}>
            <table className="pf-compare-table">
              <thead>
                <tr>
                  <th scope="col">Booking option</th>
                  <th scope="col">Headcount</th>
                  <th scope="col">Session minimum</th>
                  <th scope="col">Best for</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">3-session personal pack</th>
                  <td>1–2 adults</td>
                  <td>3 sessions</td>
                  <td>Short villa stays, trial routines or first-time private coaching in one city.</td>
                </tr>
                <tr>
                  <th scope="row">5-session personal pack</th>
                  <td>1–2 adults</td>
                  <td>5 sessions</td>
                  <td>One- to two-week stays balancing strength, yoga, Pilates or mobility with continuity.</td>
                </tr>
                <tr>
                  <th scope="row">10-session personal pack</th>
                  <td>1–2 adults</td>
                  <td>10 sessions</td>
                  <td>Residents and longer stays locking in the lowest published per-session pack rate.</td>
                </tr>
                <tr>
                  <th scope="row">Group session (flat rate)</th>
                  <td>3–10 adults</td>
                  <td>1 group session</td>
                  <td>Family villas, friend trips or retreats sharing one 60-minute class on eligible disciplines.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="price-tables-stack">
            <h3>Personal training packs</h3>
            <PackPriceTable />
            <p className="small muted mix-note">Want to mix disciplines in one pack? Tell us when you ask for your written quote.</p>
            <div className="cluster" style={{ margin: '6px 0 26px' }}>
              {PACK_SIZES.map((size) => <span className="cluster" key={size}><Link onClick={() => trackChoice('pack', size)} to={'/contact#programme=pack-' + size} className="text-link">Quote a {size}-session pack<ArrowUpRight size={15} /></Link><a onClick={() => trackWhatsApp('pricing_pack', { pack_size: String(size) })} href={waPack({ size })} target="_blank" rel="noopener noreferrer" className="text-link booking-wa">WhatsApp</a></span>)}
            </div>
            <h3>Group sessions</h3>
            <GroupPriceTable neutralWording />
            <div className="cluster"><Link to="/group-sessions" className="sol-card-link">Group sessions<ArrowUpRight size={15} /></Link><a href={waGroup()} target="_blank" rel="noopener noreferrer" className="text-link booking-wa">Ask about a group session on WhatsApp</a></div>
          </div>
          <p className="small muted" style={{ marginTop: 18 }}>
            Travel is included in Canggu, Seminyak, Sanur and Ubud, and in South and Central Jakarta. Your written quote confirms the total before you pay. Comparing options? Read our guides to{' '}
            <Link to="/resources/personal-trainer-bali-prices-how-to-compare-quotes-like-for-like">comparing Bali trainer quotes like for like</Link>,{' '}
            <Link to="/resources/personal-trainer-jakarta-prices-studio-home-and-managed-service-costs">Jakarta studio vs. managed home pricing</Link>, and{' '}
            <Link to="/resources/beginners-private-training">starting as a beginner</Link>.
          </p>
        </div>
      </section>

      <section className="sol-section sol-section--stone">
        <div className="shell">
          <div className="sol-section-head">
            <div>
              <Eyebrow>Personal training</Eyebrow>
              <h2>Personal training packs for your stay or routine.</h2>
              <p className="sol-lead">
                Choose a 3-session, 5-session or 10-session pack for your villa, residence or hotel. Minimum 3 sessions. Every pack is confirmed in writing for your location, discipline and headcount.
              </p>
            </div>
            <Link to="/programmes" className="text-link">
              Build a weekly schedule
              <ArrowUpRight size={15} />
            </Link>
          </div>
          <ProgrammeGrid />
          <div className="cluster" style={{ marginTop: '1.5rem' }}>
            <Link to="/services" className="text-link">Explore all 7 disciplines<ArrowUpRight size={15} /></Link>
            <Link to="/resources/what-your-quote-contains" className="text-link">What your written quote contains<ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="sol-section">
        <div className="shell">
          <div className="sol-section-head">
            <div>
              <Eyebrow>Organizations, Groups &amp; Remote Assignments</Eyebrow>
              <h2>B2B &amp; Custom Programs.</h2>
              <p className="sol-lead">
                Structured proposals and consolidated invoicing for retreats, corporate teams, travel agencies, DMCs and remote Indonesia deployments.
              </p>
            </div>
            <Link to="/solutions" className="text-link">
              View Solutions Hub
              <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="sol-grid-4">
            {b2bSolutionCards.map((item) => (
              <article className="sol-card" key={item.to}>
                <p className="sol-card-tag">{item.tag}</p>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
                <Link to={item.to} className="sol-card-link">
                  {item.cta}
                  <ArrowUpRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sol-section">
        <div className="shell">
          <SectionTitle
            eyebrow="What shapes your quote"
            title="Start with what you need. We include only what applies."
            copy="Every line is stated clearly in your written quote before payment. Nothing is assumed in chat."
          />
          <div className="quote-build">
            {quoteSteps.map(([title, copy], index) => (
              <article key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sol-section sol-section--dark">
        <div className="shell">
          <SectionTitle
            eyebrow="Travel & coverage"
            title="Travel included in our core Bali and Jakarta areas."
            copy="Travel is included across Canggu, Seminyak, Sanur and Ubud, plus South and Central Jakarta. Extended neighbourhoods and remote Indonesia routes are quoted in writing."
          />
          <div className="pricing-zone-grid">
            {travelZones.map(([title, status, copy]) => (
              <article key={title}>
                <span>{title}</span>
                <strong>{status}</strong>
                <p>{copy}</p>
              </article>
            ))}
          </div>
          <div className="cluster" style={{ marginTop: 32 }}>
            <Link to="/bali" className="button button-light">Bali areas</Link>
            <Link to="/jakarta" className="button button-outline-light">Jakarta areas</Link>
            <Link to="/service-areas" className="button button-outline-light">All service areas</Link>
            <Link to="/solutions/remote-indonesia" className="button button-outline-light">Remote Indonesia</Link>
          </div>
        </div>
      </section>

      <section className="sol-section" id="quote-request">
        <div className="shell">
          <SectionTitle
            eyebrow="Request your written quote"
            title="Share your details, then continue by email or WhatsApp."
            copy={`Choose your discipline, city, area and headcount. Send by email to ${COMPANY_EMAIL} or open a prefilled WhatsApp draft. Nothing is booked until you accept the written quote.`}
          />
          <QuoteRequest />
          <p className="small muted">Before sending your enquiry, review <Link to="/privacy">how we handle your data</Link> and our <Link to="/terms">booking terms</Link>.</p>
          <div style={{ marginTop: '1.25rem' }}>
            <PolicySummary />
          </div>
        </div>
      </section>

      <section className="sol-section sol-section--stone">
        <StructuredData data={faqJsonLd(faqs.filter(([question]) => priceFaqKeys.includes(question)).map(([question, answer]) => [question, pricingFaqWording[question] ?? answer] as [string, string]))} />
        <div className="content-shell sol-faq-list">
          <SectionTitle eyebrow="Questions" title="Quotes, travel and confirmation." />
          {faqs
            .filter(([question]) => priceFaqKeys.includes(question))
            .map(([question, answer]) => [question, pricingFaqWording[question] ?? answer] as const)
            .map(([question, answer]) => (
              <details className="faq-item sol-faq-item" key={question}>
                <summary>
                  <span>{question}</span>
                </summary>
                <div className="faq-body">
                  <p>{answer}</p>
                </div>
              </details>
            ))}
          <Link to="/faq" className="text-link">
            All questions
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      <section className="sol-section sol-section--dark">
        <div className="shell sol-split">
          <div>
            <Eyebrow light>Before you pay</Eyebrow>
            <h2>Rescheduling &amp; cancellation terms, in one place.</h2>
            <PolicySummary />
            <p style={{ color: 'rgba(245, 242, 236, 0.82)' }}>
              Your written quote repeats these terms and carries payment instructions. Never share card numbers, bank details or ID photos in WhatsApp.
            </p>
            <Link to="/refunds-rescheduling" className="text-link">
              Full refund &amp; rescheduling terms
              <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="meta-table">
            {cancellationRules.map(([k, v]) => (
              <div key={k}>
                <span>{k}</span>
                <strong>{v}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        dark
        title="Check availability for your dates."
        copy="City, area and a preferred two-hour window are enough to start. We confirm availability and reply with a written quote."
        to="/contact"
        label="Request a written quote"
      />
    </>
  )
}

export function ContactPage() {
  const { hash } = useLocation()
  const brief = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const params = new URLSearchParams(hash.slice(1))
    if (!['city', 'area', 'service', 'programme', 'participants'].some(key => params.has(key))) return
    // The shared layout resets scroll on navigation. Land on the prefilled form afterwards.
    const frame = requestAnimationFrame(() => {
      brief.current?.focus({ preventScroll: true })
      brief.current?.scrollIntoView({ block: 'start', behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [hash])

  return (
    <>
      <StructuredData data={contactPageJsonLd()} />
      <PageIntro
        eyebrow="Contact & enquiries"
        title="Check availability for your session."
        description={`Begin with a short brief for a personal pack or group session in Bali and Jakarta, or connect directly with our B2B desk for retreats, corporate programs, travel agencies and remote Indonesia assignments. Reply hours: 08:00–20:00 Bali time.`}
      >
        <div className="cluster">
          <a
            href="/contact#private-enquiry"
            className="btn-primary"
            onClick={(event) => {
              event.preventDefault()
              document.getElementById('private-enquiry')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Pack or group quote
            <ArrowUpRight size={16} />
          </a>
          <a
            href="/contact#b2b-enquiries"
            className="btn-secondary"
            onClick={(event) => {
              event.preventDefault()
              document.getElementById('b2b-enquiries')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            B2B &amp; Solutions desk
          </a>
        </div>
      </PageIntro>

      <section className="sol-section" id="private-enquiry">
        <div className="shell">
          <div className="sol-grid-2" style={{ marginBottom: '2.5rem' }}>
            <article className="sol-card sol-card--featured">
              <p className="sol-card-tag">Direct Concierge · WhatsApp</p>
              <h3>{WHATSAPP_DISPLAY}</h3>
              <p>Fastest route for checking Bali or Jakarta session windows, villa access notes and urgent itinerary requests. Replied to daily, 08:00–20:00 Bali time.</p>
              <div className="sol-actions" style={{ marginTop: '1.25rem' }}>
                <a
                  className="btn-whatsapp"
                  href={waGeneral()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsApp('contact')}
                >
                  Message on WhatsApp
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </article>

            <article className="sol-card">
              <p className="sol-card-tag">Email Coordination Desk</p>
              <h3>
                <a href={COMPANY_EMAIL_HREF}>{COMPANY_EMAIL}</a>
              </h3>
              <p>Ideal for multi-session stays, retreat briefs, corporate proposals, DMC itineraries and remote Indonesia assignments. Your written quote confirms the payment terms for your pack.</p>
              <div className="sol-actions" style={{ marginTop: '1.25rem' }}>
                <a className="btn-secondary" href={COMPANY_EMAIL_HREF}>
                  Email {COMPANY_EMAIL}
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          </div>

          <div className="sol-section-head" ref={brief} tabIndex={-1} style={{ scrollMarginTop: '6rem' }}>
            <div>
              <Eyebrow>Pack or group brief</Eyebrow>
              <h2>Request a written quote for your villa, home or hotel.</h2>
              <p className="sol-lead">
                Name, WhatsApp or email, and where you are is enough to start. Keep card numbers, ID photos and detailed medical files out of this form and WhatsApp.
              </p>
            </div>
          </div>

          <QuoteRequest />
          <p className="small muted">Before sending your enquiry, review our <Link to="/privacy">privacy notice</Link> and <Link to="/terms">booking terms</Link>.</p>
          <div style={{ marginTop: '1.25rem' }}>
            <PolicySummary />
          </div>
        </div>
      </section>

      <section className="sol-section sol-section--stone" id="b2b-enquiries">
        <div className="shell">
          <div className="sol-section-head">
            <div>
              <Eyebrow>B2B &amp; Group Proposals</Eyebrow>
              <h2>Inquiring for a retreat, company, travel agency or remote site?</h2>
              <p className="sol-lead">
                Each Solutions page includes a tailored proposal brief, or email{' '}
                <a href={COMPANY_EMAIL_HREF}>{COMPANY_EMAIL}</a> directly with your dates, location and headcount.
              </p>
            </div>
            <Link to="/solutions" className="text-link">
              All Solutions
              <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="sol-grid-4">
            {b2bSolutionCards.map((item) => (
              <article className="sol-card" key={item.to}>
                <p className="sol-card-tag">{item.tag}</p>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
                <Link to={item.to} className="sol-card-link">
                  {item.cta}
                  <ArrowUpRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sol-section">
        <div className="content-shell sol-faq-list">
          <div className="section-title">
            <div>
              <Eyebrow>Before you write</Eyebrow>
              <h2>Short answers for a first message.</h2>
            </div>
          </div>
          {[
            ['What should I send?', 'Discipline, city, area, a two-hour window and headcount. Villa or apartment access notes help. Keep card numbers and medical files out.'],
            ['Does the form book the session immediately?', 'No. It sends your request to our coordination desk. Nothing is booked until we confirm coach availability and you accept your written quote.'],
            ['Can villa managers or travel agencies partner with PersonalFitness.id?', 'Yes. Travel agencies and DMCs can start on our Travel Agencies page; villa managers can view our partner programme.'],
          ].map(([q, a]) => (
            <details className="faq-item sol-faq-item" key={q}>
              <summary>
                <span>{q}</span>
              </summary>
              <div className="faq-body">
                <p>{a}</p>
              </div>
            </details>
          ))}
          <div className="cluster" style={{ marginTop: '1.25rem' }}>
            <Link to="/solutions/property-managers" className="text-link">Villa partner programme<ArrowUpRight size={15} /></Link>
            <Link to="/pricing" className="text-link">Packages &amp; quotes<ArrowUpRight size={15} /></Link>
            <Link to="/how-it-works" className="text-link">How it works<ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </section>
    </>
  )
}

export function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About PersonalFitness.id"
        title="Private fitness sessions at your villa or home."
        description="Qualified, screened professionals. Managed to hospitality standards. We coordinate private training and turnkey wellness operations across Bali, Jakarta and the wider Indonesian archipelago."
      >
        <div className="cluster">
          <Link to="/contact" className="btn-primary">
            Request a written quote
            <ArrowUpRight size={16} />
          </Link>
          <Link to="/solutions" className="btn-secondary">
            Explore Solutions
          </Link>
        </div>
      </PageIntro>

      <section className="sol-section">
        <div className="shell sol-split">
          <div>
            <Eyebrow>Our positioning</Eyebrow>
            <h2>Qualified, screened professionals. Managed to hospitality standards.</h2>
            <p className="sol-lead">
              PersonalFitness.id is a company-managed private training and wellness operations partner—not an uncurated freelancer listing.
            </p>
            <p>
              Guests in Bali and Jakarta villas kept asking for the same thing: private training in the space they already love, with a clear written quote, brought equipment and an experienced instructor named in advance. We built a single coordination desk to deliver that standard consistently.
            </p>
          </div>
          <div className="sol-card">
            <p className="sol-card-tag">Operational pillars</p>
            <ul className="sol-checklist">
              <li><Check size={17} /><span>Every instructor is screened for discipline competence, English fluency and local work eligibility</span></li>
              <li><Check size={17} /><span>Venue suitability, building access and portable equipment are confirmed before arrival</span></li>
              <li><Check size={17} /><span>Written quote naming your instructor and full 24-hour terms before any payment</span></li>
              <li><Check size={17} /><span>Strict non-clinical scope—we focus on safe, tailored fitness and recovery</span></li>
            </ul>
            <Link to="/professional-standards" className="sol-card-link">
              Read our selection standards
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <div className="shell" style={{ marginTop: '2.5rem' }}>
          <div className="table-scroll" tabIndex={0} style={{ overflowX: 'auto' }}>
            <table className="comparison-table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.94rem' }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', padding: '0.65rem 0.8rem', borderBottom: '2px solid currentColor' }}>Operating Fact</th>
                  <th style={{ textAlign: 'left', padding: '0.65rem 0.8rem', borderBottom: '2px solid currentColor' }}>How PersonalFitness.id Works</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: '0.6rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Service Footprint</strong></td>
                  <td style={{ padding: '0.6rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Travel included in Canggu, Seminyak, Sanur, Ubud, and South &amp; Central Jakarta; extended areas and remote Indonesia deployments quoted in writing.</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.6rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Coordination Desk SLA</strong></td>
                  <td style={{ padding: '0.6rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Daily 08:00–20:00 Bali time (WITA) via WhatsApp and email; written quote confirms coach name, total, and terms before any payment.</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.6rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Instructors &amp; Rescheduling</strong></td>
                  <td style={{ padding: '0.6rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Our own screened, English-speaking instructors (never an open directory). Free rescheduling up to 24 hours before your session, as supply allows.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="sol-section sol-section--stone">
        <div className="shell">
          <div className="sol-section-head">
            <div>
              <Eyebrow>Where &amp; how we serve</Eyebrow>
              <h2>From private Bali villas to Indonesia-wide assignments.</h2>
            </div>
          </div>
          <div className="sol-grid-3">
            <article className="sol-card">
              <p className="sol-card-tag">Personal Packs &amp; Group Sessions</p>
              <h3>Bali &amp; Jakarta</h3>
              <p>
                Seven core disciplines delivered to villas, homes and hotels. Travel is included across Canggu, Seminyak, Sanur and Ubud, plus South and Central Jakarta (Kemang, Senopati, Menteng, Thamrin and surrounds).
              </p>
              <Link to="/services" className="sol-card-link">
                Explore disciplines
                <ArrowUpRight size={15} />
              </Link>
            </article>

            <article className="sol-card">
              <p className="sol-card-tag">Organizations &amp; Trade</p>
              <h3>Retreats, Offices &amp; DMCs</h3>
              <p>
                Turnkey retreat teams and portable gear, structured weekly corporate wellness programs, and dedicated trade coordination for travel agencies, DMCs and villa management groups.
              </p>
              <Link to="/solutions" className="sol-card-link">
                Explore Solutions
                <ArrowUpRight size={15} />
              </Link>
            </article>

            <article className="sol-card">
              <p className="sol-card-tag">Archipelago Reach</p>
              <h3>Remote Indonesia Assignments</h3>
              <p>
                Short-term yacht charters, private island stays, remote eco-resorts and long-term embedded wellness placements anywhere across Indonesia, coordinated in one written proposal.
              </p>
              <Link to="/solutions/remote-indonesia" className="sol-card-link">
                Remote Indonesia assignments
                <ArrowUpRight size={15} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="sol-section">
        <div className="content-shell privacy-prose">
          <h2>How we choose your instructor &amp; how photos work</h2>
          <p>
            We follow our <Link to="/professional-standards">professional standards</Link>: a published fitness format, a suitable private space and a qualified instructor who can honour your window, with a backup named where available. Photographs on this site illustrate the setting and session type; your instructor is always named on your written quote. Read our <Link to="/team">team page</Link> for how we handle coach profiles.
          </p>
          <h2>Villa &amp; hospitality partners</h2>
          <p>
            Villa managers and boutique hotels looking to offer a curated guest wellness menu can explore our <Link to="/solutions/property-managers">partner programme</Link> and <Link to="/partner-terms">partner terms</Link>.
          </p>
          <h2>Direct contact</h2>
          <p>
            WhatsApp {WHATSAPP_DISPLAY} (08:00–20:00 Bali time). Email <a href={COMPANY_EMAIL_HREF}>{COMPANY_EMAIL}</a>.
          </p>
          <div className="cluster" style={{ marginTop: '1.25rem' }}>
            <Link to="/professional-standards" className="btn-primary">
              Read our selection standards
              <ArrowUpRight size={16} />
            </Link>
            <Link to="/team" className="btn-secondary">
              Meet the team
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export function LegalPage({ kind }: { kind: 'privacy' | 'terms' | 'refunds' | 'safety' | 'editorial' | 'nutrition' | 'physio' }) {
  const copy = legalCopy[kind]
  return (
    <>
      <PageIntro eyebrow={copy.eyebrow} title={copy.title} description={copy.lede} />
      <section className="section">
        <Prose>
          {copy.blocks.map((block) => (
            <div key={block[0]}>
              <h2>{block[0]}</h2>
              {block.slice(1).map((p) => <p key={p}>{p}</p>)}
            </div>
          ))}
          {kind === 'terms' && <p>Changing your plans? Check the <Link to="/refunds-rescheduling">refund and rescheduling policy</Link>.</p>}
          {kind === 'refunds' && <p>For payment and confirmation rules, see the <Link to="/terms">booking terms</Link>.</p>}
          {kind === 'safety' && <p>Review our <Link to="/professional-standards">coaching standards</Link> and <Link to="/how-it-works">how we prepare for your session</Link>.</p>}
          {kind === 'editorial' && <p>Browse our <Link to="/resources">published fitness guides</Link>.</p>}
          <Link to="/contact" className="button button-primary">{copy.cta}<ArrowUpRight size={16} /></Link>
        </Prose>
      </section>
    </>
  )
}

const legalCopy = {
  privacy: {
    eyebrow: 'Privacy',
    title: 'What this website holds, and what it must never hold.',
    lede: 'The quote request form runs in your browser. We do not store card numbers, identity documents or medical files in this form.',
    cta: 'Prepare a non-sensitive enquiry',
    blocks: [
      ['On this website', 'The quote request form, wellness planner and partnership form keep what you type in the current page until you send it. If you choose email, that message goes to ' + COMPANY_EMAIL + ' and we reply to the address you entered. Reloading the page clears the form. These forms do not create an account or save a health record. WhatsApp drafts are sent only when you send them in WhatsApp.'],
      ['Analytics cookies', 'Google Analytics and Tag Manager load on page visits, to understand page views and WhatsApp clicks. You can refuse analytics cookies in your browser. We do not use them to invent reviews or to store health details.'],
      ['Managed wellness brief', 'For an agreed programme, your coordinator can maintain practical goals, preferences and session feedback. You choose which relevant non-clinical notes can be shared with assigned professionals. Ask your coordinator about access, correction or ending this sharing. Clinical records stay with the responsible provider and are separate from the general wellness brief.'],
      ['WhatsApp', 'If you send the draft to PersonalFitness.id, it is used to qualify and coordinate the request. WhatsApp has its own terms. Keep payment-card, bank, ID and detailed health data out of that chat.'],
      ['Booking records', 'Confirmed sessions need a customer record on our side: name, contact, address type, session IDs, payment status. Health details, if ever required, use a restricted screening route, not the public site.'],
      ['Your choices', 'Ask a human, request a correction, or opt out of further messages. Complaints and safety issues go to a person, not an auto-reply.'],
      ['Contact', 'WhatsApp ' + WHATSAPP_DISPLAY + '. Email ' + COMPANY_EMAIL + '.'],
    ],
  },
  terms: {
    eyebrow: 'Terms',
    title: 'The rules that sit under every quote.',
    lede: 'The contract for a session is the written quote you accept, plus these terms.',
    cta: 'Ask about a quote',
    blocks: [
      ['Parties', 'PersonalFitness.id provides private and group sessions. Our professional delivers a named service in a named cluster. They are not offering you a separate studio membership through this site.'],
      ['Scope', 'The selected service and written quote define the scope. General fitness and relaxation sessions do not include clinical diagnosis or treatment. Clinical or qualified health requests require an appropriately authorised professional and any separate clinical agreement. Swimming requires a suitable permitted pool; chef and equipment requests are itemised separately.'],
      ['Quotes and payment', 'A deposit confirms each booking after the written quote is accepted, as set out in that quote. Payment instructions are on the written quote. We never ask for card or bank details in WhatsApp. Free rescheduling is available up to 24 hours before the session, if supply allows. Inside 24 hours, the session is charged. Chat messages are not settlement.'],
      ['Prepaid wellness plans', 'Payment terms for a pack are set out in your written quote. A monthly wellness plan is a four-week block paid ahead with an agreed session count, dates and validity window. There is no automatic renewal. Held services, food, rentals and external costs are quoted separately.'],
      ['Your space', 'You confirm permission to use the villa, home, hotel room or pool. Access failures, unsafe floors and missing permission can stop the session under the refund rules.'],
      ['Liability', 'You participate in physical activity at your own risk within a non-clinical fitness session. We stop work that looks unsafe. We do not accept clinical responsibility we are not qualified to hold.'],
    ],
  },
  refunds: {
    eyebrow: 'Refunds',
    title: 'Reschedule, charge, replace or stop.',
    lede: 'The 24-hour line is the working rule. Your written quote confirms the payment terms for your pack. Unused pack sessions follow the validity window on the quote.',
    cta: 'Ask about a booking',
    blocks: [
      ...cancellationRules.map(([k, v]) => [k, v] as [string, string]),
      ['Refunds', 'Refunds, if due, are returned to the original payment method where applicable. We will not ask you to message a card number to “speed it up”.'],
    ],
  },
  safety: {
    eyebrow: 'Safety',
    title: 'When we run the session, and when we stop it.',
    lede: 'Fitness is not healthcare. Children, water, heat, neighbours and buildings all change the brief.',
    cta: 'Discuss a participation limit',
    blocks: [
      ['Screening', 'Tell us if the session needs a quieter pace or a ground-floor room. Do not send clinic letters in WhatsApp. If pain, swelling or a recent procedure is in play, get clinical advice first.'],
      ['Stop conditions', 'We stop for unsafe floors, heat illness, aggressive animals, missing permission, a pool that fails a basic check, or a request that has turned clinical.'],
      ['Emergencies', 'Life-threatening events go to local emergency services first. Then a human incident owner. Not a chatbot.'],
      ['Children', 'Minors only with a parent or guardian present and a session that is still in fitness scope. No unsupervised coaching.'],
    ],
  },
  editorial: {
    eyebrow: 'Editorial',
    title: 'How these pages are written.',
    lede: 'Quotes, clusters and professional names are treated as operational facts. Marketing adjectives are not.',
    cta: 'Suggest a correction',
    blocks: [
      ['Sources', 'Packages and quotes come from the operating workbook. Travel coverage follows the published service areas. Named public profiles are not part of the live site.'],
      ['Session photographs', 'Photographs show the type of private coaching we coordinate. They do not identify the professional who will arrive, a customer, a property or guaranteed local availability. The person who attends is named on your written quote.'],
      ['Corrections', 'If an area, service or name is wrong, the page is updated and the quote template follows.'],
      ['AI assistance', 'Copy may be drafted with AI. Release still needs a human pass for quotes, safety and legal pages.'],
    ],
  },
  nutrition: {
    eyebrow: 'Held',
    title: 'Nutrition consultation is not live.',
    lede: 'There is no dietitian on this website to book. We will not quote a meal plan as if it were a personal-training add-on.',
    cta: 'Ask a fitness question instead',
    blocks: [
      ['Why it is held', 'Nutrition advice that looks clinical needs a qualified professional, a defined scope, a fee and a records rule. Those gates are not open.'],
      ['What we can do', 'We can still quote private strength training, private yoga, mat Pilates, mobility, boxing fitness and guided meditation.'],
    ],
  },
  physio: {
    eyebrow: 'Held',
    title: 'Physiotherapy is not booked here.',
    lede: 'If you need a clinician, you need a clinician. We will not relabel rehab as “mobility” to take the payment.',
    cta: 'See mobility only if it is fitness',
    blocks: [
      ['Boundary', 'Mobility coaching is a fitness session for stiffness and range. It does not treat injury, post-surgery protocols or pain.'],
      ['If you are hurt', 'Speak to an appropriate licensed professional. Come back to PersonalFitness.id when you want a non-clinical session in a villa or home.'],
    ],
  },
}
