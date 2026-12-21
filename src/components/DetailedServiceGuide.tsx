import { Link } from 'react-router'
import type { City, Service } from '@/data/catalog'
import articles from '@/data/core-service-guides.json'
import cityArticles from '@/data/city-service-guides.json'
import { ArticleBody } from '@/lib/articleMarkup'
import { buildContactHref } from '@/lib/contactHref'

export function DetailedServiceGuide({service, city}: {service: Service; city?: City}) {
  const cityKey = city ? city.toLowerCase() + '/' + service.slug : ''
  const cityBlocks = cityKey ? (cityArticles as Record<string, Array<{title:string;body:string}>>)[cityKey] : undefined
  const blocks = cityBlocks || (articles as Record<string, Array<{title:string;body:string}>>)[service.slug] || []
  return <section className="section-compact section-light"><article className="content-shell location-guide" data-service-guide={service.slug}>
    <p className="eyebrow">{city ? service.title + ' in ' + city : 'Your pack in detail'}</p>
    {blocks.map(block => <section key={block.title}><h2>{block.title}</h2><ArticleBody markdown={block.body}/></section>)}
    <section><h2>Ready to request a written quote?</h2><p>See current pack rates on the <Link to="/pricing">pricing page</Link>, or compare <Link to="/programmes">3, 5 and 10-session packs</Link>. When your dates are clear, <Link to={city ? buildContactHref({ city, service: service.slug }) : buildContactHref({ service: service.slug })}>request availability</Link> with your location and a two-hour window. The written quote names the instructor, the time, the address and the total before you pay.</p></section>
  </article></section>
}
