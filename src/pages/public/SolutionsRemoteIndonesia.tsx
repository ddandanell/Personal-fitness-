import { seoOverride } from '@/data/seoOverrides'
import { waRetreat } from '@/data/whatsapp'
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
  solutionServiceJsonLd,
} from '@/data/solutions'
import { trackWhatsApp } from '@/lib/analytics'
import { faqJsonLd } from '@/lib/schema'


export function SolutionsRemoteIndonesia() {
  const photo = SOLUTION_PHOTOS['remote-indonesia']
  const structuredData = [
    solutionServiceJsonLd({
      name: 'Remote Personal Trainer Assignments Across Indonesia',
      description:
        'Experienced personal trainers and wellness professionals deployed across Indonesia to phinisi yachts, private islands, remote luxury resorts, estates, and project sites for short- or long-term assignments.',
      path: '/solutions/remote-indonesia',
      serviceType: 'Remote Personal Trainer Assignments',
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
            <h1>Remote personal trainer for yachts, islands and estates across Indonesia</h1>
            <p className="sol-lead">{seoOverride('/solutions/remote-indonesia')?.intro || <>
              Our experienced, English-speaking instructors travel to you for short charters, seasonal residencies or long stays, with travel, portable equipment and a clear written scope handled from Bali.
            </>}</p>
            <div className="sol-actions">
              <a href="#proposal-form" className="btn-primary">
                Ask about a remote assignment
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href={waRetreat()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
                onClick={() => trackWhatsApp('solutions_remote_hero')}
              >
                <MessageCircle size={16} aria-hidden="true" />
                Speak with our team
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
              Our instructors thrive outside conventional gyms — adapting smoothly to vessel schedules, island transfers, and secluded private hospitality.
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
            <p className="sol-eyebrow">Regional Logistics Matrix</p>
            <h2>How we plan remote deployments across Indonesia's islands and waters</h2>
            <p className="sol-lead">
              Remote destinations require buffer days, compact weather-resistant equipment, and verified staff quarters before a quote is confirmed. Here is how our desk plans the four most requested regions.
            </p>
          </div>

          <div className="table-scroll" tabIndex={0} style={{ overflowX: 'auto', marginBottom: '2.5rem' }}>
            <table className="comparison-table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.94rem' }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', padding: '0.7rem 0.8rem', borderBottom: '2px solid currentColor' }}>Region / Corridor</th>
                  <th style={{ textAlign: 'left', padding: '0.7rem 0.8rem', borderBottom: '2px solid currentColor' }}>Gateway &amp; Positioning</th>
                  <th style={{ textAlign: 'left', padding: '0.7rem 0.8rem', borderBottom: '2px solid currentColor' }}>Training Space &amp; Kit</th>
                  <th style={{ textAlign: 'left', padding: '0.7rem 0.8rem', borderBottom: '2px solid currentColor' }}>Operational Planning Note</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Raja Ampat (West Papua)</strong></td>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Flights via Sorong (SOQ) with 1 buffer day prior to embarkation.</td>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Waterproof dry-bag kit: high-grip mats, resistance bands, suspension straps, mobility rollers.</td>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Limited cell signal; full weekly programme, medical boundaries, and captain sign-off finalized before sailing.</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Komodo &amp; Flores</strong></td>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Direct Bali–Labuan Bajo (LBJ) flight; morning positioning or night-before arrival.</td>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Shaded phinisi foredeck/aft-deck setup timed before 09:00 heat; optional beach sessions if captain approves.</td>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Session load calibrated around diving, trekking on Padar/Rinca, and midday sun exposure.</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Lombok &amp; Gili Islands</strong></td>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Bali–Praya (LOP) flight or fast boat + cidomo/electric cart on car-free Gili islands.</td>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Villa terraces, resort pavilions, or shaded lawns; compact travel kit carried as checked luggage.</td>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Host confirms instructor room (on-site or nearby) and morning shade window before booking lock.</td>
                </tr>
                <tr>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}><strong>Private Islands &amp; Estates (Sumba, Sumbawa, Mentawai)</strong></td>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Regional flights + private boat or overland transfer coordinated with estate manager.</td>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Tailored to existing estate gym or outdoor bale; heavy equipment quoted separately if freighted.</td>
                  <td style={{ padding: '0.65rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Written working hours, rest days, privacy NDA expectations, and backup protocol agreed upfront.</td>
                </tr>
              </tbody>
            </table>
          </div>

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
            <p className="sol-eyebrow">Assignment Process</p>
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
          <p className="small muted" style={{ marginTop: '1.75rem' }}>
            Standard operating boundaries: agreed daily session cap and protected rest hours written upfront, private instructor quarters (vessel cabin or ashore room) confirmed before dispatch, and daily Bali coordination desk support (08:00–20:00 WITA). Read our detailed guide on{' '}
            <Link to="/resources/travel-trainer-accommodation-working-hours">instructor accommodation and working hours</Link>.
          </p>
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
        heading="Request a remote Indonesia training proposal"
        subheading="Share the island, resort, or embarkation port, target dates, guest profile, and staff accommodation setup. We check feasibility and reply with a written proposal."
      />
    </>
  )
}

export default SolutionsRemoteIndonesia
