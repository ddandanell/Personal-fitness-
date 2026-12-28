import { waGeneral } from '@/data/whatsapp'
import { ArrowUpRight, Check, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router'
import { Eyebrow, PageIntro } from '@/components/Primitives'
import { CtaBand } from '@/components/SiteBlocks'
import { COMPANY_EMAIL, COMPANY_EMAIL_HREF } from '@/data/company'
import { WHATSAPP_DISPLAY, whatsappDraftUrl } from '@/lib/whatsapp'
import { trackWhatsApp } from '@/lib/analytics'
import { founderReady, partner, visibleCoaches } from '@/config/partner'
import { leadCoaches, trainerPhotoSrcSet, TRAINERS_EYEBROW, TRAINERS_HEADING, TRAINERS_INTRO, TRAINERS_POOL_LINE } from '@/data/trainers'

const teamStandards = [
  'Identity and local work eligibility verified before any assignment',
  'Discipline-specific approval for strength, yoga, mat Pilates, mobility, recovery and pad work',
  'Practical in-villa and private-residence delivery standards, not only studio CVs',
  'English-speaking coordination with a named backup where supply allows',
]

export default function Team() {
  const founder = founderReady ? partner.FOUNDER : null
  return (
    <>
      <PageIntro
        eyebrow="Team & coordination"
        title="The people behind a confirmed session."
        description="PersonalFitness.id is a company-managed service, not a public directory. We deliver every session ourselves: we check the discipline, location and access notes, then name your instructor on the written quote."
      >
        <div className="cluster">
          <Link to="/contact" className="btn-primary">
            Request a written quote
            <ArrowUpRight size={16} />
          </Link>
          <Link to="/professional-standards" className="btn-secondary">
            Selection standards
          </Link>
        </div>
      </PageIntro>

      <section className="sol-section">
        <div className="shell">
          <div className="sol-section-head">
            <div>
              <Eyebrow>How our team operates</Eyebrow>
              <h2>Managed coordination, named professionals.</h2>
              <p className="sol-lead">Every pack, group session, retreat roster and corporate schedule runs through one coordination desk.</p>
              <p>Learn <Link to="/about">about PersonalFitness.id</Link> and compare our <Link to="/services">fitness services</Link>.</p>
            </div>
          </div>

          <div className="sol-grid-2">
            {founder && (
              <article className="sol-card">
                <p className="sol-card-tag">{founder.role || 'Founder'}</p>
                <h3>{founder.name}</h3>
                <p>{founder.bio}</p>
                {founder.whatsapp && (
                  <a
                    className="btn-primary"
                    href={whatsappDraftUrl('Hi PersonalFitness.id, I would like to talk about a villa partnership.')}
                    onClick={() => trackWhatsApp('team_founder')}
                  >
                    WhatsApp
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </article>
            )}

            <article className="sol-card sol-card--featured">
              <p className="sol-card-tag">Coordination Desk</p>
              <h3>A named coordinator on every confirmed booking.</h3>
              <p>
                Once you share your city, area, discipline and preferred window, a coordinator confirms coach availability,
                space suitability and arrival details, then sends one written quote naming the professional assigned to your session.
              </p>
              <ul className="sol-card-list">
                <li>WhatsApp: {WHATSAPP_DISPLAY} (08:00–20:00 Bali time)</li>
                <li>Email: <a href={COMPANY_EMAIL_HREF}>{COMPANY_EMAIL}</a></li>
                <li>Written quote and coach name confirmed before payment</li>
              </ul>
              <div className="sol-actions" style={{ marginTop: '1.25rem' }}>
                <a
                  href={waGeneral()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                  onClick={() => trackWhatsApp('team_coordinator')}
                >
                  Message on WhatsApp
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </article>

            <article className="sol-card">
              <p className="sol-card-tag">Quality & Screening</p>
              <h3>Selected for private hospitality settings.</h3>
              <p>
                Coaching in a private villa, residence or yacht requires calm professionalism, punctual arrival and clear
                boundaries around privacy and non-clinical scope.
              </p>
              <ul className="sol-checklist">
                {teamStandards.map((item) => (
                  <li key={item}>
                    <Check size={17} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/professional-standards" className="sol-card-link">
                Read our full selection standards
                <ArrowUpRight size={15} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="sol-section sol-section--stone">
        <div className="shell">
          <div className="sol-section-head">
            <div>
              <Eyebrow>{TRAINERS_EYEBROW}</Eyebrow>
              <h2>{TRAINERS_HEADING}</h2>
              <p className="sol-lead">
                {TRAINERS_INTRO} Every instructor is assigned by discipline and area, and named on your written quote before you confirm.
              </p>
            </div>
          </div>

          <div className="sol-grid-3 trainer-grid">
            {leadCoaches.map((coach, index) => (
              <article className="sol-card trainer-card motion-card" key={coach.name}>
                <div className="trainer-photo">
                  <img
                    src={coach.photo}
                    srcSet={trainerPhotoSrcSet(coach.photo)}
                    sizes="(max-width: 680px) 92vw, (max-width: 960px) 46vw, 30vw"
                    alt={coach.photoAlt}
                    width={800}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="trainer-card-head">
                  <div className="trainer-card-identity">
                    <div>
                      <p className="sol-card-tag">{coach.role}</p>
                      <h3 className="trainer-card-name">{coach.name}</h3>
                    </div>
                  </div>
                  <span className="trainer-card-index">0{index + 1}</span>
                </div>
                <div className="trainer-card-copy">
                  <p className="trainer-card-bio">{coach.bio}</p>
                </div>
              </article>
            ))}
          </div>

          <p className="trainer-pool-note">{TRAINERS_POOL_LINE}</p>

          {visibleCoaches.length > 0 && (
            <div className="sol-grid-3" style={{ marginTop: '1.5rem' }}>
              {visibleCoaches.map((coach) => (
                <article className="sol-card" key={coach.firstName}>
                  <p className="sol-card-tag">{coach.disciplines.join(' · ')}</p>
                  <h3>{coach.firstName}</h3>
                  <p>{coach.certification} — {coach.issuer}, {coach.year}.</p>
                  <p>{coach.languages.join(', ')}. {coach.areas.join(', ')}.</p>
                </article>
              ))}
            </div>
          )}

          {!founder && visibleCoaches.length === 0 && (
            <div className="sol-card" style={{ marginTop: '1.75rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <ShieldCheck size={22} style={{ flexShrink: 0, marginTop: '0.15rem', color: '#1F332B' }} aria-hidden="true" />
              <div>
                <h3 style={{ marginTop: 0 }}>Why we do not publish a public trainer directory</h3>
                <p style={{ marginBottom: '0.5rem' }}>
                  We publish a coach&rsquo;s individual portrait and certificate details only when that person has given explicit consent for public display. Until then, your written quote names the qualified professional assigned to your session.
                </p>
                <p style={{ marginBottom: 0 }}>
                  For retreats, corporate teams, travel agencies or remote Indonesia deployments, explore{' '}
                  <Link to="/solutions">Solutions</Link>. Villa managers can start on the{' '}
                  <Link to="/solutions/property-managers">partner programme</Link>, and private clients can start on{' '}
                  <Link to="/contact">Contact</Link>.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      <CtaBand
        dark
        eyebrow="Next step"
        title="Ask who is available for your dates."
        copy="Share your city, area, discipline and preferred window. We reply with your instructor's availability and a written quote."
        to="/contact"
        label="Request a written quote"
      />
    </>
  )
}
