import { ArrowRight, Check, MessageCircle } from 'lucide-react'
import { responsiveSource } from '@/components/EditorialPhoto'
import SolutionsInquiry from '@/components/SolutionsInquiry'
import StructuredData from '@/components/StructuredData'
import { PHOTO_CAPTION } from '@/data/offerCopy'
import {
  CORPORATE_CADENCES,
  CORPORATE_FAQS,
  CORPORATE_LOGISTICS,
  CORPORATE_SIZES,
  CORPORATE_STEPS,
  SOLUTION_PHOTOS,
  solutionBreadcrumbJsonLd,
  solutionServiceJsonLd,
} from '@/data/solutions'
import { trackWhatsApp } from '@/lib/analytics'
import { faqJsonLd } from '@/lib/schema'
import { whatsappDraftUrl } from '@/lib/whatsapp'

const CORPORATE_WA_DRAFT =
  "Hi PersonalFitness.id, I'd like a corporate wellness proposal for our company.\nCompany name: \nOffice location (Bali / Jakarta): \nTarget cadence (1x or 2x/week): \nEstimated participating staff: \nPreferred start window: "

export function SolutionsCorporate() {
  const photo = SOLUTION_PHOTOS.corporate
  const structuredData = [
    solutionBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Solutions', path: '/solutions' },
      { name: 'Corporate Wellness', path: '/solutions/corporate' },
    ]),
    solutionServiceJsonLd({
      name: 'Managed Corporate Wellness Program in Bali and Jakarta',
      description:
        'Structured ongoing weekly company fitness and employee wellness programmes in Bali and Jakarta with consistent coaching, equipment delivery, and consolidated monthly invoicing.',
      path: '/solutions/corporate',
      serviceType: 'Corporate Wellness and Company Fitness Program',
      areaServed: ['Bali', 'Jakarta', 'Indonesia'],
      photo,
    }),
    faqJsonLd(CORPORATE_FAQS),
  ]

  return (
    <>
      <StructuredData data={structuredData} />

      <section className="sol-hero">
        <div className="shell sol-hero-grid">
          <div>
            <p className="sol-eyebrow">HR · People Operations · Founders · Bali & Jakarta</p>
            <h1>Managed corporate wellness program for teams in Bali and Jakarta</h1>
            <p className="sol-lead">
              Structured weekly staff training — 1x or 2x per week or custom cadences — built into your company health policy, with coaches, backup cover, portable equipment, and consolidated monthly billing handled end to end.
            </p>
            <div className="sol-actions">
              <a href="#proposal-form" className="btn-primary">
                Request a corporate proposal
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href={whatsappDraftUrl(CORPORATE_WA_DRAFT)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
                onClick={() => trackWhatsApp('solutions_corporate_hero')}
              >
                <MessageCircle size={16} aria-hidden="true" />
                Discuss on WhatsApp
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
            <p className="sol-eyebrow">Program Cadences</p>
            <h2>Designed to fit into your working week without friction</h2>
            <p className="sol-lead">
              Whether you are launching an ongoing staff benefit in South Jakarta or hosting quarterly leadership offsites in Bali, we structure the rhythm around your team calendar.
            </p>
          </div>

          <div className="sol-grid-2">
            {CORPORATE_CADENCES.map((item) => (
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
            <p className="sol-eyebrow">Zero Administrative Load</p>
            <h2>Every operational detail handled for HR and office teams</h2>
            <p className="sol-lead">
              Most company fitness initiatives stall when HR ends up chasing freelance instructors, managing cancellations, or storing equipment. We take over the entire operational layer.
            </p>
          </div>
          <ul className="sol-checklist">
            {CORPORATE_LOGISTICS.map((item) => (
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
            <p className="sol-eyebrow">Scalable Team Formats</p>
            <h2>From boutique studios to multi-department offices</h2>
          </div>

          <div className="sol-grid-3">
            {CORPORATE_SIZES.map((item) => (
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
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">Onboarding Flow</p>
            <h2>From policy brief to consistent weekly attendance</h2>
          </div>

          <div className="sol-steps">
            {CORPORATE_STEPS.map((step) => (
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
            <h2>Corporate training logistics and billing</h2>
          </div>

          <div className="sol-faq-list">
            {CORPORATE_FAQS.map(([question, answer]) => (
              <details key={question} className="sol-faq-item">
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <SolutionsInquiry
        solutionType="corporate"
        heading="Request a corporate wellness proposal"
        subheading="Share your office location, team size, and preferred weekly cadence. We prepare a written package proposal with pilot and recurring options."
      />
    </>
  )
}

export default SolutionsCorporate
