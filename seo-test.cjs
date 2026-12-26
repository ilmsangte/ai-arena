const assert=require('node:assert/strict'),{parseHTML}=require('linkedom')
;(async()=>{
 const base='https://ai-arena-genrank.vercel.app'
 const get=async url=>{const r=await fetch(url);assert(r.ok,url+' '+r.status);return r}
 const map=await(await get(base+'/sitemap.xml')).text(),urls=[...map.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
 const titles=new Set,descriptions=new Set,images=new Set
 for(const url of urls){
 const html=await(await get(url)).text(),{document:d}=parseHTML(html)
 titles.add(d.title);descriptions.add(d.querySelector('meta[name=description]').content)
 const image=d.querySelector('meta[property="og:image"]').content
 assert((await get(image)).headers.get('content-type').includes('image/jpeg'))
 images.add(image)
 assert.equal(d.querySelector('link[rel=canonical]').href,url)
 if(url.includes('/questions/')){assert.equal(d.querySelectorAll('.models .answer').length,18);assert(d.querySelector('.credit a').href.includes('/q/'))}
 else assert(d.querySelector('.row'))
 }
 console.log(urls.length,titles.size,descriptions.size,images.size)
 assert.equal(images.size,21)
 console.log(await(await get(base+'/robots.txt')).text())
})()
