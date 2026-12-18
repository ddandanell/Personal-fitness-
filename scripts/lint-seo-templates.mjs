import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const srcDir = path.join(root, 'src')

const governance = JSON.parse(fs.readFileSync(path.join(root, 'src/data/seo/seo-governance.json'), 'utf8'))
const redirects = JSON.parse(fs.readFileSync(path.join(root, 'src/data/seo/seo-redirects.json'), 'utf8'))

const noindexSet = new Set(
  governance.routes
    .filter((r) => r.seo_status === 'noindex_parked' || r.seo_status === 'draft' || r.seo_status === 'queued')
    .map((r) => r.path),
)
const redirectedSet = new Set(redirects.redirects.map((r) => r.source))

// Files that legitimately define governance, redirect tables, SEO keyword maps, or internal noindex route definitions
const EXCLUDED_FILES = new Set([
  'src/data/seo/seo-governance.json',
  'src/data/seo/seo-redirects.json',
  'src/data/seo/seo-baseline.json',
  'src/data/seo/governance.ts',
  'src/data/seo/keyword-map.json',
  'src/data/seo/seo-keyword-lock.json',
  'src/data/seo/changelog.json',
  'src/data/publicOffer.ts',
  'src/data/seo.ts',
  'src/data/seoOverrides.ts',
  'src/lib/metadata.ts',
  'src/App.tsx',
])

const ALLOWED_EXTENSIONS = new Set(['.ts', '.tsx', '.md', '.json'])
const files = []
function walk(dir) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name)
    if (ent.isDirectory()) walk(full)
    else if (ALLOWED_EXTENSIONS.has(path.extname(ent.name))) files.push(full)
  }
}
walk(srcDir)

function normalizePath(href) {
  const base = href.split('#')[0].split('?')[0]
  return base.length > 1 ? base.replace(/\/+$/, '') : base
}

const errors = []

for (const file of files) {
  const rel = path.relative(root, file).replace(/\\/g, '/')
  if (EXCLUDED_FILES.has(rel) || rel.startsWith('src/data/blog/queue/')) continue
  const content = fs.readFileSync(file, 'utf8')
  const lines = content.split('\n')

  lines.forEach((line, idx) => {
    const trimmed = line.trim()
    if (trimmed.startsWith('//') || trimmed.startsWith('*')) return

    // 1. Literal /contact? param trap check
    if (line.includes('/contact?')) {
      errors.push(`${rel}:${idx + 1} Literal '/contact?' link detected (use <ContactCTA /> or /contact#...)`)
    }

    // 2. Hardcoded href="..." or to="..." pointing to noindex_parked or redirected paths
    const attrMatches = [...line.matchAll(/\b(?:href|to)=["'](\/[^"'{}]+)["']/g)]
    for (const m of attrMatches) {
      const target = normalizePath(m[1])
      if (noindexSet.has(target)) {
        errors.push(`${rel}:${idx + 1} Hardcoded link to noindex_parked path: ${m[1]}`)
      }
      if (redirectedSet.has(target)) {
        errors.push(`${rel}:${idx + 1} Hardcoded link to redirected path: ${m[1]}`)
      }
    }

    // 3. Markdown links [text](/path) in .md files
    if (rel.endsWith('.md')) {
      const mdMatches = [...line.matchAll(/\[[^\]]+\]\((\/[^)\s]+)\)/g)]
      for (const m of mdMatches) {
        const target = normalizePath(m[1])
        if (noindexSet.has(target)) {
          errors.push(`${rel}:${idx + 1} Markdown link to noindex_parked path: ${m[1]}`)
        }
        if (redirectedSet.has(target)) {
          errors.push(`${rel}:${idx + 1} Markdown link to redirected path: ${m[1]}`)
        }
      }
    }
  })
}

if (errors.length > 0) {
  console.error('[lint-seo-templates] FAILED with ' + errors.length + ' error(s):\n' + errors.map((e) => '  - ' + e).join('\n'))
  process.exit(1)
}

console.log(JSON.stringify({
  passed: true,
  scannedFiles: files.length,
  errors: 0,
}))
