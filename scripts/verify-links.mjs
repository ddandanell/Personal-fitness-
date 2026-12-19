import fs from 'node:fs/promises'
import path from 'node:path'
import assert from 'node:assert/strict'
const manifest = JSON.parse(await fs.readFile('dist/route-manifest.json', 'utf8'))
const routes = new Set(manifest.map((item) => item.path))
const redirects = new Set(['/locations', '/blog', '/private-chef-bali'])
let links = 0, assets = 0, schemas = 0
for (const record of manifest) {
 const file = record.path === '/' ? 'dist/index.html' : 'dist' + record.path + '.html'
 const html = await fs.readFile(file, 'utf8')
 assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, record.path + ': expected one H1')
 for (const match of html.matchAll(/href="(\/[^"?#]*)(?:[?#][^"]*)?"/g)) {
  const url = match[1]
  if (/\.[a-z0-9]+$/.test(url)) { await fs.access(path.join('dist', url)); assets++ }
  else { assert.ok(routes.has(url) || redirects.has(url), record.path + ': broken link to ' + url); links++ }
 }
 for (const match of html.matchAll(/<img[^>]*\ssrc="([^"]+)"/g)) if (match[1].startsWith('/')) { await fs.access(path.join('dist', match[1])); assets++ }
 for (const match of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) { JSON.parse(match[1]); schemas++ }
}
assert.ok(schemas >= manifest.length, 'Expected structured data on every page')
console.log(JSON.stringify({ passed: true, pages: manifest.length, checkedLinks: links, checkedAssetReferences: assets, validStructuredDataBlocks: schemas }))

// Check visible links in main content, independently of the global navigation.
const jakartaSlugs = [
  'south-jakarta', 'central-jakarta', 'menteng', 'senopati', 'kelapa-gading',
  'cilandak', 'thamrin', 'pik', 'kemang', 'scbd', 'private-yoga', 'north-jakarta',
  'east-jakarta', 'kebon-jeruk', 'gondangdia',
]
const questions = new Set()
for (const slug of ['', ...jakartaSlugs]) {
  const route = slug ? '/jakarta/' + slug : '/jakarta'
  const html = await fs.readFile('dist' + route + '.html', 'utf8')
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] || ''
  const hrefs = [...main.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)].map(m => m[1].replaceAll('&amp;', '&'))
  const expected = slug ? ['/jakarta'] : jakartaSlugs.map(s => '/jakarta/' + s)
  for (const target of expected) assert.ok(hrefs.includes(target), route + ' missing link to ' + target)
  const context = slug === 'private-yoga' ? '&service=private-yoga' : slug ? '&area=' + slug : ''
  assert.ok(hrefs.includes('/contact#city=Jakarta' + context), route + ' lost booking context')
  assert.ok(hrefs.some(href => href.startsWith('https://wa.me/') && decodeURIComponent(href).includes('Jakarta')), route + ' lost WhatsApp draft')
  const schemas = [...main.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]))
  const faq = schemas.filter(schema => schema['@type'] === 'FAQPage')
  assert.equal(faq.length, 1, route + ' should have one FAQ')
  const items = faq[0].mainEntity
  assert.ok(items.length >= 5, route + ' needs five local questions')
  assert.equal((main.match(/<details class="faq-item"/g) || []).length, items.length, route + ' FAQ count mismatch')
  for (const item of items) {
    assert.ok(!questions.has(item.name), route + ' duplicates ' + item.name)
    questions.add(item.name)
  }
}
console.log(JSON.stringify({ jakartaLinks: jakartaSlugs.length * 2, distinctQuestions: questions.size }))
