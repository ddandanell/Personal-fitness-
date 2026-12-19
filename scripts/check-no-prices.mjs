// Only configured retail prices may appear. Check both catalogues against the visible rates.
import fs from 'node:fs/promises'
import path from 'node:path'
import { execFileSync } from 'node:child_process'

// Owner brief 2026-12-16: B2C prices may be published, but only the amounts set in src/data/pricing.ts.
// Each configured value renders as "IDR 1,234,000"; those exact labels are allowed, every other amount still fails.
const pricingSource = await fs.readFile('src/data/pricing.ts', 'utf8')
// Every whole-rupiah amount written in pricing.ts (per-session prices, pack totals are computed, group prices, second-person fee).
const catalogPrices = []
const amounts = new Set([...pricingSource.matchAll(/\b\d{6,}\b/g)].map((m) => Number(m[0])))
for (const m of pricingSource.matchAll(/perSession: \{ 3: (\d+), 5: (\d+), 10: (\d+) \}/g)) {
  catalogPrices.push(Number(m[1]) * 3, Number(m[2]) * 5, Number(m[3]) * 10)
  amounts.add(Number(m[1]) * 3); amounts.add(Number(m[2]) * 5); amounts.add(Number(m[3]) * 10)
}
for (const m of pricingSource.matchAll(/\bprice: (\d+)/g)) catalogPrices.push(Number(m[1]))
const catalogFiles = new Set(['dist/pricing.html', 'dist/id/harga.html'])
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
  if (catalogFiles.has(file)) {
    const visible = text.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '').replace(/<[^>]*>/g, ' ')
    let found = 0
    text = text.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (block, raw) => {
      const data = JSON.parse(raw)
      if (data['@type'] !== 'OfferCatalog') return block
      found++
      const offers = data.itemListElement
      if (offers.length !== catalogPrices.length || !offers.length) hits.push(file + ': unexpected catalogue size')
      for (const [i, offer] of offers.entries()) {
        const { price, priceCurrency, ...rest } = offer
        if (offer['@type'] !== 'Offer' || priceCurrency !== 'IDR' || price !== catalogPrices[i] ||
            !amounts.has(price) || !visible.includes('Rp ' + fmt(price)) || !offer.name ||
            SCHEMA_KEYS.test(JSON.stringify(rest))) hits.push(file + ': invalid offer ' + i)
      }
      return JSON.stringify({ ...data, itemListElement: [] })
    })
    if (found !== 1) hits.push(file + ': expected exactly one pricing catalogue')
    catalogFiles.delete(file)
  }
  text = stripAllowed(text)
  const amount = text.match(ext === '.js' || ext === '.mjs' ? CODE_AMOUNT : AMOUNT)
  if (amount) hits.push(file + ': "' + text.slice(Math.max(0, amount.index - 30), amount.index + 40).replace(/\s+/g, ' ') + '"')
  if (SCHEMA_KEYS.test(text)) hits.push(file + ': price key in structured data')
}

for (const file of catalogFiles) hits.push(file + ': missing pricing page')
if (hits.length) {
  console.error('Public prices found in the built site (' + hits.length + '):')
  for (const hit of hits.slice(0, 40)) console.error('  ' + hit)
  process.exit(1)
}
console.log(JSON.stringify({ passed: true, filesChecked: files, unauthorisedPrices: 0, offersPerCatalog: catalogPrices.length, configuredPricesAllowed: allowed.length }))
