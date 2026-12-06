export type LeadCoach = {
  name: string
  role: string
  focus?: string
  bio: string
  /** Drop a real photo here once shot, e.g. '/images/team/viona.webp' (4:5). Until then the card shows the coach's initial. */
  photo?: string
  photoAlt?: string
}

export const leadCoaches: LeadCoach[] = [
  {
    name: 'Viona',
    role: 'Lead Yoga Coach',
    bio: 'Viona teaches Hatha, Vinyasa and Gentle Flow with a calm, meditative approach built on precise alignment and steady breath work. She completed her 200-hour Yoga Alliance teacher training at Bali Yoga Hub in Ubud and teaches in studios, at resorts and at private events. Sessions in English.',
  },
  {
    name: 'Putri',
    role: 'Lead Pilates Coach',
    bio: 'Putri brings warm, positive energy to dynamic full-body and core-focused mat Pilates. She has taught at Pilates studios across Bali, from Canggu to Renon, and trained in posture-based Pilates with Vor Academy. Sessions in English.',
  },
  {
    name: 'Indra',
    role: 'Lead Strength Coach',
    bio: 'Indra has coached strength and athletic training in Bali since 2022, working with more than 100 clients. A former boxing, karate and basketball athlete, he builds body mechanics into every session, pairing energetic training with a calm, technical eye for form. Sessions in Indonesian and English.',
  },
]

export const TRAINERS_HEADING = 'Meet your lead coaches'
export const TRAINERS_INTRO = 'Lead coaches for Pilates, yoga and private strength training.'
export const TRAINERS_POOL_LINE = 'Behind our lead coaches is a wider pool of instructors in each discipline.'
