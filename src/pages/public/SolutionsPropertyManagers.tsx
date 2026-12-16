import { ArrowRight, ArrowUpRight, Check, MessageCircle } from 'lucide-react'
import { Link } from 'react-router'
import { responsiveSource } from '@/components/EditorialPhoto'
import { PolicySummary } from '@/components/PolicyLines'
import SolutionsInquiry from '@/components/SolutionsInquiry'
import StructuredData from '@/components/StructuredData'
import { PHOTO_CAPTION } from '@/data/offerCopy'
import { MIN_PERSONAL_SESSIONS, PACK_SIZES, PRICING, formatPrice } from '@/data/pricing'
import { seoOverride } from '@/data/seoOverrides'
import { SOLUTION_PHOTOS, solutionServiceJsonLd } from '@/data/solutions'
import { trackWhatsApp } from '@/lib/analytics'
import { whatsappDraftUrl } from '@/lib/whatsapp'

const SEO = seoOverride('/solutions/property-managers')

export const RATE_CARD_WA_DRAFT = "Hi PersonalFitness.id, I manage holiday properties and would like your rate card.\nCompany: \nNumber of properties: \nAreas: "

const benefits = [
  ['Commission', 'You earn commission on the sessions your guests book with us, paid monthly with a clear statement.'],
  ['An extra service for your guests', 'Group sessions and personal training packs at the property, delivered by our own instructors.'],
  ['No work for your team', 'Guests book with us directly. We handle scheduling, equipment, the session and payment.'],
] as const

const steps = [
  ['01', 'You recommend us', 'Share our link, QR card or WhatsApp with your guests before or during their stay.'],
  ['02', 'The guest books', 'Your guest books a group session or a personal pack with us and gets a written quote.'],
  ['03', 'We deliver', 'Our instructor arrives at the property with equipment and runs the session.'],
  ['04', 'Commission is paid monthly', 'Each month you receive a statement of your guest bookings and your commission.'],
] as const

export default function SolutionsPropertyManagers() {
  const photo = SOLUTION_PHOTOS['property-managers']
  const structuredData = solutionServiceJsonLd({
    name: 'Wellness partner for property managers in Bali',
    description: 'In-villa group sessions and personal training packs for guests of Bali property managers, delivered by PersonalFitness.id instructors, with commission paid monthly.',
    path: '/solutions/property-managers',
    serviceType: 'Guest wellness sessions for property managers',
    areaServed: ['Bali'],
    photo,
  })
  return (
    <>
      <StructuredData data={structuredData} />
      <section className="sol-hero">
        <div className="shell sol-hero-grid">
          <div>
            <p className="sol-eyebrow">Property managers · Villa companies · Holiday rentals</p>
            <h1>{SEO?.h1 || 'Wellness partner for property managers in Bali'}</h1>
            <p className="sol-lead">{SEO?.intro || 'You recommend us to your guests. We deliver the sessions at your properties. You earn commission, paid monthly.'}</p>
            <div className="sol-actions">
              <a href={whatsappDraftUrl(RATE_CARD_WA_DRAFT)} target="_blank" rel="noopener noreferrer" className="btn-primary" onClick={() => trackWhatsApp('property_managers_rate_card')}>
                Request rate card
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href="#proposal-form" className="btn-secondary">Send your details</a>
            </div>
          </div>
          <figure className="sol-hero-media">
            <img src={photo.src} srcSet={responsiveSource(photo.src)} sizes="(max-width: 900px) 92vw, 46vw" alt={photo.alt} width={photo.width} height={photo.height} loading="eager" decoding="async" fetchPriority="high" />
            <figcaption className="photo-policy-caption">{PHOTO_CAPTION}</figcaption>
          </figure>
        </div>
      </section>

      <section className="sol-section">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">What you get</p>
            <h2>More for your guests, nothing extra for your team</h2>
          </div>
          <div className="sol-grid-3">
            {benefits.map(([title, body], index) => (
              <article className={'sol-card' + (index === 0 ? ' sol-card--featured' : '')} key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sol-section sol-section--dark">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">How it works</p>
            <h2>The guest books, we deliver, you are paid monthly</h2>
          </div>
          <div className="sol-steps">
            {steps.map(([number, title, body]) => (
              <article className="sol-step" key={number}>
                <span className="sol-step-num">{number}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sol-section sol-section--stone">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">What your guests can book</p>
            <h2>Group sessions and personal training packs</h2>
            <p className="sol-lead">Travel is included at properties in Canggu, Seminyak, Sanur and Ubud. Other areas on request.</p>
          </div>
          <div className="sol-grid-2">
            <article className="sol-card">
              <p className="sol-card-tag">Group session</p>
              <h3>Up to {PRICING.groupSession.maxGuests} guests, one flat price</h3>
              <p>Yoga, Pilates, strength circuits or dance fitness for the whole villa, booked one session at a time.</p>
              <p className="booking-price"><span>Per group session</span><strong>{formatPrice(PRICING.groupSession.price)}</strong></p>
              <Link to="/group-sessions" className="sol-card-link">Group sessions<ArrowUpRight size={15} /></Link>
            </article>
            <article className="sol-card">
              <p className="sol-card-tag">Personal training</p>
              <h3>3, 5 or 10-session packs</h3>
              <p className="booking-min">Minimum {MIN_PERSONAL_SESSIONS} sessions</p>
              <ul className="booking-pack-list">
                {PACK_SIZES.map((size) => <li key={size}><span>{size} sessions</span><strong>{formatPrice(PRICING.packs[size])}</strong></li>)}
              </ul>
              <Link to="/programmes" className="sol-card-link">Personal packs<ArrowUpRight size={15} /></Link>
            </article>
          </div>
        </div>
      </section>

      <section className="sol-section">
        <div className="shell sol-split">
          <div>
            <p className="sol-eyebrow">Rate card</p>
            <h2>Get the rate card for your properties</h2>
            <p className="sol-lead">Tell us your company, number of properties and areas. We send the rate card and partner terms.</p>
            <ul className="sol-checklist">
              {['Our own instructors deliver every booking', 'One written quote per guest booking', 'Monthly statement and commission payment'].map((item) => (
                <li key={item}><Check size={18} aria-hidden="true" /><span>{item}</span></li>
              ))}
            </ul>
          </div>
          <div className="sol-actions">
            <a href={whatsappDraftUrl(RATE_CARD_WA_DRAFT)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" onClick={() => trackWhatsApp('property_managers_rate_card_band')}>
              <MessageCircle size={16} aria-hidden="true" />
              Request rate card
            </a>
            <Link to="/villa-hotel-partners" className="btn-secondary">Villa partner programme<ArrowRight size={15} aria-hidden="true" /></Link>
            <Link to="/partner-terms" className="btn-ghost">Partner terms<ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="shell" style={{ marginTop: '1.5rem' }}><PolicySummary /></div>
      </section>

      <SolutionsInquiry
        solutionType="property-managers"
        heading="Request the rate card"
        subheading="Share your company, properties and areas. We reply with the rate card and partner terms in writing."
      />
    </>
  )
}
