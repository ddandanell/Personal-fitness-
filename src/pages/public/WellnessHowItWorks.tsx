import { ArrowUpRight, Check } from 'lucide-react'
import { Link } from 'react-router'
import { Eyebrow, PageIntro, TextLink } from '@/components/Primitives'
import { CtaBand } from '@/components/SiteBlocks'
import StructuredData from '@/components/StructuredData'
import { faqs } from '@/data/content'
import { faqJsonLd, howToJsonLd } from '@/lib/schema'
import { WHATSAPP_DISPLAY } from '@/lib/whatsapp'

const steps = [
  {
    id: '01',
    name: 'Share your brief',
    text: 'Send your discipline, city, area, preferred two-hour window, headcount and general goals via our contact form or WhatsApp +62 811-3803-488.',
  },
  {
    id: '02',
    name: 'Space & scope check',
    text: 'We confirm that the session fits our non-clinical fitness scope and that your terrace, garden lawn, villa living area or apartment gym is suitable.',
  },
  {
    id: '03',
    name: 'Instructor & equipment',
    text: 'We assign one of our own qualified instructors for your discipline and area—plus a backup where available—and confirm any mats or portable gear to bring.',
  },
  {
    id: '04',
    name: 'Written quote before payment',
    text: 'You receive one clear written quote showing the named coach, inclusions, travel treatment, total payable and our 24-hour rescheduling terms.',
  },
  {
    id: '05',
    name: 'Confirmed booking',
    text: 'Once you approve the written quote and complete the deposit using the instructions on the quote, you receive arrival, access and preparation details.',
  },
  {
    id: '06',
    name: 'Delivery & ongoing support',
    text: 'Your coach arrives prepared at your door. Our coordination desk stays reachable for schedule adjustments, pack sessions or follow-up bookings.',
  },
]

const expectations = [
  'Written quote naming your instructor and full total before you pay',
  'Portable mats, bands and session equipment brought by your coach',
  'Venue suitability and building or villa access checked in advance',
  'Free rescheduling up to 24 hours before your session, as supply allows',
  `WhatsApp ${WHATSAPP_DISPLAY} carries coordination—never share card numbers or ID photos in chat`,
]

const pageFaqs = [
  faqs.find((pair) => pair[0].includes('book a personal trainer')),
  faqs.find((pair) => pair[0].includes('enquiry reserve')),
  faqs.find((pair) => pair[0] === 'How do I pay?'),
  faqs.find((pair) => pair[0] === 'Is this a marketplace of coaches?'),
].filter((pair): pair is (typeof faqs)[number] => Boolean(pair))

export default function WellnessHowItWorks() {
  return (
    <>
      <StructuredData
        data={howToJsonLd(
          'How to book a personal trainer at home in Bali or Jakarta',
          'Six managed steps from first enquiry to a prepared coach arriving at your villa, residence or hotel.',
          steps,
        )}
      />
      {pageFaqs.length >= 2 && <StructuredData data={faqJsonLd(pageFaqs)} />}

      <PageIntro
        eyebrow="How it works"
        title="From your first message to a coach at your door."
        description="Six clear steps from enquiry to delivery. We check coach availability, space suitability and equipment first, then send a written quote before you commit."
      >
        <div className="cluster">
          <Link to="/contact" className="btn-primary">
            Request a written quote
            <ArrowUpRight size={16} />
          </Link>
          <Link to="/pricing" className="btn-secondary">
            Packages &amp; quotes
          </Link>
        </div>
      </PageIntro>

      <section className="sol-section">
        <div className="shell">
          <div className="sol-section-head">
            <div>
              <Eyebrow>The booking sequence</Eyebrow>
              <h2>Clear coordination, zero guesswork.</h2>
              <p className="sol-lead">Every pack and group booking follows the same calm, documented sequence so both guest and coach arrive aligned.</p>
            </div>
          </div>
          <div className="sol-grid-3">
            {steps.map((step) => (
              <article className="sol-card" key={step.id} id={'step-' + step.id}>
                <span className="sol-step-num">{step.id}</span>
                <h3>{step.name}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sol-section sol-section--stone">
        <div className="shell sol-split">
          <div>
            <Eyebrow>Before you pay</Eyebrow>
            <h2>Every practical detail confirmed in writing.</h2>
            <p className="sol-lead">
              Your written quote sets out the discipline, participant count, travel treatment, equipment plan and 24-hour rescheduling terms. Nothing is assumed in chat.
            </p>
            <div className="cluster" style={{ marginTop: '1.5rem' }}>
              <TextLink to="/pricing">Packages &amp; quotes</TextLink>
              <TextLink to="/resources/what-your-quote-contains">What a quote contains</TextLink>
              <TextLink to="/faq">Common questions</TextLink>
            </div>
          </div>
          <div className="sol-card">
            <p className="sol-card-tag">What you can expect</p>
            <ul className="sol-checklist">
              {expectations.map((text) => (
                <li key={text}>
                  <Check size={17} aria-hidden="true" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sol-section">
        <div className="shell sol-split">
          <div>
            <Eyebrow>First session clarity</Eyebrow>
            <h2>Why we run a confirmed first session instead of free intro trials.</h2>
            <p className="sol-lead">
              A private coach travelling to your villa or residence reserves real transit time, preparation, and portable gear. Rather than offering an unpaid sales intro or inflating later pack prices to cover freebies, we confirm every visit transparently from day one.
            </p>
          </div>
          <div className="sol-card">
            <p className="sol-card-tag">What your first visit delivers</p>
            <ul className="sol-checklist">
              <li><Check size={17} aria-hidden="true" /><span>A full 60-minute coached workout, yoga, Pilates, or mobility session—never a 15-minute pitch.</span></li>
              <li><Check size={17} aria-hidden="true" /><span>Live assessment of your room, floor surface, equipment, and movement baseline built into the opening minutes.</span></li>
              <li><Check size={17} aria-hidden="true" /><span>Start with a <Link to="/programmes">3-session personal pack</Link> or choose a <Link to="/group-sessions">group session</Link> for three or more guests.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sol-section sol-section--dark">
        <div className="shell sol-split">
          <div>
            <Eyebrow light>Planning for a group or organization?</Eyebrow>
            <h2>Retreats, corporate schedules &amp; remote Indonesia assignments.</h2>
          </div>
          <div>
            <p className="sol-lead" style={{ color: 'rgba(245, 242, 236, 0.84)' }}>
              For multi-coach retreats, ongoing office wellness programs, travel agency itineraries or remote island and yacht assignments, we provide one turnkey proposal covering roster, gear and on-site logistics.
            </p>
            <div className="cluster" style={{ marginTop: '1.25rem' }}>
              <Link to="/solutions" className="button button-light">
                Explore Solutions
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {pageFaqs.length > 0 && (
        <section className="sol-section">
          <div className="content-shell sol-faq-list">
            <div className="section-title">
              <div>
                <Eyebrow>Questions</Eyebrow>
                <h2>Booking, payment and confirmation.</h2>
              </div>
            </div>
            {pageFaqs.map(([question, answer]) => (
              <details className="faq-item sol-faq-item" key={question}>
                <summary>
                  <span>{question}</span>
                </summary>
                <div className="faq-body">
                  <p>{answer}</p>
                </div>
              </details>
            ))}
          </div>
        </section>
      )}

      <CtaBand
        dark
        title="Ready to check availability?"
        copy="Send your city, area, discipline and a two-hour window. A coordinator replies with availability and a written quote."
        to="/contact"
        label="Request a written quote"
      />
    </>
  )
}
