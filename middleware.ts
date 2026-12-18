import redirectsData from './src/data/seo/seo-redirects.json'
import governanceData from './src/data/seo/seo-governance.json'

const CANONICAL_ORIGIN = 'https://www.personalfitness.id'
const CONTACT_PARAM_ORDER = ['city', 'area', 'service', 'programme', 'participants'] as const

const redirectMap = new Map<string, { destination: string; statusCode: number }>()
for (const entry of redirectsData.redirects) {
  const src = entry.source.length > 1 ? entry.source.replace(/\/+$/, '') : entry.source
  redirectMap.set(src, { destination: entry.destination, statusCode: entry.statusCode })
}

const retired410Set = new Set<string>(
  governanceData.routes
    .filter((r) => r.seo_status === 'retired_410')
    .map((r) => (r.path.length > 1 ? r.path.replace(/\/+$/, '') : r.path)),
)

export const config = {
  matcher: [
    '/((?!assets/|images/|partners/|icons/|api/|favicon|robots\\.txt|sitemap|build-info\\.json|manifest|sw\\.js|workbox|404|410).*)',
  ],
}

export default function middleware(request: Request): Response {
  const url = new URL(request.url)
  const cleanPath = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : '/'

  // 1. Intercept GET /contact?... with pre-fill params -> single-hop 301 to /contact#...
  if (request.method === 'GET' && cleanPath === '/contact' && url.search) {
    const hasPrefillParam = CONTACT_PARAM_ORDER.some((key) => url.searchParams.has(key))
    if (hasPrefillParam) {
      const ordered = new URLSearchParams()
      for (const key of CONTACT_PARAM_ORDER) {
        const val = url.searchParams.get(key)
        if (val) ordered.set(key, val)
      }
      const hash = ordered.toString()
      const target = hash ? `${CANONICAL_ORIGIN}/contact#${hash}` : `${CANONICAL_ORIGIN}/contact`
      return Response.redirect(target, 301)
    }
  }

  // 2. Enforce flattened single-hop 301/308 redirects from canonical ledger
  const redir = redirectMap.get(cleanPath)
  if (redir) {
    const dest = redir.destination.startsWith('http')
      ? redir.destination
      : `${CANONICAL_ORIGIN}${redir.destination}`
    return Response.redirect(dest, redir.statusCode === 308 ? 308 : 301)
  }

  // 3. Enforce 410 Gone for retired_410 paths
  if (retired410Set.has(cleanPath)) {
    return new Response('410 Gone', {
      status: 410,
      headers: {
        'content-type': 'text/plain; charset=utf-8',
        'x-robots-tag': 'noindex, nofollow',
      },
    })
  }

  // 4. Pass all other requests through untouched
  return new Response(null, {
    headers: { 'x-middleware-next': '1' },
  })
}
