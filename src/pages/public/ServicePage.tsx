import { PolicySummary } from '@/components/PolicyLines'
import { ArrowUpRight, Check } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { Eyebrow, PageIntro, ParallaxImage, TextLink } from '@/components/Primitives'
import { CtaBand } from '@/components/SiteBlocks'
import { getService } from '@/data/catalog'
import { getSeo } from '@/data/seo'
import { indexableBlogPosts } from '@/data/blog'
import { INDEXABLE_CITY_SERVICES, indexableServices, sessionPhoto } from '@/data/publicOffer'
import StructuredData from '@/components/StructuredData'
import { faqJsonLd, serviceJsonLd } from '@/lib/schema'
import { faqs } from '@/data/content'
import { DetailedServiceGuide } from '@/components/DetailedServiceGuide'
import { WaysToBook } from '@/components/BookingPaths'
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
  const request = '/contact#service=' + service.slug
  const seo = getSeo('/' + service.slug)
  const cityReleased = INDEXABLE_CITY_SERVICES.includes(service.slug as typeof INDEXABLE_CITY_SERVICES[number])
  const articles = indexableBlogPosts.filter((post) => post.landingPage === '/' + service.slug || post.service.toLowerCase() === service.title.toLowerCase()).slice(0, 4)
  const siblings = indexableServices.filter((item) => item.slug !== service.slug).slice(0, 5)
  const pageFaqs = faqs.filter((pair) => {
    const hay = (pair[0] + ' ' + pair[1]).toLowerCase()
    return hay.includes(service.title.toLowerCase()) || hay.includes(service.slug.replace(/-/g, ' '))
  }).slice(0, 4)
  const photo = sessionPhoto(service.slug, service.image)

  return (
    <>
      <StructuredData data={serviceJsonLd(service, seo?.title, seo?.description)} />
      {pageFaqs.length >= 2 && <StructuredData data={faqJsonLd(pageFaqs)} />}
      <PageIntro eyebrow={service.slug === 'boxing-fitness' ? 'Personal packs · Minimum 3 sessions' : 'Personal packs · Group sessions'} title={seo?.title || service.title} description={seo?.description || service.description}>
        <div className="cluster" style={{ marginTop: 22 }}>
          <Link to={request} className="button button-primary">Check availability<ArrowUpRight size={16} /></Link>
          <Link to="/pricing" className="button button-outline">Packages and quotes</Link>
        </div>
      </PageIntro>
      <section className="section-compact">
        <div className="shell service-detail-grid">
          <ParallaxImage src={photo} alt={service.imageAlt} eager />
          <div className="service-detail-copy">
            <Eyebrow>At your location</Eyebrow>
            <h2>{bookingHeadline(service)}</h2>
            <p className="large-copy">{service.short}</p>
            <ul className="check-list">{service.includes.map((item) => <li key={item}><Check size={17} />{item}</li>)}</ul>
            {service.slug === 'personal-training' && (
              <p className="small muted" style={{ marginTop: 14 }}>
                New to private coaching? Read our <Link to="/resources/beginners-private-training">beginners guide to private training at home</Link>, or compare quotes in <Link to="/resources/personal-trainer-bali-prices-how-to-compare-quotes-like-for-like">Bali</Link> and <Link to="/resources/personal-trainer-jakarta-prices-studio-home-and-managed-service-costs">Jakarta</Link>.
              </p>
            )}
          </div>
        </div>
      </section>
      <section className="section section-light">
        <div className="shell split-feature">
          <div>
            <Eyebrow>Scope</Eyebrow>
            <h2>What each pack includes, and what it does not.</h2>
          </div>
          <div>
            <ul className="check-list large-list">{service.excludes.map((item) => <li key={item}><Check size={19} />{item}</li>)}</ul>
            <p className="small muted" style={{ marginTop: 18 }}>{service.statusNote}</p>
          </div>
        </div>
      </section>
      <section className="section-compact">
        <div className="shell grid-3">
          <div>
            <Eyebrow>Who it is for</Eyebrow>
            <ul className="check-list">{service.goodFor.map((item) => <li key={item}><Check size={17} />{item}</li>)}</ul>
          </div>
          <div>
            <Eyebrow>Prepare</Eyebrow>
            <ul className="check-list">{service.prepare.map((item) => <li key={item}><Check size={17} />{item}</li>)}</ul>
          </div>
          <div>
            <Eyebrow>On the day</Eyebrow>
            <ul className="check-list">{service.expect.map((item) => <li key={item}><Check size={17} />{item}</li>)}</ul>
          </div>
        </div>
      </section>
      <DetailedServiceGuide service={service} />
      {service.slug === 'mat-pilates' && (
        <section className="section-compact">
          <div className="shell split-feature">
            <div>
              <Eyebrow>Home setup checklist</Eyebrow>
              <h2>Mat Pilates at home: what you need, and what you do not.</h2>
              <p className="large-copy">Classic mat Pilates delivers deep core, posture, and spinal control without bringing bulky studio apparatus into your living room or villa.</p>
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
                    <td style={{ padding: '0.6rem 0.75rem', borderBottom: '1px solid rgba(0,0,0,0.12)' }}>Portable mats and small props (resistance bands, Pilates ring/ball) agreed on your written quote.</td>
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
              <h2>Open the {service.title.toLowerCase()} page for Bali or Jakarta.</h2>
              <p className="large-copy">Each city page covers that city’s in-zone clusters and travel rules. The packs and group options are the same. The logistics are not.</p>
            </div>
            <div className="cluster">
              <Link to={'/bali/' + service.slug} className="button button-dark">Bali {service.title.toLowerCase()}</Link>
              <Link to={'/jakarta/' + service.slug} className="button button-outline">Jakarta {service.title.toLowerCase()}</Link>
            </div>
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
              <h2>Related disciplines and how packs and groups are quoted.</h2>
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
