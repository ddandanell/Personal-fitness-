import { ArrowUpRight, MessageCircle, Plus } from 'lucide-react'
import { Link } from 'react-router'
import { ContactCTA } from '@/components/ContactCTA'
import { Eyebrow, TextLink } from '@/components/Primitives'
import StructuredData from '@/components/StructuredData'
import type { Area } from '@/data/catalog'
import type { JakartaGuide } from '@/data/jakartaGuides'
import { isIndexablePath } from '@/data/seo/governance'
import { trackEvent, trackWhatsApp } from '@/lib/analytics'
import { faqJsonLd } from '@/lib/schema'
import { whatsappDraftUrl } from '@/lib/whatsapp'
import './JakartaBooking.css'

type BookingContext = { area?: Area; yoga?: boolean }
type GuideProps = BookingContext & { guide: JakartaGuide }

const labels = {
  'personal-training': 'strength training',
  'private-yoga': 'private yoga',
  'mat-pilates': 'mat Pilates',
  'mobility-coaching': 'mobility coaching',
}

export function JakartaBooking({ area, yoga }: BookingContext) {
  const name = area?.name || 'Jakarta'
  const place = name.includes('Jakarta') ? name : name + ', Jakarta'
  const service = yoga ? 'private-yoga' : undefined
  const context = { city: 'Jakarta', area: area?.slug, service }
  const request = yoga ? 'private yoga' : 'home fitness sessions'
  const message = "Hi PersonalFitness.id, I'd like to book " + request + ' in ' + place + '. Could you check availability and send me a written quote?'
  return (
    <div className="jakarta-booking">
      <div className="cluster">
        <ContactCTA {...context} className="button button-primary" onClick={() => trackEvent('booking_start', { ...context, location: 'jakarta_intro' })}>
          Book now <ArrowUpRight size={16} aria-hidden="true" />
        </ContactCTA>
        <a className="button button-outline" href={whatsappDraftUrl(message)} target="_blank" rel="noopener noreferrer"
          onClick={() => trackWhatsApp('jakarta_intro', context)}>
          <MessageCircle size={16} aria-hidden="true" /> WhatsApp us
        </a>
      </div>
      <nav aria-label="Jakarta booking links" className="cluster">
        {area || yoga
          ? isIndexablePath('/jakarta') && <Link to="/jakarta" className="text-link">All Jakarta areas</Link>
          : <a className="text-link" href="#jakarta-areas">Choose your area</a>}
        <a className="text-link" href="#jakarta-questions">Booking FAQs</a>
      </nav>
    </div>
  )
}

export function JakartaPlan({ guide, area, yoga }: GuideProps) {
  const context = { city: 'Jakarta', area: area?.slug, service: guide.service }
  const label = labels[guide.service]
  const servicePath = guide.service === 'mobility-coaching' ? '/mobility-coaching' : '/jakarta/' + guide.service
  return (
    <section className="section-compact section-light">
      <div className="shell split-feature jakarta-plan">
        <div>
          <Eyebrow>{area?.name || 'Jakarta'} · {yoga ? 'Yoga at home' : 'Planning your sessions'}</Eyebrow>
          <h2>{guide.title}</h2>
          <div className="cluster">
            <ContactCTA {...context} className="button button-dark" onClick={() => trackEvent('booking_start', { ...context, location: 'jakarta_plan' })}>
              Book {label} <ArrowUpRight size={16} aria-hidden="true" />
            </ContactCTA>
            {!yoga && isIndexablePath(servicePath) && <TextLink to={servicePath}>About {label}</TextLink>}
            {yoga && isIndexablePath('/group-sessions') && <TextLink to="/group-sessions">Yoga for groups</TextLink>}
          </div>
        </div>
        <div>{guide.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
      </div>
    </section>
  )
}

export function JakartaQuestions({ guide, area, yoga }: GuideProps) {
  const name = area?.name || 'Jakarta'
  return (
    <section id="jakarta-questions" className="section-compact" aria-labelledby="jakarta-faq-title">
      <StructuredData data={faqJsonLd(guide.questions)} />
      <div className="content-shell">
        <div className="section-title"><div>
          <Eyebrow>Frequently asked questions</Eyebrow>
          <h2 id="jakarta-faq-title">Booking {yoga ? 'private yoga' : 'home sessions'} in {name}</h2>
        </div></div>
        <div className="faq-list">
          {guide.questions.map(([question, answer]) => (
            <details className="faq-item" key={question}>
              <summary><span>{question}</span><Plus size={18} aria-hidden="true" /></summary>
              <div className="faq-body"><p>{answer}</p></div>
            </details>
          ))}
        </div>
        <p className="jakarta-help">Five people on our team can help you plan your {yoga ? 'yoga ' : ''}booking in {name}. We check your address and dates before confirming your instructor.</p>
        <div className="cluster">
          <ContactCTA city="Jakarta" area={area?.slug} service={yoga ? 'private-yoga' : undefined} className="button button-primary">
            Request a quote <ArrowUpRight size={16} aria-hidden="true" />
          </ContactCTA>
          {isIndexablePath('/faq') && <TextLink to="/faq">All booking questions</TextLink>}
        </div>
      </div>
    </section>
  )
}
