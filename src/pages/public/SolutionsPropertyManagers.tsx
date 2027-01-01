import { waPropertyManager } from '@/data/whatsapp'
import { ArrowRight, ArrowUpRight, Check, MessageCircle } from 'lucide-react'
import { Link } from 'react-router'
import { responsiveSource } from '@/components/EditorialPhoto'
import { PolicySummary } from '@/components/PolicyLines'
import SolutionsInquiry from '@/components/SolutionsInquiry'
import StructuredData from '@/components/StructuredData'
import { MIN_PERSONAL_SESSIONS, PACK_SIZES, PRICING } from '@/data/pricing'
import { seoOverride } from '@/data/seoOverrides'
import { SOLUTION_PHOTOS, solutionServiceJsonLd } from '@/data/solutions'
import { trackWhatsApp } from '@/lib/analytics'

const SEO = seoOverride('/solutions/property-managers')

export const RATE_CARD_WA_DRAFT = "Hi PersonalFitness.id, I manage holiday properties and would like your rate card.\nCompany: \nNumber of properties: \nAreas: "

const benefits = [
  ['Commission or net rate', 'Commission partners earn a commission on the sessions their guests book, paid after we receive the guest\'s payment, with a clear statement. Net-rate partners book at an agreed net rate instead.'],
  ['An extra service for your villa guests', 'Group sessions and personal training packs at the villa or property, delivered by our own instructors.'],
  ['No work for your team', 'Guests or your team send the booking request. We handle scheduling, equipment, the session and payment.'],
] as const

const steps = [
  ['01', 'You recommend us', 'Share our link, QR card or WhatsApp with your guests before or during their stay.'],
  ['02', 'The guest books', 'Your guest books a group session or a personal pack with us and gets a written quote.'],
  ['03', 'We deliver', 'Our instructor arrives at the villa or property with equipment and runs the session.'],
  ['04', 'You earn from every booking', 'Commission partners are paid after we receive the guest\'s payment and get a statement of their guest bookings. Net-rate partners pay the agreed net rate.'],
] as const

export default function SolutionsPropertyManagers() {
  const photo = SOLUTION_PHOTOS['property-managers']
  const structuredData = solutionServiceJsonLd({
    name: 'Wellness partner for villa & property managers in Bali',
    description: 'In-villa group sessions and personal training packs for guests of Bali villa and property managers, delivered by PersonalFitness.id instructors, with commission or net-rate partnerships.',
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
            <p className="sol-eyebrow">Villa managers · Property managers · Villa companies · Holiday rentals</p>
            <h1>{SEO?.h1 || 'Wellness partner for property managers in Bali'}</h1>
            <p className="sol-lead">{SEO?.intro || 'You recommend us to your guests. We deliver the sessions at your properties. Partner with us on commission or at a net rate.'}</p>
            <div className="sol-actions">
              <a href={waPropertyManager()} target="_blank" rel="noopener noreferrer" className="btn-primary" onClick={() => trackWhatsApp('property_managers_rate_card')}>
                Request rate card
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href="#proposal-form" className="btn-secondary">Send your details</a>
            </div>
          </div>
          <figure className="sol-hero-media">
            <img src={photo.src} srcSet={responsiveSource(photo.src)} sizes="100vw" alt={photo.alt} width={photo.width} height={photo.height} loading="eager" decoding="async" fetchPriority="high" />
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

      <section className="sol-section sol-section--stone">
        <div className="shell">
          <figure style={{ position: 'relative', margin: '0 auto', maxWidth: 960, borderRadius: 16, overflow: 'hidden' }}>
            <img src="/images/sessions/real/partner-b2b.webp" sizes="(max-width: 700px) 92vw, 960px" alt="Instructor wearing an &quot;In partnership with PersonalFitness.id&quot; shirt at a villa" width={1200} height={900} loading="lazy" decoding="async" className="partner-b2b-photo" />
          </figure>
        </div>
      </section>

      <section className="sol-section sol-section--dark">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">How it works</p>
            <h2>The guest books, we deliver, you earn from every booking</h2>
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
            <p className="sol-lead">Travel is included at properties in Canggu, Seminyak, Sanur and Ubud. For other areas, send the property address and we confirm travel in your written quote.</p>
          </div>
          <div className="sol-grid-2">
            <article className="sol-card">
              <p className="sol-card-tag">Group session</p>
              <h3>Up to {PRICING.groupSession.maxGuests} guests, one flat price</h3>
              <p>Yoga, Pilates, strength circuits or dance fitness for the whole villa, booked one session at a time.</p>
              <p className="booking-price"><span>Per group session</span><strong>Custom quote</strong></p>
              <Link to="/group-sessions" className="sol-card-link">Group sessions<ArrowUpRight size={15} /></Link>
            </article>
            <article className="sol-card">
              <p className="sol-card-tag">Personal training</p>
              <h3>3, 5 or 10-session packs</h3>
              <p className="booking-min">Minimum {MIN_PERSONAL_SESSIONS} sessions</p>
              <ul className="booking-pack-list">
                {PACK_SIZES.map((size) => <li key={size}><span>{size} sessions</span><strong>Custom quote</strong></li>)}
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
            <h2>Get the rate card for your villas and properties</h2>
            <p className="sol-lead">Tell us your company, number of villas or properties and areas. We send the rate card and partner terms.</p>
            <ul className="sol-checklist">
              {['Our own instructors deliver every booking', 'One written quote per guest booking', 'Clear statement of your partner bookings'].map((item) => (
                <li key={item}><Check size={18} aria-hidden="true" /><span>{item}</span></li>
              ))}
            </ul>
          </div>
          <div className="sol-actions">
            <a href={waPropertyManager()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" onClick={() => trackWhatsApp('property_managers_rate_card_band')}>
              <MessageCircle size={16} aria-hidden="true" />
              Request rate card
            </a>
            <Link to="/partner-terms" className="btn-ghost">Partner terms<ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="shell" style={{ marginTop: '1.5rem' }}><PolicySummary /></div>
      </section>

      <SolutionsInquiry
        solutionType="property-managers"
        heading="Request the rate card"
        subheading="Share your company, villas or properties and areas. We reply with the rate card and partner terms in writing."
      />
    </>
  )
}
