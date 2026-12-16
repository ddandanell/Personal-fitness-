import { whatsappDraftUrl } from '@/lib/whatsapp'

/**
 * Section WhatsApp templates (owner brief 2026-12-16). Opening words stay exactly as written.
 * Bracket placeholders are filled only when the page knows the value.
 */
export type WaLang = 'en' | 'id'

type PackOpts = { size?: 3 | 5 | 10; service?: string; area?: string }

export function packMessage({ size, service, area }: PackOpts = {}, lang: WaLang = 'en') {
  if (lang === 'id') return 'Halo, saya tertarik dengan paket ' + (size ? String(size) : '[3/5/10]') + ' sesi untuk ' + (service || '[layanan]') + ' di ' + (area || '[area]') + '.'
  return "Hi, I'm interested in a " + (size ? String(size) : '[3/5/10]') + '-session pack for ' + (service || '[service]') + ' in ' + (area || '[area]') + '.'
}

export function groupMessage({ people, area, date }: { people?: string; area?: string; date?: string } = {}, lang: WaLang = 'en') {
  if (lang === 'id') return 'Halo, saya ingin sesi grup untuk ' + (people || '[jumlah]') + ' orang di ' + (area || '[area]') + ' pada ' + (date || '[tanggal]') + '.'
  return "Hi, I'd like a group session for " + (people || '[number]') + ' people in ' + (area || '[area]') + ' on ' + (date || '[date]') + '.'
}

export function corporateMessage(city?: 'Bali' | 'Jakarta', lang: WaLang = 'en') {
  if (lang === 'id') return 'Halo, kami tertarik dengan sesi tim rutin untuk perusahaan kami di ' + (city || '[Bali/Jakarta]') + '.'
  return "Hi, we're interested in regular team sessions for our company in " + (city || '[Bali/Jakarta]') + '.'
}

export function propertyManagerMessage(lang: WaLang = 'en') {
  return lang === 'id' ? 'Halo, saya mengelola villa/properti dan tertarik untuk bekerja sama.' : "Hi, I manage villas/properties and I'm interested in partnering."
}

export function retreatMessage(lang: WaLang = 'en') {
  return lang === 'id' ? 'Halo, kami sedang merencanakan retreat/menginap dan membutuhkan pelatih untuk [tanggal/lokasi].' : "Hi, we're planning a retreat/stay and need a trainer for [dates/location]."
}

export function generalMessage(lang: WaLang = 'en') {
  return lang === 'id' ? 'Halo, saya ingin penawaran untuk paket sesi atau sesi grup.' : "Hi, I'd like a quote for a session pack or group session."
}

export const waPack = (opts: PackOpts = {}, lang: WaLang = 'en') => whatsappDraftUrl(packMessage(opts, lang))
export const waGroup = (opts: { people?: string; area?: string; date?: string } = {}, lang: WaLang = 'en') => whatsappDraftUrl(groupMessage(opts, lang))
export const waCorporate = (city?: 'Bali' | 'Jakarta', lang: WaLang = 'en') => whatsappDraftUrl(corporateMessage(city, lang))
export const waPropertyManager = (lang: WaLang = 'en') => whatsappDraftUrl(propertyManagerMessage(lang))
export const waRetreat = (lang: WaLang = 'en') => whatsappDraftUrl(retreatMessage(lang))
export const waGeneral = (lang: WaLang = 'en') => whatsappDraftUrl(generalMessage(lang))
