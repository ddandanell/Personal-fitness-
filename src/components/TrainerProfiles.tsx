import { leadCoaches, TRAINERS_HEADING, TRAINERS_INTRO, TRAINERS_POOL_LINE } from '@/data/trainers'
import { Eyebrow } from './Primitives'

export default function TrainerProfiles({ headingLevel = 'h2' }: { headingLevel?: 'h1' | 'h2' }) {
  const Title = headingLevel
  const Name = headingLevel === 'h1' ? 'h2' : 'h3'
  return (
    <section className="section trainer-profiles-section" aria-labelledby="trainer-profiles-heading">
      <div className="shell">
        <div className="section-title">
          <div>
            <Eyebrow>Lead coaches</Eyebrow>
            <Title id="trainer-profiles-heading">{TRAINERS_HEADING}</Title>
            <p>{TRAINERS_INTRO}</p>
          </div>
        </div>
        <div className="trainer-grid">
          {leadCoaches.map((coach) => (
            <article className="trainer-card" key={coach.name}>
              {coach.photo ? (
                <div className="trainer-photo">
                  <img src={coach.photo} alt={coach.photoAlt || `${coach.name}, ${coach.role}`} width="800" height="1000" loading="lazy" decoding="async" />
                </div>
              ) : (
                <div className="trainer-photo trainer-photo-initial" aria-hidden="true">
                  <span>{coach.name.charAt(0)}</span>
                </div>
              )}
              <div className="trainer-card-copy">
                <p className="eyebrow">{coach.role}</p>
                <Name className="trainer-card-name">{coach.name}</Name>
                {coach.focus ? <p className="trainer-card-focus">{coach.focus}</p> : null}
                <p>{coach.bio}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="trainer-pool-note">{TRAINERS_POOL_LINE}</p>
      </div>
    </section>
  )
}
