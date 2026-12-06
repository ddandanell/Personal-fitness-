import { getArea, getService, type City } from '@/data/catalog'

export const PACK_SERVICES = ['personal-training', 'private-yoga', 'mat-pilates', 'mobility-coaching', 'boxing-fitness', 'guided-meditation', 'bodywork-recovery', 'zumba-dance-fitness']

export const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const
export type PlanVisit = { id: string; service: string; day: string; time: string; participants: number }
export type PlanInput = { city: City; area: string; weeks: number; startDate: string; visits: PlanVisit[] }
export const planServices = [...PACK_SERVICES]
export const defaultVisits: PlanVisit[] = [
  { id: 'yoga', service: 'private-yoga', day: 'Tuesday', time: '08:00', participants: 2 },
  { id: 'training', service: 'personal-training', day: 'Friday', time: '08:00', participants: 1 },
]

export function estimateWellnessPlan(input: PlanInput) {
  const validWeeks = [1, 2, 3, 4].includes(input.weeks)
  const area = getArea(input.area)
  const lines = input.visits.map((visit) => {
    const service = getService(visit.service)
    const valid = planServices.includes(visit.service) && weekDays.some((day) => day === visit.day) && /^([01]\d|2[0-3]):[0-5]\d$/.test(visit.time) && Number.isInteger(visit.participants) && visit.participants >= 1 && visit.participants <= 20
    return { visit, service, valid }
  })
  const totalVisits = input.visits.length * input.weeks
  const collisions = lines.some((line, index) => lines.some((other, otherIndex) => {
    if (otherIndex <= index || other.visit.day !== line.visit.day) return false
    const minutes = (time: string) => Number(time.split(':')[0]) * 60 + Number(time.split(':')[1])
    const a = minutes(line.visit.time), b = minutes(other.visit.time)
    return a < b + (other.service?.durationMin || 60) && b < a + (line.service?.durationMin || 60)
  }))
  const invalid = !validWeeks || !area || area.city !== input.city || !lines.length || lines.some((line) => !line.valid) || collisions
  return { lines, totalVisits, invalid, collisions }
}

export function wellnessPlanMessage(input: PlanInput) {
  const estimate = estimateWellnessPlan(input)
  return [
    'Hello PersonalFitness.id, please help me plan a private wellness schedule.',
    'City: ' + input.city,
    'Area: ' + (getArea(input.area)?.name || 'Please confirm'),
    'Start date: ' + (input.startDate || 'To agree'),
    'Duration: ' + input.weeks + (input.weeks === 1 ? ' week' : ' weeks') + '; ' + estimate.totalVisits + ' requested visits',
    ...input.visits.map((visit) => visit.day + ' at ' + visit.time + ': ' + (getService(visit.service)?.title || visit.service) + ', ' + visit.participants + (visit.participants === 1 ? ' person' : ' people')),
    'Please send a written quote for this schedule.',
    'Travel is included across Canggu, Seminyak, Sanur, Ubud and Uluwatu. Please confirm instructor availability and any agreed external costs. I would like to discuss one paid first visit before committing to a prepaid plan.',
    'Please explain the coordinator-managed wellness brief and how I can choose which non-clinical notes are shared with my coaches.',
    'This is a schedule enquiry, not a confirmed booking or payment authorisation.',
  ].join('\n')
}
