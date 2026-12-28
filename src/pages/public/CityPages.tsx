import { JakartaBooking, JakartaPlan, JakartaQuestions } from '@/components/JakartaBooking'
import { jakartaGuide } from '@/data/jakartaGuides'
import { whereIndexable } from '@/data/seo/governance'
import { buildContactHref } from '@/lib/contactHref'
import { waCorporate } from '@/data/whatsapp'
import { ArrowUpRight, Check, MapPin } from 'lucide-react'
import { Link, Navigate, useLocation, useParams } from 'react-router'
import { Eyebrow, PageIntro, TextLink } from '@/components/Primitives'
import { CtaBand } from '@/components/SiteBlocks'
import QuoteRequest from '@/components/QuoteRequest'
import { areaPockets, cities, getArea, getService, quoteAreas, type City } from '@/data/catalog'
import { LocationClusters } from '@/components/SiteBlocks'
import { indexableBlogPosts } from '@/data/blog'
import { formatPrice, PRICING } from '@/data/pricing'
import { faqs } from '@/data/content'
import { CITY_SERVICE_RELEASED, INDEXABLE_CITY_SERVICES, indexableServices, offerState, sessionPhoto } from '@/data/publicOffer'
import StructuredData from '@/components/StructuredData'
import { cityHubJsonLd, cityServiceJsonLd, faqJsonLd } from '@/lib/schema'
import { getSeo } from '@/data/seo'
import { LocationGuide, CityPlanningGuide } from '@/components/LocationGuide'
import { pageImage, responsiveSource } from '@/components/EditorialPhoto'
import { DetailedServiceGuide } from '@/components/DetailedServiceGuide'
import { CITY_SERVICE_FAQS, coachesForService, servicePageCopy } from '@/data/servicePageCopy'
import { PackPriceTable } from '@/components/PriceTables'
import { InteractiveSessionPlanner } from '@/components/InteractiveSessionPlanner'
import { SITE_ORIGIN } from '@/data/company'
import Gone from './Gone'
import HeldService from './HeldService'
import NotFound from './NotFound'

const citySpace: Record<string, Record<City, string>> = {
  'personal-training': {
    Bali: 'A dry indoor rectangle that can hold a mat plus two steps each way is enough. A villa gym helps. It is not required.',
    Jakarta: 'A living-room rectangle and a written lobby plan are enough. A building gym is optional and only useful if it is private.',
  },
  'private-yoga': {
    Bali: 'Indoor tile or wood beats a midday deck. A second person can join for an extra fee when there is sufficient clear space for both mats and the agreed movements.',
    Jakarta: 'A quiet room with a door that can close matters more than a view. Two people can share a session if the floor holds both.',
  },
  'mat-pilates': {
    Bali: 'Mat work needs a level indoor floor. There is no reformer in the van, and a glossy pool deck is a poor substitute.',
    Jakarta: 'Rug corners and furniture have to move before the session starts. Extra people are billed. A reformer is not part of these sessions.',
  },
  'boxing-fitness': {
    Bali: 'Pad work needs ceiling clearance and a floor that will not slide. Wet decks and glass corners fail the space check. One person only.',
    Jakarta: 'Pad rhythm is a neighbour issue. Thin walls and evening building rules belong on the first message. One person only.',
  },
  'guided-meditation': {
    Bali: 'Choose a quiet private room for the agreed session. Tell the coordinator about household activity and any practical noise restrictions.',
    Jakarta: 'Shared walls and renovation noise should be named before the quote. A second person can join for an extra fee if both can sit without splitting the session.',
  },
}

function cityFaqs(city: City) {
  const keys = city === 'Bali'
    ? ['book a personal trainer in Bali', 'Canggu in-zone', 'How much does a session cost?', 'boxing at a villa']
    : ['South Jakarta', 'Jakarta areas', 'Kemang', 'Kelapa Gading']
  return keys
    .map((key) => faqs.find((pair) => pair[0].includes(key)))
    .filter((pair): pair is (typeof faqs)[number] => Boolean(pair))
}

function BookingChoice() {
  const options = whereIndexable([
    { to: '/programmes', name: 'Personal packs of 3, 5 or 10 sessions' },
    { to: '/group-sessions', name: 'Group sessions for 3 or more' },
    { to: '/pricing', name: 'Compare prices' },
  ], item => item.to)
  return <div className="cluster" style={{ marginTop: 18 }}>
    {options.map(item => <TextLink key={item.to} to={item.to}>{item.name}</TextLink>)}
  </div>
}

export function CityPage({ city }: { city: City }) {
  const data = cities[city]
  const cityPath = city.toLowerCase()
  const seo = getSeo('/' + cityPath)
  const guide = city === 'Jakarta' ? jakartaGuide('jakarta') : undefined
  const pageFaqs = guide ? [] : cityFaqs(city)
  const guides = indexableBlogPosts.filter((post) => post.city === city || post.city.includes(city)).slice(-3).reverse()

  return (
    <>
      <StructuredData data={cityHubJsonLd(city, seo?.title || data.headline, seo?.description || data.lede)} />
      {pageFaqs.length >= 2 && <StructuredData data={faqJsonLd(pageFaqs)} />}
      <PageIntro eyebrow={city} title={data.headline} description={data.lede}>
        {guide ? <JakartaBooking /> : <div className="cluster">
          <Link to={buildContactHref({ city })} className="button button-primary">Check {city} availability<ArrowUpRight size={16} /></Link>
          <Link to={`/${cityPath}/personal-training`} className="button button-outline">{city} private strength training</Link>
          <Link to="/pricing" className="button button-outline">Packages and quotes</Link>
        </div>}
      </PageIntro>
      <section className="section">
        <div className="shell city-feature city-feature--copy">
          <div className="city-copy">
            <p className="eyebrow"><MapPin size={14} />{city === 'Jakarta' ? 'Jakarta coverage' : 'Bali clusters'}</p>
            <h2>{guide ? 'Where is travel included?' : 'Published areas we come to.'}</h2>
            <ul className="check-list">{data.clusters.map((item) => <li key={item}><Check size={17} />{item}</li>)}</ul>
            <ul className="check-list" style={{ marginTop: 24 }}>{data.notes.map((item) => <li key={item}><Check size={17} />{item}</li>)}</ul>
          </div>
        </div>
      </section>
      <section id={guide ? 'jakarta-areas' : undefined} className="section-compact section-light">
        <div className="shell">
          <div className="section-title"><div><Eyebrow>Locations</Eyebrow><h2>{city === 'Bali' ? 'Villa clusters for your Bali stay.' : 'Find your Jakarta neighbourhood'}</h2><p>{city === 'Bali' ? 'Check villa access, travel coverage and training space in your area.' : 'Choose the address where you will train. Each guide covers local access, session ideas and what to include in your booking.'}</p></div></div>
          <LocationClusters city={city} />
          {city === 'Bali' ? (
            <p>Moving villas mid-pack? See <Link to="/resources/train-in-a-bali-villa">how to split visits between two Bali addresses</Link>.</p>
          ) : (
            <p>Deciding where to train? Compare <Link to="/resources/jakarta-apartment-session">your living room and a shared apartment gym</Link>.</p>
          )}
        </div>
      </section>
      {guide && <JakartaPlan guide={guide} />}
      <section className="section-compact">
        <div className="shell">
          <div className="section-title"><div><Eyebrow>Sessions</Eyebrow><h2>Choose how to train in {city}</h2><BookingChoice /></div></div>
          <div className="service-card-grid">
            {indexableServices.filter((item) => item.cities.includes(city)).map((service, index) => (
              <Link to={INDEXABLE_CITY_SERVICES.includes(service.slug as typeof INDEXABLE_CITY_SERVICES[number]) ? `/${cityPath}/${service.slug}` : `/${service.slug}`} className="service-card" key={service.slug}>
                <div className="service-card-image"><img src={sessionPhoto(service.slug, service.image)} srcSet={responsiveSource(sessionPhoto(service.slug, service.image))} sizes="(max-width: 700px) 90vw, 30vw" alt={service.imageAlt} width="800" height="870" loading="lazy" decoding="async" /></div>
                <span className="service-index">0{index + 1}</span>
                <h3>{service.title}</h3>
                <p>{service.short}</p>
                <span className="text-link">{service.title} in {city}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section-compact">
        <div className="shell split-feature">
          <div>
            <Eyebrow>Who books here</Eyebrow>
            <h2>{city === 'Bali' ? 'Villa guests, month-long stays and hosts.' : 'Residents, apartment routines and four-week blocks.'}</h2>
            <p className="large-copy">{city === 'Bali'
              ? 'Sessions happen in your villa or home, not at a walk-in studio in Denpasar. Travel is included in Canggu, Seminyak, Sanur and Ubud. Other Bali areas are by request. Beach clubs and public sand are not default venues.'
              : 'Sessions happen in your apartment or house. South and Central Jakarta are in-zone. North, West, East and BSD are available by request after an availability check. A building gym is optional and only useful if it is private.'}</p>
          </div>
          <ul className="check-list large-list">
            {data.audience.map((item) => <li key={item}><Check size={19} />{item}</li>)}
          </ul>
        </div>
      </section>
      {city === 'Jakarta' && (
        <section className="section-compact section-light jakarta-company-band">
          <div className="shell split-feature">
            <div>
              <Eyebrow>For companies</Eyebrow>
              <h2>Office &amp; company sessions in Jakarta</h2>
              <p className="large-copy">Regular team sessions at your office in South or Central Jakarta: yoga, strength circuits, mobility or Pilates. Start with a pilot session, then move to a monthly subscription.</p>
            </div>
            <div className="cluster">
              <Link to="/solutions/corporate" className="button button-dark">Corporate team sessions<ArrowUpRight size={16} /></Link>
              <Link to="/group-sessions" className="button button-outline">Group sessions at home</Link>
              <a href={waCorporate('Jakarta')} target="_blank" rel="noopener noreferrer" className="button button-outline">Ask on WhatsApp</a>
            </div>
          </div>
        </section>
      )}
      {guides.length > 0 && (
        <section className="section-compact section-light">
          <div className="shell">
            <div className="section-title"><div><Eyebrow>Guides</Eyebrow><h2>How a {city} session is actually set up.</h2></div></div>
            <div className="resource-grid">
              {guides.map((post) => (
                <Link to={'/resources/' + post.slug} className="resource-card" key={post.slug}>
                  <p className="eyebrow">{post.service}</p>
                  <h3 lang={post.lang}>{post.title}</h3>
                  <p lang={post.lang}>{post.description}</p>
                  <span className="text-link">Read the guide</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      {pageFaqs.length > 0 && (
        <section className="section-compact">
          <div className="content-shell faq-list">
            <div className="section-title"><div><Eyebrow>Questions</Eyebrow><h2>{city} quotes, clusters and confirmation.</h2></div></div>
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
      {guide && <JakartaQuestions guide={guide} />}
      <CityPlanningGuide city={city} />
      <CtaBand dark title={`Tell us where in ${city}.`} copy="Area, venue type and a two-hour window are enough to start the availability check." to={buildContactHref({ city })} label={guide ? 'Book now' : 'Check availability'} />
    </>
  )
}

function useCityFromPath(): City | undefined {
  const { pathname } = useLocation()
  if (pathname.startsWith('/bali')) return 'Bali'
  if (pathname.startsWith('/jakarta')) return 'Jakarta'
  return undefined
}

export function AreaPage() {
  const { slug } = useParams()
  const city = useCityFromPath()
  const area = slug ? getArea(slug) : undefined
  if (!city || !area || area.city !== city) return <NotFound />
  const cityPath = city === 'Bali' ? 'bali' : 'jakarta'
  const parent = area.parent ? getArea(area.parent) : undefined
  const guide = city === 'Jakarta' ? jakartaGuide(area.slug) : undefined
  const otherHubs = guide ? [] : quoteAreas(city).filter((item) => item.slug !== area.slug).slice(0, 2)
  const nearby = parent
    ? [parent, ...areaPockets(parent.slug).filter((item) => item.slug !== area.slug)]
    : [...otherHubs, ...areaPockets(area.slug)]
  const relatedAreas = whereIndexable(nearby, item => '/' + cityPath + '/' + item.slug)
  const bookingHref = buildContactHref({ city, area: area.slug })

  return (
    <>
      <StructuredData data={{'@context':'https://schema.org','@type':'WebPage','@id':SITE_ORIGIN + '/' + cityPath + '/' + area.slug + '#webpage',url:SITE_ORIGIN + '/' + cityPath + '/' + area.slug,name:getSeo('/' + cityPath + '/' + area.slug)?.title,description:getSeo('/' + cityPath + '/' + area.slug)?.description,about:{'@type':'Service',name:'Private fitness sessions in ' + area.name,provider:{'@id':SITE_ORIGIN + '/#business'},areaServed:{'@type':'Place',name:area.name + ', ' + area.city}},primaryImageOfPage:{'@type':'ImageObject',url:SITE_ORIGIN + pageImage('/' + cityPath + '/' + area.slug)!.src},inLanguage:'en-ID'}} />
      <PageIntro eyebrow={`${area.city} · ${area.cluster}`} title={getSeo('/' + cityPath + '/' + area.slug)?.title || ('Private fitness in ' + area.name)} description={getSeo('/' + cityPath + '/' + area.slug)?.description || area.copy}>
        {guide ? <JakartaBooking area={area} /> : <Link to={bookingHref} className="button button-primary">Check availability<ArrowUpRight size={16} /></Link>}
      </PageIntro>
      {guide && <JakartaPlan guide={guide} area={area} />}
      {area.slug === 'canggu' && (
        <section className="section-compact">
          <div className="shell">
            <div className="pf-answer-box" style={{ marginBottom: '2rem' }}>
              <p className="eyebrow">Canggu Direct Answer</p>
              <h2>How does a personal trainer in Canggu come to your villa?</h2>
              <p>A named instructor comes directly to your villa or home in Berawa, Batu Bolong, Pererenan or Echo Beach with portable equipment and zero extra travel fee. Book a 3, 5 or 10-session personal pack (1–2 adults) or a flat-rate group session for 3 to 10 guests. Send your pin, a shaded floor note and a two-hour window to receive a written quote with 24-hour rescheduling terms.</p>
              <div className="pf-answer-grid">
                <div>
                  <strong>Included Canggu pockets</strong>
                  <span>Berawa, Batu Bolong, Pererenan, Echo Beach and Uma Buluh are all inside the Canggu travel zone.</span>
                </div>
                <div>
                  <strong>Best training windows</strong>
                  <span>Early mornings (06:30–09:00) avoid peak Canggu lane traffic and midday terrace heat.</span>
                </div>
                <div>
                  <strong>Popular Canggu disciplines</strong>
                  <span><Link to="/bali/personal-training">Strength training</Link>, <Link to="/bali/private-yoga">private yoga</Link>, <Link to="/bali/mat-pilates">mat Pilates</Link> and <Link to="/mobility-coaching">mobility coaching</Link>.</span>
                </div>
              </div>
            </div>
            <InteractiveSessionPlanner
              defaultCity="Bali"
              defaultArea="canggu"
              defaultService="personal-training"
              heading="Plan your Canggu villa sessions."
              subheading="Travel is included across Berawa, Batu Bolong, Pererenan and Echo Beach. Select your format for exact published pack rates."
            />
          </div>
        </section>
      )}
      {area.slug === 'ubud' && (
        <section className="section-compact">
          <div className="shell">
            <div className="pf-answer-box" style={{ marginBottom: '2rem' }}>
              <p className="eyebrow">Ubud Direct Answer</p>
              <h2>How does a personal trainer in Ubud reach your villa?</h2>
              <p>A named instructor comes straight to your Ubud villa or home with portable equipment and zero extra travel fee inside Ubud. We coordinate access notes across central Ubud, Penestanan, Sayan, Nyuh Kuning and Mas—including scooter-only lanes and wet-season indoor setups. Choose a 3, 5 or 10-session personal pack (1–2 adults) or a flat-rate group session for 3 to 10 guests, with 24-hour rescheduling terms confirmed in writing.</p>
              <div className="pf-answer-grid">
                <div>
                  <strong>Included Ubud pockets</strong>
                  <span>Central Ubud, Penestanan, Sayan, Nyuh Kuning and Mas. Share your villa pin and lane access before confirmation.</span>
                </div>
                <div>
                  <strong>Rainy-morning setup</strong>
                  <span>A dry covered joglo or enclosed living room keeps your session running safely when rice-field paths are wet.</span>
                </div>
                <div>
                  <strong>Popular Ubud disciplines</strong>
                  <span><Link to="/bali/personal-training">Strength training</Link>, <Link to="/bali/private-yoga">private yoga</Link>, <Link to="/bali/mat-pilates">mat Pilates</Link> and <Link to="/pricing">all pack rates</Link>.</span>
                </div>
              </div>
            </div>
            <InteractiveSessionPlanner
              defaultCity="Bali"
              defaultArea="ubud"
              defaultService="personal-training"
              heading="Plan your Ubud villa sessions."
              subheading="Travel is included across Ubud. Choose a personal pack or group session for exact published rates."
            />
          </div>
        </section>
      )}
      {area.slug === 'seminyak' && (
        <section className="section-compact">
          <div className="shell">
            <div className="pf-answer-box" style={{ marginBottom: '2rem' }}>
              <p className="eyebrow">Seminyak Direct Answer</p>
              <h2>How does a personal trainer in Seminyak work at your villa or hotel?</h2>
              <p>A named instructor travels to your Seminyak villa, gated compound or approved hotel suite with portable kit and zero extra travel fee. Send your gate or reception procedure across Seminyak, Petitenget, Oberoi and Batu Belig along with a dry indoor or shaded floor note. Book a 3, 5 or 10-session personal pack (1–2 adults) or a flat-rate group session for 3 to 10 guests, with 24-hour rescheduling terms written into your quote.</p>
              <div className="pf-answer-grid">
                <div>
                  <strong>Included Seminyak pockets</strong>
                  <span>Seminyak, Petitenget, Oberoi and Batu Belig. Include reception or villa-staff sign-in notes in your enquiry.</span>
                </div>
                <div>
                  <strong>Coastal traffic windows</strong>
                  <span>Early mornings (06:30–09:00) avoid peak Seminyak–Petitenget traffic and midday poolside heat.</span>
                </div>
                <div>
                  <strong>Explore nearby &amp; rates</strong>
                  <span><Link to="/bali/personal-training">Bali strength training</Link>, <Link to="/bali/private-yoga">private yoga</Link>, <Link to="/bali/canggu">Canggu</Link> and <Link to="/pricing">all pack rates</Link>.</span>
                </div>
              </div>
            </div>
            <InteractiveSessionPlanner
              defaultCity="Bali"
              defaultArea="seminyak"
              defaultService="personal-training"
              heading="Plan your Seminyak villa sessions."
              subheading="Travel is included across Seminyak, Petitenget and Oberoi. Select your format to preview exact published rates."
            />
          </div>
        </section>
      )}
      <section className="section-compact">
        <div className="shell split-feature">
          <div><Eyebrow>Venues we can use</Eyebrow><h2>{area.driveNote}</h2><BookingChoice /></div>
          <ul className="check-list large-list">{area.venues.map((item) => <li key={item}><Check size={19} />{item}</li>)}</ul>
        </div>
      </section>
      <section className="section-compact section-light">
        <div className="shell">
          <div className="section-title"><div><Eyebrow>Sessions</Eyebrow><h2>Private fitness sessions in {area.name}.</h2><p>Each session is quoted in writing for this cluster. See the {area.city} session page for each service.</p></div></div>
          <div className="area-grid">
            {indexableServices.map((service) => (
              <Link to={INDEXABLE_CITY_SERVICES.includes(service.slug as typeof INDEXABLE_CITY_SERVICES[number]) ? `/${cityPath}/${service.slug}` : `/${service.slug}`} className="area-card" key={service.slug}>
                <p className="eyebrow">{area.name}</p>
                <h3>{service.title}</h3>
                <p>Written quote</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      {guide && <JakartaQuestions guide={guide} area={area} />}
      {area.slug === 'sanur' && (
        <section className="section-compact">
          <div className="content-shell">
            <h2>Will the hotel gym be open before breakfast?</h2>
            <p>Ask reception whether an outside coach can enter at your proposed time, even if your room key already opens the gym. For a 7 am session, check when the visitor desk opens and whether a second guest needs a separate pass. Ask about a dry indoor alternative if the terrace is wet.</p>
          </div>
        </section>
      )}
      {area.slug === 'central-jakarta' && (
        <section className="section-compact">
          <div className="content-shell">
            <h2>Arranging office access for a visiting coach</h2>
            <p>Before booking a lunch break, ask the building manager who can register an outside instructor. Confirm the visitor entrance, pass collection time, lift access and permission to bring equipment. Once the quote names the coach, have your office host register that name through the building’s own system.</p>
          </div>
        </section>
      )}
      <LocationGuide area={area} />
      {relatedAreas.length > 0 && (
        <section className="section-compact section-light">
          <div className="shell">
            <div className="section-title"><div><Eyebrow>Nearby</Eyebrow><h2>Related {area.city} locations.</h2></div></div>
            <div className="area-grid">
              {relatedAreas.map((item) => (
                <Link to={'/' + cityPath + '/' + item.slug} className="area-card" key={item.slug}>
                  <p className="eyebrow">{item.cluster}</p>
                  <h3>{item.name}</h3>
                  <p>{item.travelQuote ? 'Available by request after a timing check' : 'In-zone travel included'}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand dark title={guide ? `Ready to train in ${area.name}?` : `Request ${area.name}.`} copy="We confirm availability after a timing and access check." to={bookingHref} label={guide ? 'Book now' : 'Check availability'} />
    </>
  )
}

export function CityServicePage() {
  const { slug } = useParams()
  const city = useCityFromPath()
  const service = slug ? getService(slug) : undefined
  if (!city || !service || !service.cities.includes(city)) return <NotFound />
  const cityPath = city.toLowerCase()
  const seo = getSeo('/' + cityPath + '/' + service.slug)
  const access = city === 'Bali'
    ? 'Villa gates, staff briefings and a dry indoor floor matter more than a pin on a map. Travel is included across Canggu, Seminyak, Sanur and Ubud. Other Bali areas are by request.'
    : 'Lifts, visitor passes, parking and a usable indoor rectangle go on the quote. Kemang, Senopati, SCBD, Menteng and Thamrin are in-zone. Kelapa Gading, PIK and other North, West and East neighbourhoods are available by request after an availability check. We do not claim Greater Jakarta coverage.'
  const siblings = indexableServices.filter((item) => item.slug !== service.slug && INDEXABLE_CITY_SERVICES.includes(item.slug as typeof INDEXABLE_CITY_SERVICES[number]))
  const articles = indexableBlogPosts.filter((post) =>
    post.landingPage === '/' + service.slug ||
    (post.service.toLowerCase() === service.title.toLowerCase() && (post.city === city || post.city.includes(city)))
  ).slice(0, 3)
  const guide = city === 'Jakarta' && service.slug === 'private-yoga' ? jakartaGuide(service.slug) : undefined
  const bookingHref = buildContactHref({ city, service: service.slug })
  const copy = servicePageCopy(service.slug)
  const coaches = coachesForService(service.slug)
  const pageFaqs = guide ? [] : (CITY_SERVICE_FAQS[cityPath + '/' + service.slug] || copy?.faqs || [])

  return (
    <>
      <StructuredData data={cityServiceJsonLd(service, city, seo?.title, seo?.description)} />
      {pageFaqs.length >= 2 && <StructuredData data={faqJsonLd(pageFaqs)} />}
      <PageIntro eyebrow={`${city} · ${service.title}`} title={seo?.title || `${service.title} in ${city}`} description={seo?.description || `${service.short}`}>
        {guide ? <JakartaBooking yoga /> : <Link to={bookingHref} className="button button-primary">Check availability<ArrowUpRight size={16} /></Link>}
      </PageIntro>
      <section className="section-compact"><div className="shell"><p className="price-highlight">{`${service.durationMin} minutes in ${city}. Written quote before you pay.`}</p></div></section>
      {city === 'Jakarta' && service.slug === 'personal-training' && (
        <section className="section-compact">
          <div className="shell">
            <div className="pf-answer-box" style={{ marginBottom: '2rem' }}>
              <p className="eyebrow">Jakarta Direct Answer</p>
              <h2>How does a home-visit personal trainer in Jakarta work?</h2>
              <p>A personal trainer travels to your apartment, house or approved private building gym across South and Central Jakarta with portable training equipment. Personal training runs in 3, 5 or 10-session packs for one or two adults, confirmed by a written quote naming your coach, access details and 24-hour rescheduling policy before payment. North, West and East Jakarta are available on request.</p>
              <div className="pf-answer-grid">
                <div>
                  <strong>Included Jakarta zones</strong>
                  <span><Link to="/jakarta/south-jakarta">South Jakarta</Link> (Kemang, Senopati, SCBD, Pondok Indah) and <Link to="/jakarta/central-jakarta">Central Jakarta</Link> (Menteng, Thamrin, Kuningan).</span>
                </div>
                <div>
                  <strong>Home vs. condo gym</strong>
                  <span>A clear living-room floor is always reliable; building gyms work once management confirms visiting-coach access.</span>
                </div>
                <div>
                  <strong>Bahasa Indonesia rates</strong>
                  <span>Prefer Indonesian pricing details? Open our <Link to="/id/harga">Indonesian pricing page</Link> or <Link to="/pricing">all pack prices</Link>.</span>
                </div>
              </div>
            </div>
            <div className="pf-compare-wrap" style={{ marginBottom: '2rem' }} tabIndex={0}>
              <table className="pf-compare-table">
                <thead>
                  <tr>
                    <th scope="col">Jakarta venue</th>
                    <th scope="col">Space needed</th>
                    <th scope="col">Access prep to mention</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Apartment living room</th>
                    <td>Clear rectangle (about 2m × 2.5m) with rug corners secured</td>
                    <td>Tower name, lobby visitor desk procedure and lift access for equipment bag.</td>
                  </tr>
                  <tr>
                    <th scope="row">Residential condo gym</th>
                    <td>Open floor corner clear of shared peak-hour traffic</td>
                    <td>Written confirmation that an outside personal trainer may enter during your window.</td>
                  </tr>
                  <tr>
                    <th scope="row">Landed family house</th>
                    <td>Indoor living area, covered garage or shaded terrace</td>
                    <td>Cluster gate registration, parking note and preferred WIB morning or evening window.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <InteractiveSessionPlanner
              defaultCity="Jakarta"
              defaultService="personal-training"
              heading="Plan your Jakarta personal training pack."
              subheading="Pick 3, 5 or 10 home-visit sessions, solo or as a pair, then share your building name for a written quote."
            />
          </div>
        </section>
      )}
      {city === 'Bali' && service.slug === 'personal-training' && (
        <section className="section-compact">
          <div className="shell">
            <div className="pf-answer-box" style={{ marginBottom: '2rem' }}>
              <p className="eyebrow">Bali Direct Answer</p>
              <h2>How does private personal training at a Bali villa work?</h2>
              <p>A named personal trainer arrives at your Bali villa or home with portable strength equipment, ready to coach in a shaded living room, covered deck or villa gym. Travel is included across Canggu, Seminyak, Sanur and Ubud, with other Bali areas available on request. Book a 3, 5 or 10-session personal pack (1–2 adults) or a flat-rate group session for 3 to 10 guests, backed by clear 24-hour rescheduling terms.</p>
              <div className="pf-answer-grid">
                <div>
                  <strong>Planning a specific Bali area?</strong>
                  <span>Open <Link to="/bali/canggu">personal trainer in Canggu</Link>, <Link to="/bali/seminyak">Seminyak</Link>, <Link to="/bali/ubud">Ubud</Link> or <Link to="/bali/sanur">Sanur</Link> for local access notes.</span>
                </div>
                <div>
                  <strong>Villa setup essentials</strong>
                  <span>A dry, level indoor floor or shaded terrace outperforms wet poolside stone in Bali humidity.</span>
                </div>
                <div>
                  <strong>Packs &amp; flat group rates</strong>
                  <span>Compare <Link to="/pricing">all Bali pack prices</Link>, <Link to="/programmes">3/5/10-session blocks</Link> and <Link to="/group-sessions">villa group sessions</Link>.</span>
                </div>
              </div>
            </div>
            <div className="pf-compare-wrap" style={{ marginBottom: '2rem' }} tabIndex={0}>
              <table className="pf-compare-table">
                <thead>
                  <tr>
                    <th scope="col">Bali villa space</th>
                    <th scope="col">Best time of day</th>
                    <th scope="col">Equipment &amp; floor note</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Enclosed living room</th>
                    <td>Any window (06:30–19:00)</td>
                    <td>Air-conditioned tile or timber floor; ideal for midday strength work and focused coaching.</td>
                  </tr>
                  <tr>
                    <th scope="row">Shaded deck or joglo</th>
                    <td>Early morning before 09:00</td>
                    <td>Dry sheltered floor out of direct sun; check for rain spray or slippery stone edges.</td>
                  </tr>
                  <tr>
                    <th scope="row">Private villa gym</th>
                    <td>Morning or late afternoon</td>
                    <td>Coach builds around existing racks or benches plus portable bands, mats and extras.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <InteractiveSessionPlanner
              defaultCity="Bali"
              defaultService="personal-training"
              heading="Plan your Bali villa strength pack."
              subheading="Choose 3, 5 or 10 private sessions or a villa group workout, with travel included across Canggu, Seminyak, Sanur and Ubud."
            />
          </div>
        </section>
      )}
      {city === 'Bali' && service.slug === 'private-yoga' && (
        <section className="section-compact">
          <div className="shell">
            <div className="pf-answer-box" style={{ marginBottom: '2rem' }}>
              <p className="eyebrow">Bali Yoga Direct Answer</p>
              <h2>How do you book private yoga at a Bali villa?</h2>
              <p>Private yoga in Bali sends an instructor straight to your villa or home for a tailored 60-minute practice paced to your level. Choose a 3, 5 or 10-session personal pack (for 1 or 2 adults) or a flat-rate group class for 3 to 10 villa guests. Travel is included across Canggu, Seminyak, Sanur and Ubud, and every booking is confirmed in writing with 24-hour rescheduling terms before payment.</p>
              <div className="pf-answer-grid">
                <div>
                  <strong>Solo or couples</strong>
                  <span>Share a shaded deck or indoor room; a second adult adds {formatPrice(PRICING.secondPersonPerSession)} per session on personal packs.</span>
                </div>
                <div>
                  <strong>Villa group yoga (3–10)</strong>
                  <span>Book a flat-rate <Link to="/group-sessions">group session</Link> on a lawn or open pavilion for retreats, families or trips.</span>
                </div>
                <div>
                  <strong>Popular Bali yoga areas</strong>
                  <span><Link to="/bali/canggu">Canggu</Link>, <Link to="/bali/seminyak">Seminyak</Link>, <Link to="/bali/ubud">Ubud</Link> and <Link to="/bali/sanur">Sanur</Link> (other areas on request).</span>
                </div>
              </div>
            </div>
            <InteractiveSessionPlanner
              defaultCity="Bali"
              defaultService="private-yoga"
              heading="Plan your private yoga session in Bali."
              subheading="Select a personal pack for 1–2 adults or a flat-rate villa group class for 3–10 guests."
            />
          </div>
        </section>
      )}
      {copy && (
        <section className="section-compact">
          <div className="shell split-feature">
            <div>
              <Eyebrow>Who it is for</Eyebrow>
              <h2>{city === 'Bali' ? `${service.title} at your Bali villa` : `${service.title} at your Jakarta home`}</h2>
              <p className="large-copy">{city === 'Bali'
                ? `A ${service.title.toLowerCase()} session in Bali happens at your villa or rented home. Travel is included in Canggu, Seminyak, Sanur and Ubud. Canggu includes Berawa, Batu Bolong, Pererenan and Echo Beach. Petitenget sits with Seminyak.`
                : `A ${service.title.toLowerCase()} session in Jakarta happens at your apartment or house. South and Central Jakarta are in-zone. North, West and East Jakarta are available by request. Use WIB for the time window.`}</p>
            </div>
            <ul className="check-list large-list">
              {(copy.included).map((item) => <li key={item}><Check size={19} />{item}</li>)}
            </ul>
          </div>
        </section>
      )}
      {guide && <JakartaPlan guide={guide} yoga />}
      {guide && <JakartaQuestions guide={guide} yoga />}
      <DetailedServiceGuide service={service} city={city} />
      <section className="section-compact section-light">
        <div className="shell">
          <div className="section-title"><div><Eyebrow>Prices</Eyebrow><h2>{service.title} pack prices</h2><p>Current pack rates are below. The written quote confirms the total. <Link to="/pricing">See all prices</Link>.</p></div></div>
          <PackPriceTable serviceSlug={service.slug} />
        </div>
      </section>
      {coaches.length > 0 && (
        <section className="section-compact">
          <div className="shell">
            <div className="section-title"><div><Eyebrow>Vetted instructors</Eyebrow><h2>Coaches for {service.title.toLowerCase()} in {city}</h2><p>The instructor for your pack is named on the written quote.</p></div></div>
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
      {city === 'Jakarta' && service.slug === 'mat-pilates' && (
        <section className="section-compact">
          <div className="content-shell">
            <h2>Can two mats fit in your apartment?</h2>
            <p>Lay out two towels the size of mats. Check that both people can sweep their arms out and bend a knee to the side without touching furniture or each other. Leave a path for the instructor and keep the doorway clear.</p>
            <p>Ask security about lift access for a coach carrying mats. A second participant adds {formatPrice(PRICING.secondPersonPerSession)} per visit. <Link to="/pricing">Check the pack total</Link> and ask for both names on the quote.</p>
          </div>
        </section>
      )}
      {city === 'Bali' && service.slug === 'mat-pilates' && (
        <section className="section-compact">
          <div className="shell split-feature">
            <div>
              <Eyebrow>No reformer required</Eyebrow>
              <h2>Mat Pilates in a Bali villa without a reformer.</h2>
              <p className="large-copy">In-villa Pilates in Bali is classic mat work coached on your indoor timber or tile floor—never dependent on hauling studio machines through narrow villa lanes.</p>
            </div>
            <ul className="check-list large-list">
              <li><Check size={19} />Shaded indoor living rooms or dry covered joglos beat slippery poolside stone decks.</li>
              <li><Check size={19} />Portable bands, mini-balls, and rings provide graded resistance without needing a reformer carriage.</li>
              <li><Check size={19} />Travel is included in Canggu, Seminyak, Sanur, and Ubud; other Bali areas are quoted on request.</li>
              <li><Check size={19} />Available as 3, 5, or 10-session personal packs or as a flat-rate group session for up to 10 villa guests.</li>
            </ul>
          </div>
        </section>
      )}
      {city === 'Bali' && service.slug === 'private-yoga' && (
        <section className="section-compact">
          <div className="shell split-feature">
            <div>
              <Eyebrow>Solo, couples &amp; villa groups</Eyebrow>
              <h2>How private yoga formats work at a Bali villa.</h2>
              <p className="large-copy">Whether you are practising solo, sharing the mat with a partner, or hosting a full villa group, participant rules are stated clearly on your written quote before you pay.</p>
            </div>
            <div className="pf-compare-wrap" tabIndex={0}>
              <table className="pf-compare-table">
                <thead>
                  <tr>
                    <th scope="col">Format</th>
                    <th scope="col">Participants</th>
                    <th scope="col">Best Space &amp; Booking Path</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">1-to-1 Private Yoga</th>
                    <td>1 adult</td>
                    <td>Quiet indoor room or shaded terrace; 3, 5 or 10-session personal pack.</td>
                  </tr>
                  <tr>
                    <th scope="row">Couples / Pair Yoga</th>
                    <td>Up to 2 adults, second guest extra</td>
                    <td>Two mats spaced 1m apart in shade; the second guest adds {formatPrice(PRICING.secondPersonPerSession)} per session.</td>
                  </tr>
                  <tr>
                    <th scope="row">Villa Group Yoga</th>
                    <td>3–10 guests</td>
                    <td>Flat-rate <Link to="/group-sessions">group session</Link> on a villa lawn or open pavilion before 09:00 heat.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
      <section className="section-compact">
        <div className="shell split-feature">
          <div>
            <h2>{city === 'Bali' ? `Villa access for ${service.title.toLowerCase()} in Bali` : `Apartment and home access for ${service.title.toLowerCase()} in Jakarta`}</h2>
            <p className="large-copy">{guide ? 'Choose a slower class with pauses for questions or ask about a flowing sequence. Your teacher can adapt the pace for a shared practice.' : (city === 'Bali' ? 'Villa gates, staff notes and a dry indoor floor matter more than a listing photo.' : 'Lobby rules, visitor passes and a clear indoor floor matter more than the building name alone.')}</p>
            <p>{access}</p>
            {citySpace[service.slug]?.[city] && <p>{citySpace[service.slug][city]}</p>}
          </div>
          <ul className="check-list large-list">
            {service.includes.slice(0, 4).map((item) => <li key={item}><Check size={19} />{item}</li>)}
            <li><Check size={19} />Written quote before you pay.</li>
            {cities[city].clusters.slice(0, 3).map((item) => <li key={item}><Check size={19} />{item}</li>)}
          </ul>
        </div>
      </section>
      <section className="section-compact section-light">
        <div className="shell">
          <div className="section-title"><div><Eyebrow>Your quote</Eyebrow><h2>Request a quote for {service.title.toLowerCase()} in {city}.</h2></div></div>
          <QuoteRequest compact initialService={service.slug} initialCity={city} />
        </div>
      </section>
      <section className="section-compact">
        <div className="shell split-feature">
          <div>
            <Eyebrow>Same city</Eyebrow>
            <h2>Other disciplines for your pack or group session in {city}.</h2>
            <p>Tell us how many people will join and which dates work for you. We will confirm the format and equipment in writing.</p>
            <BookingChoice />
            <div className="cluster" style={{ marginTop: 18 }}>
              {INDEXABLE_CITY_SERVICES.includes(service.slug as typeof INDEXABLE_CITY_SERVICES[number]) ? (
                <TextLink to={'/' + service.slug}>All {service.title.toLowerCase()} details</TextLink>
              ) : (
                <TextLink to="/services">All private fitness services</TextLink>
              )}

              <TextLink to="/resources/what-to-put-in-a-whatsapp-enquiry-for-a-home-trainer">WhatsApp enquiry template</TextLink>
            </div>
          </div>
          <div>
            {articles.map((post) => (
              <p key={post.slug}><TextLink to={'/resources/' + post.slug}>{post.title}</TextLink></p>
            ))}
            {siblings.map((item) => (
              <p key={item.slug}><TextLink to={`/${cityPath}/${item.slug}`}>{item.title} in {city}</TextLink></p>
            ))}
          </div>
        </div>
      </section>
      {pageFaqs.length > 0 && (
        <section className="section-compact section-light">
          <div className="content-shell faq-list">
            <div className="section-title"><div><Eyebrow>Questions</Eyebrow><h2>{service.title} in {city}: common questions</h2></div></div>
            {pageFaqs.map(([question, answer]) => (
              <details className="faq-item" key={question}>
                <summary><span>{question}</span></summary>
                <div className="faq-body"><p>{answer}</p></div>
              </details>
            ))}
          </div>
        </section>
      )}
      <CtaBand dark title="Send the area and the window." copy={cities[city].clusters.join(' · ')} to={bookingHref} label={guide ? 'Book now' : 'Check availability'} />
    </>
  )
}

export function CityOrAreaOrService() {
  const { slug } = useParams()
  if (slug === 'mobility' || slug === 'mobility-coaching') return <Navigate to="/mobility-coaching" replace />
  const service = slug ? getService(slug) : undefined
  if (service) {
    const state = offerState(service.slug)
    if (state === 'unpublished') return <Gone />
    if (state === 'held') return <HeldService slug={service.slug} />
    if (CITY_SERVICE_RELEASED.includes(service.slug as typeof CITY_SERVICE_RELEASED[number])) return <CityServicePage />
    return <Navigate to={'/' + service.slug} replace />
  }
  if (slug && getArea(slug)) return <AreaPage />
  return <NotFound />
}
