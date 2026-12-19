import fs from 'node:fs/promises'
import assert from 'node:assert/strict'
const origin='https://www.personalfitness.id'
const expected=process.argv[2]
assert.match(expected||'',/^[a-f0-9]{40}$/,'Pass the exact published commit SHA')
async function request(path,method='GET'){
 const response=await fetch(origin+path,{method,redirect:'manual',signal:AbortSignal.timeout(20000),headers:{'cache-control':'no-cache'}})
 assert.equal(response.status,200,path+': expected HTTP 200')
 return response
}
const build=await (await request('/build-info.json')).json()
assert.equal(build.revision,expected,'Production is serving a different revision')
const local=JSON.parse(await fs.readFile('docs/seo/page-audit.json','utf8'))
const imageRegistry=JSON.parse(await fs.readFile('src/data/page-images.json','utf8'))
const governance=JSON.parse(await fs.readFile('src/data/seo/seo-governance.json','utf8'))
const parked=new Set(governance.routes.filter(r=>r.seo_status==='noindex_parked').map(r=>r.path))
const pages=local.pages.filter(p=>p.indexable||parked.has(p.path))
const redirects=JSON.parse(await fs.readFile('src/data/seo/seo-redirects.json','utf8')).redirects
const seenImages=new Set()
const sitemap=(await (await request('/sitemap-pages.xml')).text())+(await (await request('/sitemap-posts.xml')).text())
const listed=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]).sort()
assert.deepEqual(listed,pages.filter(p=>p.indexable).map(p=>origin+p.path).sort(),'Live XML inventory differs from audited canonical URLs')
let index=0;const results=[]
await Promise.all(Array.from({length:4},async()=>{
 while(index<pages.length){
  const page=pages[index++]
  const response=await request(page.path)
  const html=await response.text()
  const indexable=!parked.has(page.path)
  assert.equal(page.indexable,indexable,page.path+': governance mismatch')
  if(indexable)assert.doesNotMatch(response.headers.get('x-robots-tag')||'',/noindex/i,page.path)
  assert.ok(html.includes('rel="canonical" href="'+(indexable ? origin+page.path : page.canonical)+'"'),page.path+': wrong canonical')
  const robots=indexable?'index, follow':'noindex, follow'
  assert.ok(html.includes('name="robots" content="'+robots+'"'),page.path+': unexpected robots directive')
  const main=html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1]||''
  const words=(main.replace(/<script\b[\s\S]*?<\/script>/g,' ').replace(/<nav\b[\s\S]*?<\/nav>/g,' ').replace(/<[^>]+>/g,' ').match(/[\p{L}\p{N}]+(?:['’.-][\p{L}\p{N}]+)*/gu)||[]).length
  if(page.localMinimum){assert.ok(words>=1000,page.path+': less than 1000 words')}
  const image=imageRegistry[page.path]
  if(image && (indexable || page.localMinimum)) {
    assert.ok(main.includes(image.src),page.path+': primary image absent')
    for(const src of [image.src,image.src.replace('.webp','-640.webp')]) {
      if(seenImages.has(src))continue
      const asset=await request(src,'HEAD')
      assert.ok(asset.headers.get('content-type')?.includes('image/'),src+': wrong image type')
      seenImages.add(src)
    }
  }
  results.push({path:page.path,words})
 }
}))
let next=0
await Promise.all(Array.from({length:4},async()=>{
  while(next<redirects.length){
    const rule=redirects[next++]
    assert.ok(pages.some(p=>p.path===rule.destination),rule.source+': unverified destination')
    for(const path of [rule.source,rule.source+'/']){
      const res=await fetch(origin+path,{method:'GET',redirect:'manual',headers:{'cache-control':'no-cache'},signal:AbortSignal.timeout(20000)})
      await res.body?.cancel()
      assert.equal(res.status,rule.statusCode,path+': wrong redirect status')
      assert.equal(new URL(res.headers.get('location'),origin).href,origin+rule.destination,path+': wrong destination')
    }
  }
}))
assert.equal((await (await request('/build-info.json')).json()).revision,expected,'Revision changed during checks')
console.log(JSON.stringify({passed:true,revision:expected,livePages:results.length,indexable:listed.length,parked:parked.size,images:seenImages.size,redirectTests:redirects.length*2,locationPages:results.filter(p=>local.pages.find(x=>x.path===p.path)?.localMinimum).length,minimumLocationWords:Math.min(...results.filter(p=>local.pages.find(x=>x.path===p.path)?.localMinimum).map(p=>p.words))}))
