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
  solutionBreadcrumbJsonLd,
  solutionServiceJsonLd,
} from '@/data/solutions'
import { trackWhatsApp } from '@/lib/analytics'
import { faqJsonLd } from '@/lib/schema'
import { whatsappDraftUrl } from '@/lib/whatsapp'

const AGENCY_WA_DRAFT =
  "Hi PersonalFitness.id, I'm reaching out from a travel agency / DMC to discuss guest wellness packages.\nAgency / DMC name: \nLocations / itinerary stops: \nDates: \nGroup or family size: \nServices requested: "

export function SolutionsTravelAgencies() {
  const photo = SOLUTION_PHOTOS['travel-agencies']
  const structuredData = [
    solutionBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Solutions', path: '/solutions' },
      { name: 'Travel Agencies & DMCs', path: '/solutions/travel-agencies' },
    ]),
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
            <p className="sol-lead">
              One accountable operations desk coordinating private trainers, yoga, Pilates, and recovery services for families and groups — across a single villa stay or a multi-stop itinerary through Bali and neighbouring islands.
            </p>
            <div className="sol-actions">
              <a href="#proposal-form" className="btn-primary">
                Request trade packages
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href={whatsappDraftUrl(AGENCY_WA_DRAFT)}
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
