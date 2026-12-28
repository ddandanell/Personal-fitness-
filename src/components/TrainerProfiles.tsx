import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons'
import { Link } from 'react-router'
import { leadCoaches, trainerPhotoSrcSet, TRAINERS_EYEBROW, TRAINERS_HEADING, TRAINERS_INTRO, TRAINERS_POOL_LINE } from '@/data/trainers'
import { Eyebrow } from './Primitives'
import { AppIcon } from './AppIcon'

export default function TrainerProfiles({ headingLevel = 'h2' }: { headingLevel?: 'h1' | 'h2' }) {
  const Title = headingLevel
  const Name = headingLevel === 'h1' ? 'h2' : 'h3'
  return (
    <section className="sol-section sol-section--stone trainer-profiles-section" aria-labelledby="trainer-profiles-heading">
      <div className="shell">
        <div className="sol-section-head">
          <div>
            <Eyebrow>{TRAINERS_EYEBROW}</Eyebrow>
            <Title id="trainer-profiles-heading">{TRAINERS_HEADING}</Title>
            <p className="sol-lead">{TRAINERS_INTRO} Every instructor is assigned by discipline and area, and named on your written quote before you confirm.</p>
          </div>
          <Link to="/professional-standards" className="text-link">
            How we select coaches
            <AppIcon icon={ArrowUpRight01Icon} size={16} />
          </Link>
        </div>

        <div className="sol-grid-3 trainer-grid">
          {leadCoaches.map((coach, index) => (
            <article className="sol-card trainer-card motion-card" key={coach.name}>
              <div className="trainer-photo" data-picture="">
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
                    <Name className="trainer-card-name">{coach.name}</Name>
                  </div>
                </div>
                <span className="trainer-card-index">0{index + 1}</span>
              </div>

              <div className="trainer-card-copy">
                {coach.focus ? <p className="trainer-card-focus">{coach.focus}</p> : null}
                <p className="trainer-card-bio">{coach.bio}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="trainer-pool-note">
          {TRAINERS_POOL_LINE}{' '}
          <Link to="/team" className="text-link">Meet our team standards<AppIcon icon={ArrowUpRight01Icon} size={15} /></Link>
        </p>
      </div>
    </section>
  )
}
