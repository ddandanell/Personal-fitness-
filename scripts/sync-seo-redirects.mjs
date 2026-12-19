import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const redirectsPath = path.join(root, 'src/data/seo/seo-redirects.json')
const governancePath = path.join(root, 'src/data/seo/seo-governance.json')
const vercelPath = path.join(root, 'vercel.json')

const writeMode = process.argv.includes('--write')

function normalize(p) {
  if (!p) return '/'
  if (/^https?:\/\//i.test(p)) return p
  const clean = p.split('#')[0].split('?')[0]
  return clean.length > 1 ? clean.replace(/\/+$/, '') : '/'
}

const ledger = JSON.parse(fs.readFileSync(redirectsPath, 'utf8'))
const governance = JSON.parse(fs.readFileSync(governancePath, 'utf8'))
const vercel = JSON.parse(fs.readFileSync(vercelPath, 'utf8'))

const rawMap = new Map()
for (const entry of ledger.redirects) {
  const src = normalize(entry.source)
  const dest = normalize(entry.destination)
  if (src === dest) {
    console.error(`[sync-seo-redirects] Self-redirect loop detected: ${src} -> ${dest}`)
    process.exit(1)
  }
  rawMap.set(src, { ...entry, source: src, destination: dest })
}

// Flatten chains (A -> B and B -> C => A -> C) and detect loops
let flattenedCount = 0
for (const [src, entry] of rawMap.entries()) {
  const visited = new Set([src])
  let cur = entry.destination
  while (rawMap.has(cur)) {
    if (visited.has(cur)) {
      console.error(`[sync-seo-redirects] Redirect loop detected involving: ${[...visited, cur].join(' -> ')}`)
      process.exit(1)
    }
    visited.add(cur)
    cur = rawMap.get(cur).destination
    flattenedCount++
  }
  entry.destination = cur
}

// Check governance redirected entries exist in ledger
const errors = []
for (const route of governance.routes) {
  if (route.seo_status === 'redirected') {
    const src = normalize(route.path)
    const led = rawMap.get(src)
    if (!led) {
      errors.push(`Governance route ${src} is 'redirected' but missing from seo-redirects.json`)
    } else if (normalize(route.redirect_to) !== led.destination) {
      errors.push(`Governance route ${src} redirect_to (${route.redirect_to}) differs from flattened ledger (${led.destination})`)
    }
  }
}

// Verify vercel.json has every ledger redirect
const vercelRedirectsBySrc = new Map()
for (const r of vercel.redirects || []) {
  if (r.has) continue
  if (vercelRedirectsBySrc.has(r.source)) errors.push('Duplicate Vercel route ' + r.source)
  vercelRedirectsBySrc.set(r.source, r)
}

for (const entry of rawMap.values()) {
  const match = vercelRedirectsBySrc.get(entry.source)
  if (!match) {
    errors.push(`Ledger redirect missing from vercel.json: ${entry.source} -> ${entry.destination}`)
  } else if (normalize(match.destination) !== entry.destination) {
    errors.push(`vercel.json redirect mismatch for ${entry.source}: vercel=${match.destination}, ledger=${entry.destination}`)
  }
}

// Vercel's automatic slash redirect precedes custom aliases, creating two hops.
if (vercel.trailingSlash !== undefined || vercel.redirects.at(-1)?.source !== '/:path+/') {
  errors.push('Run slash normalisation after the exact aliases.')
}
const routesByPath = new Map(governance.routes.map(route => [route.path, route]))
for (const entry of rawMap.values()) {
  if (routesByPath.get(entry.source)?.seo_status !== 'redirected') errors.push('Unregistered redirect ' + entry.source)
  if (!['indexable','noindex_parked'].includes(routesByPath.get(entry.destination)?.seo_status)) errors.push('Invalid target ' + entry.destination)
  for (const source of [entry.source, entry.source + '/']) {
    const rule = vercelRedirectsBySrc.get(source)
    if (rule?.destination !== entry.destination || (rule.permanent ? 308 : rule.statusCode) !== entry.statusCode) {
      errors.push('Check permanent redirect and status for ' + source)
    }
  }
}
for (const route of governance.routes) {
  if (route.seo_status === 'retired_410' && vercelRedirectsBySrc.get(route.path)?.statusCode !== 410) errors.push('Missing 410 for ' + route.path)
  if (route.seo_status === 'indexable' && vercelRedirectsBySrc.has(route.path)) errors.push('Live URL shadowed by redirect ' + route.path)
}

if (writeMode) {
  ledger.redirects = [...rawMap.values()].sort((a, b) => a.source.localeCompare(b.source))
  fs.writeFileSync(redirectsPath, JSON.stringify(ledger, null, 2) + '\n')
  // Also sync flattened destinations back into governance
  for (const route of governance.routes) {
    if (route.seo_status === 'redirected' && rawMap.has(normalize(route.path))) {
      route.redirect_to = rawMap.get(normalize(route.path)).destination
    }
  }
  fs.writeFileSync(governancePath, JSON.stringify(governance, null, 2) + '\n')
}

if (errors.length > 0) {
  console.error('[sync-seo-redirects] FAILED:\n' + errors.map((e) => '  - ' + e).join('\n'))
  process.exit(1)
}

console.log(JSON.stringify({
  passed: true,
  totalRedirects: rawMap.size,
  chainsFlattened: flattenedCount,
  loopsDetected: 0,
}))
