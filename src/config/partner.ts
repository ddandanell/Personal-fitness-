export type Founder = {
  name: string
  photo: string
  bio: string
  whatsapp?: string
  role?: string
}

export type CoachCard = {
  firstName: string
  photo: string
  disciplines: string[]
  certification: string
  issuer: string
  year: string
  languages: string[]
  areas: string[]
}

export type PartnerConfig = {
  GROUP_YOGA_MAX_PEOPLE: number | null
  DEMO_POLICY: 'on' | 'off'
  LIABILITY_TEXT: string | null
  FOUNDER: Founder | null
  COACHES: CoachCard[]
  INSTAGRAM_URL: string | null
  GBP_URL: string | null
  COORDINATION_HOURS: string | null
  GA4_ID: string | null
}

export const partner: PartnerConfig = {
  GROUP_YOGA_MAX_PEOPLE: null,
  DEMO_POLICY: 'off',
  LIABILITY_TEXT: null,
  FOUNDER: null,
  COACHES: [],
  INSTAGRAM_URL: 'https://www.instagram.com/personalfitness.id',
  GBP_URL: null,
  COORDINATION_HOURS: '08:00-20:00',
  GA4_ID: 'G-0V93D5LJF4',
}

export const PARTNER_MENU_PDF = '/partners/villa-wellness-menu.pdf'

export function partnerSentence(lang: 'en' | 'id' = 'en') {
  return lang === 'id'
    ? 'Syarat partner singkat dan tertulis.'
    : 'Partner terms are short and in writing.'
}

export const visibleCoaches = partner.COACHES.filter((coach) => coach.photo && coach.certification)
export const founderReady = Boolean(partner.FOUNDER?.name && partner.FOUNDER.photo && partner.FOUNDER.bio)
