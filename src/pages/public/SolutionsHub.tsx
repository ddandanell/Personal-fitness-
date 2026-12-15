import { ArrowRight, Check, MessageCircle } from 'lucide-react'
import { Link } from 'react-router'
import { responsiveSource } from '@/components/EditorialPhoto'
import SolutionsInquiry from '@/components/SolutionsInquiry'
import StructuredData from '@/components/StructuredData'
import { PHOTO_CAPTION } from '@/data/offerCopy'
import {
  HUB_PILLARS,
  HUB_STANDARDS,
  SOLUTION_PHOTOS,
  solutionBreadcrumbJsonLd,
  solutionServiceJsonLd,
} from '@/data/solutions'
import { trackWhatsApp } from '@/lib/analytics'
import { collectionJsonLd } from '@/lib/schema'
import { whatsappDraftUrl } from '@/lib/whatsapp'

const HUB_WA_DRAFT =
  "Hi PersonalFitness.id, I'd like to discuss a B2B wellness staffing or group training solution.\nOrganization: \nSolution track (Retreat / Corporate / Travel Agency / Remote Indonesia): \nLocation(s): \nDates & headcount: "

export function SolutionsHub() {
  const photo = SOLUTION_PHOTOS.general
  const structuredData = [
    solutionBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Solutions', path: '/solutions' },
    ]),
    collectionJsonLd(
      'Wellness and Fitness Staffing Solutions in Indonesia',
      '/solutions',
      'Turnkey fitness teams, equipment supply, and managed wellness staffing for retreats, corporate programmes, travel agencies, DMCs, and remote locations across Indonesia.',
      HUB_PILLARS.map((pillar) => ({ name: pillar.title, url: pillar.path })),
    ),
    solutionServiceJsonLd({
      name: 'Turnkey Wellness and Fitness Staffing Solutions',
      description:
        'Managed B2B fitness teams, portable equipment logistics, and wellness staffing across Bali, Jakarta, and Indonesia.',
      path: '/solutions',
      serviceType: 'Wellness and Fitness Staffing Solutions',
      areaServed: ['Bali', 'Jakarta', 'Indonesia'],
      photo,
    }),
  ]

  return (
    <>
      <StructuredData data={structuredData} />

      <section className="sol-hero">
        <div className="shell sol-hero-grid">
          <div>
            <p className="sol-eyebrow">Organizations · Retreats · Travel Trade · Remote Indonesia</p>
            <h1>Turnkey fitness and wellness staffing solutions across Indonesia</h1>
            <p className="sol-lead">
              The same calm operational precision we bring to private villa sessions — scaled for retreat hosts, company wellness programmes, travel agencies, DMCs, and remote island or yacht deployments.
            </p>
            <div className="sol-actions">
              <a href="#proposal-form" className="btn-primary">
                Request a proposal
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href={whatsappDraftUrl(HUB_WA_DRAFT)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
                onClick={() => trackWhatsApp('solutions_hub_hero')}
              >
                <MessageCircle size={16} aria-hidden="true" />
                Speak with a coordinator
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
            <p className="sol-eyebrow">Four Dedicated Tracks</p>
            <h2>Choose the operational model that fits your brief</h2>
            <p className="sol-lead">
              Every engagement is scoped individually and presented in one clear written proposal covering roster, equipment, logistics, and terms.
            </p>
          </div>

          <div className="sol-grid-2">
            {HUB_PILLARS.map((pillar) => (
              <article
                key={pillar.slug}
                className={`sol-card${pillar.featured ? ' sol-card--featured' : ''}`}
              >
                <p className="sol-card-tag">{pillar.tag}</p>
                <h3>{pillar.title}</h3>
                <p>{pillar.summary}</p>
                <ul className="sol-card-list">
                  {pillar.deliverables.map((item) => (
                    <li key={item}>
                      <Check size={16} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link to={pillar.path} className="sol-card-link">
                  {pillar.ctaLabel}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sol-section sol-section--dark">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">Shared Operational Standard</p>
            <h2>Built for reliability, discretion, and zero administrative drag</h2>
            <p className="sol-lead">
              Whether you are staffing a 7-day retreat in Ubud, a twice-weekly Jakarta office programme, or a phinisi charter in Komodo, every assignment runs on the same managed framework.
            </p>
          </div>

          <div className="sol-grid-4">
            {HUB_STANDARDS.map((item) => (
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
            <p className="sol-eyebrow">Villa & Private Travel Partners</p>
            <h2>Looking for in-villa guest menus or private charter training?</h2>
            <p className="sol-lead">
              Alongside our four core B2B tracks, we maintain dedicated programmes for Bali villa management companies and private yacht or island travel.
            </p>
          </div>
          <div className="sol-actions">
            <Link to="/villa-hotel-partners" className="btn-secondary">
              Villa & hotel partners
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/travel-personal-trainer" className="btn-secondary">
              Private travel training
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/yacht-personal-trainer" className="btn-secondary">
              Yacht charter training
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <SolutionsInquiry
        solutionType="general"
        heading="Request a tailored B2B proposal"
        subheading="Tell us your organization, location, dates, and headcount. We review feasibility and respond with a clear written proposal before any commitment."
      />
    </>
  )
}

export default SolutionsHub
