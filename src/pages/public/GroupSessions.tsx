import { isIndexablePath } from '@/data/seo/governance'
import { waGroup } from '@/data/whatsapp'
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react'
import { Link } from 'react-router'
import { responsiveSource } from '@/components/EditorialPhoto'
import { PolicySummary } from '@/components/PolicyLines'
import QuoteRequest from '@/components/QuoteRequest'
import StructuredData from '@/components/StructuredData'
import { PHOTO_CAPTION } from '@/data/offerCopy'
import { PRICING, formatPrice } from '@/data/pricing'
import { seoOverride } from '@/data/seoOverrides'
import { solutionServiceJsonLd } from '@/data/solutions'
import { trackWhatsApp } from '@/lib/analytics'

const SEO = seoOverride('/group-sessions')
const MAX = PRICING.groupSession.maxGuests

const PHOTO = {
  src: '/images/editorial/personal-trainer-for-family-holiday-2.webp',
  alt: 'Indonesian instructor coaching a father and teenage son on mats on a Bali villa terrace during a family group session',
  width: 1440,
  height: 960,
}


const audiences = [
  ['Villa groups', 'Everyone staying at the villa trains together on the terrace, lawn or pool deck.'],
  ['Friends', 'A morning flow or a strength circuit for a group trip, planned for mixed levels.'],
  ['Families', 'Adults and teens move together, with options for each age and level.'],
  ['Bachelorettes & celebrations', 'A dance fitness or yoga session to open or close a celebration weekend.'],
] as const

const formats = [
  ['/private-yoga', 'Yoga', 'A flowing or gentle class for the whole group.'],
  ['/mat-pilates', 'Mat Pilates', 'Core and posture work on mats, no reformer needed.'],
  ['/personal-training', 'Strength circuits', 'Bodyweight, bands and portable weights in stations.'],
  ['/zumba-dance-fitness', 'Zumba & dance fitness', 'Music-led cardio that suits celebrations.'],
  ['/mobility-coaching', 'Mobility', 'Easy movement and stretching after travel or surfing.'],
] as const

const steps = [
  ['01', 'Send your date and group size', 'Tell us the villa or area, the time and how many people join, up to ' + MAX + '.'],
  ['02', 'Get one written quote', 'One flat price for the whole group, with the instructor named before you pay.'],
  ['03', 'We deliver the session', 'Our instructor arrives with mats and equipment and runs the session at your place.'],
] as const

export default function GroupSessions() {
  const structuredData = solutionServiceJsonLd({
    name: 'Group fitness sessions at your villa in Bali',
    description: 'Group yoga, Pilates, strength circuits and dance fitness sessions for up to ' + MAX + ' people at villas and homes in Bali and Jakarta, at one flat group price.',
    path: '/group-sessions',
    serviceType: 'Group fitness session',
    areaServed: ['Bali', 'Jakarta'],
    photo: PHOTO,
  })
  return (
    <>
      <StructuredData data={structuredData} />
      <section className="sol-hero">
        <div className="shell sol-hero-grid">
          <div>
            <p className="sol-eyebrow">Villa groups · Friends · Families · Bachelorettes</p>
            <h1>{SEO?.h1 || 'Group fitness sessions at your villa in Bali'}</h1>
            <p className="sol-lead">{SEO?.intro || 'One session for your whole group, at one flat price. Our instructor comes to your villa or home.'}</p>
            <div className="sol-actions">
              <a href="#quote-request" className="btn-primary">Quote a group session<ArrowRight size={16} aria-hidden="true" /></a>
              <a href={waGroup()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" onClick={() => trackWhatsApp('group_sessions_hero')}>
                <MessageCircle size={16} aria-hidden="true" />
                Ask on WhatsApp
              </a>
            </div>
          </div>
          <figure className="sol-hero-media">
            <img src={PHOTO.src} srcSet={responsiveSource(PHOTO.src)} sizes="(max-width: 900px) 92vw, 46vw" alt={PHOTO.alt} width={PHOTO.width} height={PHOTO.height} loading="eager" decoding="async" fetchPriority="high" />
            <figcaption className="photo-policy-caption">{PHOTO_CAPTION}</figcaption>
          </figure>
        </div>
      </section>

      <section className="sol-section">
        <div className="shell sol-split">
          <div>
            <p className="sol-eyebrow">Group price</p>
            <h2>One flat price per group session.</h2>
            <p className="sol-lead">Book one group session at a time. The price covers the whole group, the instructor and the equipment, and travel in Canggu, Seminyak, Sanur and Ubud.</p>
            <h3>What if a sixth guest joins?</h3>
            <p>Five guests pay {formatPrice(PRICING.groupSession.tiers[0].price)} in total. With a sixth guest, the whole group pays {formatPrice(PRICING.groupSession.tiers[1].price)}. Before confirming, check that six people can stretch without touching and that the villa allows an outside coach. Ask us to update the quote and equipment list.</p>
          </div>
          <article className="sol-card sol-card--featured">
            <p className="sol-card-tag">Group session · {PRICING.groupSession.durationMin} min</p>
            <h3>3 to {MAX} people</h3>
            <ul className="booking-pack-list">
              {PRICING.groupSession.tiers.map((tier) => <li key={tier.label}><span>{tier.label}</span><strong>{formatPrice(tier.price)}</strong></li>)}
              <li><span>More than 10 people</span><strong>On request</strong></li>
            </ul>
            <p>Want more than one? Book the next session after the first, or ask for a schedule across your stay.</p>
            {isIndexablePath('/pricing') && <Link to="/pricing" className="text-link">Compare group and personal pack prices</Link>}
            <a href="#quote-request" className="sol-card-link">Quote a group session<ArrowUpRight size={15} /></a>
          </article>
        </div>
      </section>

      <section className="sol-section sol-section--stone">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">Who it is for</p>
            <h2>Groups who want to train together at their villa</h2>
          </div>
          <div className="sol-grid-4">
            {audiences.map(([title, body]) => (
              <article className="sol-card" key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sol-section">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">Session types</p>
            <h2>Pick what your group wants to do</h2>
            <p className="sol-lead">Pad-only boxing stays one to one, so it is not offered as a group session.</p>
          </div>
          <div className="sol-grid-3">
            {formats.map(([to, title, body]) => (
              <article className="sol-card" key={to}>
                <h3>{title}</h3>
                <p>{body}</p>
                <Link to={to} className="sol-card-link">About {title.toLowerCase()}<ArrowUpRight size={15} /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sol-section sol-section--dark">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">How it works</p>
            <h2>From your message to a session at your villa</h2>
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

      <section className="sol-section">
        <div className="shell sol-split">
          <div>
            <p className="sol-eyebrow">For companies</p>
            <h2>Regular team sessions for your company</h2>
            <p className="sol-lead">Start with a pilot session for your team, then move to a monthly subscription in Bali or Jakarta.</p>
          </div>
          <div className="sol-actions">
            <Link to="/solutions/corporate" className="btn-secondary">Corporate team sessions<ArrowRight size={15} aria-hidden="true" /></Link>
            <Link to="/programmes" className="btn-ghost">Personal packs instead<ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="sol-section sol-section--stone" id="quote-request">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">Request a quote</p>
            <h2>Quote a group session</h2>
            <p className="sol-lead">Choose the session type and area. We reply with one written quote for the whole group.</p>
          </div>
          <QuoteRequest initialProgramme="group-session" groupOnly />
          <div style={{ marginTop: '1.25rem' }}><PolicySummary /></div>
        </div>
      </section>
    </>
  )
}
