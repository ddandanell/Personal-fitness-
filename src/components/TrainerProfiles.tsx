import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { leadCoaches, TRAINERS_HEADING, TRAINERS_INTRO, TRAINERS_POOL_LINE } from '@/data/trainers'
import { Eyebrow } from './Primitives'

const coachMeta: Record<string, { credential: string; languages: string }> = {
  Viona: { credential: '200h Yoga Alliance · Ubud', languages: 'English' },
  Putri: { credential: 'Vor Academy · Posture Pilates', languages: 'English' },
  Indra: { credential: 'Strength & Mechanics · Since 2022', languages: 'English & Indonesian' },
}

export default function TrainerProfiles({ headingLevel = 'h2' }: { headingLevel?: 'h1' | 'h2' }) {
  const Title = headingLevel
  const Name = headingLevel === 'h1' ? 'h2' : 'h3'
  return (
    <section className="sol-section sol-section--stone trainer-profiles-section" aria-labelledby="trainer-profiles-heading">
      <div className="shell">
        <div className="sol-section-head">
          <div>
            <Eyebrow>Lead coaches</Eyebrow>
            <Title id="trainer-profiles-heading">{TRAINERS_HEADING}</Title>
            <p className="sol-lead">{TRAINERS_INTRO} Every coach is assigned by discipline and area, and named on your written quote before you confirm.</p>
          </div>
          <Link to="/professional-standards" className="text-link">
            How we select coaches
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="sol-grid-3 trainer-grid">
          {leadCoaches.map((coach, index) => {
            const meta = coachMeta[coach.name]
            return (
              <article className="sol-card trainer-card" key={coach.name}>
                {coach.photo ? (
                  <div className="trainer-photo">
                    <img src={coach.photo} alt={coach.photoAlt || `${coach.name}, ${coach.role}`} width="800" height="1000" loading="lazy" decoding="async" />
                  </div>
                ) : (
                  <div className="trainer-card-head" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', paddingBottom: '1rem', marginBottom: '1rem', borderBottom: '1px solid rgba(24, 26, 24, 0.09)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                      <div
                        className="trainer-monogram"
                        aria-hidden="true"
                        style={{
                          width: '3rem',
                          height: '3rem',
                          borderRadius: '999px',
                          backgroundColor: '#1F332B',
                          color: '#FAF8F4',
                          display: 'grid',
                          placeItems: 'center',
                          fontFamily: '"Cormorant Garamond", Georgia, serif',
                          fontSize: '1.35rem',
                          fontWeight: 500,
                          letterSpacing: '0.02em',
                          flexShrink: 0,
                        }}
                      >
                        {coach.name.charAt(0)}
                      </div>
                      <div>
                        <p className="sol-card-tag" style={{ margin: 0 }}>{coach.role}</p>
                        <Name className="trainer-card-name" style={{ margin: '0.15rem 0 0' }}>{coach.name}</Name>
                      </div>
                    </div>
                    <span style={{ fontSize: '0.75rem', letterSpacing: '0.08em', color: '#555A55', fontWeight: 500 }}>0{index + 1}</span>
                  </div>
                )}

                <div className="trainer-card-copy">
                  {coach.photo && (
                    <>
                      <p className="sol-card-tag">{coach.role}</p>
                      <Name className="trainer-card-name">{coach.name}</Name>
                    </>
                  )}
                  {coach.focus ? <p className="trainer-card-focus">{coach.focus}</p> : null}
                  <p style={{ margin: '0 0 1rem', color: '#555A55', lineHeight: 1.65 }}>{coach.bio}</p>
                  {meta && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.25rem', paddingTop: '0.875rem', borderTop: '1px solid rgba(24, 26, 24, 0.08)', fontSize: '0.8125rem', color: '#181A18' }}>
                      <span>{meta.credential}</span>
                      <span style={{ color: '#555A55' }}>{meta.languages}</span>
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        <p className="trainer-pool-note" style={{ marginTop: '1.75rem', color: '#555A55', fontSize: '0.9375rem' }}>
          {TRAINERS_POOL_LINE}{' '}
          <Link to="/team" className="text-link">Meet our team standards<ArrowUpRight size={15} aria-hidden="true" /></Link>
        </p>
      </div>
    </section>
  )
}
