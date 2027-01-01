import fs from 'node:fs/promises'
import assert from 'node:assert/strict'
import { createServer } from 'vite'

const manifest = JSON.parse(await fs.readFile('dist/route-manifest.json', 'utf8'))
const textOf = html => html.replace(/<script\b[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
const includedBaliAreas = ['Canggu', 'Seminyak', 'Sanur', 'Ubud']
let checked = 0
const COMMISSION_PAGES = new Set(['/solutions/property-managers', '/id/solusi/property-manager', '/partner-terms'])
for (const page of manifest) {
  const html = await fs.readFile(page.path === '/' ? 'dist/index.html' : 'dist' + page.path + '.html', 'utf8')
  const text = textOf(html)
  // Owner decision 2026-12-28: coach sections may say "vetted instructors" ("A selection of our vetted instructors").
  const policyText = text.replace(/\bvetted (instructors?|coaches)\b/gi, ' ')
  assert.ok(!/36[ -]hours?|36 jam|\bvetted\b|Pay only on the link|payment link/i.test(policyText), page.path + ': superseded policy')
  assert.ok(!/Rp 50\.000\s*(?:to Rp |[-–])\s*100\.000/i.test(text), page.path + ': old Bali travel range')
  for (const match of html.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)) {
    const paragraph = textOf(match[1])
    assert.ok(!/travel (?:is|of|charge(?: is)?|fee(?: is)?) Rp (?:50|100|150|200)\.000/i.test(paragraph), page.path + ': old guest travel amount')
  }
  // Owner brief 2026-12-16: the Property Managers page may say partners earn commission (never a percentage).
  const commissionPage = COMMISSION_PAGES.has(page.path)
  const policyHtml = html.replace(/<script\b[^>]*src=[^>]*><\/script>/g, ' ')
  assert.doesNotMatch(policyHtml, /\b10 ?%|ten percent|single[ \u00a0-]sessions?|sesi tunggal/i, page.path + ': commission percentage or single-session wording is not public')
  if (!commissionPage) assert.doesNotMatch(policyHtml, /\bcommission\b|\bkomisi\b/i, page.path + ': commission wording is only public on the Property Managers page')
  assert.doesNotMatch(html, /\[company legal name\]|Tukad Barito|Denpasar office|Kantor Denpasar|request-status/i, page.path + ': retired public copy')
  if (!page.path.startsWith('/villademo')) {
    assert.ok(/24 (?:hours|jam)/.test(text), page.path + ': 24-hour policy absent')
  }
  checked++
}
const team = await fs.readFile('dist/team.html','utf8')
const teamMain = team.match(/<main\b[\s\S]*?<\/main>/)?.[0] || ''
// Owner decision 2026-12-28: the six approved coach profile photos (/images/team/) are published on /team.
const teamImgs = [...teamMain.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]).filter((tag) => !/src="\/images\/team\/(indra|putri|viona|shein|lidiya-blacktop|hendy-studio)\.webp"/.test(tag))
assert.ok(!teamImgs.some((tag) => /professionals|founder|coach/.test(tag)), 'Public coach photos remain held')
const server = await createServer({server:{middlewareMode:true},appType:'custom',logLevel:'error'})
try {
  const { TRAVEL_DISCLAIMER, TRAVEL_DISCLAIMER_ID } = await server.ssrLoadModule('/src/data/offerCopy.ts')
  for (const text of [TRAVEL_DISCLAIMER, TRAVEL_DISCLAIMER_ID]) {
    for (const area of includedBaliAreas) assert.ok(text.includes(area), area + ': missing from travel terms')
    assert.doesNotMatch(text, /Uluwatu/i, 'Uluwatu remains on request')
  }
  const {partner} = await server.ssrLoadModule('/src/config/partner.ts')
  const {getService,sessionQuote} = await server.ssrLoadModule('/src/villa-demo/data.ts')
  assert.equal('COMMISSION_PCT' in partner, false)
  const yoga=getService('private-yoga')
  assert.equal(sessionQuote(2,yoga.maxGuests,yoga.slug).extraGuests,0)
  assert.equal(sessionQuote(2,getService('private-strength').maxGuests,'private-strength').extraGuests,1)
  const { publicServices } = await server.ssrLoadModule('/src/data/publicOffer.ts')
  const { programmes } = await server.ssrLoadModule('/src/data/catalog.ts')
  assert.equal(publicServices.length, 7)
  for (const service of publicServices) {
    assert.equal(service.status, 'core', service.slug + ': published service availability')
    assert.doesNotMatch(service.statusNote, /(?:on|by) request/i)
  }
  assert.ok(programmes.length >= 3)
  assert.equal(programmes.some((item) => item.sessions < 2), false, 'no single-session programme')
  assert.equal(getService('boxing').maxGuests,1)
  assert.equal((await fs.stat('public/partners/villa-wellness-menu.pdf')).size>100000,true)
  assert.equal((await fs.stat('public/partners/villa-wellness-menu.png')).size>100000,true)
} finally {await server.close()}
console.log(JSON.stringify({passed:true,policyPages:checked,includedBaliAreas:includedBaliAreas.length,boxingGuests:1,partnerCommission:'no percentage public; wording only on /solutions/property-managers and /id/solusi/property-manager',designedPartnerAssets:2}))
