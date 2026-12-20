import { seoOverride } from '@/data/seoOverrides'
import { waRetreat } from '@/data/whatsapp'
import { ArrowRight, Check, MessageCircle } from 'lucide-react'
import { responsiveSource } from '@/components/EditorialPhoto'
import SolutionsInquiry from '@/components/SolutionsInquiry'
import StructuredData from '@/components/StructuredData'
import { PHOTO_CAPTION } from '@/data/offerCopy'
import {
  RETREAT_FAQS,
  RETREAT_FORMATS,
  RETREAT_STEPS,
  RETREAT_SUPPLY,
  SOLUTION_PHOTOS,
  solutionServiceJsonLd,
} from '@/data/solutions'
import { trackWhatsApp } from '@/lib/analytics'
import { faqJsonLd } from '@/lib/schema'


export function SolutionsRetreats() {
  const photo = SOLUTION_PHOTOS.retreats
  const structuredData = [
    solutionServiceJsonLd({
      name: 'Turnkey Retreat Fitness Teams and Equipment in Bali',
      description:
        'Complete training teams, commercial-grade portable equipment supply, and on-site wellness coordination for retreats across Bali and Indonesia.',
      path: '/solutions/retreats',
      serviceType: 'Retreat Fitness Team and Equipment Supply',
      areaServed: ['Bali', 'Lombok', 'Sumba', 'Indonesia'],
      photo,
    }),
    faqJsonLd(RETREAT_FAQS),
  ]

  return (
    <>
      <StructuredData data={structuredData} />

      <section className="sol-hero">
        <div className="shell sol-hero-grid">
          <div>
            <p className="sol-eyebrow">Retreat Hosts · Boutique Venues · Wellness Producers</p>
            <h1>Turnkey retreat fitness team and equipment in Bali</h1>
            <p className="sol-lead">{seoOverride('/solutions/retreats')?.intro || <>
              We supply the coaching roster, commercial-grade portable equipment, venue load-in, and daily on-site coordination for retreats across Bali and Indonesia — one accountable partner from brief to breakdown.
            </>}</p>
            <div className="sol-actions">
              <a href="#proposal-form" className="btn-primary">
                Request a retreat proposal
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href={waRetreat()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
                onClick={() => trackWhatsApp('solutions_retreats_hero')}
              >
                <MessageCircle size={16} aria-hidden="true" />
                Message coordinator on WhatsApp
              </a>
            </div>
          </div>

          <figure className="sol-hero-media">
            <img
              src={photo.src}
              srcSet={responsiveSource(photo.src)}
              sizes="(max-width: 900px) 92vw, 46vw"
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <figcaption className="photo-policy-caption">{PHOTO_CAPTION}</figcaption>
          </figure>
        </div>
      </section>

      <section className="sol-section">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">Turnkey Scope</p>
            <h2>Everything required to run high-calibre retreat training</h2>
            <p className="sol-lead">
              Skip the friction of piecing together freelance trainers, sourcing reliable hardware, and managing last-minute schedule changes across unfamiliar venues.
            </p>
          </div>

          <div className="sol-grid-3">
            {RETREAT_SUPPLY.map((item) => (
              <article
                key={item.title}
                className={`sol-card${item.featured ? ' sol-card--featured' : ''}`}
              >
                {item.tag && <p className="sol-card-tag">{item.tag}</p>}
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                {item.bullets && (
                  <ul className="sol-card-list">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>
                        <Check size={16} aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sol-section sol-section--stone">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">Retreat Formats</p>
            <h2>Built around your curriculum, guest profile, and venue</h2>
            <p className="sol-lead">
              From single-day leadership intensives to 14-day residential camps, our coaching team and equipment manifests adapt to your retreat rhythm.
            </p>
          </div>

          <div className="sol-grid-4">
            {RETREAT_FORMATS.map((item) => (
              <article key={item.title} className="sol-card">
                {item.tag && <p className="sol-card-tag">{item.tag}</p>}
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>

          <div style={{ marginTop: '3rem' }}>
            <p className="sol-eyebrow">Roster &amp; Equipment Sizing</p>
            <h2 style={{ marginBottom: '1rem' }}>Recommended instructor ratios, floor space, and portable kit</h2>
            <div className="table-scroll" tabIndex={0} style={{ overflowX: 'auto' }}>
              <table className="comparison-table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.94rem' }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: 'left', padding: '0.7rem 0.8rem', borderBottom: '2px solid currentColor' }}>Guest Count</th>
                    <th style={{ textAlign: 'left', padding: '0.7rem 0.8rem', borderBottom: '2px solid currentColor' }}>Coaching Roster</th>
                    <th style={{ textAlign: 'left', padding: '0.7rem 0.8rem', borderBottom: '2px solid currentColor' }}>Portable Equipment Supply</th>
                    <th style={{ textAlign: 'left', padding: '0.7rem 0.8rem', borderBottom: '2px solid currentColor' }}>Venue Footprint &amp; Lead Time</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>6–12 Guests</strong></td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>1 lead instructor + optional discipline specialist (yoga/Pilates/strength).</td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>12 mats, resistance band sets, Pilates rings/balls, light free weights, foam rollers.</td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>40–60 m² shaded shala or lawn · book 2+ weeks ahead.</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>13–24 Guests</strong></td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>2 co-teaching instructors (lead + form/mobility spotter) with named backup.</td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Full matched mat run, circuit station gear, kettlebells/dumbbells, hydration/towel plan.</td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>80–120 m² covered pavilion + indoor rain backup · book 3–4 weeks ahead.</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>25–40+ Guests</strong></td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>3+ multi-discipline team + dedicated on-site operations coordinator.</td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Dedicated van load-in/breakdown, multi-station strength &amp; recovery manifest.</td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Resort lawn/shala with vehicle unloading access · book 4–6 weeks ahead.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="sol-section">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">Delivery Flow</p>
            <h2>From venue audit to final pack-down</h2>
          </div>

          <div className="sol-steps">
            {RETREAT_STEPS.map((step) => (
              <article key={step.number} className="sol-step">
                <span className="sol-step-num">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sol-section sol-section--stone">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">Common Questions</p>
            <h2>Retreat coaching and equipment, answered clearly</h2>
          </div>

          <div className="sol-faq-list">
            {RETREAT_FAQS.map(([question, answer]) => (
              <details key={question} className="sol-faq-item">
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sol-section">
        <div className="shell">
          <div className="sol-section-head">
            <h2>Our partners</h2>
            <p className="sol-lead">Planning a full retreat? Our coaches lead the yoga, Pilates and strength sessions for <a className="inline-link" href="https://www.retreatpartners.id/" target="_blank" rel="noopener">Retreat Partners</a>, who plan and run private and corporate villa retreats in Bali from start to finish.</p>
          </div>
        </div>
      </section>

      <SolutionsInquiry
        solutionType="retreats"
        heading="Request a retreat coaching and equipment proposal"
        subheading="Share your venue, retreat dates, expected guest count, and desired disciplines. We return a structured written proposal with roster, equipment manifest, and logistics."
      />
    </>
  )
}

export default SolutionsRetreats
