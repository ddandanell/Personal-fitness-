const CANONICAL_ORIGIN = 'https://www.personalfitness.id'
const CONTACT_PARAM_ORDER = ['city', 'area', 'service', 'programme', 'participants'] as const

export const config = {
  matcher: ['/contact', '/contact/'],
}

export default function middleware(request: Request): Response {
  const url = new URL(request.url)

  if ((request.method === 'GET' || request.method === 'HEAD') && url.search) {
    const hasPrefillParam = CONTACT_PARAM_ORDER.some((key) => url.searchParams.has(key))
    if (hasPrefillParam) {
      const ordered = new URLSearchParams()
      for (const key of CONTACT_PARAM_ORDER) {
        const val = url.searchParams.get(key)
        if (val) ordered.set(key, val)
      }
      const hash = ordered.toString()
      const target = hash ? `${CANONICAL_ORIGIN}/contact#${hash}` : `${CANONICAL_ORIGIN}/contact`
      return new Response(null, {
        status: 301,
        headers: {
          Location: target,
          'Cache-Control': 'public, max-age=3600',
        },
      })
    }
  }

  return new Response(null, {
    headers: { 'x-middleware-next': '1' },
  })
}
