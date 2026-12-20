import { seoOverride } from '@/data/seoOverrides'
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
  solutionServiceJsonLd,
} from '@/data/solutions'
import { trackWhatsApp } from '@/lib/analytics'
import { collectionJsonLd } from '@/lib/schema'
import { waGeneral } from '@/data/whatsapp'

export function SolutionsHub() {
  const photo = SOLUTION_PHOTOS.general
  const structuredData = [
    collectionJsonLd(
      'Fitness and Wellness Solutions in Indonesia',
      '/solutions',
      'Team sessions, retreat programmes, property manager guest sessions, travel agency packages and remote assignments across Indonesia, delivered by our own instructors.',
      HUB_PILLARS.map((pillar) => ({ name: pillar.title, url: pillar.path })),
    ),
    solutionServiceJsonLd({
      name: 'Fitness and Wellness Solutions for Companies and Partners',
      description:
        'Team fitness sessions, retreat programmes and guest sessions across Bali, Jakarta and Indonesia, delivered by PersonalFitness.id instructors.',
      path: '/solutions',
      serviceType: 'Fitness and Wellness Solutions',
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
            <p className="sol-eyebrow">Companies · Retreats · Property Managers · Travel Trade · Remote Indonesia</p>
            <h1>Fitness and wellness solutions for companies and partners across Indonesia</h1>
            <p className="sol-lead">{seoOverride('/solutions')?.intro || <>
              Our own instructors deliver team sessions, retreat programmes and guest sessions for property managers, travel agencies and remote stays.
            </>}</p>
            <div className="sol-actions">
              <a href="#proposal-form" className="btn-primary">
                Request a proposal
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href={waGeneral()}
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
            <p className="sol-eyebrow">Five Dedicated Tracks</p>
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

          <div style={{ marginTop: '3rem' }}>
            <p className="sol-eyebrow">Track Comparison</p>
            <h2 style={{ marginBottom: '1rem' }}>Compare scope, billing, and lead time across all five tracks</h2>
            <div className="table-scroll" tabIndex={0} style={{ overflowX: 'auto' }}>
              <table className="comparison-table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.94rem' }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: 'left', padding: '0.7rem 0.8rem', borderBottom: '2px solid currentColor' }}>Solution Track</th>
                    <th style={{ textAlign: 'left', padding: '0.7rem 0.8rem', borderBottom: '2px solid currentColor' }}>Typical Scale</th>
                    <th style={{ textAlign: 'left', padding: '0.7rem 0.8rem', borderBottom: '2px solid currentColor' }}>Commercial Setup</th>
                    <th style={{ textAlign: 'left', padding: '0.7rem 0.8rem', borderBottom: '2px solid currentColor' }}>Recommended Lead Time</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong><Link to="/solutions/corporate">Corporate Wellness</Link></strong></td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>8–40+ staff per office session</td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Paid pilot session, then monthly consolidated company invoice.</td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>5–10 business days</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong><Link to="/solutions/retreats">Retreats</Link></strong></td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>6–40+ guests · 2–14 days</td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Turnkey proposal covering multi-coach roster, portable kit, and setup.</td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>2–6 weeks ahead</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong><Link to="/solutions/property-managers">Property Managers</Link></strong></td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>1 to 50+ managed villas</td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Direct guest booking via WhatsApp with monthly partner settlement.</td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>3–5 days to onboard</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong><Link to="/solutions/travel-agencies">Travel Agencies &amp; DMCs</Link></strong></td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Families &amp; private multi-stop groups</td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Net trade rates on agency invoice or direct guest quote tracking.</td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Same day (Bali/JKT) · 7–14 days (multi-island)</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong><Link to="/solutions/remote-indonesia">Remote Indonesia</Link></strong></td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Yachts, private islands &amp; remote estates</td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>All-inclusive written deployment proposal (coaching, transit, quarters, kit).</td>
                    <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>2–4 weeks ahead</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="sol-section sol-section--dark">
        <div className="shell">
          <div className="sol-section-head">
            <p className="sol-eyebrow">Shared Operational Standard</p>
            <h2>Built for reliability, discretion, and zero administrative drag</h2>
            <p className="sol-lead">
              Whether you are planning a 7-day retreat in Ubud, a twice-weekly Jakarta office programme, or a phinisi charter in Komodo, every assignment runs on the same managed framework.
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
            <p>For a single local event, see <Link to="/group-sessions">group sessions for three or more guests</Link>.</p>
            <p className="sol-lead">
              Alongside our five tracks, we run a villa partner programme and private yacht or island travel training.
            </p>
          </div>
          <div className="sol-actions">
            <Link to="/solutions/property-managers" className="btn-secondary">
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
