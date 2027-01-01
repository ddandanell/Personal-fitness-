export type LeadCoach = {
  name: string
  role: string
  focus?: string
  bio: string
  /** Real photo, 4:5 (800×1000), with a -640.webp variant alongside. */
  photo: string
  photoAlt: string
}

export const leadCoaches: LeadCoach[] = [
  {
    name: 'Indra',
    role: 'Strength & Body Mechanics Coach',
    bio: 'Strength coach with over 5 years of experience and a powerlifting background, focused on body mechanics and technique. Energetic training with a calm, technical eye for form.',
    photo: '/images/team/indra.webp',
    photoAlt: 'Indra, strength and body mechanics coach',
  },
  {
    name: 'Putri',
    role: 'Pilates Coach',
    bio: 'Certified Mat, Reformer and Floating Pilates instructor who combines a deep burn with posture correction and core conditioning. Warm, calm and encouraging in every session.',
    photo: '/images/team/putri.webp',
    photoAlt: 'Putri, Pilates coach, coaching a client outdoors',
  },
  {
    name: 'Viona',
    role: 'Yoga Coach',
    bio: '200-hour Yoga Alliance trained teacher of Hatha, Vinyasa and Gentle Flow yoga. Calm, mindful coaching with precise alignment, breathwork and clear guidance.',
    photo: '/images/team/viona.webp',
    photoAlt: 'Viona, yoga coach, guiding a session',
  },
  {
    name: 'Shein',
    role: 'Yoga & Mat Pilates Coach',
    bio: '250-hour trained yoga teacher and Mat Pilates Level 1 & 2 certified, teaching Vinyasa and Yin yoga alongside mat Pilates. Welcoming, well-structured sessions with supportive modifications.',
    photo: '/images/team/shein.webp',
    photoAlt: 'Shein, yoga and mat Pilates coach',
  },
  {
    name: 'Lidiya',
    role: 'Yoga & Tai Chi Coach',
    bio: 'Yoga and Tai Chi coach with 8 years of teaching experience and 200-hour Yoga Alliance training. Warm, calm yet energetic sessions, well suited to beginners and restorative practice.',
    photo: '/images/team/lidiya-blacktop.webp',
    photoAlt: 'Lidiya, yoga and Tai Chi coach',
  },
  {
    name: 'Hendy',
    role: 'Pilates Coach',
    bio: 'Pilates coach with 4+ years of teaching experience and a background in personal training and martial arts. Mindful, controlled Pilates that builds strength, mobility and posture.',
    photo: '/images/team/hendy-studio.webp',
    photoAlt: 'Hendy, Pilates coach',
  },
]

export const TRAINERS_EYEBROW = 'Vetted instructors'
export const TRAINERS_HEADING = 'A selection of our vetted instructors'
export const TRAINERS_INTRO = 'A selection of the vetted instructors across strength, Pilates, yoga, mobility and Tai Chi.'
export const TRAINERS_POOL_LINE = 'These six profiles are a selection from our wider roster of vetted instructors.'

export const trainerPhotoSrcSet = (photo: string) => photo.replace('.webp', '-640.webp') + ' 640w, ' + photo + ' 800w'
