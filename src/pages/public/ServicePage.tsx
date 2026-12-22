import { PolicySummary } from '@/components/PolicyLines'
import { ArrowUpRight, Check } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { Eyebrow, PageIntro, TextLink } from '@/components/Primitives'
import { CtaBand } from '@/components/SiteBlocks'
import { getService } from '@/data/catalog'
import { getSeo } from '@/data/seo'
import { indexableBlogPosts } from '@/data/blog'
import { INDEXABLE_CITY_SERVICES, indexableServices } from '@/data/publicOffer'
import StructuredData from '@/components/StructuredData'
import { faqJsonLd, serviceJsonLd } from '@/lib/schema'
import { DetailedServiceGuide } from '@/components/DetailedServiceGuide'
import { WaysToBook } from '@/components/BookingPaths'
import { PackPriceTable } from '@/components/PriceTables'
import { InteractiveSessionPlanner } from '@/components/InteractiveSessionPlanner'
import { coachesForService, servicePageCopy } from '@/data/servicePageCopy'
import { buildContactHref } from '@/lib/contactHref'
import { CoreServiceJourney } from '@/components/CoreServiceJourney'
import NotFound from './NotFound'

/** Heading under the hero: packs of 3, 5 or 10, plus group sessions (boxing stays one to one). */
export function bookingHeadline(service: { slug: string; title: string }) {
  const name = service.title.charAt(0).toUpperCase() + service.title.slice(1)
  if (service.slug === 'boxing-fitness') return name + ' at your villa or home, in packs of 3, 5 or 10 sessions.'
  return name + ' at your villa or home, in packs of 3, 5 or 10 sessions, or as a group session for up to 10.'
}

export default function ServicePage({ slug: slugProp }: { slug?: string }) {
  const params = useParams()
  const service = getService(slugProp || params.slug || '')
  if (!service) return <NotFound />
  const request = buildContactHref({ service: service.slug })
  const seo = getSeo('/' + service.slug)
  const cityReleased = INDEXABLE_CITY_SERVICES.includes(service.slug as typeof INDEXABLE_CITY_SERVICES[number])
  const articles = indexableBlogPosts.filter((post) => post.landingPage === '/' + service.slug || post.service.toLowerCase() === service.title.toLowerCase()).slice(0, 4)
  const siblings = indexableServices.filter((item) => item.slug !== service.slug).slice(0, 5)
  const copy = servicePageCopy(service.slug)
  const pageFaqs = copy?.faqs || []
  const coaches = coachesForService(service.slug)
  const journey = service.slug === 'personal-training' || service.slug === 'private-yoga'
  return (
    <>
      <StructuredData data={serviceJsonLd(service, seo?.title, seo?.description)} />
      {pageFaqs.length >= 2 && <StructuredData data={faqJsonLd(pageFaqs)} />}
      <PageIntro eyebrow={service.slug === 'boxing-fitness' ? 'Personal packs · Minimum 3 sessions' : journey ? 'Bali · Jakarta · Indonesia' : 'Personal packs · Group sessions'} title={seo?.title || service.title} description={seo?.description || service.description}>
        <div className="cluster" style={{ marginTop: 22 }}>
          <Link to={request} className="button button-primary">{journey ? 'Request a written quote' : 'Check availability'}<ArrowUpRight size={16} /></Link>
          <Link to="/pricing" className="button button-outline">{journey ? 'See pack details' : 'See pack prices'}</Link>
        </div>
      </PageIntro>
      {journey && <CoreServiceJourney slug={service.slug} />}
      {journey && service.slug === 'personal-training' && (
        <section className="section-compact">
          <div className="shell">
            <p>New to private coaching? Read our <Link to="/resources/beginners-private-training">beginners guide to private training at home</Link>, or compare quotes in <Link to="/resources/personal-trainer-bali-prices-how-to-compare-quotes-like-for-like">Bali</Link> and <Link to="/resources/personal-trainer-jakarta-prices-studio-home-and-managed-service-costs">Jakarta</Link>.</p>
          </div>
        </section>
      )}
      {!journey && <>
      <section className="section-compact">
        <div className="shell service-detail-grid service-detail-grid--copy">
          <div className="service-detail-copy">
            <Eyebrow>At your location</Eyebrow>
            <h2>{bookingHeadline(service)}</h2>
            <p className="large-copy">{copy?.who || service.short}</p>
            {copy && <p>{copy.session}</p>}
            <ul className="check-list">{(copy?.included || service.includes).map((item) => <li key={item}><Check size={17} />{item}</li>)}</ul>
            {service.slug === 'personal-training' && (
              <p className="small muted" style={{ marginTop: 14 }}>
                New to private coaching? Read our <Link to="/resources/beginners-private-training">beginners guide to private training at home</Link>, or compare quotes in <Link to="/resources/personal-trainer-bali-prices-how-to-compare-quotes-like-for-like">Bali</Link> and <Link to="/resources/personal-trainer-jakarta-prices-studio-home-and-managed-service-costs">Jakarta</Link>.
              </p>
            )}
          </div>
        </div>
      </section>
      {copy && (
        <section className="section section-light">
          <div className="shell split-feature">
            <div>
              <Eyebrow>Who it is for</Eyebrow>
              <h2>{copy.whoTitle}</h2>
              <p className="large-copy">{copy.who}</p>
            </div>
            <div>
              <Eyebrow>The hour</Eyebrow>
              <h2>{copy.sessionTitle}</h2>
              <p>{copy.session}</p>
              <h2 style={{ marginTop: 22 }}>{copy.spaceTitle}</h2>
              <p>{copy.space}</p>
            </div>
          </div>
        </section>
      )}
      <section className="section-compact">
        <div className="shell split-feature">
          <div>
            <Eyebrow>Included</Eyebrow>
            <h2>{copy?.includedTitle || 'What your pack includes'}</h2>
            <p className="large-copy">Your instructor comes to you. The written quote confirms the total before you pay.</p>
          </div>
          <div>
            <ul className="check-list large-list">{(copy?.included || service.includes).map((item) => <li key={item}><Check size={19} />{item}</li>)}</ul>
            {copy && (
              <>
                <p className="small muted" style={{ marginTop: 18 }}>Not included:</p>
                <ul className="check-list">{copy.notIncluded.map((item) => <li key={item}>{item}</li>)}</ul>
              </>
            )}
            <p className="small muted" style={{ marginTop: 18 }}>{service.statusNote}</p>
          </div>
        </div>
      </section>
      <section className="section-compact section-light">
        <div className="shell">
          <div className="section-title"><div><Eyebrow>Prices</Eyebrow><h2>Pack prices for {service.title.toLowerCase()}</h2><p>These are the current pack rates. The written quote confirms the total for your dates. <Link to="/pricing">See all prices</Link>.</p></div></div>
          <PackPriceTable serviceSlug={service.slug} />
        </div>
      </section>
      {copy && (
        <section className="section-compact">
          <div className="shell split-feature">
            <div>
              <Eyebrow>Where we come</Eyebrow>
              <h2>{copy.localTitle}</h2>
              <p className="large-copy">{copy.local}</p>
            </div>
            <div className="cluster">
              {cityReleased && <Link to={'/bali/' + service.slug} className="button button-dark">Bali {service.title.toLowerCase()}</Link>}
              {cityReleased && <Link to={'/jakarta/' + service.slug} className="button button-outline">Jakarta {service.title.toLowerCase()}</Link>}
            </div>
          </div>
        </section>
      )}
      {coaches.length > 0 && (
        <section className="section-compact section-light">
          <div className="shell">
            <div className="section-title"><div><Eyebrow>Lead coaches</Eyebrow><h2>Named coaches for this service</h2><p>The instructor for your pack is named on the written quote. Photos on the site are illustrative.</p></div></div>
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
      </>}
      {service.slug === 'zumba-dance-fitness' && (
        <section className="section-compact">
          <div className="shell">
            <div className="pf-answer-box" style={{ marginBottom: '2rem' }}>
              <p className="eyebrow">Private Dance Fitness</p>
              <h2>Can you book private, women-only Zumba at your villa or home?</h2>
              <p>Yes. Private Zumba and dance fitness runs inside your villa, apartment or private terrace so you train with complete privacy and zero studio crowds. You can note a female instructor preference in your enquiry before confirmation, subject to schedule availability. Choose a 3, 5 or 10-session personal pack (1–2 adults) or a flat-rate group session for 3 to 10 guests, backed by 24-hour rescheduling terms.</p>
              <div className="pf-answer-grid">
                <div>
                  <strong>Privacy &amp; instructor preference</strong>
                  <span>Request a female instructor when sending your enquiry. Sessions take place strictly inside your agreed private space.</span>
                </div>
                <div>
                  <strong>Space &amp; music checklist</strong>
                  <span>A dry, non-slip indoor floor or shaded deck works best. Mention whether you have a speaker or want playlist guidance.</span>
                </div>
                <div>
                  <strong>Bali &amp; Jakarta travel</strong>
                  <span>Travel is included in Canggu, Seminyak, Sanur and Ubud, plus South and Central Jakarta. Other areas on request.</span>
                </div>
              </div>
            </div>
            <div className="pf-compare-wrap" style={{ marginBottom: '2rem' }} tabIndex={0}>
              <table className="pf-compare-table">
                <thead>
                  <tr>
                    <th scope="col">Format</th>
                    <th scope="col">Participants</th>
                    <th scope="col">Best For &amp; Booking Path</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Personal Pack (3, 5 or 10)</th>
                    <td>1–2 adults</td>
                    <td>Steady cardio routine at home or during a stay; lower per-session rate on 5- and 10-session blocks.</td>
                  </tr>
                  <tr>
                    <th scope="row">Small Group Dance Class</th>
                    <td>3–5 guests</td>
                    <td>One flat-rate <Link to="/group-sessions">group session</Link> for friends or family sharing a villa living room or pavilion.</td>
                  </tr>
                  <tr>
                    <th scope="row">Villa Group Party Class</th>
                    <td>6–10 guests</td>
                    <td>One flat-rate <Link to="/group-sessions">group session</Link> on a wider terrace or lawn; over 10 guests quoted on request.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <InteractiveSessionPlanner
              defaultCity="Bali"
              defaultService="zumba-dance-fitness"
              heading="Plan your private Zumba or dance session."
              subheading="Pick a personal pack or a flat-rate group class for 3–10 guests to preview exact published rates."
            />
          </div>
        </section>
      )}
      <DetailedServiceGuide service={service} />
      {service.slug === 'mat-pilates' && (
        <section className="section-compact">
          <div className="shell split-feature">
            <div>
              <Eyebrow>Home setup checklist</Eyebrow>
              <h2>Mat Pilates at home: what you need, and what you do not.</h2>
              <p className="large-copy">Classic mat Pilates builds core strength and control on your own floor. You do not need a reformer.</p>
            </div>
            <div className="table-scroll" tabIndex={0} style={{ overflowX: 'auto' }}>
              <table className="comparison-table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.94rem' }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: 'left', padding: '0.65rem 0.75rem', borderBottom: '2px solid currentColor' }}>What Helps</th>
                    <th style={{ textAlign: 'left', padding: '0.65rem 0.75rem', borderBottom: '2px solid currentColor' }}>What You Do Not Need</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>A level, dry indoor floor rectangle (roughly 2m × 2m per mat) with furniture shifted clear.</td>
                    <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>A reformer machine, Cadillac frame, or wall-mounted studio rig.</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Breathable movement wear, water, and a quiet room free of household foot traffic.</td>
                    <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Mirror walls, heavy dumbbells, or prior Pilates studio experience.</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Portable mats and small props listed on your written quote.</td>
                    <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Purchasing your own home equipment before your first confirmed pack.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
      {cityReleased && (
        <section className="section-compact section-light">
          <div className="shell split-feature">
            <div>
              <Eyebrow>Cities</Eyebrow>
              <h2>Book {service.title.toLowerCase()} in Bali or Jakarta.</h2>
              <p className="large-copy">Each city page covers local access and travel. The packs are the same. The logistics are not.</p>
            </div>
            <div className="cluster">
              <Link to={'/bali/' + service.slug} className="button button-dark">Bali {service.title.toLowerCase()}</Link>
              <Link to={'/jakarta/' + service.slug} className="button button-outline">Jakarta {service.title.toLowerCase()}</Link>
            </div>
          </div>
        </section>
      )}
      {pageFaqs.length > 0 && (
        <section className="section-compact">
          <div className="content-shell faq-list">
            <div className="section-title"><div><Eyebrow>Questions</Eyebrow><h2>{service.title} questions</h2></div></div>
            {pageFaqs.map(([question, answer]) => (
              <details className="faq-item" key={question}>
                <summary><span>{question}</span></summary>
                <div className="faq-body"><p>{answer}</p></div>
              </details>
            ))}
            <TextLink to="/faq">All questions</TextLink>
          </div>
        </section>
      )}
      <section className="section-compact">
        <div className="shell">
          <div className="section-title"><div><Eyebrow>Your quote</Eyebrow><h2>Ask for a quote for a personal pack or a group session.</h2><p>Message us on WhatsApp with the city, the area and your dates. We reply with a written quote that fits your stay or group.</p></div></div>
          <Link to={request} className="button button-primary">Request a quote<ArrowUpRight size={16} /></Link><PolicySummary />
        </div>
      </section>
      {(articles.length > 0 || siblings.length > 0) && (
        <section className="section-compact section-light">
          <div className="shell split-feature">
            <div>
              <Eyebrow>Keep reading</Eyebrow>
              <h2>Related sessions and how packs are quoted.</h2>
              <p>Packages, travel and programmes live on their own pages. Use them before you send the first WhatsApp.</p>
              <div className="cluster" style={{ marginTop: 18 }}>
                <TextLink to="/pricing">Packages and quotes</TextLink>
                <TextLink to="/programmes">Plan a programme</TextLink>
                <TextLink to="/resources/what-to-put-in-a-whatsapp-enquiry-for-a-home-trainer">WhatsApp enquiry template</TextLink>
              </div>
            </div>
            <div>
              {articles.map((post) => (
                <p key={post.slug}><TextLink to={'/resources/' + post.slug}>{post.title}</TextLink></p>
              ))}
              {siblings.map((item) => (
                <p key={item.slug}><TextLink to={'/' + item.slug}>{item.title} at home</TextLink></p>
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand dark title={'Check ' + service.title.toLowerCase() + ' availability.'} copy="Share the city, area and a two-hour window via Contact or WhatsApp +62 811-3803-488. The written quote confirms the payable total." to={request} label="Check availability" />
      <WaysToBook serviceTitle={service.title} serviceSlug={service.slug} />
    </>
  )
}
