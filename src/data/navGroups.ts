import { whereIndexable } from './seo/governance'
import { solutionsLinksId } from './navSolutions'

export type NavGroup = {
  heading: string
  links: Array<[string, string]>
}

export const mobileGroupsId: NavGroup[] = [
  {
    heading: 'Pesan',
    links: [
      ['/id/sesi-grup', 'Sesi grup'],
      ['/id/paket-personal', 'Paket personal'],
      ['/id/harga', 'Harga'],
      ['/id/harga#quote-request', 'Minta penawaran'],
    ],
  },
  {
    heading: 'Solusi',
    links: solutionsLinksId.map((item) => [item.to, item.label]),
  },
  {
    heading: 'Layanan',
    links: [
      ['/services', 'Semua layanan'],
      ['/personal-training', 'Latihan kekuatan privat'],
      ['/private-yoga', 'Yoga privat'],
      ['/mat-pilates', 'Mat Pilates'],
      ['/mobility-coaching', 'Mobilitas'],
      ['/zumba-dance-fitness', 'Zumba & dance fitness'],
    ],
  },
  {
    heading: 'Info',
    links: [
      ['/how-it-works', 'Cara kerja'],
      ['/about', 'Tentang kami'],
      ['/faq', 'FAQ'],
      ['/id/solusi/property-manager', 'Pengelola villa & properti'],
    ],
  },
  {
    heading: 'Lokasi',
    links: [
      ['/service-areas', 'Semua lokasi'],
      ['/bali', 'Bali'],
      ['/jakarta', 'Jakarta'],
      ['/jakarta/south-jakarta', 'Jakarta Selatan'],
      ['/jakarta/central-jakarta', 'Jakarta Pusat'],
    ],
  },
]

export const mobileGroups: NavGroup[] = [
  {
    heading: 'Book',
    links: [
      ['/group-sessions', 'Group sessions'],
      ['/programmes', 'Personal packs'],
      ['/pricing', 'Pricing'],
      ['/contact', 'Contact'],
    ],
  },
  {
    heading: 'Solutions',
    links: [
      ['/solutions', 'All Solutions'],
      ['/solutions/corporate', 'Corporate Wellness'],
      ['/solutions/retreats', 'Retreats'],
      ['/solutions/property-managers', 'Property Managers'],
      ['/solutions/travel-agencies', 'Travel Agencies & DMCs'],
      ['/solutions/remote-indonesia', 'Remote Indonesia'],
    ],
  },
  {
    heading: 'Sessions',
    links: [
      ['/services', 'All Services'],
      ['/personal-training', 'Private Strength Training'],
      ['/private-yoga', 'Private Yoga'],
      ['/mat-pilates', 'Mat Pilates'],
      ['/mobility-coaching', 'Mobility Coaching'],
      ['/zumba-dance-fitness', 'Zumba & Dance Fitness'],
    ],
  },
  {
    heading: 'Plan & Info',
    links: [
      ['/how-it-works', 'How It Works'],
      ['/about', 'About'],
      ['/resources', 'Guides'],
      ['/faq', 'FAQ'],
    ],
  },
  {
    heading: 'Locations',
    links: [
      ['/service-areas', 'All Locations'],
      ['/bali', 'Bali'],
      ['/jakarta', 'Jakarta'],
      ['/jakarta/south-jakarta', 'South Jakarta'],
      ['/jakarta/central-jakarta', 'Central Jakarta'],
      ['/jakarta/kemang', 'Kemang'],
      ['/jakarta/menteng', 'Menteng'],
    ],
  },
]

export function navGroupsFor(isId: boolean) {
  return (isId ? mobileGroupsId : mobileGroups)
    .map((group) => ({ ...group, links: whereIndexable(group.links, ([to]) => to) }))
    .filter((group) => group.links.length > 0)
}

export function groupIsActive(group: NavGroup, pathname: string) {
  return group.links.some(([to]) => {
    const path = to.split('#')[0]
    return pathname === path || pathname.startsWith(path + '/')
  })
}
