import { COMPANY_EMAIL, SITE_ORIGIN } from '@/data/company'
import { founderReady, partner } from '@/config/partner'
import { CITY_SERVICE_RELEASED, publicServices, sessionPhoto } from '@/data/publicOffer'
import { pageImage } from '@/components/EditorialPhoto'
import { PRICING, TIER_IDS, PACK_SIZES, packTotal } from '@/data/pricing'
import { type Service } from '@/data/catalog'

const BUSINESS_ID = SITE_ORIGIN + '/#business'
const WEBSITE_ID = SITE_ORIGIN + '/#website'
const LOGO = SITE_ORIGIN + '/brand/personalfitness-logo.png'
const HERO = SITE_ORIGIN + '/images/editorial/home.webp'

function cityServicePath(service: Service, city: 'Bali' | 'Jakarta') {
  return CITY_SERVICE_RELEASED.includes(service.slug as typeof CITY_SERVICE_RELEASED[number])
    ? '/' + city.toLowerCase() + '/' + service.slug
    : '/' + service.slug
}

export function faqJsonLd(pairs: Array<readonly string[]>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: pairs.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }
}

export function howToJsonLd(name: string, description: string, steps: Array<{ name: string; text: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    url: SITE_ORIGIN + '/how-it-works',
    image: HERO,
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text,
      url: SITE_ORIGIN + '/how-it-works#step-' + String(index + 1).padStart(2, '0'),
    })),
  }
}

export function collectionJsonLd(name: string, path: string, description: string, items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url: SITE_ORIGIN + path,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': BUSINESS_ID },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: SITE_ORIGIN + item.url,
      })),
    },
  }
}

export function contactPageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Check availability on WhatsApp',
    url: SITE_ORIGIN + '/contact',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': BUSINESS_ID },
    mainEntity: { '@id': BUSINESS_ID },
  }
}

export function cityHubJsonLd(city: 'Bali' | 'Jakarta', title: string, description: string) {
  const path = '/' + city.toLowerCase()
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: title,
    description,
    url: SITE_ORIGIN + path,
    image: SITE_ORIGIN + (pageImage(path)?.src || '/images/editorial/home.webp'),
    serviceType: 'Private fitness at home',
    provider: { '@id': BUSINESS_ID, '@type': 'Organization', name: 'PersonalFitness.id', url: SITE_ORIGIN },
    areaServed: { '@type': 'AdministrativeArea', name: city },
  }
}

export function siteGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': BUSINESS_ID,
        name: 'PersonalFitness.id',
        url: SITE_ORIGIN,
        logo: LOGO,
        image: {
          '@type': 'ImageObject',
          url: HERO,
          width: 1100,
          height: 619,
        },
        telephone: '+628113803488',
        email: COMPANY_EMAIL,
        ...(([partner.INSTAGRAM_URL, partner.GBP_URL].filter((value): value is string => Boolean(value))).length
          ? { sameAs: [partner.INSTAGRAM_URL, partner.GBP_URL].filter((value): value is string => Boolean(value)) }
          : {}),
        ...(founderReady && partner.FOUNDER ? { founder: { '@type': 'Person', name: partner.FOUNDER.name } } : {}),
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'customer service',
            telephone: '+628113803488',
            email: COMPANY_EMAIL,
            availableLanguage: ['English', 'Indonesian'],
            areaServed: 'ID',
            ...(partner.COORDINATION_HOURS ? { hoursAvailable: {
              '@type': 'OpeningHoursSpecification',
              opens: partner.COORDINATION_HOURS.split('-')[0] + ':00+08:00',
              closes: partner.COORDINATION_HOURS.split('-')[1] + ':00+08:00',
            } } : {}),
          },
        ],
        areaServed: ['Canggu', 'Seminyak', 'Ubud', 'Sanur', 'South Jakarta', 'Central Jakarta'].map((name) => ({
          '@type': 'AdministrativeArea',
          name,
        })),
        knowsAbout: publicServices.map((item) => item.title),
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE_ORIGIN,
        name: 'PersonalFitness.id',
        inLanguage: ['en-ID', 'id-ID'],
        publisher: { '@id': BUSINESS_ID },
      },
    ],
  }
}

export function serviceJsonLd(service: Service, title?: string, description?: string) {
  const image = SITE_ORIGIN + sessionPhoto(service.slug, service.image)
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: title || service.title,
    description: description || service.description,
    url: SITE_ORIGIN + '/' + service.slug,
    image,
    serviceType: service.title,
    provider: { '@id': BUSINESS_ID, '@type': 'Organization', name: 'PersonalFitness.id', url: SITE_ORIGIN },
    areaServed: service.cities.map((city) => ({ '@type': 'AdministrativeArea', name: city })),
  }
}

export function cityServiceJsonLd(service: Service, city: 'Bali' | 'Jakarta', title?: string, description?: string) {
  const path = cityServicePath(service, city)
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: title || service.title + ' in ' + city,
    description: description || service.short,
    url: SITE_ORIGIN + path,
    image: SITE_ORIGIN + (pageImage(path)?.src || sessionPhoto(service.slug, service.image)),
    serviceType: service.title,
    provider: { '@id': BUSINESS_ID, '@type': 'Organization', name: 'PersonalFitness.id', url: SITE_ORIGIN },
    areaServed: [{ '@type': 'AdministrativeArea', name: city }],
  }
}

export function packServiceJsonLd() {
  return {
    '@context': 'https://schema.org', '@type': 'Service',
    '@id': SITE_ORIGIN + '/programmes#service', url: SITE_ORIGIN + '/programmes',
    name: 'Personal training packs in Bali and Jakarta',
    serviceType: 'Private coaching in packs of ' + PACK_SIZES.join(', ') + ' sessions',
    provider: { '@id': BUSINESS_ID }, areaServed: ['Bali', 'Jakarta'],
  }
}

// Both catalogues use the same amounts as the visible tables. Pack prices are full solo totals.
export function priceCatalogJsonLd(lang: 'en' | 'id') {
  const id = lang === 'id'
  const url = SITE_ORIGIN + (id ? '/id/harga' : '/pricing')
  const offer = (key: string, name: string, price: number, path: string) => ({
    '@type': 'Offer', '@id': url + '#' + key, name, url, priceCurrency: PRICING.currency, price,
    itemOffered: { '@type': 'Service', name, provider: { '@id': BUSINESS_ID }, url: SITE_ORIGIN + path },
  })
  const packs = TIER_IDS.flatMap(tier => PACK_SIZES.map(size => {
    const data = PRICING.tiers[tier]
    const name = id ? data.labelId + ' · ' + size + ' sesi untuk satu orang' : data.label + ' · ' + size + ' sessions for one person'
    return offer('tier-' + tier + '-' + size, name, packTotal(tier, size), id ? '/id/paket-personal' : '/programmes')
  }))
  const groups = PRICING.groupSession.tiers.map((band, index) => {
    const minutes = PRICING.groupSession.durationMin
    const name = id ? 'Sesi grup ' + minutes + ' menit untuk ' + band.labelId : minutes + '-minute group session for ' + band.label
    return offer('group-' + (index + 1), name, band.price, id ? '/id/sesi-grup' : '/group-sessions')
  })
  return {
    '@context': 'https://schema.org', '@type': 'OfferCatalog', '@id': url + '#catalog', url,
    name: id ? 'Harga paket latihan personal dan sesi grup' : 'Private packs and group rates',
    itemListElement: [...packs, ...groups],
  }
}
