export const CONTACT_PARAM_ORDER = ['city', 'area', 'service', 'programme', 'participants'] as const

export type ContactParams = Partial<Record<(typeof CONTACT_PARAM_ORDER)[number], string>> & {
  section?: 'main-content' | 'private-enquiry' | 'b2b-enquiries'
}

/**
 * Deterministic, query-free /contact#... URL builder.
 * Refuses to emit '?' query parameters to permanently prevent crawl traps.
 */
export function buildContactHref(params: ContactParams = {}): string {
  if (params.section) {
    return `/contact#${params.section}`
  }
  const ordered = new URLSearchParams()
  for (const key of CONTACT_PARAM_ORDER) {
    const val = params[key]?.trim()
    if (val) ordered.set(key, val)
  }
  const hash = ordered.toString()
  return hash ? `/contact#${hash}` : '/contact'
}
