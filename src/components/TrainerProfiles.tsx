import { ArrowUpRight01Icon, Award01Icon, LanguageCircleIcon } from '@hugeicons/core-free-icons'
import { Link } from 'react-router'
import { leadCoaches, TRAINERS_HEADING, TRAINERS_INTRO, TRAINERS_POOL_LINE } from '@/data/trainers'
import { Eyebrow } from './Primitives'
import { AppIcon } from './AppIcon'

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
            <AppIcon icon={ArrowUpRight01Icon} size={16} />
          </Link>
        </div>

        <div className="sol-grid-3 trainer-grid">
          {leadCoaches.map((coach, index) => {
            const meta = coachMeta[coach.name]
            return (
              <article className="sol-card trainer-card motion-card" key={coach.name}>
                <div className="trainer-card-head" data-picture="">
                  <div className="trainer-card-identity">
                    <div className="trainer-monogram" aria-hidden="true">
                      {coach.name.charAt(0)}
                    </div>
                    <div>
                      <p className="sol-card-tag">{coach.role}</p>
                      <Name className="trainer-card-name">{coach.name}</Name>
                    </div>
                  </div>
                  <span className="trainer-card-index">0{index + 1}</span>
                </div>

                <div className="trainer-card-copy">
                  {coach.focus ? <p className="trainer-card-focus">{coach.focus}</p> : null}
                  <p className="trainer-card-bio">{coach.bio}</p>
                  {meta && (
                    <div className="trainer-pills">
                      <span className="trainer-pill">
                        <AppIcon icon={Award01Icon} size={14} />
                        {meta.credential}
                      </span>
                      <span className="trainer-pill">
                        <AppIcon icon={LanguageCircleIcon} size={14} />
                        {meta.languages}
                      </span>
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        <p className="trainer-pool-note">
          {TRAINERS_POOL_LINE}{' '}
          <Link to="/team" className="text-link">Meet our team standards<AppIcon icon={ArrowUpRight01Icon} size={15} /></Link>
        </p>
      </div>
    </section>
  )
}
