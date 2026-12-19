import { whereIndexable } from '@/data/seo/governance'
import { trackChoice, trackWhatsApp } from '@/lib/analytics'
import { waPack } from '@/data/whatsapp'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { type ReactNode } from 'react'
import { areaPockets, areas, programmes, quoteAreas, type City } from '@/data/catalog'
import { professionals, type Professional } from '@/data/professionals'
import { Eyebrow } from './Primitives'
import { pageImage, responsiveSource } from './EditorialPhoto'

export function CtaBand({
  eyebrow = 'Next step',
  title,
  copy,
  to = '/contact',
  label = 'Check availability',
  dark = false,
}: {
  eyebrow?: string
  title: string
  copy: string
  to?: string
  label?: string
  dark?: boolean
}) {
  return (
    <section className={`section-compact ${dark ? 'section-dark' : ''}`}>
      <div className="shell next-step-panel">
        <div>
          <Eyebrow light={dark}>{eyebrow}</Eyebrow>
          <h2>{title}</h2>
          <p>{copy}</p>
        </div>
        <Link to={to} className={dark ? 'button button-light' : 'button button-primary'}>
          {label}
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  )
}

export function ProfessionalCard({ person }: { person: Professional }) {
  return (
    <Link to={`/professionals/${person.slug}`} className="pro-card">
      <div className="pro-card-photo"><img src={person.image} alt={person.imageAlt} loading="lazy" width="1200" height="800" /></div>
      <div>
        <p className="pro-role">{person.role}</p>
        <h3>{person.name}</h3>
        <p>{person.focus}</p>
        <p className="pro-meta">{person.cities.join(' · ')}</p>
        <span className="text-link">View profile<ArrowUpRight size={15} /></span>
      </div>
    </Link>
  )
}

export function ProfessionalGrid({ people = professionals, limit }: { people?: Professional[]; limit?: number }) {
  const list = limit ? people.slice(0, limit) : people
  return (
    <div className="pro-grid">
      {list.map((person) => <ProfessionalCard person={person} key={person.slug} />)}
    </div>
  )
}

function travelLabel(area: (typeof areas)[number]) {
  return area.travelQuote ? 'Confirmed after a timing check' : 'Travel included'
}

export function AreaCard({ area }: { area: (typeof areas)[number] }) {
  const cityPath = area.city === 'Bali' ? 'bali' : 'jakarta'
  return (
    <Link to={`/${cityPath}/${area.slug}`} className="area-card">
      <img className="location-card-photo" src={pageImage(`/${cityPath}/${area.slug}`)?.src} srcSet={responsiveSource(pageImage(`/${cityPath}/${area.slug}`)?.src || '')} sizes="(max-width: 700px) 88vw, 30vw" alt={pageImage(`/${cityPath}/${area.slug}`)?.alt || 'Private fitness session'} width="1440" height="960" loading="lazy" decoding="async" />
      <p className="eyebrow">{area.cluster}</p>
      <h3>{area.name}</h3>
      <p>{travelLabel(area)}</p>
    </Link>
  )
}

export function LocationClusters({ city }: { city: City }) {
  const pathFor = (area: (typeof areas)[number]) => '/' + city.toLowerCase() + '/' + area.slug
  const hubs = whereIndexable(quoteAreas(city), pathFor)
  return (
    <div className="location-clusters">
      {hubs.map((hub) => {
        const pockets = whereIndexable(areaPockets(hub.slug), pathFor)
        return (
          <div className="location-cluster" key={hub.slug}>
            {pockets.length > 0 && <p className="eyebrow">{hub.name}</p>}
            <div className="area-grid">
              <AreaCard area={hub} />
              {pockets.map((pocket) => <AreaCard area={pocket} key={pocket.slug} />)}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function AreaGrid({ city }: { city?: City }) {
  if (city) return <LocationClusters city={city} />
  return (
    <div className="area-grid">
      {areas.filter((item) => !item.parent).map((area) => <AreaCard area={area} key={area.slug} />)}
    </div>
  )
}

export function ProgrammeGrid() {
  return (
    <div className="programme-grid">
      {programmes.map((item) => (
        <article className="programme-card" key={item.slug}>
          <p className="eyebrow">{item.sessions} {item.sessions === 1 ? 'session' : 'sessions'}</p>
          <h3>{item.title}</h3>
          <p>{item.blurb}</p>
          <ul className="check-mini">{item.includes.map((line) => <li key={line}>{line}</li>)}</ul>
          <Link onClick={() => trackChoice('pack', item.sessions)} to={'/contact#programme=' + item.slug} className="text-link">Quote this pack<ArrowUpRight size={15} /></Link>
          <a onClick={() => trackWhatsApp('programme_grid', { pack_size: String(item.sessions) })} href={waPack({ size: item.sessions as 3 | 5 | 10 })} target="_blank" rel="noopener noreferrer" className="text-link booking-wa">Ask on WhatsApp</a>
        </article>
      ))}
    </div>
  )
}

export function Prose({ children }: { children: ReactNode }) {
  return <div className="privacy-prose">{children}</div>
}
