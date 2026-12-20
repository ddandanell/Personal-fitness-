import { seoOverride } from '@/data/seoOverrides'
import { waRetreat } from '@/data/whatsapp'
import { ArrowRight, Check, MessageCircle } from 'lucide-react'
import { responsiveSource } from '@/components/EditorialPhoto'
import SolutionsInquiry from '@/components/SolutionsInquiry'
import StructuredData from '@/components/StructuredData'
import { PHOTO_CAPTION } from '@/data/offerCopy'
import {
  AGENCY_CAPABILITIES,
  AGENCY_FAQS,
  AGENCY_SCENARIOS,
  AGENCY_SERVICES,
  AGENCY_WHY,
  SOLUTION_PHOTOS,
  solutionServiceJsonLd,
} from '@/data/solutions'
import { trackWhatsApp } from '@/lib/analytics'
import { faqJsonLd } from '@/lib/schema'


export function SolutionsTravelAgencies() {
  const photo = SOLUTION_PHOTOS['travel-agencies']
  const structuredData = [
    solutionServiceJsonLd({
      name: 'Travel Agency and DMC Wellness Partner in Bali and Indonesia',
      description:
        'Custom package proposals for travel agencies, DMCs, luxury concierges, and villa managers coordinating trainers and health services for families and groups across single or multi-location itineraries.',
      path: '/solutions/travel-agencies',
      serviceType: 'Travel Agency and DMC Wellness Partner',
      areaServed: ['Bali', 'Lombok', 'Jakarta', 'Indonesia'],
      photo,
    }),
    faqJsonLd(AGENCY_FAQS),
  ]

  return (
    <>
      <StructuredData data={structuredData} />

      <section className="sol-hero">
        <div className="shell sol-hero-grid">
          <div>
            <p className="sol-eyebrow">Travel Agencies · DMCs · Luxury Concierges · Villa Groups</p>
            <h1>Your dedicated travel agency wellness partner in Bali</h1>
            <p className="sol-lead">{seoOverride('/solutions/travel-agencies')?.intro || <>
              One accountable operations desk coordinating private trainers, yoga, Pilates, and recovery services for families and groups — across a single villa stay or a multi-stop itinerary through Bali and neighbouring islands.
            </>}</p>
            <div className="sol-actions">
              <a href="#proposal-form" className="btn-primary">
                Request trade packages
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href={waRetreat()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
                onClick={() => trackWhatsApp('solutions_agencies_hero')}
              >
                <MessageCircle size={16} aria-hidden="true" />
                WhatsApp trade desk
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
            <p className="sol-eyebrow">Partner Capabilities</p>
            <h2>Built for trip designers who cannot afford guest-facing friction</h2>
            <p className="sol-lead">
              All package pricing is quoted in writing per itinerary or partner agreement — tailored to group size, stop count, and service mix.
            </p>
          </div>

          <div className="sol-grid-3">
            {AGENCY_CAPABILITIES.map((item) => (
              <article
                key={item.title}
                className={`sol-card${item.featured ? ' sol-card--featured' : ''}`}
              >
                {item.tag && <p className="sol-card-tag">{item.tag}</p>}
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sol-section">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">Trade Operations &amp; Commercial Terms</p>
            <h2>Clear booking steps, trade billing models, and desk SLAs</h2>
            <p className="sol-lead">
              Trip designers need concrete turnaround windows, transparent billing options, and verified venue rules before quoting a guest itinerary.
            </p>
          </div>
          <div className="table-scroll" tabIndex={0} style={{ overflowX: 'auto' }}>
            <table className="comparison-table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.94rem' }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', padding: '0.7rem 0.8rem', borderBottom: '2px solid currentColor' }}>Operational Area</th>
                  <th style={{ textAlign: 'left', padding: '0.7rem 0.8rem', borderBottom: '2px solid currentColor' }}>How Our Trade Desk Delivers</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>4-Step Booking Flow</strong></td>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>1) Send dates, stop list, guest count, and disciplines. 2) Desk checks instructor supply and villa/resort access. 3) Receive one written itinerary proposal naming the assigned coach. 4) Deposit confirms the schedule.</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Billing Options</strong></td>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Choose <strong>net trade rates</strong> on consolidated agency invoicing (agency wraps wellness into the master trip invoice) or <strong>direct guest billing</strong> with written partner attribution.</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Desk SLA &amp; Lead Times</strong></td>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Coordination desk operates daily 08:00–20:00 Bali time (WITA). Bali &amp; Jakarta itineraries quoted same business day; multi-island charters or remote stops need 7–14 days lead time.</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Instructor Screening &amp; Backup</strong></td>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Our own screened, English-speaking instructors (never an unverified marketplace). Each coach is named on the itinerary sheet with coordinator-managed backup cover where available.</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Equipment &amp; Space Minimums</strong></td>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Portable mats, resistance bands, and compact props supplied by coach. Venues need a dry shaded floor (approx. 2m × 2m per mat) and written property permission for visiting coaches.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="sol-section sol-section--dark">
        <div className="shell sol-split">
          <div>
            <p className="sol-eyebrow">Guest Service Suite</p>
            <h2>Coordinated under one itinerary sheet</h2>
            <p className="sol-lead">
              Combine disciplines cleanly across different family members, ages, and energy levels without juggling separate local contacts.
            </p>
          </div>
          <ul className="sol-checklist">
            {AGENCY_SERVICES.map((item) => (
              <li key={item}>
                <Check size={18} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sol-section sol-section--stone">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">Sample Itinerary Scenarios</p>
            <h2>How agencies integrate our packages into client trips</h2>
          </div>

          <div className="sol-grid-3">
            {AGENCY_SCENARIOS.map((item) => (
              <article key={item.title} className="sol-card">
                {item.tag && <p className="sol-card-tag">{item.tag}</p>}
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sol-section">
        <div className="shell sol-split">
          <div>
            <p className="sol-eyebrow">Why Trade Partners Choose Us</p>
            <h2>Quiet hospitality standards behind your brand</h2>
            <p className="sol-lead">
              We operate as an extension of your concierge or DMC team — confirming villa spaces, naming instructors in writing, and keeping every change inside one managed thread.
            </p>
          </div>
          <ul className="sol-checklist">
            {AGENCY_WHY.map((item) => (
              <li key={item}>
                <Check size={18} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sol-section sol-section--stone">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">Common Questions</p>
            <h2>Agency packages, multi-stop routes, and billing</h2>
          </div>

          <div className="sol-faq-list">
            {AGENCY_FAQS.map(([question, answer]) => (
              <details key={question} className="sol-faq-item">
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <SolutionsInquiry
        solutionType="travel-agencies"
        heading="Request a travel agency or DMC package proposal"
        subheading="Share your guest profile, locations, dates, and requested services. We return a clear written package proposal ready to drop into your client itinerary."
      />
    </>
  )
}

export default SolutionsTravelAgencies
