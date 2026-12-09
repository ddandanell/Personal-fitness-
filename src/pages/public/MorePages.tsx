import { PolicySummary } from '@/components/PolicyLines'
import { responsiveSource } from '@/components/EditorialPhoto'
import { ArrowUpRight, Check, Plus, ShieldCheck } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { Eyebrow, IntroText, PageIntro, ParallaxImage, SectionTitle } from '@/components/Primitives'
import { CtaBand, LocationClusters, ProgrammeGrid, Prose } from '@/components/SiteBlocks'
import { TravelTeaser } from './TravelTraining'
import QuoteRequest from '@/components/QuoteRequest'
import WellnessSchedule from '@/components/WellnessSchedule'
import { DirectoryPlanningGuide } from '@/components/DirectoryPlanningGuide'
import { areas, cancellationRules } from '@/data/catalog'
import { publicServices, sessionPhoto } from '@/data/publicOffer'

import { COMPANY_EMAIL, COMPANY_EMAIL_HREF } from '@/data/company'
import { faqs, getResource, resources } from '@/data/content'
import StructuredData from '@/components/StructuredData'
import { collectionJsonLd, contactPageJsonLd, faqJsonLd } from '@/lib/schema'
import { trackWhatsApp } from '@/lib/analytics'
import { WHATSAPP_DISPLAY, whatsappDraftUrl } from '@/lib/whatsapp'
import NotFound from './NotFound'
import { seoOverride } from '@/data/seoOverrides'

const PRICING_SEO = seoOverride('/pricing')

const packageTypes = [
  ['Villas and hotels', 'A package for a villa or hotel covers the guest sessions you want to offer, quoted for your property, your guests and your dates.'],
  ['Retreats and groups', 'A retreat package covers the sessions, the instructors and the schedule for your group, agreed in writing before the retreat starts.'],
  ['Private clients', 'A private package covers a set number of sessions for you or a pair during your stay, with the instructor named on the quote.'],
]

const travelZones = [
  ['Bali in-zone', 'Included', 'Canggu and Seminyak. Travel is already included.'],
  ['Canggu, Seminyak, Sanur, Ubud and Uluwatu', 'Travel included', 'Travel is included in these areas. Other areas are on request.'],
  ['Jakarta in-zone', 'Included', 'South and Central Jakarta. Building access is collected before confirmation.'],
  ['North, West, East Jakarta', 'By quote', 'Available by request; we confirm instructor availability for your address.'],
]

const quoteSteps = [
  ['Service and format', 'The session type, such as strength training, yoga or Pilates, and the format you choose.'],
  ['People and length', 'How many people take part, how long each session runs and how many sessions you want.'],
  ['Travel', 'Travel is included in the five named Bali areas. South and Central Jakarta include travel; other Jakarta areas are available by request after an availability check.'],
  ['Package', 'Blocks of 3, 5 and 10 sessions, and larger packages for villas and retreats, are quoted together so the written quote shows one clear total.'],
]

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
      <PageIntro eyebrow="Packages" title="Session packs for a villa stay." description="Session blocks of 3, 5 and 10 sessions for a villa stay. Every package is quoted in writing for your dates, so you see one clear total before you pay.">
        <a href="#schedule-builder" className="button button-primary">Plan my sessions<ArrowUpRight size={16} /></a>
      </PageIntro>
      <section className="section"><div className="shell"><ProgrammeGrid /></div></section>
      <section className="section-compact section-light">
        <div className="shell split-feature">
          <div>
            <h2>What you are actually buying.</h2>
            <p style={{ marginTop: 18 }}><Link to="/resources/two-three-or-four-weeks-choosing-a-fitness-programme-for-your-stay" className="text-link">How to choose a 2, 3 or 4 week block<ArrowUpRight size={15} /></Link></p>
          </div>
          <ul className="check-list large-list">
            {['A named session count, not an open membership', 'The instructor is named on the written quote', 'A validity window for unused sessions, written on the quote', 'Free rescheduling up to 24 hours before your session, if supply allows. Inside 24 hours, the session is charged. A deposit confirms each booking, as set out in your written quote.'].map((item) => <li key={item}><Check size={19} />{item}</li>)}
          </ul>
        </div>
      </section>
      <TravelTeaser light={false} eyebrow="Travel assignment" title="One week, two weeks or a custom travel assignment." copy="For an island stay, private residence or yacht charter, a travel assignment replaces a session pack: one professional, one plan for the whole stay, with sessions planned around arrival days and excursions. Everything is agreed in writing in one proposal." />
      <section className="section" id="schedule-builder">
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
      <PageIntro eyebrow="Service areas" title="Clusters, not island-wide coverage." description="Travel is included in the published areas. If we cannot honour an address, we decline it rather than stretch a route.">
        <div className="cluster">
          <Link to="/bali" className="button button-primary">Bali clusters<ArrowUpRight size={16} /></Link>
          <Link to="/jakarta" className="button button-outline">Jakarta clusters</Link>
        </div>
      </PageIntro>
      <section className="section-compact section-dark">
        <div className="shell split-feature">
          <div><h2>Where travel is included.</h2></div>
          <ul className="check-list large-list">
            {['Bali: travel is included in Canggu, Seminyak, Sanur, Ubud and Uluwatu. Other Bali areas on request.', 'Jakarta: travel is included in South and Central Jakarta', 'North, West and East Jakarta: by request', 'Parking, building fees and pool entry stay extra if they exist'].map((item) => <li key={item}><Check size={19} />{item}</li>)}
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <div className="section-title"><div><Eyebrow>Bali</Eyebrow><h2>Villa and home clusters we publish.</h2><p>Open the Bali hub for sessions. Area pages explain access; they point back to the city page.</p></div></div>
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
            <Link to="/bali/personal-training" className="text-link">Private Strength Training in Bali<ArrowUpRight size={15} /></Link>
            <Link to="/bali/private-yoga" className="text-link">Private yoga in Bali<ArrowUpRight size={15} /></Link>
            <Link to="/pricing" className="text-link">Packages and quotes<ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </section>
      <section className="section section-light">
        <div className="shell">
          <div className="section-title"><div><Eyebrow>Jakarta</Eyebrow><h2>Home and apartment clusters we publish.</h2><p>South and Central Jakarta are in-zone, including named neighbourhood pages. Other municipalities are by request.</p></div></div>
          <LocationClusters city="Jakarta" />
          <div className="cluster" style={{ marginTop: 28 }}>
            <Link to="/jakarta/personal-training" className="text-link">Private Strength Training in Jakarta<ArrowUpRight size={15} /></Link>
            <Link to="/jakarta/private-yoga" className="text-link">Private yoga in Jakarta<ArrowUpRight size={15} /></Link>
            <Link to="/contact" className="text-link">Check a building<ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </section>
      <CtaBand title="Check your address." copy="Area name and venue type are enough. A pin can wait until we are quoting." to="/contact" label="Check availability" />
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

export function FaqPage() {
  return (
    <>
      <StructuredData data={faqJsonLd(faqs)} />
      <PageIntro eyebrow="Questions" title="Personal trainer Bali and Jakarta, common questions." description="Quotes, in-zone areas, extra people, cancellation and what we will not book. To see how packages work, open the pricing page; for clusters, Bali or Jakarta. If the answer depends on your building, send a quote request and wait for the written quote.">
        <div className="cluster">
          <Link to="/pricing" className="button button-primary">Packages and quotes<ArrowUpRight size={16} /></Link>
          <Link to="/contact" className="button button-outline">Check availability</Link>
        </div>
      </PageIntro>
      <section className="section">
        <div className="content-shell faq-list">
          {faqs.map(([q, a]) => (
            <details className="faq-item" key={q}>
              <summary><span>{q}</span><Plus size={20} /></summary>
              <div className="faq-body"><p>{a}</p></div>
            </details>
          ))}
        </div>
      </section>
      <CtaBand dark title="If it is not in this list, send the practical details." copy={`Send service, city, area, window and headcount to Contact, WhatsApp +62 811-3803-488, or ${COMPANY_EMAIL}. Keep health, ID and card numbers out.`} />
    </>
  )
}

export function ServicesHub() {
  return (
    <>
      <StructuredData data={collectionJsonLd(
        'Private fitness sessions at home',
        '/services',
        'Private Strength Training, private yoga, mat Pilates, mobility coaching, boxing fitness and guided meditation at your villa or home in Bali and Jakarta.',
        publicServices.map((service) => ({ name: service.title, url: '/' + service.slug })),
      )} />
      <PageIntro eyebrow="Services" title="Private sessions at your villa or home." description="Private strength training, bodywork and recovery, Zumba and dance fitness, private yoga, mat Pilates, mobility coaching, boxing fitness and guided meditation. Packages quoted in writing before payment.">
        <Link to="/pricing" className="button button-primary">Packages and quotes<ArrowUpRight size={16} /></Link>
      </PageIntro>
      <section className="section">
        <div className="shell">
          <div className="service-card-grid">
            {publicServices.map((service, index) => (
              <Link to={`/${service.slug}`} className="service-card" key={service.slug}>
                <div className="service-card-image"><img src={sessionPhoto(service.slug, service.image)} srcSet={responsiveSource(sessionPhoto(service.slug, service.image))} sizes="(max-width: 700px) 90vw, 30vw" alt={service.imageAlt} width="800" height="870" loading="lazy" decoding="async" /></div><p className="photo-policy-caption">Photos are illustrative. The professional for your hour is named on the quote.</p>
                <span className="service-index">0{index + 1}</span>
                <h3>{service.title}</h3>
                <p>Bali · Jakarta · {service.durationMin} min</p>
                <span className="text-link">Open {service.title.toLowerCase()}<ArrowUpRight size={15} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <TravelTeaser light={false} title="Travel and onboard personal training." copy="Staying on an island, at a private residence or on a yacht charter beyond our Bali and Jakarta areas? We can plan a personal trainer for one week, two weeks or a custom itinerary. Each request is checked for feasibility first, and the destination, schedule, professional, arrangements and full price are agreed in writing in one proposal." />
      <section className="section-compact section-light">
        <div className="shell split-feature">
          <div>
            <Eyebrow>Who each hour suits</Eyebrow>
            <h2>Pick the format that matches the room and the people.</h2>
            <p className="large-copy">Private strength training is the individual coached hour. Bodywork and recovery is assisted stretching, myofascial release and relaxation. Zumba and dance fitness is high-energy cardio at the villa. Private yoga suits one or two people who want a mat practice. Mat Pilates needs a dry even floor, not a reformer. Mobility is stretching and guided movement. Boxing fitness is pad work for one guest. Guided meditation is a calm sit for one or two people.</p>
            <p>Booking is the same for every format. Send city, area, session and a two-hour window. A coordinator matches a professional, you receive a written quote, then the hour runs at your villa or home. Open <Link to="/bali">Bali</Link> or <Link to="/jakarta">Jakarta</Link> for clusters, then <Link to="/pricing">pricing</Link> for quotes, travel and programmes.</p>
            <p>Villa managers who want a guest menu can start on the <Link to="/villa-hotel-partners">partner programme</Link>. Guests receive a written quote for their sessions. WhatsApp +62 811-3803-488 or email {COMPANY_EMAIL}.</p>
          </div>
          <ul className="check-list large-list">
            {['Open the Bali or Jakarta page for that city’s clusters', 'Use the packages page for quotes, travel and programmes', 'Send WhatsApp +62 811-3803-488 with your area and dates', 'Yoga and meditation include up to two people', 'Boxing stays one person, pad work only', 'The coach who arrives is named on the quote'].map((item) => (
              <li key={item}><Check size={19} />{item}</li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand dark title="Check availability for your window." copy="City, area and a two-hour window are enough to start." to="/contact" label="Check availability" />
    </>
  )
}

export function PricingPage() {
  return (
    <>
      <section className="sales-hero">
        <div className="shell sales-hero-grid">
          <div className="sales-hero-copy">
            <Eyebrow light>Packages and quotes · Bali and Jakarta</Eyebrow>
            <h1>{PRICING_SEO?.h1 || 'Personal trainer prices in Bali and Jakarta'}</h1>
            <p className="hero-lede">{PRICING_SEO?.intro ? <IntroText text={PRICING_SEO.intro} /> : 'We work with packages, not price lists. Tell us what you need and get a written quote before you pay.'}</p>
            <div className="cluster">
              <a href="#quote-request" className="button button-primary">Request a quote<ArrowUpRight size={17} /></a>
              <Link to="/contact" className="button button-outline-light">Check availability</Link>
            </div>
            <p className="hero-micro"><ShieldCheck size={16} />Your written quote shows the final total before you pay.</p>
          </div>
          <ParallaxImage src="/images/editorial/pricing.webp" alt="Instructor discussing the appointment details with adult clients" eager className="hero-session-image" />
        </div>
        <div className="shell hero-facts">
          <div><strong>Packages</strong><span>Built around your villa, retreat or private stay.</span></div>
          <div><strong>Written quote</strong><span>The total, the instructor and the terms, in writing before you pay.</span></div>
          <div><strong>WhatsApp</strong><span>Send your area and dates. We reply with a quote.</span></div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <SectionTitle
            eyebrow="How packages work"
            title="A package built for your stay, not a price list."
            copy="Every package is quoted for the people, place and dates involved. You get one written quote that covers what is included."
            action={<Link to="/services" className="text-link">All sessions<ArrowUpRight size={15} /></Link>}
          />
          <div className="quote-build">
            {packageTypes.map(([title, copy], index) => (
              <article key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
          <div className="cluster" style={{ marginTop: 28 }}>
            <Link to="/programmes" className="text-link">How session blocks work<ArrowUpRight size={15} /></Link>
            <Link to="/resources/what-your-quote-contains" className="text-link">What your written quote contains<ArrowUpRight size={15} /></Link>
            <Link to="/villa-hotel-partners" className="text-link">Villa partner page<ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="shell">
          <SectionTitle eyebrow="What affects your quote" title="Start with what you want. We add only what applies." copy="Nothing is hidden in chat. If a line is not on the written quote, it is not assumed." />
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

      <TravelTeaser eyebrow="Travel and yacht assignments" title="What changes a travel or yacht assignment quote." copy="Travel and onboard arrangements are quoted individually. The written proposal reflects the length of stay, the number of people training, sessions per day, the destination or departure port, the professional's travel, accommodation and meals, and any planning a remote route needs. Nothing is published as a fixed rate; every line is in the proposal before you accept." />
      <section className="section section-dark">
        <div className="shell">
          <SectionTitle eyebrow="Travel" title="Travel included in all five named Bali areas." copy="Travel is included across Canggu, Seminyak, Sanur, Ubud and Uluwatu. Other areas on request. Sessions are subject to instructor availability and location confirmation." />
          <div className="pricing-zone-grid">
            {travelZones.map(([title, status, copy]) => (
              <article key={title}>
                <span>{title}</span>
                <strong>{status}</strong>
                <p>{copy}</p>
              </article>
            ))}
          </div>
          <div className="cluster" style={{ marginTop: 36 }}>
            <Link to="/bali" className="button button-light">Bali clusters</Link>
            <Link to="/jakarta" className="button button-outline-light">Jakarta clusters</Link>
            <Link to="/service-areas" className="button button-outline-light">Travel notes</Link>
          </div>
        </div>
      </section>

      <section className="section" id="quote-request">
        <div className="shell">
          <SectionTitle eyebrow="Your quote" title="Tell us what you need, then continue in WhatsApp." copy={`Choose the session, city, cluster and people. The draft carries your details. Email it to ${COMPANY_EMAIL} or send it in WhatsApp. Nothing is booked until you accept the written quote.`} />
          <QuoteRequest /><PolicySummary />
        </div>
      </section>

      <section className="section section-light">
        <StructuredData data={faqJsonLd(faqs.filter(([question]) => priceFaqKeys.includes(question)))} />
        <div className="content-shell faq-list">
          <SectionTitle eyebrow="Questions" title="Quotes, travel and what you actually pay." />
          {faqs.filter(([question]) => priceFaqKeys.includes(question)).map(([question, answer]) => (
            <details className="faq-item" key={question}>
              <summary><span>{question}</span></summary>
              <div className="faq-body"><p>{answer}</p></div>
            </details>
          ))}
          <Link to="/faq" className="text-link">All questions<ArrowUpRight size={15} /></Link>
        </div>
      </section>

      <section className="section-compact section-dark">
        <div className="shell split-feature">
          <div>
            <Eyebrow light>Before you pay</Eyebrow>
            <h2>Cancellation, in one place.</h2><PolicySummary />
            <p>The quote repeats these lines. Pay securely using the payment details in your written quote. Never send card numbers, bank details or ID photos in WhatsApp.</p>
            <Link to="/refunds-rescheduling" className="text-link">Full refund terms<ArrowUpRight size={15} /></Link>
          </div>
          <div className="meta-table">
            {cancellationRules.map(([k, v]) => <div key={k}><span>{k}</span><strong>{v}</strong></div>)}
          </div>
        </div>
      </section>

      <CtaBand dark title="Check availability for your window." copy="City, area and a two-hour window are enough to start. We confirm whether we can run the hour, then send the quote." to="/contact" label="Check availability" />
    </>
  )
}

export function ContactPage() {
  return (
    <>
      <StructuredData data={contactPageJsonLd()} />
      <PageIntro eyebrow="Book" title="Check availability for your session." description={`Send the city, area, session and a two-hour window. Email ${COMPANY_EMAIL} or use the form, or message WhatsApp +62 811-3803-488. Nothing is booked until you accept the written quote.`}>
        <div className="cluster">
          <Link to="/pricing" className="button button-outline">Packages and quotes</Link>
          <Link to="/faq" className="button button-outline">Read the FAQ</Link>
          <Link to="/how-it-works" className="button button-outline">How it works</Link>
          <Link to="/resources/what-your-quote-contains" className="button button-outline">What a quote contains</Link>
          <Link to="/resources/what-to-put-in-a-whatsapp-enquiry-for-a-home-trainer" className="button button-outline">WhatsApp template</Link>
        </div>
      </PageIntro>
      <section className="section-compact">
        <div className="shell">
          <div className="contact-channels">
            <div>
              <p className="eyebrow">WhatsApp</p>
              <p className="contact-channel-value">{WHATSAPP_DISPLAY}</p>
              <a className="button button-primary" href={whatsappDraftUrl()} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsApp('contact')}>Open WhatsApp<ArrowUpRight size={16} /></a>
            </div>
            <div>
              <p className="eyebrow">Email</p>
              <p className="contact-channel-value"><a href={COMPANY_EMAIL_HREF}>{COMPANY_EMAIL}</a></p><p>We reply between 08:00 and 20:00 Bali time.</p><p>A deposit confirms each booking, as set out in your written quote.</p>
              <a className="button button-outline" href={COMPANY_EMAIL_HREF}>Write to us<ArrowUpRight size={16} /></a>
            </div>
          </div>
          <div className="enquiry-warning contact-warning">
            <div>
              <strong>Keep card numbers, ID photos and medical files out of this message.</strong>
              <p>Area, window, headcount and a one-line goal are enough. Payment details are shared in your written quote.</p>
            </div>
          </div>
          <QuoteRequest /><PolicySummary />
        </div>
      </section>
      <section className="section">
        <div className="content-shell faq-list">
          <div className="section-title"><div><Eyebrow>Before you write</Eyebrow><h2>Short answers for a first message.</h2></div></div>
          {[
            ['What should I send?', 'Session, city, area, a two-hour window and headcount. Villa or apartment notes help. Keep card numbers and medical files out.'],
            ['Does the form book the hour?', 'No. It sends us your request. The written quote is what you pay, after we confirm supply and access.'],
            ['Can villa managers use this page?', 'Guests book here. Managers who want a menu in every villa should open the partner programme.'],
          ].map(([q, a]) => (
            <details className="faq-item" key={q}>
              <summary><span>{q}</span></summary>
              <div className="faq-body"><p>{a}</p></div>
            </details>
          ))}
          <Link to="/villa-hotel-partners" className="text-link">For villa managers</Link>
        </div>
      </section>
    </>
  )
}

export function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About" title="Private fitness sessions at your villa or home." description="PersonalFitness.id coordinates private strength training, private yoga, mat Pilates, mobility, boxing fitness and guided meditation in published Bali and Jakarta clusters. Choose a session, agree the practical details and receive a written quote." />
      <section className="section-compact"><div className="shell"><ParallaxImage src="/images/editorial/about.webp" alt="Instructors discussing a private home session with adult clients" eager /></div></section>
      <section className="section">
        <div className="content-shell privacy-prose">
          <h2>Why this exists</h2>
          <p>Villa and home guests in Bali and Jakarta kept asking the same thing: a private hour in the place they already paid for, with a written quote and a professional named on it. PersonalFitness.id was built as a company-managed service for that request. You do not pick from a public trainer directory. A coordinator matches the session, cluster and window, then names the professional on a written quote.</p>
          <h2>How coaches are chosen</h2>
          <p>Matching follows the <Link to="/professional-standards">professional standards</Link>: a published fitness format, a usable private space, and a professional who can take the window, as supply allows. A backup instructor is named where available if supply changes before confirmation. Photographs on this site show the type of hour we coordinate. They do not identify the person who will walk through your gate. That name sits on the quote. Read the <Link to="/team">team page</Link> for how we publish people only when a real photograph and certification exist.</p>
          <h2>Where we work</h2>
          <p>Travel is included in Canggu, Seminyak, Sanur, Ubud and Uluwatu. Other Bali areas are by request. Jakarta in-zone is South and Central Jakarta, including Kemang, Senopati, Menteng and Thamrin. North, West and East Jakarta are quoted after a timing check. Your instructor comes to your villa or home.</p>
          <h2>What we focus on</h2>
          <p>We offer eight private sessions, from strength training, yoga and mat Pilates to mobility coaching, boxing fitness, guided meditation, bodywork and dance fitness. How packages and quotes work is on the <Link to="/pricing">pricing page</Link>. The sequence is on <Link to="/how-it-works">how it works</Link>: enquiry, match, quote, payment, confirmation, delivery, aftercare. We focus on private fitness hours that can be confirmed. Nutrition, physiotherapy, reformer machines and swimming stay held until a qualified scope exists.</p>
          <h2>Villa managers</h2>
          <p>These pages are for the person booking a session. Villa managers who want a menu for the properties they look after can read the <Link to="/villa-hotel-partners">partner programme</Link> and the <Link to="/partner-terms">partner terms</Link>.</p>
          <h2>Contact</h2>
          <p>WhatsApp {WHATSAPP_DISPLAY}. Email <a href={COMPANY_EMAIL_HREF}>{COMPANY_EMAIL}</a>.</p>
          <Link to="/professional-standards" className="button button-primary">Read the vetting standard<ArrowUpRight size={16} /></Link>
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
      ['Parties', 'PersonalFitness.id sells a coordinated session. The professional is dispatched for a named service and cluster. They are not offering you a separate studio membership through this site.'],
      ['Scope', 'The selected service and written quote define the scope. General fitness and relaxation visits do not include clinical diagnosis or treatment. Clinical or qualified health requests require an appropriately authorised professional and any separate clinical agreement. Swimming requires a suitable permitted pool; chef and equipment requests are itemised separately.'],
      ['Quotes and payment', 'A deposit confirms each booking after the written quote is accepted, as set out in that quote. Payment instructions are on the written quote. We never ask for card or bank details in WhatsApp. Free rescheduling is available up to 24 hours before the session, if supply allows. Inside 24 hours, the session is charged. Chat messages are not settlement.'],
      ['Prepaid wellness plans', 'Payment terms for a pack are set out in your written quote. A monthly wellness plan is a four-week block paid ahead with an agreed session count, dates and validity window. There is no automatic renewal. Held services, food, rentals and external costs are quoted separately.'],
      ['Your space', 'You confirm permission to use the villa, home, hotel room or pool. Access failures, unsafe floors and missing permission can stop the session under the refund rules.'],
      ['Liability', 'You participate in physical activity at your own risk within a non-clinical fitness session. We stop work that looks unsafe. We do not accept clinical responsibility we are not qualified to hold.'],
    ],
  },
  refunds: {
    eyebrow: 'Refunds',
    title: 'Reschedule, charge, replace or stop.',
    lede: 'The 24-hour line is the working rule. A deposit confirms each booking, as set out in your written quote. Unused pack sessions follow the validity window on the quote.',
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
