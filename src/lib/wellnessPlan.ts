import { getArea, getService, type City } from '@/data/catalog'
import { packMessage } from '@/data/whatsapp'
import type { PackSize } from '@/data/pricing'

export const PACK_SERVICES = ['personal-training', 'private-yoga', 'mat-pilates', 'mobility-coaching', 'boxing-fitness', 'guided-meditation', 'zumba-dance-fitness']

export const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const
export type PlanVisit = { id: string; service: string; day: string; time: string; participants: number }
export type PlanInput = { city: City; area: string; packSize: PackSize; startDate: string; visits: PlanVisit[] }
export const PLAN_PACK_SIZES: PackSize[] = [3, 5, 10]
export const planServices = [...PACK_SERVICES]
export const defaultVisits: PlanVisit[] = [
  { id: 'yoga', service: 'private-yoga', day: 'Tuesday', time: '08:00', participants: 2 },
  { id: 'training', service: 'personal-training', day: 'Friday', time: '08:00', participants: 1 },
]

export function estimateWellnessPlan(input: PlanInput) {
  const validPack = PLAN_PACK_SIZES.includes(input.packSize)
  const area = getArea(input.area)
  const lines = input.visits.map((visit) => {
    const service = getService(visit.service)
    const valid = planServices.includes(visit.service) && weekDays.some((day) => day === visit.day) && /^([01]\d|2[0-3]):[0-5]\d$/.test(visit.time) && Number.isInteger(visit.participants) && visit.participants >= 1 && visit.participants <= (visit.service === 'boxing-fitness' ? 1 : 2)
    return { visit, service, valid }
  })
  const weeklySessions = input.visits.length
  const spreadWeeks = weeklySessions ? Math.ceil(input.packSize / weeklySessions) : 0
  const disciplines = [...new Set(input.visits.map((visit) => visit.service))]
  const mixed = disciplines.length > 1
  const collisions = lines.some((line, index) => lines.some((other, otherIndex) => {
    if (otherIndex <= index || other.visit.day !== line.visit.day) return false
    const minutes = (time: string) => Number(time.split(':')[0]) * 60 + Number(time.split(':')[1])
    const a = minutes(line.visit.time), b = minutes(other.visit.time)
    return a < b + (other.service?.durationMin || 60) && b < a + (line.service?.durationMin || 60)
  }))
  const invalid = !validPack || !area || area.city !== input.city || !lines.length || lines.some((line) => !line.valid) || collisions
  return { lines, weeklySessions, spreadWeeks, disciplines, mixed, invalid, collisions }
}

export function wellnessPlanMessage(input: PlanInput) {
  const estimate = estimateWellnessPlan(input)
  const areaName = getArea(input.area)?.name || input.city
  const serviceNames = estimate.disciplines.map((slug) => getService(slug)?.title || slug)
  const rhythm = estimate.weeklySessions + (estimate.weeklySessions === 1 ? ' session' : ' sessions') + ' a week'
  return [
    packMessage({ size: input.packSize, service: serviceNames.join(' + ') || undefined, area: areaName }),
    '',
    'Pack: ' + input.packSize + ' sessions',
    'Weekly rhythm: ' + rhythm + ' (about ' + estimate.spreadWeeks + (estimate.spreadWeeks === 1 ? ' week' : ' weeks') + ')',
    estimate.mixed ? 'Disciplines: ' + serviceNames.join(', ') + ' (mixing disciplines in one pack, on request)' : '',
    'City: ' + input.city,
    'Area: ' + (getArea(input.area)?.name || 'Please confirm'),
    'Start date: ' + (input.startDate || 'To agree'),
    'Preferred weekly sessions:',
    ...input.visits.map((visit) => '- ' + visit.day + ' at ' + visit.time + ': ' + (getService(visit.service)?.title || visit.service) + ', ' + visit.participants + (visit.participants === 1 ? ' person' : ' people')),
    'Please send a written quote for this ' + input.packSize + '-session pack.',
    'This is a schedule enquiry, not a confirmed booking or payment authorisation.',
  ].filter((line, index, list) => line !== '' || list[index - 1] !== '').join('\n')
}
