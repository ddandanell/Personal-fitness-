import fs from 'node:fs/promises'
import path from 'node:path'
import { createServer } from 'vite'
import { execFileSync } from 'node:child_process'

const root = process.cwd()
const dist = path.join(root, 'dist')
const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8')
const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error', mode: 'production' })
try {
  const { staticRoutes, renderPage, pageMetadata, hreflangFor } = await server.ssrLoadModule('/src/entry-server.tsx')
  const { indexableSeoRecords } = await server.ssrLoadModule('/src/data/seo.ts')
  const { retired410PathsSet } = await server.ssrLoadModule('/src/data/seo/governance.ts')
  const records = staticRoutes()
  const manifest = []
  for (const record of records) {
    const body = await renderPage(record.path)
    if (!body.includes('<main') || !body.includes('<h1')) throw new Error('Incomplete rendered page: ' + record.path)
    let html = template
      .replace(/<title>[^<]*<\/title>/, '<title>' + escape(record.title) + '</title>')
      .replace(/(<meta name="description" content=")[^"]*("\s*\/?>)/, '$1' + escape(record.description) + '$2')
      .replace(/(<meta name="robots" content=")[^"]*("\s*\/?>)/, '$1' + (record.noindex ? 'noindex, follow' : 'index, follow') + '$2')
      .replace(/(<link rel="canonical" href=")[^"]*("\s*\/?>)/, '$1' + escape(record.canonical) + '$2')
      .replace(/(<meta property="og:title" content=")[^"]*("\s*\/?>)/, '$1' + escape(record.title) + '$2')
      .replace(/(<meta property="og:description" content=")[^"]*("\s*\/?>)/, '$1' + escape(record.description) + '$2')
      .replace(/(<meta property="og:url" content=")[^"]*("\s*\/?>)/, '$1' + escape(record.canonical) + '$2')
      .replace(/(<meta property="og:image" content=")[^"]*("\s*\/?>)/, '$1' + escape('https://www.personalfitness.id' + record.image) + '$2')
      .replace(/(<meta property="og:image:alt" content=")[^"]*("\s*\/?>)/, '$1' + escape(record.imageAlt) + '$2')
      .replace(/(<meta property="og:image:width" content=")[^"]*("\s*\/?>)/, '$1' + escape(record.imageWidth) + '$2')
      .replace(/(<meta property="og:image:height" content=")[^"]*("\s*\/?>)/, '$1' + escape(record.imageHeight) + '$2')
      .replace(/(<meta name="geo.region" content=")[^"]*("\s*\/?>)/, '$1' + escape(record.region) + '$2')
      .replace(/(<meta name="geo.placename" content=")[^"]*("\s*\/?>)/, '$1' + escape(record.placename) + '$2')
      .replace('<html lang="en">', '<html lang="' + escape(record.htmlLang || 'en') + '">')
      .replace(/(<meta property="og:locale" content=")[^"]*("\s*\/?>)/, '$1' + escape(record.locale || 'en_ID') + '$2')
      .replace(/(<meta name="twitter:title" content=")[^"]*("\s*\/?>)/, '$1' + escape(record.title) + '$2')
      .replace(/(<meta name="twitter:description" content=")[^"]*("\s*\/?>)/, '$1' + escape(record.description) + '$2')
      .replace(/(<meta name="twitter:image" content=")[^"]*("\s*\/?>)/, '$1' + escape('https://www.personalfitness.id' + record.image) + '$2')
      .replace(/(<meta name="twitter:image:alt" content=")[^"]*("\s*\/?>)/, '$1' + escape(record.imageAlt) + '$2')
      .replace(/(<meta property="og:type" content=")[^"]*("\s*\/?>)/, '$1' + (record.path.startsWith('/resources/') ? 'article' : 'website') + '$2')
      .replace('<div id="root"></div>', '<div id="root" data-prerendered="true" data-prerender-path="' + escape(record.path) + '">' + body + '</div>')
    html = html.replace(/\s*<link rel="alternate"[^>]*>/g, '')
    html = html.replace('<link rel="canonical"', hreflangFor(record.path).map((tag) => '<link rel="alternate" hreflang="' + tag.hreflang + '" href="' + escape(tag.href) + '" />\n    ').join('') + '<link rel="canonical"')
    if (body.includes('src="' + record.image + '"')) {
      // React already emits a responsive preload (imageSrcSet) for an eager hero image inside the body. Copy that hint into
      // <head> instead of adding a second, full-size preload. Otherwise preload with the same srcset/sizes as the <img>,
      // so mobile browsers fetch the small candidate rather than the 1440px file.
      const stem = record.image.replace(/\.webp$/, '')
      const marker = body.indexOf('<link rel="preload" as="image" imageSrcSet="' + stem)
      if (marker >= 0) {
        const reactPreload = body.slice(marker, body.indexOf('>', marker) + 1)
        html = html.replace('<link rel="canonical"', () => reactPreload + '\n    <link rel="canonical"')
      } else {
        const at = body.indexOf('src="' + record.image + '"')
        const tag = body.slice(body.lastIndexOf('<img', at), body.indexOf('>', at) + 1)
        const srcset = (tag.match(/srcSet="([^"]+)"/) || [])[1]
        const sizes = (tag.match(/sizes="([^"]+)"/) || [])[1]
        const responsive = srcset ? ' imagesrcset="' + srcset + '"' + (sizes ? ' imagesizes="' + sizes + '"' : '') : ''
        html = html.replace('<link rel="canonical"', () => '<link rel="preload" as="image" href="' + escape(record.image) + '"' + responsive + ' fetchpriority="high" />\n    <link rel="canonical"')
      }
    }
    const filename = record.path === '/' ? path.join(dist, 'index.html') : path.join(dist, record.path.slice(1) + '.html')
    await fs.mkdir(path.dirname(filename), { recursive: true })
    await fs.writeFile(filename, html)
    manifest.push({ path: record.path, canonical: record.canonical, noindex: record.noindex, bytes: Buffer.byteLength(html) })
  }
  const missing = await renderPage('/__not_a_real_page__')
  const missingMeta = pageMetadata('/__not_a_real_page__')
  const missingHtml = template.replace(/<title>[^<]*<\/title>/, '<title>' + escape(missingMeta.title) + '</title>').replace('content="index, follow"', 'content="noindex, follow"').replace('<div id="root"></div>', '<div id="root" data-prerendered="true" data-prerender-path="/__not_a_real_page__">' + missing + '</div>')
  await fs.writeFile(path.join(dist, '404.html'), missingHtml)
  const gonePage = records.find((record) => record.path === '/410')
  if (gonePage) await fs.copyFile(path.join(dist, '410.html'), path.join(dist, '410.html'))
  const gonePaths = [...retired410PathsSet]
  await fs.writeFile(path.join(dist, 'gone-paths.json'), JSON.stringify([...new Set(gonePaths)], null, 2))
  const canonicalPaths = [...new Set(records.filter((record) => !record.noindex).map((record) => record.canonical))]
  const seoEntries = indexableSeoRecords().filter((item) => canonicalPaths.includes('https://www.personalfitness.id' + (item.path === '/' ? '/' : item.path)))
  // Use recorded editorial revisions, never the deployment date for an unchanged page.
  const history = JSON.parse(await fs.readFile(path.join(root, 'src/data/seo/changelog.json'), 'utf8'))
  const revised = new Map()
  for (const { page, date } of history.entries) if (date > (revised.get(page) || '')) revised.set(page, date)
  for (const item of seoEntries) {
    const updated = revised.get(item.path)
    if (updated && updated > item.lastmod) item.lastmod = updated
  }
  const urlset = (entries) => '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries.map((item) => '  <url><loc>https://www.personalfitness.id' + (item.path === '/' ? '/' : item.path) + '</loc><lastmod>' + item.lastmod + '</lastmod></url>').join('\n') + '\n</urlset>\n'
  const pagesXml = urlset(seoEntries.filter((item) => item.group === 'page'))
  const postsXml = urlset(seoEntries.filter((item) => item.group === 'post'))
  const latest = (entries) => entries.reduce((max, item) => item.lastmod > max ? item.lastmod : max, '2026-11-12')
  const pagesLatest = latest(seoEntries.filter((item) => item.group === 'page'))
  const postsLatest = latest(seoEntries.filter((item) => item.group === 'post'))
  const indexXml = '<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <sitemap><loc>https://www.personalfitness.id/sitemap-pages.xml</loc><lastmod>' + pagesLatest + '</lastmod></sitemap>\n  <sitemap><loc>https://www.personalfitness.id/sitemap-posts.xml</loc><lastmod>' + postsLatest + '</lastmod></sitemap>\n</sitemapindex>\n'
  for (const [name, xml] of [['sitemap.xml', indexXml], ['sitemap-pages.xml', pagesXml], ['sitemap-posts.xml', postsXml]]) {
    await fs.writeFile(path.join(dist, name), xml)
    await fs.writeFile(path.join(root, 'public', name), xml)
  }
  const robots = 'User-agent: *\nAllow: /\nDisallow: /villademo\nSitemap: https://www.personalfitness.id/sitemap.xml\n# Citation file: https://www.personalfitness.id/llms.txt\n'
  await fs.writeFile(path.join(dist, 'robots.txt'), robots)
  await fs.writeFile(path.join(root, 'public', 'robots.txt'), robots)
  await fs.writeFile(path.join(dist, 'route-manifest.json'), JSON.stringify(manifest, null, 2))
  let revision = process.env.VERCEL_GIT_COMMIT_SHA || process.env.GITHUB_SHA || ''
  if (!revision) { try { revision = execFileSync('git', ['rev-parse', 'HEAD'], {encoding:'utf8'}).trim() } catch { revision = 'local' } }
  await fs.writeFile(path.join(dist, 'build-info.json'), JSON.stringify({revision, builtAt: new Date().toISOString()}))
  console.log('Prerendered ' + manifest.length + ' complete pages, ' + seoEntries.length + ' canonical sitemap URLs and a genuine 404 page.')
} finally { await server.close() }
