import { PolicySummary } from '@/components/PolicyLines'
import { responsiveSource } from '@/components/EditorialPhoto'
import { ArrowUpRight, Check, MapPin, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router'
import { Eyebrow, IntroText, ParallaxImage, SectionTitle, TextLink } from '@/components/Primitives'
import TrainerProfiles from '@/components/TrainerProfiles'
import QuoteRequest from '@/components/QuoteRequest'
import { ContactCTA } from '@/components/ContactCTA'
import { COMPANY_EMAIL, COMPANY_EMAIL_HREF } from '@/data/company'
import { indexableServices, sessionPhoto } from '@/data/publicOffer'
import { faqs } from '@/data/content'
import StructuredData from '@/components/StructuredData'
import { faqJsonLd } from '@/lib/schema'
import { seoOverride } from '@/data/seoOverrides'
import { waGeneral } from '@/data/whatsapp'

const HOME_SEO = seoOverride('/')

const whyUs = [
  ['Named coaches', 'Viona, Putri and Indra lead yoga, Pilates and strength. Indra has coached more than 100 clients in Bali since 2022. Your instructor is named on the quote.'],
  ['Equipment comes with the coach', 'Mats, bands and portable kit arrive with the session, so you can train in a villa, home or office.'],
  ['Ongoing tailored programs', 'Most clients book a personal pack and keep a weekly rhythm. The plan follows your schedule and goals.'],
  ['Written quote before payment', 'The quote names the coach, time, place and total. Free rescheduling is available up to 24 hours before, if supply allows.'],
  ['English and Indonesian', 'Ask for the language you prefer. Replies go out between 08:00 and 20:00 Bali time.'],
]

const steps = [
  ['01', 'Send a WhatsApp message', 'Share the city, area, discipline, headcount and a two-hour window. We reply with the next check.'],
  ['02', 'Read the written quote', 'We match a named coach, confirm the room, and send one written quote before you pay.'],
  ['03', 'Train where you are', 'Your coach arrives at the villa, home or office with the agreed kit, at the time on the quote.'],
]

const homeFaqs = [
  ['How can I check who will come to my villa?', 'Ask for the coach’s name on the written quote. Check the date, time, address, equipment and total before paying. If a substitute is proposed, get the new name in writing before updating the villa guest list.'] as (typeof faqs)[number],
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
              <ContactCTA className="btn-primary">
                Request a written quote
                <ArrowUpRight size={17} />
              </ContactCTA>
              <a href={waGeneral()} target="_blank" rel="noopener noreferrer" className="button button-outline-light">
                WhatsApp us
              </a>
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
      </section>

      <section className="sol-section journey-who">
        <div className="shell split-feature">
          <div>
            <Eyebrow>Who we are</Eyebrow>
            <h2>Personal fitness coaching that comes to you.</h2>
            <p className="large-copy">
              PersonalFitness.id is a company-managed team of coaches for personal training, strength, yoga, Pilates, mobility and wellness. We work with private individuals and families, villa groups and retreats, and companies that want a regular team session.
            </p>
            <p>
              The work is personal fitness at your place, not a studio membership. Learn more <Link to="/about">about PersonalFitness.id</Link>, or browse <Link to="/services">all services</Link>.
            </p>
          </div>
          <ul className="check-list large-list">
            {['Private individuals and families', 'Villa groups and retreats', 'Companies and corporate teams', 'Sessions in English or Indonesian'].map((item) => (
              <li key={item}><Check size={19} />{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sol-section sol-section--stone journey-why">
        <div className="shell">
          <SectionTitle
            eyebrow="Why choose us"
            title="Clear coaching, named people, and a written plan."
            copy="These are the facts we put on every quote. Pack details live on the pricing page when you want to inspect them."
          />
          <ul className="journey-why-list">
            {whyUs.map(([title, copy]) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{copy}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sol-section journey-work">
        <div className="shell">
          <SectionTitle
            eyebrow="What we do"
            title="Seven disciplines, built around your week."
            copy="Choose strength, yoga, mat Pilates, mobility, boxing, dance fitness or guided meditation. We shape an ongoing program around your hours, your room and your goal."
            action={<TextLink to="/services">All services and scope</TextLink>}
          />
          <div className="service-card-grid">
            {indexableServices.map((service, index) => (
              <ServiceCard service={service} index={index} key={service.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="sol-section sol-section--dark home-journey">
        <div className="shell">
          <div className="sol-section-head">
            <div>
              <Eyebrow light>How we work</Eyebrow>
              <h2>A personal pack, a villa group, or a company program.</h2>
              <p>One-to-one clients usually keep a pack of 3, 5 or 10 sessions. Groups book a shared hour. Companies can run regular team sessions. See <Link to="/programmes"><u>personal packs</u></Link>, <Link to="/group-sessions"><u>group sessions</u></Link> or <Link to="/solutions"><u>company programs</u></Link>.</p>
              <p>When you want the pack numbers, open <Link to="/pricing"><u>pricing</u></Link>. Before paying, check <Link to="/resources/what-your-quote-contains"><u>what your written quote should include</u></Link> and <Link to="/how-it-works"><u>how booking works</u></Link>.</p>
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

      <section className="sol-section journey-cover">
        <div className="shell sol-split">
          <div>
            <Eyebrow>Coverage across Indonesia</Eyebrow>
            <h2>Bali and Jakarta are the two main zones.</h2>
            <p className="sol-lead">
              PersonalFitness.id works across Indonesia. Most sessions run in Bali — Canggu, Seminyak, Ubud, Sanur and Uluwatu — and in South and Central Jakarta. Travel is included in Canggu, Seminyak, Sanur and Ubud. Other Bali areas, including Uluwatu, and North, West and East Jakarta are confirmed in writing.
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
            <p className="sol-card-tag">Direct area and partner links</p>
            <h3>Plan around your stay, home or office.</h3>
            <ul className="sol-checklist">
              <li>
                <Check size={17} />
                <span>
                  Bali hubs: <Link to="/bali/canggu">Canggu</Link>, <Link to="/bali/seminyak">Seminyak</Link>,{' '}
                  <Link to="/bali/ubud">Ubud</Link>, <Link to="/bali/sanur">Sanur</Link> and{' '}
                  <Link to="/bali/uluwatu">Uluwatu</Link>
                </span>
              </li>
              <li>
                <Check size={17} />
                <span>
                  Jakarta hubs: <Link to="/jakarta/scbd">SCBD</Link>, <Link to="/jakarta/senopati">Senopati</Link>,{' '}
                  <Link to="/jakarta/kemang">Kemang</Link>, <Link to="/jakarta/cilandak">Cilandak</Link>,{' '}
                  <Link to="/jakarta/thamrin">Thamrin</Link>, <Link to="/jakarta/menteng">Menteng</Link>,{' '}
                  <Link to="/jakarta/pik">PIK</Link> and <Link to="/service-areas">all service areas</Link>
                </span>
              </li>
              <li>
                <Check size={17} />
                <span>
                  Travelling by island or yacht? See <Link to="/travel-personal-trainer">travel</Link> and{' '}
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

      <TrainerProfiles />

      <section className="section-compact">
        <div className="shell split-feature">
          <div>
            <h2>Our partners</h2>
          </div>
          <div>
            <p>Training and good food go together. For meals in your villa, we work with <a className="inline-link" href="https://mychef.id/" target="_blank" rel="noopener">myCHEF private chefs in Bali</a>, who also handle catering for villa events and retreats.</p>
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

      <section className="section-compact">
        <div className="shell">
          <h2>Planning a retreat or a team programme?</h2>
          <TextLink to="/solutions">Fitness for companies, travel agencies and villa partners</TextLink>
          <p style={{ marginTop: 12 }}><TextLink to="/resources">Fitness guides</TextLink></p>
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

      <section className="section final-cta">
        <div className="shell final-cta-inner">
          <Eyebrow light>Begin with a brief</Eyebrow>
          <h2>Check availability for your next session or program.</h2>
          <p>Share your location, dates and group size. We reply with availability and a written quote for a personal pack, a group session or a company program.</p>
          <div className="cluster">
            <ContactCTA className="btn-primary">
              Request a Written Quote
              <ArrowUpRight size={17} />
            </ContactCTA>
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
