import fs from 'node:fs'
import path from 'node:path'

type HeaderValue = string | string[] | undefined

type CronRequest = {
  method?: string
  headers: Record<string, HeaderValue>
}

type CronResponse = {
  status: (code: number) => CronResponse
  json: (body: unknown) => void
  setHeader: (name: string, value: string) => void
}

type GovernanceFile = {
  routes: { path: string; seo_status: string; redirect_to: string | null }[]
}

type RedirectsFile = {
  redirects: { source: string; destination: string; statusCode: number }[]
}

const ORIGIN = 'https://www.personalfitness.id'

function getHeader(headers: CronRequest['headers'], name: string): string {
  const raw = headers[name] ?? headers[name.toLowerCase()]
  return Array.isArray(raw) ? raw[0] ?? '' : raw ?? ''
}

function isAuthorized(req: CronRequest): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  return getHeader(req.headers, 'authorization') === `Bearer ${secret}`
}

function normalizePath(p: string): string {
  const clean = p.split('#')[0].split('?')[0]
  return clean.length > 1 ? clean.replace(/\/+$/, '') : '/'
}

export default async function handler(req: CronRequest, res: CronResponse) {
  if (req.method && req.method !== 'GET' && req.method !== 'POST' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, POST, HEAD')
    res.status(405).json({ ok: false, error: 'Method not allowed' })
    return
  }
  if (!isAuthorized(req)) {
    res.status(401).json({ ok: false, error: 'Unauthorized' })
    return
  }

  const governance: GovernanceFile = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), 'src/data/seo/seo-governance.json'), 'utf8'),
  )
  const redirectsData: RedirectsFile = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), 'src/data/seo/seo-redirects.json'), 'utf8'),
  )

  const noindexSet = new Set(
    governance.routes.filter((r) => r.seo_status === 'noindex_parked').map((r) => r.path),
  )
  const redirectMap = new Map(redirectsData.redirects.map((r) => [r.source, r.destination]))
  const issues: string[] = []

  // 1. Check live sitemaps purity
  const sitemapUrls: string[] = []
  for (const sm of ['/sitemap-pages.xml', '/sitemap-posts.xml']) {
    const r = await fetch(ORIGIN + sm)
    if (!r.ok) {
      issues.push(`Sitemap ${sm} returned HTTP ${r.status}`)
      continue
    }
    const xml = await r.text()
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
    for (const loc of locs) {
      sitemapUrls.push(loc)
      if (loc.includes('?')) issues.push(`Sitemap query URL leak: ${loc}`)
      const p = normalizePath(new URL(loc).pathname)
      if (noindexSet.has(p)) issues.push(`Sitemap contains noindex_parked path: ${p}`)
      if (redirectMap.has(p)) issues.push(`Sitemap contains redirected path: ${p}`)
    }
  }

  // 2. Spot-check key indexable pages for /contact? and noindex/redirect leaks
  const samplePages = ['/', '/bali', '/jakarta', '/services', '/contact', '/id', '/solutions/property-managers']
  for (const page of samplePages) {
    const r = await fetch(ORIGIN + page)
    if (!r.ok) {
      issues.push(`Key page ${page} returned HTTP ${r.status}`)
      continue
    }
    const html = await r.text()
    if (html.includes('/contact?')) issues.push(`Param trap (/contact?) detected on ${page}`)
    const hrefs = [...html.matchAll(/<a\b[^>]*\bhref=["'](\/[^"']*)["']/gi)].map((m) => normalizePath(m[1]))
    for (const h of hrefs) {
      if (noindexSet.has(h)) issues.push(`Noindex link leak on ${page} -> ${h}`)
      if (redirectMap.has(h)) issues.push(`Redirect link leak on ${page} -> ${h}`)
    }
  }

  // 3. Check critical single-hop 301s and /contact? middleware redirect
  const redirectProbes: [string, string][] = [
    ['/contact?city=Jakarta&area=kemang', `${ORIGIN}/contact#city=Jakarta&area=kemang`],
    ['/resources/what-a-travel-personal-trainer-does', '/travel-personal-trainer'],
    ['/bodywork-recovery', '/mobility-coaching'],
    ['/villa-hotel-partners', '/solutions/property-managers'],
  ]
  for (const [src, expectedLoc] of redirectProbes) {
    const r = await fetch(ORIGIN + src, { redirect: 'manual' })
    const loc = r.headers.get('location') || ''
    if (r.status !== 301 || (loc !== expectedLoc && loc !== ORIGIN + expectedLoc)) {
      issues.push(`Redirect probe failed for ${src}: status=${r.status}, location=${loc}, expected=${expectedLoc}`)
    }
  }

  const report = {
    ok: issues.length === 0,
    checkedAt: new Date().toISOString(),
    sitemapUrlCount: sitemapUrls.length,
    checkedPages: samplePages.length,
    checkedRedirects: redirectProbes.length,
    issueCount: issues.length,
    issues,
  }

  console.log('[seo-health]', JSON.stringify(report))

  if (process.env.SEO_HEALTH_WEBHOOK_URL && issues.length > 0) {
    await fetch(process.env.SEO_HEALTH_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(report),
    }).catch(() => undefined)
  }

  res.status(200).json(report)
}
