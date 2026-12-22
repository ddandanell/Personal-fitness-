import { useRef, useState } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import {
  ArrowUpRight01Icon,
  BodyPartMuscleIcon,
  BoatIcon,
  Briefcase01Icon,
  Building03Icon,
  Calendar03Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  Dumbbell01Icon,
  File01Icon,
  HandPrayerIcon,
  Hotel01Icon,
  Location01Icon,
  MusicNote01Icon,
  PackageDelivered01Icon,
  PinLocation01Icon,
  Shield01Icon,
  UserCheck01Icon,
  UserGroupIcon,
  WhatsappIcon,
  WorkoutStretchingIcon,
  Yoga01Icon,
  YogaMatIcon,
  BoxingGloveIcon,
} from '@hugeicons/core-free-icons'
import { PolicySummary } from '@/components/PolicyLines'
import { Eyebrow, IntroText, SectionTitle, TextLink } from '@/components/Primitives'
import TrainerProfiles from '@/components/TrainerProfiles'
import QuoteRequest from '@/components/QuoteRequest'
import { ContactCTA } from '@/components/ContactCTA'
import { MagneticButton } from '@/components/MagneticButton'
import { AppIcon } from '@/components/AppIcon'
import { WellnessImage } from '@/components/WellnessImage'
import { BriefBar } from '@/components/BriefBar'
import { PictureMotion } from '@/components/PictureMotion'
import { COMPANY_EMAIL, COMPANY_EMAIL_HREF } from '@/data/company'
import { isIndexableServiceSlug, publicServices, sessionPhoto } from '@/data/publicOffer'
import { faqs } from '@/data/content'
import StructuredData from '@/components/StructuredData'
import { faqJsonLd } from '@/lib/schema'
import { seoOverride } from '@/data/seoOverrides'
import { waGeneral } from '@/data/whatsapp'
import { PACK_SIZES, PRICING, TIER_IDS, formatPrice, packTotal } from '@/data/pricing'
import { TRAVEL_DISCLAIMER } from '@/data/offerCopy'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const HOME_SEO = seoOverride('/')

const disciplineIcons = {
  'personal-training': Dumbbell01Icon,
  'private-yoga': Yoga01Icon,
  'mat-pilates': YogaMatIcon,
  'mobility-coaching': WorkoutStretchingIcon,
  'boxing-fitness': BoxingGloveIcon,
  'zumba-dance-fitness': MusicNote01Icon,
  'guided-meditation': HandPrayerIcon,
} as const

const trust = [
  { icon: UserCheck01Icon, title: 'Coach named on the quote', copy: 'Your English-speaking instructor is named in writing before you pay.' },
  { icon: PackageDelivered01Icon, title: 'Equipment delivered', copy: 'Mats, bands and portable kit arrive with the coach at your door.' },
  { icon: File01Icon, title: 'Written quote before payment', copy: 'The quote names the coach, time, place and total.' },
  { icon: Calendar03Icon, title: '24-hour rescheduling', copy: 'Free rescheduling up to 24 hours before, if supply allows.' },
] as const

const steps = [
  ['01', File01Icon, 'Share the brief', 'Send the city, area, discipline, headcount and a two-hour window.'],
  ['02', UserCheck01Icon, 'Space check and written quote', 'We confirm the room and send one written quote that names your coach.'],
  ['03', PackageDelivered01Icon, 'Coach arrives with gear', 'Your coach arrives at the villa, home or office with the agreed kit.'],
] as const

const baliIncluded = [
  ['Canggu', '/bali/canggu'],
  ['Seminyak', '/bali/seminyak'],
  ['Sanur', '/bali/sanur'],
  ['Ubud', '/bali/ubud'],
] as const

const baliRequest = [['Uluwatu', '/bali/uluwatu']] as const

const jakartaIncluded = [
  ['SCBD', '/jakarta/scbd'],
  ['Senopati', '/jakarta/senopati'],
  ['Kemang', '/jakarta/kemang'],
  ['Menteng', '/jakarta/menteng'],
  ['Thamrin', '/jakarta/thamrin'],
  ['Kuningan', '/jakarta/kuningan'],
  ['Pondok Indah', '/jakarta/pondok-indah'],
  ['Kebayoran', '/jakarta/kebayoran'],
  ['Cilandak', '/jakarta/cilandak'],
] as const

const jakartaRequest = [
  ['PIK', '/jakarta/pik'],
  ['North Jakarta', '/jakarta'],
  ['West Jakarta', '/jakarta'],
  ['East Jakarta', '/jakarta'],
] as const

const b2b = [
  { icon: Hotel01Icon, title: 'Retreat teams and gear', copy: 'Coaches and portable kit for villa retreats and hosted stays.', to: '/solutions/retreats', photo: '/images/editorial/core-private-yoga.webp' },
  { icon: Briefcase01Icon, title: 'Corporate wellness', copy: 'Regular team sessions for Bali and Jakarta offices.', to: '/solutions/corporate', photo: '/images/editorial/core-personal-training.webp' },
  { icon: Building03Icon, title: 'Travel agencies and DMCs', copy: 'A managed desk for guest sessions during a hosted stay.', to: '/solutions/travel-agencies', photo: '/images/editorial/core-zumba-dance-fitness.webp' },
  { icon: UserGroupIcon, title: 'Property managers', copy: 'A partner route for villas that want a named coach on request.', to: '/solutions/property-managers', photo: '/images/editorial/core-mat-pilates.webp' },
  { icon: BoatIcon, title: 'Yacht and island assignments', copy: 'Remote Indonesia, yacht and island sessions confirmed in writing.', to: '/solutions/remote-indonesia', photo: '/images/locations/uluwatu.webp' },
] as const

const homeFaqs = [
  ['How can I check who will come to my villa?', 'Ask for the coach’s name on the written quote. Check the date, time, address, equipment and total before paying. If a substitute is proposed, get the new name in writing before updating the villa guest list.'] as (typeof faqs)[number],
  faqs.find((pair) => pair[0].includes('book a personal trainer')),
  faqs.find((pair) => pair[0] === 'How much does a session cost?'),
  faqs.find((pair) => pair[0].includes('different from other Bali')),
  faqs.find((pair) => pair[0].includes('enquiry reserve')),
  faqs.find((pair) => pair[0].includes('Bali areas')),
  faqs.find((pair) => pair[0].includes('Canggu in-zone')),
].filter((pair): pair is (typeof faqs)[number] => Boolean(pair))

function LivingHero() {
  const stage = useRef<HTMLElement>(null)

  useGSAP(() => {
    const root = stage.current
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ken = root.querySelector('.living-hero-ken')
    const photo = root.querySelector('.living-hero-photo img')
    if (ken) {
      gsap.fromTo(ken, { scale: 1 }, { scale: 1.11, duration: 18, ease: 'none', repeat: -1, yoyo: true })
    }
    if (photo) {
      gsap.to(photo, {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
      })
    }
    if (!window.matchMedia('(pointer: fine)').matches) return
    const cards = root.querySelectorAll<HTMLElement>('[data-tilt]')
    const onMove = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width - 0.5
      const y = (event.clientY - rect.top) / rect.height - 0.5
      cards.forEach((card, index) => {
        gsap.to(card, { rotateY: x * (6 + index), rotateX: -y * (5 + index), duration: 0.4, ease: 'power2.out', transformPerspective: 900 })
      })
    }
    const onLeave = () => {
      cards.forEach((card) => gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.5, ease: 'power2.out' }))
    }
    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerleave', onLeave)
    return () => {
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
    }
  }, { scope: stage })

  return (
    <section ref={stage} className="sales-hero">
      <div className="shell sales-hero-grid">
        <div className="sales-hero-copy">
          <Eyebrow light>Bali · Jakarta · Indonesia</Eyebrow>
          <h1>{HOME_SEO?.h1 || 'Personal trainer at your villa or home in Bali and Jakarta'}</h1>
          <p className="hero-lede">
            {HOME_SEO?.intro ? (
              <IntroText text={HOME_SEO.intro} />
            ) : (
              'A personal trainer comes to your villa or home in Bali and Jakarta. Strength, yoga, Pilates and mobility arrive with a named coach. You get a written quote before payment.'
            )}
          </p>
          <div className="cluster">
            <MagneticButton>
              <ContactCTA className="btn-primary">
                Request a written quote
                <AppIcon icon={ArrowUpRight01Icon} size={17} />
              </ContactCTA>
            </MagneticButton>
            <a href={waGeneral()} target="_blank" rel="noopener noreferrer" className="button button-outline-light">
              <AppIcon icon={WhatsappIcon} size={16} />
              WhatsApp us
            </a>
          </div>
          <p className="hero-micro">
            <AppIcon icon={Shield01Icon} size={16} />
            <span>Written quote before payment · Coach named in advance · Free rescheduling up to 24 hours before, if supply allows</span>
          </p>
        </div>
        <div className="hero-session-image">
          <img
            src="/images/editorial/home.webp"
            srcSet="/images/editorial/home-640.webp 640w, /images/editorial/home.webp 1440w"
            sizes="100vw"
            width={1440}
            height={960}
            alt="Instructor coaching an adult client through a private villa workout"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  )
}

function CoverageSwitcher() {
  const [city, setCity] = useState<'Bali' | 'Jakarta'>('Bali')
  const [pending, setPending] = useState(false)

  function choose(next: 'Bali' | 'Jakarta') {
    if (next === city) return
    setPending(true)
    setCity(next)
    window.setTimeout(() => setPending(false), 280)
  }

  const included = city === 'Bali' ? baliIncluded : jakartaIncluded
  const request = city === 'Bali' ? baliRequest : jakartaRequest

  return (
    <section className="sol-section journey-cover">
      <div className="shell">
        <div data-reveal="">
          <Eyebrow>Coverage across Indonesia</Eyebrow>
          <h2>Bali and Jakarta are the two main zones.</h2>
          <p className="sol-lead">
            PersonalFitness.id brings private sessions to villas, homes and hotels. {TRAVEL_DISCLAIMER} Uluwatu and other Bali areas, plus North, West and East Jakarta, are confirmed after a timing check.
          </p>
        </div>
        <div className="coverage-tabs" role="tablist" aria-label="Coverage city">
          {(['Bali', 'Jakarta'] as const).map((choice) => (
            <button key={choice} type="button" role="tab" aria-selected={city === choice} className={pending && city === choice ? 'is-busy' : ''} onClick={() => choose(choice)}>
              <AppIcon icon={Location01Icon} size={16} />
              {choice}
            </button>
          ))}
        </div>
        <div className={'coverage-panel' + (pending ? ' is-busy' : '')} aria-busy={pending}>
          <article className="coverage-card" data-picture="">
            <WellnessImage
              src={city === 'Bali' ? '/images/editorial/core-private-yoga.webp' : '/images/editorial/core-personal-training.webp'}
              alt={city === 'Bali' ? 'Private villa session in Bali' : 'Private home session in Jakarta'}
              width={800}
              height={870}
              sizes="(max-width: 800px) 92vw, 40vw"
            />
            <div>
              <p className="sol-card-tag">{city}</p>
              <h3>{city === 'Bali' ? 'In-zone travel included' : 'South and Central Jakarta'}</h3>
              <ul className="coverage-list">
                {included.map(([name, to]) => (
                  <li key={name}>
                    <AppIcon icon={PinLocation01Icon} size={16} />
                    <Link to={to}>{name}</Link>
                    <span><AppIcon icon={CheckmarkCircle02Icon} size={14} /> Travel included</span>
                  </li>
                ))}
              </ul>
              <h3>By timing check</h3>
              <ul className="coverage-list">
                {request.map(([name, to]) => (
                  <li key={name}>
                    <AppIcon icon={PinLocation01Icon} size={16} />
                    <Link to={to}>{name}</Link>
                    <span><AppIcon icon={Clock01Icon} size={14} /> On request</span>
                  </li>
                ))}
                <li>
                  <AppIcon icon={PinLocation01Icon} size={16} />
                  <Link to="/service-areas">All service areas</Link>
                </li>
              </ul>
            </div>
          </article>
        </div>
        <div className="cluster" style={{ marginTop: '1.5rem' }}>
          <Link to="/bali" className="btn-primary">Bali areas</Link>
          <Link to="/jakarta" className="btn-secondary">Jakarta areas</Link>
          <Link to="/solutions/remote-indonesia" className="btn-ghost">Remote Indonesia</Link>
        </div>
      </div>
    </section>
  )
}

function PricingComparator() {
  const [mode, setMode] = useState<'packs' | 'group'>('packs')
  const [pending, setPending] = useState(false)

  function choose(next: 'packs' | 'group') {
    if (next === mode) return
    setPending(true)
    setMode(next)
    window.setTimeout(() => setPending(false), 280)
  }

  return (
    <section className="sol-section sol-section--stone" id="pricing-comparator">
      <div className="shell">
        <SectionTitle
          eyebrow="Two booking formats"
          title="Personal packs, or one villa group session."
          copy="Personal packs start at three sessions. Group sessions are booked one hour at a time for up to 10 guests. Every figure below comes from the published price list."
        />
        <div className="coverage-tabs" role="tablist" aria-label="Booking format">
          <button type="button" role="tab" aria-selected={mode === 'packs'} className={pending && mode === 'packs' ? 'is-busy' : ''} onClick={() => choose('packs')}>
            <AppIcon icon={Dumbbell01Icon} size={16} />
            Personal packs
          </button>
          <button type="button" role="tab" aria-selected={mode === 'group'} className={pending && mode === 'group' ? 'is-busy' : ''} onClick={() => choose('group')}>
            <AppIcon icon={UserGroupIcon} size={16} />
            Villa group session
          </button>
        </div>
        <div className={'pricing-panel' + (pending ? ' is-busy' : '')} aria-busy={pending}>
          {/* Both formats stay in the document so the published group rates are present in server HTML. */}
          <div className="pricing-tier-grid" hidden={mode !== 'packs'}>
            {TIER_IDS.map((tier) => (
              <article className="pricing-tier-card" key={tier}>
                <p className="sol-card-tag">{PRICING.tiers[tier].name}</p>
                <h3>{PRICING.tiers[tier].label}</h3>
                <ul>
                  {PACK_SIZES.map((size) => (
                    <li key={size}>
                      <AppIcon icon={CheckmarkCircle02Icon} size={16} />
                      <span>{size} sessions</span>
                      <strong className="tabular-price">{formatPrice(PRICING.tiers[tier].perSession[size])} / session</strong>
                      <em className="tabular-price">{formatPrice(packTotal(tier, size))} pack</em>
                    </li>
                  ))}
                  <li><AppIcon icon={PackageDelivered01Icon} size={16} /><span>Portable mats, bands and gear delivered</span></li>
                  <li><AppIcon icon={Location01Icon} size={16} /><span>In-zone travel included</span></li>
                  <li><AppIcon icon={UserCheck01Icon} size={16} /><span>Coach named on the written quote</span></li>
                  <li><AppIcon icon={Shield01Icon} size={16} /><span>Never share card details or ID photos in WhatsApp</span></li>
                </ul>
                <p>A second person is {formatPrice(PRICING.secondPersonPerSession)} per session. Minimum pack is 3 sessions.</p>
              </article>
            ))}
          </div>
          <div className="pricing-tier-grid" hidden={mode !== 'group'}>
            {PRICING.groupSession.tiers.map((tier) => (
              <article className="pricing-tier-card" key={tier.label}>
                <p className="sol-card-tag">Up to {PRICING.groupSession.maxGuests} guests</p>
                <h3>{tier.label}</h3>
                <p className="tabular-price pricing-hero-rate">{formatPrice(tier.price)}</p>
                <ul>
                  <li><AppIcon icon={UserGroupIcon} size={16} /><span>One 60-minute session for the whole group</span></li>
                  <li><AppIcon icon={PackageDelivered01Icon} size={16} /><span>Portable mats, bands and gear delivered</span></li>
                  <li><AppIcon icon={Location01Icon} size={16} /><span>In-zone travel included</span></li>
                  <li><AppIcon icon={UserCheck01Icon} size={16} /><span>Named backup check if a substitute is proposed</span></li>
                  <li><AppIcon icon={Shield01Icon} size={16} /><span>Never share card details or ID photos in WhatsApp</span></li>
                </ul>
              </article>
            ))}
          </div>
        </div>
        <p className="pricing-note">Open <Link to="/pricing">pricing</Link> for the full tables, or <Link to="/group-sessions">group sessions</Link> for villa groups, families and celebrations.</p>
      </div>
    </section>
  )
}

const realSessions = [
  {
    title: 'Private Strength Training',
    copy: 'Indra spotting and coaching a 1:1 strength session in a private villa gym.',
    photo: '/images/sessions/real/strength-indra.webp',
    alt: 'Indra spotting a client during a private bench press session in a villa gym',
    to: '/personal-training',
  },
  {
    title: 'Private Villa Yoga',
    copy: 'Viona guiding Vinyasa, Hatha and breathwork in an open villa bale.',
    photo: '/images/sessions/real/yoga-viona.webp',
    alt: 'Viona guiding a client through a standing yoga pose in an open villa bale',
    to: '/private-yoga',
  },
  {
    title: 'Mat Pilates & Mobility',
    copy: 'Putri giving hands-on alignment cues and guided stretching on the mat.',
    photo: '/images/sessions/real/mobility-putri.webp',
    alt: 'Putri giving hands-on guidance during a side stretch on the mat at a villa',
    to: '/mat-pilates',
  },
] as const

export default function Home() {
  return (
    <>
      <PictureMotion />
      <LivingHero />
      <BriefBar />

      <section className="sol-section journey-who">
        <div className="shell split-feature" data-reveal="">
          <div>
            <Eyebrow>Who we are</Eyebrow>
            <h2>Personal fitness coaching that comes to you.</h2>
            <p className="large-copy">
              PersonalFitness.id is a company-managed private fitness and wellness team. Coaches come to villas, homes and hotels in Bali and Jakarta. This is not a public trainer directory and not a clinical medical service.
            </p>
            <p>
              The work is personal fitness at your place, not a studio membership. Learn more <Link to="/about">about PersonalFitness.id</Link>, or browse <Link to="/services">all services</Link>.
            </p>
          </div>
          <ul className="check-list large-list">
            {['Private individuals and families', 'Villa groups and retreats', 'Companies and corporate teams', 'Sessions in English or Indonesian'].map((item) => (
              <li key={item}><AppIcon icon={CheckmarkCircle02Icon} size={18} />{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sol-section sol-section--stone journey-why">
        <div className="shell">
          <div data-reveal="">
            <SectionTitle
              eyebrow="Why choose us"
              title="Clear coaching, named people, and a written plan."
              copy="These are the facts we put on every quote. A written quote names your coach before payment."
            />
          </div>
          <ul className="trust-emblem-row">
            <li><img src="/assets/trust-coach-named.svg" alt="" width="48" height="48" /><span>Coach named before payment</span></li>
            <li><img src="/assets/trust-equipment.svg" alt="" width="48" height="48" /><span>Equipment delivered</span></li>
            <li><img src="/assets/trust-managed-desk.svg" alt="" width="48" height="48" /><span>Bali and Jakarta managed desk</span></li>
          </ul>
          <ul className="pf-bento-why" data-stagger="">
            {trust.map((item) => (
              <li key={item.title} className="pf-bento-card pf-bento-card--wide">
                <div className="pf-bento-head">
                  <span className="pf-bento-icon" aria-hidden="true">
                    <AppIcon icon={item.icon} size={18} />
                  </span>
                </div>
                <strong>{item.title}</strong>
                <span>{item.copy}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sol-section journey-work">
        <div className="shell">
          <div data-reveal="">
            <SectionTitle
              eyebrow="What we do"
              title="Seven disciplines, built around your week."
              copy="Choose strength, yoga, mat Pilates, mobility, boxing, dance fitness or guided meditation. Each session is 60 minutes."
              action={<TextLink to="/services">All services and scope</TextLink>}
            />
          </div>
          <div className="service-card-grid discipline-showcase" data-stagger="">
            {publicServices.map((service, index) => {
              const icon = disciplineIcons[service.slug as keyof typeof disciplineIcons] || BodyPartMuscleIcon
              const indexable = isIndexableServiceSlug(service.slug)
              const card = (
                <>
                  <div className="service-card-image" data-picture="">
                    <WellnessImage
                      src={sessionPhoto(service.slug, service.image)}
                      alt={service.imageAlt}
                      width={800}
                      height={870}
                      sizes="(max-width: 700px) 90vw, 24vw"
                    />
                  </div>
                  <span className="service-index">
                    <AppIcon icon={icon} size={16} />
                    0{index + 1}
                  </span>
                  <h3>{service.title}</h3>
                  <p>Bali · Jakarta · {service.durationMin} min</p>
                  <span className="text-link">
                    {indexable ? `Explore ${service.title.toLowerCase()}` : 'Request a written quote'}
                    <AppIcon icon={ArrowUpRight01Icon} size={15} />
                  </span>
                </>
              )
              // Parked disciplines stay visible, but an indexable page must not link to a noindex route.
              return indexable ? (
                <Link to={`/${service.slug}`} className="service-card motion-card" key={service.slug}>
                  {card}
                </Link>
              ) : (
                <ContactCTA service={service.slug} className="service-card motion-card" key={service.slug}>
                  {card}
                </ContactCTA>
              )
            })}
          </div>
        </div>
      </section>

      <section className="sol-section real-sessions" aria-label="Real sessions in Bali villas">
        <div className="shell">
          <div data-reveal="">
            <SectionTitle
              eyebrow="Real sessions"
              title="Real sessions in Bali villas"
              copy="Photos from real private sessions with our instructors, delivered at the villa."
            />
          </div>
          <div className="service-card-grid real-sessions-grid" data-stagger="">
            {realSessions.map((item) => (
              <Link to={item.to} className="service-card motion-card" key={item.to}>
                <div className="service-card-image" data-picture="">
                  <WellnessImage src={item.photo} alt={item.alt} width={1200} height={900} sizes="(max-width: 700px) 90vw, 30vw" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
                <span className="text-link">
                  Explore {item.title.toLowerCase()}
                  <AppIcon icon={ArrowUpRight01Icon} size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PricingComparator />

      <section className="sol-section sol-section--dark home-journey pf-dark-motif">
        <div className="shell">
          <div className="sol-section-head" data-reveal="">
            <div>
              <Eyebrow light>How we work</Eyebrow>
              <h2>A personal pack, a villa group, or a company program.</h2>
              <p>One-to-one clients usually keep a pack of 3, 5 or 10 sessions. Groups book a shared hour. Companies can run regular team sessions. See <Link to="/programmes"><u>personal packs</u></Link>, <Link to="/group-sessions"><u>group sessions</u></Link> or <Link to="/solutions"><u>company programs</u></Link>.</p>
              <p>Before paying, check <Link to="/resources/what-your-quote-contains"><u>what your written quote should include</u></Link> and <Link to="/how-it-works"><u>how booking works</u></Link>.</p>
            </div>
            <Link to="/how-it-works" className="button button-light">
              Read the full process
              <AppIcon icon={ArrowUpRight01Icon} size={16} />
            </Link>
          </div>
          <div className="sol-steps" data-stagger="">
            {steps.map(([number, icon, title, copy]) => (
              <div className="sol-step" key={number}>
                <span className="sol-step-num">
                  <AppIcon icon={icon} size={16} />
                  {number}
                </span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CoverageSwitcher />

      <TrainerProfiles />

      <section className="sol-section">
        <div className="shell">
          <SectionTitle
            eyebrow="Turnkey solutions"
            title="Retreats, offices, villas and island assignments."
            copy="Company programs are quoted in writing. There is no public rate for retreat, corporate, travel-trade or property-manager work."
          />
          <div className="b2b-grid" data-stagger="">
            {b2b.map((item) => (
              <Link to={item.to} className="b2b-card motion-card" key={item.to}>
                <div className="b2b-card-photo" data-picture="">
                  <WellnessImage
                    src={item.photo}
                    alt="Illustrative private session setting for a hosted programme"
                    width={800}
                    height={870}
                    sizes="(max-width: 800px) 92vw, 28vw"
                  />
                </div>
                <AppIcon icon={item.icon} size={20} />
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-compact">
        <div className="shell pf-editorial-duo" data-stagger="">
          <article className="pf-duo-card">
            <Eyebrow>Partners</Eyebrow>
            <h2>Our partners</h2>
            <p>Training and good food go together. For meals in your villa, we work with <a className="inline-link" href="https://mychef.id/" target="_blank" rel="noopener">myCHEF private chefs in Bali</a>, who also handle catering for villa events and retreats.</p>
          </article>
          <article className="pf-duo-card pf-duo-card--stone">
            <Eyebrow>Teams and planning</Eyebrow>
            <h2>Planning a retreat or a team programme?</h2>
            <p>Explore structured proposals for villas, hotels, retreats and corporate teams, or browse practical setup guides before booking.</p>
            <div className="cluster" style={{ marginTop: '0.9rem' }}>
              <TextLink to="/solutions">Fitness for companies, travel agencies and villa partners</TextLink>
              <TextLink to="/resources">Fitness guides</TextLink>
              <TextLink to="/id">Bahasa Indonesia</TextLink>
            </div>
          </article>
        </div>
      </section>

      <section className="sol-section">
        <StructuredData data={faqJsonLd(homeFaqs)} />
        <div className="content-shell sol-faq-list" data-reveal="">
          <SectionTitle
            eyebrow="Common questions"
            title="Quotes, areas and how confirmation works."
            action={<TextLink to="/faq">All questions</TextLink>}
          />
          {homeFaqs.map(([q, a]) => (
            <details className="faq-item sol-faq-item" key={q}>
              <summary>
                <span>{q}</span>
              </summary>
              <div className="faq-body">
                <p>{a}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="sol-section sol-section--stone" id="quote-request">
        <div className="shell" data-reveal="">
          <div className="sol-section-head">
            <div>
              <Eyebrow>Request a written quote</Eyebrow>
              <h2>Tell us what you need, and receive a clear written quote.</h2>
              <p className="sol-lead">
                Complete the brief below to email {COMPANY_EMAIL} or continue directly on WhatsApp. Nothing is confirmed until you approve your written quote. Keep card numbers, ID photos and health details out of chat.
              </p>
            </div>
          </div>
          <QuoteRequest briefDetails />
          <div style={{ marginTop: '1.25rem' }}>
            <PolicySummary />
          </div>
        </div>
      </section>

      <section className="section final-cta pf-dark-motif">
        <div className="shell final-cta-inner" data-reveal="">
          <Eyebrow light>Begin with a brief</Eyebrow>
          <h2>Check availability for your next session or program.</h2>
          <p>Share your location, dates and group size. We reply with availability and a written quote for a personal pack, a group session or a company program.</p>
          <div className="cluster">
            <MagneticButton>
              <ContactCTA className="btn-primary">
                Request a Written Quote
                <AppIcon icon={ArrowUpRight01Icon} size={17} />
              </ContactCTA>
            </MagneticButton>
            <Link to="/pricing" className="button button-outline-light">See pack details</Link>
            <a href={COMPANY_EMAIL_HREF} className="button button-outline-light">
              Email {COMPANY_EMAIL}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
