import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const distDir = path.join(root, 'dist')

const governance = JSON.parse(fs.readFileSync(path.join(root, 'src/data/seo/seo-governance.json'), 'utf8'))
const redirectsData = JSON.parse(fs.readFileSync(path.join(root, 'src/data/seo/seo-redirects.json'), 'utf8'))
const baseline = JSON.parse(fs.readFileSync(path.join(root, 'src/data/seo/seo-baseline.json'), 'utf8'))
const vercel = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'))

const ORIGIN = 'https://www.personalfitness.id'

function normalizePath(p) {
  const base = (p || '/').split('#')[0].split('?')[0]
  return base.length > 1 ? base.replace(/\/+$/, '') : '/'
}

const indexableExpected = new Set(
  governance.routes.filter((r) => r.seo_status === 'indexable').map((r) => normalizePath(r.path)),
)
const noindexParked = new Set(
  governance.routes
    .filter((r) => r.seo_status === 'noindex_parked' || r.seo_status === 'draft' || r.seo_status === 'queued')
    .map((r) => normalizePath(r.path)),
)
const redirectedSet = new Set(
  governance.routes.filter((r) => r.seo_status === 'redirected').map((r) => normalizePath(r.path)),
)
const retired410Set = new Set(
  governance.routes.filter((r) => r.seo_status === 'retired_410').map((r) => normalizePath(r.path)),
)

const errors = []

// Walk dist/ HTML files
const routeToHtml = new Map()
function walkDist(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name)
    if (ent.isDirectory()) walkDist(full)
    else if (ent.name === 'index.html' || ent.name.endsWith('.html')) {
      const rel = path.relative(distDir, full).replace(/\\/g, '/')
      let route = '/'
      if (rel === 'index.html') route = '/'
      else if (rel.endsWith('/index.html')) route = '/' + rel.slice(0, -'/index.html'.length)
      else route = '/' + rel.replace(/\.html$/, '')
      routeToHtml.set(route, fs.readFileSync(full, 'utf8'))
    }
  }
}
walkDist(distDir)

let paramTrapCount = 0
let noindexOrRedirectLeakCount = 0
let h1CanonicalErrors = 0
let breadcrumbErrors = 0
const adjacency = new Map()
const hreflangMap = new Map()

// Check every expected indexable route
for (const route of indexableExpected) {
  const html = routeToHtml.get(route)
  if (!html) {
    h1CanonicalErrors++
    errors.push(`[Rule 3] Missing prerendered HTML for indexable route: ${route}`)
    continue
  }

  // Must NOT be noindex
  if (/<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i.test(html)) {
    h1CanonicalErrors++
    errors.push(`[Rule 3] Indexable route ${route} rendered noindex robots tag`)
  }

  // Rule 3: Exact 1 <h1>
  const h1Matches = [...html.matchAll(/<h1\b[^>]*>/gi)]
  if (h1Matches.length !== 1) {
    h1CanonicalErrors++
    errors.push(`[Rule 3] Route ${route} has ${h1Matches.length} <h1> tags (expected 1)`)
  }

  // Rule 3: Exact self-referencing canonical
  const canonMatch =
    html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i) ||
    html.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["']/i)
  const expectedCanon = route === '/' ? ORIGIN + '/' : ORIGIN + route
  if (!canonMatch || canonMatch[1] !== expectedCanon) {
    h1CanonicalErrors++
    errors.push(`[Rule 3] Route ${route} canonical mismatch: got=${canonMatch?.[1] || 'none'}, expected=${expectedCanon}`)
  }

  // Extract <a> hrefs
  const linksSet = new Set()
  const hrefMatches = [...html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi)]
  for (const m of hrefMatches) {
    const href = m[1]
    // Rule 1: Param Trap
    if (href.includes('/contact?')) {
      paramTrapCount++
      errors.push(`[Rule 1] Param trap '/contact?' found on ${route}: ${href}`)
    }
    if (href.startsWith('/') && !href.startsWith('//')) {
      const target = normalizePath(href)
      linksSet.add(target)
      // Rule 2: Noindex / Redirect / 410 Link Leak
      if (noindexParked.has(target)) {
        noindexOrRedirectLeakCount++
        errors.push(`[Rule 2] Noindex link leak on ${route} -> ${href}`)
      }
      if (redirectedSet.has(target)) {
        noindexOrRedirectLeakCount++
        errors.push(`[Rule 2] Redirected link leak on ${route} -> ${href}`)
      }
      if (retired410Set.has(target)) {
        noindexOrRedirectLeakCount++
        errors.push(`[Rule 2] Retired 410 link leak on ${route} -> ${href}`)
      }
    }
  }
  adjacency.set(route, linksSet)

  // Extract hreflang alternates
  const hl = new Map()
  const altMatches = [...html.matchAll(/<link\b[^>]*rel=["']alternate["'][^>]*>/gi)]
  for (const m of altMatches) {
    const tag = m[0]
    const lang = (tag.match(/hreflang=["']([^"']+)["']/i) || [])[1]
    const href = (tag.match(/href=["']([^"']+)["']/i) || [])[1]
    if (!lang || !href) continue
    const targetPath = normalizePath(new URL(href).pathname)
    hl.set(lang, targetPath)
    if (noindexParked.has(targetPath) || redirectedSet.has(targetPath) || retired410Set.has(targetPath)) {
      noindexOrRedirectLeakCount++
      errors.push(`[Rule 2] Hreflang leak on ${route} (${lang}) -> ${targetPath}`)
    }
  }
  hreflangMap.set(route, hl)

  // Rule 4: Hierarchy & Breadcrumbs on child routes
  const childPrefixes = ['/jakarta/', '/bali/', '/solutions/', '/id/solusi/', '/resources/']
  const matchedPrefix = childPrefixes.find((p) => route.startsWith(p))
  if (matchedPrefix) {
    const parentHub = matchedPrefix.slice(0, -1)
    const hasParentLink = linksSet.has(parentHub)
    const hasBreadcrumbNav =
      /aria-label=["'][^"']*breadcrumb/i.test(html) || /class=["'][^"']*breadcrumb/i.test(html)
    const hasBreadcrumbLd = /"BreadcrumbList"/.test(html)
    if (!hasParentLink || !hasBreadcrumbNav || !hasBreadcrumbLd) {
      breadcrumbErrors++
      errors.push(
        `[Rule 4] Breadcrumb violation on ${route}: parentLink(${parentHub})=${hasParentLink}, nav=${hasBreadcrumbNav}, jsonLd=${hasBreadcrumbLd}`,
      )
    }
  }
}

// Verify noindex_parked routes have noindex meta and 0 hreflang tags
for (const route of noindexParked) {
  const html = routeToHtml.get(route)
  if (!html) continue
  if (!/<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i.test(html)) {
    errors.push(`[Rule 2] noindex_parked route ${route} is missing noindex robots meta tag`)
  }
  if (/<link\b[^>]*rel=["']alternate["'][^>]*hreflang=/i.test(html)) {
    noindexOrRedirectLeakCount++
    errors.push(`[Rule 2] noindex_parked route ${route} emitted hreflang tag(s)`)
  }
}

// Rule 4: BFS Crawl Depth <= 2 for core hubs
const depth = new Map([['/', 0]])
const queue = ['/']
while (queue.length > 0) {
  const cur = queue.shift()
  const d = depth.get(cur)
  for (const nxt of adjacency.get(cur) || []) {
    if (!depth.has(nxt) && adjacency.has(nxt)) {
      depth.set(nxt, d + 1)
      queue.push(nxt)
    }
  }
}
const CORE_HUBS = [
  '/jakarta',
  '/bali',
  '/services',
  '/programmes',
  '/service-areas',
  '/solutions',
  '/team',
  '/contact',
  '/bali/canggu',
  '/bali/seminyak',
  '/bali/ubud',
  '/bali/sanur',
]
let maxCoreDepth = 0
for (const hub of CORE_HUBS) {
  const d = depth.get(hub)
  if (d === undefined || d > 2) {
    errors.push(`[Rule 4] Core hub ${hub} crawl depth is ${d ?? 'unreachable'} (must be <= 2)`)
  } else if (d > maxCoreDepth) {
    maxCoreDepth = d
  }
}

// Rule 5: Reciprocal Hreflang
let hreflangErrors = 0
for (const [route, hl] of hreflangMap.entries()) {
  for (const [lang, target] of hl.entries()) {
    if (lang === 'x-default') continue
    if (!indexableExpected.has(target)) {
      hreflangErrors++
      errors.push(`[Rule 5] Hreflang on ${route} (${lang}) targets non-indexable route ${target}`)
      continue
    }
    const targetHl = hreflangMap.get(target)
    if (!targetHl || ![...targetHl.values()].includes(route)) {
      hreflangErrors++
      errors.push(`[Rule 5] Non-reciprocal hreflang: ${route} -> ${target} (${lang})`)
    }
  }
}

// Rule 6: Sitemap Purity
function parseSitemapUrls(filename) {
  const xml = fs.readFileSync(path.join(distDir, filename), 'utf8')
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
}
const sitemapUrls = [...parseSitemapUrls('sitemap-pages.xml'), ...parseSitemapUrls('sitemap-posts.xml')]
const sitemapPaths = new Set()
for (const u of sitemapUrls) {
  if (u.includes('?')) {
    errors.push(`[Rule 6] Query parameter URL in sitemap: ${u}`)
  }
  const p = normalizePath(new URL(u).pathname)
  sitemapPaths.add(p)
  if (noindexParked.has(p)) errors.push(`[Rule 6] noindex_parked route in sitemap: ${p}`)
  if (redirectedSet.has(p)) errors.push(`[Rule 6] redirected route in sitemap: ${p}`)
  if (retired410Set.has(p)) errors.push(`[Rule 6] retired_410 route in sitemap: ${p}`)
  if (!indexableExpected.has(p)) errors.push(`[Rule 6] Non-indexable route in sitemap: ${p}`)
}
for (const p of indexableExpected) {
  if (!sitemapPaths.has(p)) {
    errors.push(`[Rule 6] Indexable route omitted from sitemap: ${p}`)
  }
}

// Rule 7: Velocity Spike Blocker
const baselineCount = baseline.baselineIndexableCount
const maxDelta = baseline.maxDeltaPerDeploy ?? 12
const delta = indexableExpected.size - baselineCount
if (delta > maxDelta && process.env.ALLOW_BULK_SEO_LAUNCH !== 'true') {
  errors.push(
    `[Rule 7] Velocity spike blocked: +${delta} new indexable URLs (baseline=${baselineCount}, current=${indexableExpected.size}, maxDelta=${maxDelta}). Set ALLOW_BULK_SEO_LAUNCH=true to override.`,
  )
}

// Verify active single-hop 301s in vercel.json
const active301s = new Set(
  (vercel.redirects || [])
    .filter((r) => !r.has && r.statusCode === 301)
    .map((r) => normalizePath(r.source)),
)
const active301Count = active301s.size
if (active301Count < 19) {
  errors.push(`[Redirect Ledger] Expected >= 19 active single-hop 301 redirects in vercel.json, found ${active301Count}`)
}

// Rule 8: Template residue and banned body wording in built HTML (added 2026-12-29).
// "Planning note N for this ... booking" blocks and guest "travel fee" wording must never ship,
// in visible copy or in the client bundle.
{
  const scanFiles = []
  const collect = (dir) => {
    for (const name of fs.readdirSync(dir)) {
      const full = path.join(dir, name)
      if (fs.statSync(full).isDirectory()) collect(full)
      else if (/\.(html|js)$/.test(name)) scanFiles.push(full)
    }
  }
  collect(distDir)
  for (const full of scanFiles) {
    const text = fs.readFileSync(full, 'utf8')
    const rel = path.relative(distDir, full)
    if (/planning note \d/i.test(text)) errors.push(`[Rule 8] Template "Planning note" text found in dist/${rel}`)
    if (/travel (fee|surcharge)s?\b/i.test(text)) errors.push(`[Rule 8] Travel-fee wording found in dist/${rel}`)
    if (/biaya\s+(?:perjalanan|transportasi)\b/i.test(text)) errors.push(`[Rule 8] Indonesian travel-fee wording found in dist/${rel}`)
  }
}

if (errors.length > 0) {
  console.error('[seo-firewall] BUILD BLOCKED — ' + errors.length + ' violation(s):\n' + errors.map((e) => '  - ' + e).join('\n'))
  process.exit(1)
}

console.log(JSON.stringify({
  passed: true,
  indexableRoutes: indexableExpected.size,
  sitemapUrls: sitemapUrls.length,
  paramTrapLeaks: paramTrapCount,
  noindexAndRedirectLeaks: noindexOrRedirectLeakCount,
  h1AndCanonicalErrors: h1CanonicalErrors,
  breadcrumbErrors,
  maxCoreHubCrawlDepth: maxCoreDepth,
  reciprocalHreflangErrors: hreflangErrors,
  activeSingleHop301s: active301Count,
  totalLedgerRedirects: redirectsData.redirects.length,
  baselineIndexableCount: baselineCount,
  velocityDelta: delta,
}, null, 2))
