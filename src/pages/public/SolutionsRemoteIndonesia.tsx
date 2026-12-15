import { ArrowRight, Check, MessageCircle } from 'lucide-react'
import { Link } from 'react-router'
import { responsiveSource } from '@/components/EditorialPhoto'
import SolutionsInquiry from '@/components/SolutionsInquiry'
import StructuredData from '@/components/StructuredData'
import { PHOTO_CAPTION } from '@/data/offerCopy'
import {
  REMOTE_DURATIONS,
  REMOTE_ENVIRONMENTS,
  REMOTE_FAQS,
  REMOTE_PROTOCOL,
  REMOTE_STEPS,
  SOLUTION_PHOTOS,
  solutionBreadcrumbJsonLd,
  solutionServiceJsonLd,
} from '@/data/solutions'
import { trackWhatsApp } from '@/lib/analytics'
import { faqJsonLd } from '@/lib/schema'
import { whatsappDraftUrl } from '@/lib/whatsapp'

const REMOTE_WA_DRAFT =
  "Hi PersonalFitness.id, I'd like to discuss remote Indonesia staff dispatch.\nSetting (yacht / private island / remote resort / estate / project site): \nLocation or embarkation port: \nDates & duration: \nGuest or team profile: \nStaff accommodation details: "

export function SolutionsRemoteIndonesia() {
  const photo = SOLUTION_PHOTOS['remote-indonesia']
  const structuredData = [
    solutionBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Solutions', path: '/solutions' },
      { name: 'Remote Indonesia Dispatch', path: '/solutions/remote-indonesia' },
    ]),
    solutionServiceJsonLd({
      name: 'Remote Wellness Staffing and Trainer Dispatch Across Indonesia',
      description:
        'Experienced personal trainers and wellness professionals deployed across Indonesia to phinisi yachts, private islands, remote luxury resorts, estates, and project sites for short- or long-term assignments.',
      path: '/solutions/remote-indonesia',
      serviceType: 'Remote Wellness Staffing and Trainer Dispatch',
      areaServed: ['Indonesia', 'Komodo', 'Raja Ampat', 'Sumba', 'Lombok', 'Sumbawa', 'Mentawai'],
      photo,
    }),
    faqJsonLd(REMOTE_FAQS),
  ]

  return (
    <>
      <StructuredData data={structuredData} />

      <section className="sol-hero">
        <div className="shell sol-hero-grid">
          <div>
            <p className="sol-eyebrow">Yachts · Private Islands · Remote Resorts · Estates</p>
            <h1>Remote wellness staffing deployed anywhere in Indonesia</h1>
            <p className="sol-lead">
              Experienced, English-speaking trainers and wellness specialists dispatched nationwide for short charters, seasonal residencies, or long-term embedded placements — with travel logistics, portable equipment kits, and clear written scope handled from Bali.
            </p>
            <div className="sol-actions">
              <a href="#proposal-form" className="btn-primary">
                Inquire about staff dispatch
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href={whatsappDraftUrl(REMOTE_WA_DRAFT)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
                onClick={() => trackWhatsApp('solutions_remote_hero')}
              >
                <MessageCircle size={16} aria-hidden="true" />
                Speak with dispatch coordinator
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
            <p className="sol-eyebrow">Deployment Environments</p>
            <h2>Built for remote destinations where reliability matters most</h2>
            <p className="sol-lead">
              We match professionals who thrive outside conventional gyms — adapting smoothly to vessel schedules, island transfers, and secluded private hospitality.
            </p>
          </div>

          <div className="sol-grid-2">
            {REMOTE_ENVIRONMENTS.map((item) => (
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

      <section className="sol-section sol-section--stone">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">Assignment Durations</p>
            <h2>Short charters, seasonal cover, or year-round placements</h2>
          </div>

          <div className="sol-grid-3">
            {REMOTE_DURATIONS.map((item) => (
              <article key={item.title} className="sol-card">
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
            <p className="sol-eyebrow">Deployment & Equipment Protocol</p>
            <h2>Screened professionals, portable kits, and written boundaries</h2>
            <p className="sol-lead">
              Every remote assignment is checked for transport feasibility, space constraints, accommodation, and working hours before anything is confirmed.
            </p>
            <div className="sol-actions" style={{ marginTop: 24 }}>
              <Link to="/yacht-personal-trainer" className="btn-secondary">
                Yacht charter details
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link to="/travel-personal-trainer" className="btn-secondary">
                Private travel training
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <ul className="sol-checklist">
            {REMOTE_PROTOCOL.map((item) => (
              <li key={item}>
                <Check size={18} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sol-section">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">Dispatch Process</p>
            <h2>From assignment brief to on-site arrival</h2>
          </div>

          <div className="sol-steps">
            {REMOTE_STEPS.map((step) => (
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
            <h2>Remote logistics, vessel rules, and long-term placements</h2>
          </div>

          <div className="sol-faq-list">
            {REMOTE_FAQS.map(([question, answer]) => (
              <details key={question} className="sol-faq-item">
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <SolutionsInquiry
        solutionType="remote-indonesia"
        heading="Request a remote Indonesia staffing proposal"
        subheading="Share the island, resort, or embarkation port, target dates, guest profile, and staff accommodation setup. We check feasibility and reply with a written proposal."
      />
    </>
  )
}

export default SolutionsRemoteIndonesia
