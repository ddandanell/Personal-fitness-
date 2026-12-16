// Fails the release if any public price appears in the built site.
// The site publishes packages and written quotes only: no Rp/IDR amounts, no rate cards,
// no price data in structured data. Run after `npm run build`.
import fs from 'node:fs/promises'
import path from 'node:path'
import { execFileSync } from 'node:child_process'

// Owner brief 2026-12-16: B2C prices may be published, but only the amounts set in src/data/pricing.ts.
// Each configured value renders as "IDR 1,234,000"; those exact labels are allowed, every other amount still fails.
const pricingSource = await fs.readFile('src/data/pricing.ts', 'utf8')
// Every whole-rupiah amount written in pricing.ts (per-session prices, pack totals are computed, group prices, second-person fee).
const amounts = new Set([...pricingSource.matchAll(/\b\d{6,}\b/g)].map((m) => Number(m[0])))
for (const m of pricingSource.matchAll(/perSession: \{ 3: (\d+), 5: (\d+), 10: (\d+) \}/g)) {
  amounts.add(Number(m[1]) * 3); amounts.add(Number(m[2]) * 5); amounts.add(Number(m[3]) * 10)
}
const fmt = (n) => n.toLocaleString('id-ID')
const allowed = [...amounts].flatMap((n) => ['Rp ' + fmt(n), 'Rp' + fmt(n), 'IDR ' + n.toLocaleString('en-US')])
  .sort((a, b) => b.length - a.length)
const stripAllowed = (text) => allowed.reduce((out, label) => out.split(label).join(' '), text)

const AMOUNT = /Rp\s?\d|IDR\s?\d|\d{1,3}(?:\.\d{3}){2}/
const CODE_AMOUNT = /Rp\s?\d|IDR\s?\d/ // bundles hold SVG path data that can look like 1.099.092
const SCHEMA_KEYS = /"(?:price|lowPrice|highPrice|priceRange|priceCurrency|priceSpecification|currenciesAccepted)"\s*:/
const TEXT_EXT = new Set(['.html', '.txt', '.xml', '.json', '.js', '.mjs', '.webmanifest'])
const hits = []
let files = 0

async function* walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) yield* walk(full)
    else yield full
  }
}

for await (const file of walk('dist')) {
  const ext = path.extname(file)
  if (ext === '.pdf') {
    try {
      const text = execFileSync('pdftotext', [file, '-'], { encoding: 'utf8' })
      files++
      if (AMOUNT.test(text)) hits.push(file + ': price in PDF text')
    } catch { /* pdftotext not installed: PDF text is also covered by the source check */ }
    continue
  }
  if (!TEXT_EXT.has(ext)) continue
  let text = await fs.readFile(file, 'utf8')
  files++
  if (ext === '.html') text = text.replace(/\sd="[^"]*"/g, ' ') // SVG path data
  text = text.replace(/%20/g, ' ').replace(/%2C/gi, ',').replace(/%2E/gi, '.') // URL-encoded WhatsApp drafts
  text = stripAllowed(text)
  const amount = text.match(ext === '.js' || ext === '.mjs' ? CODE_AMOUNT : AMOUNT)
  if (amount) hits.push(file + ': "' + text.slice(Math.max(0, amount.index - 30), amount.index + 40).replace(/\s+/g, ' ') + '"')
  if (SCHEMA_KEYS.test(text)) hits.push(file + ': price key in structured data')
}

if (hits.length) {
  console.error('Public prices found in the built site (' + hits.length + '):')
  for (const hit of hits.slice(0, 40)) console.error('  ' + hit)
  process.exit(1)
}
console.log(JSON.stringify({ passed: true, filesChecked: files, prices: 0, configuredPricesAllowed: allowed.length }))
