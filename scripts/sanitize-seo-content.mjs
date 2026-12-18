import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const checkOnly = process.argv.includes('--check')

const governance = JSON.parse(fs.readFileSync(path.join(root, 'src/data/seo/seo-governance.json'), 'utf8'))
const redirects = JSON.parse(fs.readFileSync(path.join(root, 'src/data/seo/seo-redirects.json'), 'utf8'))

const noindexSet = new Set(
  governance.routes
    .filter((r) => r.seo_status === 'noindex_parked' || r.seo_status === 'draft' || r.seo_status === 'queued')
    .map((r) => r.path),
)
const redirectMap = new Map(redirects.redirects.map((r) => [r.source, r.destination]))

const PARAM_ORDER = ['city', 'area', 'service', 'programme', 'participants']

function canonicalizeContactQuery(queryStr) {
  const params = new URLSearchParams(queryStr)
  const ordered = new URLSearchParams()
  for (const key of PARAM_ORDER) {
    const val = params.get(key)
    if (val) ordered.set(key, val)
  }
  for (const [k, v] of params.entries()) {
    if (!PARAM_ORDER.includes(k) && v) ordered.set(k, v)
  }
  const serialized = ordered.toString()
  return serialized ? `/contact#${serialized}` : '/contact'
}

function normalizePath(href) {
  const base = href.split('#')[0].split('?')[0]
  return base.length > 1 ? base.replace(/\/+$/, '') : base
}

function sanitizeMarkdown(content) {
  let out = content
  // 1. Convert /contact?... to /contact#... in deterministic parameter order
  out = out.replace(/\/contact\?([^\s)"'<>]+)/g, (_m, q) => canonicalizeContactQuery(q))

  // 2. Unwrap markdown links to noindex_parked paths: [label](/boxing-fitness) -> label
  out = out.replace(/\[([^\]]+)\]\((\/[^)\s]+)\)/g, (full, label, href) => {
    const clean = normalizePath(href)
    if (noindexSet.has(clean)) return label
    if (redirectMap.has(clean)) {
      const dest = redirectMap.get(clean)
      const suffix = href.slice(clean.length)
      return `[${label}](${dest}${suffix})`
    }
    return full
  })

  return out
}

const mdDirs = [path.join(root, 'src/data/blog/bodies')]
const files = mdDirs.flatMap((dir) => fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => path.join(dir, f)) : [])

const changedFiles = []
for (const file of files) {
  const original = fs.readFileSync(file, 'utf8')
  const updated = sanitizeMarkdown(original)
  if (updated !== original) {
    changedFiles.push(path.relative(root, file))
    if (!checkOnly) fs.writeFileSync(file, updated)
  }
}

if (checkOnly && changedFiles.length > 0) {
  console.error('[sanitize-seo-content] Unsanitized markdown files found:', changedFiles)
  process.exit(1)
}

console.log(JSON.stringify({
  passed: true,
  scannedMarkdownFiles: files.length,
  changedFiles,
  mode: checkOnly ? 'check' : 'write',
}))
