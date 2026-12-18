import { PolicySummary } from '@/components/PolicyLines'
import { responsiveSource } from '@/components/EditorialPhoto'
import { ArrowUpRight, Check, MapPin, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router'
import { Eyebrow, IntroText, ParallaxImage, SectionTitle, TextLink } from '@/components/Primitives'
import TrainerProfiles from '@/components/TrainerProfiles'
import { BookingPaths } from '@/components/BookingPaths'
import QuoteRequest from '@/components/QuoteRequest'
import { COMPANY_EMAIL, COMPANY_EMAIL_HREF } from '@/data/company'
import { indexableServices, sessionPhoto } from '@/data/publicOffer'
import { faqs } from '@/data/content'
import StructuredData from '@/components/StructuredData'
import { faqJsonLd } from '@/lib/schema'
import { seoOverride } from '@/data/seoOverrides'

const HOME_SEO = seoOverride('/')

const standardsBar = [
  ['Qualified coaches', 'English-speaking instructors named on your written quote.'],
  ['Equipment delivered', 'Mats, bands and portable gear brought to your space.'],
  ['Written quote first', 'Full total, inclusions and 24-hour terms before payment.'],
  ['Bali, Jakarta & beyond', 'In-villa sessions plus assignments across Indonesia.'],
]

const solutionsSpotlight = [
  {
    tag: 'Retreats',
    title: 'Turnkey Retreat Teams & Gear',
    copy: 'Multi-disciplinary coaches, portable equipment supply and daily run-of-show coordination for retreats across Bali and Indonesia.',
    to: '/solutions/retreats',
    cta: 'Explore retreat teams',
  },
  {
    tag: 'Corporate',
    title: 'Corporate Wellness Programs',
    copy: 'Structured weekly staff fitness (1x–2x/week or custom) for offices in Bali and Jakarta, with backup cover and consolidated billing.',
    to: '/solutions/corporate',
    cta: 'Explore corporate programs',
  },
  {
    tag: 'Travel Trade',
    title: 'Travel Agencies & DMCs',
    copy: 'One wellness partner for family stays, group packages and multi-stop itineraries across Bali and the archipelago.',
    to: '/solutions/travel-agencies',
    cta: 'Explore travel partnerships',
  },
  {
    tag: 'Archipelago',
    title: 'Remote Indonesia Assignments',
    copy: 'Our experienced instructors travel to yachts, private islands, resorts and remote estates—short or long term.',
    to: '/solutions/remote-indonesia',
    cta: 'Explore remote assignments',
  },
]

const steps = [
  ['01', 'Share your brief', 'Send your city, area, discipline, headcount and preferred two-hour window via our form or WhatsApp.'],
  ['02', 'Confirm space & written quote', 'We check instructor availability and venue suitability, then send one written quote naming your instructor before you pay.'],
  ['03', 'Seamless arrival at your door', 'Your coach arrives on time with agreed equipment. Free rescheduling up to 24 hours before your session, as supply allows.'],
]

const homeFaqs = [
  faqs.find((pair) => pair[0].includes('book a personal trainer')),
  faqs.find((pair) => pair[0] === 'How much does a session cost?'),
  faqs.find((pair) => pair[0].includes('different from other Bali')),
  faqs.find((pair) => pair[0].includes('enquiry reserve')),
  faqs.find((pair) => pair[0].includes('Bali areas')),
  faqs.find((pair) => pair[0].includes('Canggu in-zone')),
].filter((pair): pair is (typeof faqs)[number] => Boolean(pair))

function ServiceCard({ service, index }: { service: (typeof indexableServices)[number]; index: number }) {
  return (
    <Link to={`/${service.slug}`} className="service-card">
      <div className="service-card-image">
        <img
          src={sessionPhoto(service.slug, service.image)}
          srcSet={responsiveSource(sessionPhoto(service.slug, service.image))}
          sizes="(max-width: 700px) 90vw, 24vw"
          alt={service.imageAlt}
          width="800"
          height="870"
          loading="lazy"
          decoding="async"
        />
      </div>
      <span className="service-index">0{index + 1}</span>
      <h3>{service.title}</h3>
      <p>Bali · Jakarta · {service.durationMin} min</p>
      <span className="text-link">
        Explore {service.title.toLowerCase()}
        <ArrowUpRight size={15} />
      </span>
    </Link>
  )
}

export default function Home() {
  return (
    <>
      <section className="sales-hero">
        <div className="shell sales-hero-grid">
          <div className="sales-hero-copy">
            <Eyebrow light>Bali · Jakarta · Nationwide Indonesia</Eyebrow>
            <h1>{HOME_SEO?.h1 || 'Personal trainer at your villa or home in Bali and Jakarta'}</h1>
            <p className="hero-lede">
              {HOME_SEO?.intro ? (
                <IntroText text={HOME_SEO.intro} />
              ) : (
                'Private strength training, yoga, Pilates and mobility delivered to your villa, residence or hotel—plus team, retreat and partner programmes across Indonesia.'
              )}
            </p>
            <div className="cluster">
              <Link to="/contact" className="btn-primary">
                Request a Written Quote
                <ArrowUpRight size={17} />
              </Link>
              <Link to="/solutions" className="button button-outline-light">
                For companies &amp; partners
              </Link>
            </div>
            <p className="hero-micro">
              <ShieldCheck size={16} />
              Written quote before payment · Coach named in advance · 24-hour rescheduling policy
            </p>
          </div>
          <ParallaxImage
            src="/images/editorial/home.webp"
            alt="Instructor coaching an adult client through a private villa workout"
            eager
            className="hero-session-image"
          />
        </div>
        <div className="shell hero-facts">
          {standardsBar.map(([title, copy]) => (
            <div key={title}>
              <strong>{title}</strong>
              <span>{copy}</span>
            </div>
          ))}
        </div>
      </section>

      <BookingPaths />

      <section className="sol-section sol-section--stone">
        <div className="shell">
          <SectionTitle
            eyebrow="What we offer"
            title="Seven disciplines at your villa, home or hotel."
            copy="Each discipline is planned around your goals, setting and schedule. Book it as a group session or a personal pack. Pad-only boxing is coached one to one."
            action={<TextLink to="/services">All services & scope</TextLink>}
          />
          <div className="service-card-grid">
            {indexableServices.map((service, index) => (
              <ServiceCard service={service} index={index} key={service.slug} />
            ))}
          </div>
          <p className="photo-policy-caption">Photos are illustrative. Your instructor is named on the quote.</p>
        </div>
      </section>

      <section className="sol-section">
        <div className="shell">
          <div className="sol-section-head">
            <div>
              <Eyebrow>Solutions for Organizations & Groups</Eyebrow>
              <h2>Turnkey fitness and wellness operations, at any scale.</h2>
              <p className="sol-lead">
                Beyond villa sessions, our own instructors deliver team programmes, retreat schedules, guest sessions for property managers and remote Indonesia assignments.
              </p>
            </div>
            <TextLink to="/solutions">Explore all solutions</TextLink>
          </div>
          <div className="sol-grid-4">
            {solutionsSpotlight.map((item) => (
              <article className="sol-card" key={item.to}>
                <p className="sol-card-tag">{item.tag}</p>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
                <Link to={item.to} className="sol-card-link">
                  {item.cta}
                  <ArrowUpRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sol-section sol-section--dark home-journey">
        <div className="shell">
          <div className="sol-section-head">
            <div>
              <Eyebrow light>How a managed session works</Eyebrow>
              <h2>From first brief to a prepared coach at your door.</h2>
            </div>
            <Link to="/how-it-works" className="button button-light">
              Read the full process
              <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="sol-steps">
            {steps.map(([number, title, copy]) => (
              <div className="sol-step" key={number}>
                <span className="sol-step-num">{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TrainerProfiles />

      <section className="sol-section">
        <div className="shell sol-split">
          <div>
            <Eyebrow>Coverage across Indonesia</Eyebrow>
            <h2>Bali, Jakarta, and remote destinations across the archipelago.</h2>
            <p className="sol-lead">
              Travel is included across our core Bali areas (Canggu, Seminyak, Sanur and Ubud) and South &amp; Central Jakarta (including Kemang, Senopati, Menteng and Thamrin). Extended areas and remote Indonesia deployments are quoted in writing.
            </p>
            <div className="cluster" style={{ marginTop: '1.5rem' }}>
              <Link to="/bali" className="btn-primary">
                Bali areas
                <MapPin size={16} />
              </Link>
              <Link to="/jakarta" className="btn-secondary">
                Jakarta areas
                <MapPin size={16} />
              </Link>
              <Link to="/solutions/remote-indonesia" className="btn-ghost">
                Remote Indonesia
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
          <div className="sol-card">
            <p className="sol-card-tag">Direct area &amp; partner links</p>
            <h3>Plan around your exact stay or property.</h3>
            <ul className="sol-checklist">
              <li>
                <Check size={17} />
                <span>
                  Bali hubs: <Link to="/bali/canggu">Canggu</Link>, <Link to="/bali/seminyak">Seminyak</Link>,{' '}
                  <Link to="/bali/ubud">Ubud</Link>, <Link to="/bali/sanur">Sanur</Link> &amp;{' '}
                  <Link to="/bali/uluwatu">Uluwatu</Link>
                </span>
              </li>
              <li>
                <Check size={17} />
                <span>
                  Jakarta hubs: <Link to="/jakarta/scbd">SCBD</Link>, <Link to="/jakarta/senopati">Senopati</Link>,{' '}
                  <Link to="/jakarta/kemang">Kemang</Link>, <Link to="/jakarta/cilandak">Cilandak</Link>,{' '}
                  <Link to="/jakarta/thamrin">Thamrin</Link>, <Link to="/jakarta/menteng">Menteng</Link>,{' '}
                  <Link to="/jakarta/pik">PIK</Link> &amp; <Link to="/service-areas">all service areas</Link>
                </span>
              </li>
              <li>
                <Check size={17} />
                <span>
                  Review <Link to="/pricing">packages and written quotes</Link> or <Link to="/programmes">3, 5 &amp; 10-session packs</Link>
                </span>
              </li>
              <li>
                <Check size={17} />
                <span>
                  Travelling by island or yacht? See <Link to="/travel-personal-trainer">travel</Link> &amp;{' '}
                  <Link to="/yacht-personal-trainer">yacht coaching</Link>
                </span>
              </li>
              <li>
                <Check size={17} />
                <span>
                  Managing a villa? View the <Link to="/solutions/property-managers">partner programme</Link> or{' '}
                  <Link to="/id">Bahasa Indonesia</Link>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sol-section sol-section--stone" id="quote-request">
        <div className="shell">
          <div className="sol-section-head">
            <div>
              <Eyebrow>Request a written quote</Eyebrow>
              <h2>Tell us what you need, and receive a clear written quote.</h2>
              <p className="sol-lead">
                Complete the brief below to email {COMPANY_EMAIL} or continue directly on WhatsApp. Nothing is confirmed until you approve your written quote.
              </p>
            </div>
          </div>
          <QuoteRequest />
          <div style={{ marginTop: '1.25rem' }}>
            <PolicySummary />
          </div>
        </div>
      </section>

      <section className="sol-section">
        <StructuredData data={faqJsonLd(homeFaqs)} />
        <div className="content-shell sol-faq-list">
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

      <section className="section final-cta">
        <div className="shell final-cta-inner">
          <Eyebrow light>Begin with a brief</Eyebrow>
          <h2>Check availability for your next session or program.</h2>
          <p>Share your location, dates and group size. We reply with availability and a written quote for a group session or a 3, 5 or 10-session pack.</p>
          <div className="cluster">
            <Link to="/contact" className="btn-primary">
              Request a Written Quote
              <ArrowUpRight size={17} />
            </Link>
            <Link to="/solutions" className="button button-outline-light">
              B2B &amp; Group Solutions
            </Link>
            <a href={COMPANY_EMAIL_HREF} className="button button-outline-light">
              Email {COMPANY_EMAIL}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
