import { Check } from 'lucide-react'
import { Link } from 'react-router'
import { Eyebrow, SectionTitle } from '@/components/Primitives'
import { coachesForService } from '@/data/servicePageCopy'

type Journey = {
  whoTitle: string
  who: string
  whoPoints: string[]
  whyTitle: string
  why: Array<[string, string]>
  workTitle: string
  work: string
  workPoints: string[]
  steps: Array<[string, string, string]>
  coverTitle: string
  cover: string
}

const JOURNEYS: Record<string, Journey> = {
  'personal-training': {
    whoTitle: 'Who books a personal trainer for home strength work',
    who: 'Private strength training at home is for one person, a pair, or a family that wants a coach in the villa or apartment. Beginners can start. If you already lift, tell us the kit you own and the goal for the next few weeks.',
    whoPoints: ['Adults training at a villa or home', 'A second guest on an eligible pack', 'Villa groups that want a shared strength hour', 'Office teams that want a regular session'],
    whyTitle: 'Why book strength coaching with PersonalFitness.id',
    why: [
      ['Named strength coach', 'Indra coaches strength training and has trained more than 100 clients in Bali since 2022. The quote names the trainer for your pack.'],
      ['Kit comes to the room', 'Portable kit arrives when the plan needs it. A clear floor is enough if you have no home gym.'],
      ['A program, not a random hour', 'Most clients keep a pack of 3, 5 or 10 sessions so the next visit builds on the last.'],
      ['Written quote first', 'You see the trainer, time, address and total before payment. Free rescheduling runs up to 24 hours before, if supply allows.'],
      ['English or Indonesian', 'Ask for the language you want. We reply between 08:00 and 20:00 Bali time.'],
    ],
    workTitle: 'How a strength program follows your week',
    work: 'Each hour covers squats, hinges, pushing, pulling and simple conditioning. The pace matches your level. We place the sessions around travel days, work hours and recovery, then keep the same coach where supply allows.',
    workPoints: ['Personal packs for one-to-one progress', 'A shared hour for a villa group', 'Regular sessions for a company team'],
    steps: [
      ['01', 'Message WhatsApp', 'Send the city, area, private strength training, headcount and a two-hour window.'],
      ['02', 'Read the quote', 'We match a named trainer, check the room, and send one written quote.'],
      ['03', 'Train at your place', 'The coach arrives at the villa, home or office with the agreed kit.'],
    ],
    coverTitle: 'Where a personal trainer can come for strength work',
    cover: 'We coach across Indonesia. Bali and Jakarta are the two main zones: Canggu, Seminyak, Ubud, Sanur and Uluwatu in Bali, and South and Central Jakarta. Travel is included in Canggu, Seminyak, Sanur and Ubud. Other areas are confirmed in writing.',
  },
  'private-yoga': {
    whoTitle: 'Who invites a private yoga teacher home',
    who: 'Private yoga at home suits one person or a pair who want a quiet class in the villa or apartment. First-time students can book. Say so in the first message, and tell us if a partner will share the mats.',
    whoPoints: ['One guest who wants a calm hour', 'Two people when two mats fit', 'Villa friends who prefer a group class', 'A retreat or team that wants yoga on site'],
    whyTitle: 'Why guests choose this private yoga team',
    why: [
      ['Named yoga teacher', 'Viona coaches yoga. She completed 200-hour Yoga Alliance teacher training at Bali Yoga Hub in Ubud and teaches in English. The quote names the teacher.'],
      ['Mats and props as listed', 'Tell us what you already have. The quote lists any mats or props the teacher will bring.'],
      ['A short practice rhythm', 'A stay or a work month holds better with a pack than with one isolated class.'],
      ['Written quote first', 'The quote names the teacher, time, room and total. Free rescheduling is available up to 24 hours before, if supply allows.'],
      ['A class that stays simple', 'Hatha, Vinyasa, Yin or a gentle beginner hour. You can ask for English.'],
    ],
    workTitle: 'How a private yoga plan fits the stay',
    work: 'The teacher leads a 60-minute class matched to the people in the room. Breath opens the hour. A quiet close ends it. We place morning or evening classes around heat, meetings and villa quiet hours.',
    workPoints: ['A personal pack for one or two people', 'A group class for three or more guests', 'Yoga hours for a retreat or office team'],
    steps: [
      ['01', 'Send the yoga brief', 'Share the city, area, private yoga, one or two people, and a two-hour window.'],
      ['02', 'Check the written quote', 'We confirm the teacher, the floor and the mats, then send the quote before you pay.'],
      ['03', 'Practise in your room', 'The teacher arrives at the villa or apartment and sets the mats as listed.'],
    ],
    coverTitle: 'Where a private yoga teacher can travel',
    cover: 'Private yoga runs across Indonesia, with Bali and Jakarta as the two main zones. In Bali we teach in Canggu, Seminyak, Ubud, Sanur and Uluwatu. In Jakarta we teach in the South and the Centre. Travel is included in Canggu, Seminyak, Sanur and Ubud. Other areas are confirmed in writing.',
  },
}

export function CoreServiceJourney({ slug }: { slug: string }) {
  const journey = JOURNEYS[slug]
  const coaches = coachesForService(slug)
  if (!journey) return null
  return (
    <>
      <section className="sol-section journey-who">
        <div className="shell split-feature">
          <div>
            <Eyebrow>Who we are</Eyebrow>
            <h2>{journey.whoTitle}</h2>
            <p className="large-copy">{journey.who}</p>
          </div>
          <ul className="check-list large-list">
            {journey.whoPoints.map((item) => <li key={item}><Check size={19} />{item}</li>)}
          </ul>
        </div>
      </section>
      <section className="sol-section sol-section--stone journey-why">
        <div className="shell">
          <SectionTitle eyebrow="Why choose us" title={journey.whyTitle} copy="These points stay the same on every written quote." />
          <ul className="journey-why-list">
            {journey.why.map(([title, copy]) => (
              <li key={title}><strong>{title}</strong><span>{copy}</span></li>
            ))}
          </ul>
        </div>
      </section>
      <section className="sol-section journey-work">
        <div className="shell">
          <SectionTitle eyebrow="What we do and how we work" title={journey.workTitle} copy={journey.work} />
          <ul className="check-list large-list">
            {journey.workPoints.map((item) => <li key={item}><Check size={19} />{item}</li>)}
          </ul>
          <p style={{ marginTop: 16 }}>
            Pack sizes and current rates sit on the <Link to="/pricing">pricing page</Link>. You can also compare <Link to="/programmes">personal packs</Link> or <Link to="/group-sessions">group sessions</Link>, then return to <Link to="/services">all services</Link>.
          </p>
          <div className="journey-steps">
            {journey.steps.map(([number, title, copy]) => (
              <div className="journey-step" key={number}>
                <span className="journey-step-num">{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sol-section sol-section--stone journey-cover">
        <div className="shell split-feature">
          <div>
            <Eyebrow>Coverage across Indonesia</Eyebrow>
            <h2>{journey.coverTitle}</h2>
            <p className="large-copy">{journey.cover}</p>
          </div>
          <div className="cluster">
            {slug === 'personal-training' && <Link to="/bali/personal-training" className="button button-dark">Bali personal training</Link>}
            {slug === 'personal-training' && <Link to="/jakarta/personal-training" className="button button-outline">Jakarta personal training</Link>}
            {slug === 'private-yoga' && <Link to="/bali/private-yoga" className="button button-dark">Bali private yoga</Link>}
            {slug === 'private-yoga' && <Link to="/jakarta/private-yoga" className="button button-outline">Jakarta private yoga</Link>}
          </div>
        </div>
      </section>
      {coaches.length > 0 && (
        <section className="sol-section">
          <div className="shell">
            <SectionTitle eyebrow="Vetted instructors" title={slug === 'private-yoga' ? 'The yoga teacher named on your quote' : 'The strength coach named on your quote'} copy="The instructor for your pack is named on the written quote." />
            <div className="grid-3">
              {coaches.map((coach) => (
                <article key={coach.name}>
                  <h3>{coach.name}</h3>
                  <p className="eyebrow">{coach.role}</p>
                  <p>{coach.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
