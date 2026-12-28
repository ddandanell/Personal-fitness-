import fs from 'node:fs/promises'
import path from 'node:path'
import assert from 'node:assert/strict'
import { createServer } from 'vite'

const read = async (name) => JSON.parse(await fs.readFile('src/data/' + name + '.json', 'utf8'))
const families = await read('wellness-services')
const profiles = await read('professional-profiles')
const articles = await read('service-articles')
const biographies = await read('professional-articles')
const categories = await read('wellness-categories')
const wordCount = (sections) => sections.map((section) => section.body).join(' ').match(/\b[\w'-]+\b/g)?.length || 0
assert.equal(families.length, 54)
assert.equal(profiles.length, 26)
assert.equal(categories.length, 15)
const offers = families.flatMap((family) => family.offers)
assert.equal(offers.length, 142)
assert.equal(new Set(offers.map((offer) => offer.id)).size, 142)
const known = new Set(families.map((family) => family.slug))
const blogPosts = JSON.parse(await fs.readFile('src/data/blog/posts.json', 'utf8'))
assert.ok(blogPosts.length >= 18, 'expected at least 18 published guides')
for (const post of blogPosts) {
  const body = await fs.readFile(path.join('src/data/blog/bodies', post.bodyFile), 'utf8')
  const words = body.trim().split(/\s+/).filter((token) => /[A-Za-z0-9]/.test(token)).length
  assert.ok(words >= 1000, post.slug + ' needs at least 1,000 words')
  assert.ok(!body.includes('AI-generated'))
  assert.ok(!body.toLowerCase().includes('illustrative profile'))
}
for (const family of families) {
  assert.ok(wordCount(articles[family.slug]) >= 1000, family.slug + ' needs at least 1,000 words of complete service content')
  await fs.access(path.join('public', family.image))
  assert.ok(family.offers.length > 0)
  for (const offer of family.offers) assert.ok(categories.some((category) => category.id === offer.categoryId))
}
for (const person of profiles) {
  assert.ok(wordCount(biographies[person.slug]) >= 500, person.slug + ' needs at least 500 words')
  assert.equal(person.verificationStatus, 'verified')
  assert.equal(person.years, null)
  for (const slug of person.services) assert.ok(known.has(slug), person.slug + ': broken service link ' + slug)
  await fs.access(path.join('public', person.image))
}
const source = await fs.readFile('src/data/professional-profiles.json', 'utf8')
assert.ok(!source.includes('\u2014'))
const manifest = JSON.parse(await fs.readFile('dist/route-manifest.json', 'utf8'))
for (const record of manifest) {
  const file = record.path === '/' ? 'dist/index.html' : 'dist' + record.path + '.html'
  const html = await fs.readFile(file, 'utf8')
  assert.ok(html.includes('<h1'), record.path + ': missing rendered content')
  assert.ok(html.includes('rel="canonical"'), record.path + ': missing canonical')
  if (record.noindex) assert.ok(html.includes('noindex, follow'), record.path + ': expected noindex')
  assert.ok(!html.includes('AI-generated'))
  assert.ok(!html.toLowerCase().includes('illustrative profile'))
  assert.ok(!html.toLowerCase().includes('generated illustration'))
  assert.ok(!html.includes('Illustrative session image'))
  assert.ok(!html.includes('140 service'))
  assert.ok(!html.includes('53 service'))
}
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
try {
  const { estimateWellnessPlan, defaultVisits, wellnessPlanMessage } = await server.ssrLoadModule('/src/lib/wellnessPlan.ts')
  const { cityAreas, quoteAreas } = await server.ssrLoadModule('/src/data/catalog.ts')
  assert.equal(quoteAreas('Bali').length, 5)
  assert.equal(quoteAreas('Jakarta').length, 5)
  assert.equal(cityAreas('Bali').length, 5)
  assert.equal(cityAreas('Jakarta').length, 23)
  const plan = { city: 'Bali', area: 'canggu', weeks: 4, startDate: '', visits: defaultVisits }
  const three = [...defaultVisits, { id: 'pilates', service: 'mat-pilates', day: 'Wednesday', time: '09:00', participants: 1 }]
  assert.equal(estimateWellnessPlan({ ...plan, visits: [{ ...defaultVisits[0], participants: 0 }] }).invalid, true)
  assert.equal(estimateWellnessPlan({ ...plan, visits: [{ ...defaultVisits[0], participants: 1.5 }] }).invalid, true)
  assert.equal(estimateWellnessPlan({ ...plan, visits: [{ ...defaultVisits[0], time: '' }] }).invalid, true)
  assert.equal(estimateWellnessPlan({ ...plan, visits: [defaultVisits[0], { ...defaultVisits[1], day: 'Tuesday', time: '08:30' }] }).collisions, true)
  assert.ok(!/Rp\s?\d|IDR\s?\d/.test(wellnessPlanMessage(plan)), 'plan message must not contain prices')
  const withMassage = [...three, { id: 'massage', service: 'massage-and-bodywork', day: 'Thursday', time: '16:00', participants: 1 }]
  assert.equal(estimateWellnessPlan({ ...plan, visits: withMassage }).invalid, true)
  assert.ok(!manifest.some((item) => item.path === '/professionals' || item.path.startsWith('/professionals/')))
  assert.ok(!manifest.some((item) => item.path === '/reviews' || item.path === '/wellness-plan'))
  for (const route of ['/', '/id', '/services', '/personal-training', '/programmes', '/solutions/property-managers', '/how-it-works', '/410', '/jakarta/north-jakarta', '/jakarta/kemang', '/jakarta/menteng', '/jakarta/kelapa-gading', '/jakarta/pik', '/resources/personal-trainer-in-seminyak-petitenget-villas-and-in-zone-rates', '/resources/extra-people-and-pair-pricing-yoga-training-and-boxing']) assert.ok(manifest.some((item) => item.path === route), route + ' must be prerendered')
  const home = manifest.find((item) => item.path === '/')
  assert.equal(home.noindex, false)
  const boxing = manifest.find((item) => item.path === '/boxing-fitness')
  assert.equal(boxing.noindex, true)
  const meditation = manifest.find((item) => item.path === '/guided-meditation')
  assert.equal(meditation.noindex, true)
  const held = manifest.find((item) => item.path === '/swimming')
  assert.equal(held.noindex, true)
  const partnerHtml = await fs.readFile('dist/solutions/property-managers.html', 'utf8')
  const homeHtml = await fs.readFile('dist/index.html', 'utf8')
  const idHtml = await fs.readFile('dist/id.html', 'utf8')
  const headerHtml = homeHtml.split('</header>')[0]
  const footerHtml = partnerHtml.split('<footer')[1]
  const homeFooter = homeHtml.split('<footer')[1]
  const idFooter = idHtml.split('<footer')[1]
  assert.ok(!headerHtml.includes('For villa managers') && !headerHtml.includes('For villa management'))
  assert.ok(footerHtml.includes('href="/solutions/property-managers"'))
  assert.ok(homeFooter.includes('For villa &amp; property managers: partner with us'))
  assert.ok(idFooter.includes('href="/id/solusi/property-manager"'))
  assert.ok(idFooter.includes('Untuk pengelola villa &amp; properti: bermitra dengan kami'))
  assert.ok(footerHtml.includes('href="/partner-terms"'))
  assert.ok(partnerHtml.includes('Wellness partner for villa &amp; property managers in Bali'))
  assert.ok(!/\b\d+(\.\d+)?\s?%|ten percent/i.test(decodeURIComponent(partnerHtml.replace(/<script\b[^>]*src=[^>]*><\/script>/g, ' ').replace(/%(?![0-9A-Fa-f]{2})/g, '%25'))), 'property managers page must not state a commission percentage')
  assert.ok(!partnerHtml.includes('[FOUNDER'))
  for (const route of ['/partner-terms', '/team', '/id/solusi/property-manager', '/partners/menu']) assert.ok(manifest.some((item) => item.path === route), route + ' must be prerendered')
  const menu = manifest.find((item) => item.path === '/partners/menu')
  assert.equal(menu.noindex, true)
  await fs.access('public/partners/villa-wellness-menu.pdf')
  const menuHtml = await fs.readFile('dist/partners/menu.html', 'utf8')
  assert.ok(!menuHtml.replace(/<script\b[^>]*src=[^>]*><\/script>/g, ' ').includes('QR'))
  assert.ok(!partnerHtml.includes('aplikasi'))
  const sitemapPages = await fs.readFile('public/sitemap-pages.xml', 'utf8')
  assert.ok(sitemapPages.includes('/partner-terms'))
  assert.ok(sitemapPages.includes('/team'))
  assert.ok(sitemapPages.includes('/id/solusi/property-manager'))
  assert.ok(!sitemapPages.includes('/villa-hotel-partners') && !sitemapPages.includes('/id/mitra-villa'))
  assert.ok(!sitemapPages.includes('/partners/menu'))
  for (const file of ['public/brand/personalfitness-mark.png', 'public/brand/personalfitness-logo.png', 'public/favicon.ico', 'public/icons/favicon-64.png', 'public/images/wellness/villa-yoga-partners.webp']) await fs.access(file)
  console.log(JSON.stringify({ passed: true, serviceFamilies: families.length, offerFormats: offers.length, profiles: profiles.length, minimumProfileWords: Math.min(...Object.values(biographies).map(wordCount)), minimumServiceWords: Math.min(...Object.values(articles).map(wordCount)), professionalImages: (await fs.readdir('public/images/professionals')).filter((file) => file.endsWith('.webp')).length + (await fs.readdir('public/images/services')).filter((file) => file.endsWith('.webp')).length, prerenderedPages: manifest.length }, null, 2))
} finally { await server.close() }
