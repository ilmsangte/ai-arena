const assert=require('node:assert/strict'),{parseHTML}=require('linkedom')
;(async()=>{
 const base='https://ai-arena-genrank.vercel.app'
 const get=async url=>{const r=await fetch(process.env.TEST_URL?url.replace(base+'/',process.env.TEST_URL):url);assert(r.ok,url+' '+r.status);return r}
 const map=await(await get(base+'/sitemap.xml')).text(),urls=[...map.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])
 const titles=new Set,descriptions=new Set,images=new Set
 const queue=urls.slice()
 await Promise.all(Array.from({length:5},async()=>{while(queue.length){const url=queue.shift()
 const html=await(await get(url)).text(),{document:d}=parseHTML(html)
 titles.add(d.title);descriptions.add(d.querySelector('meta[name=description]').content)
 const image=d.querySelector('meta[property="og:image"]').content
 assert((await get(image)).headers.get('content-type').includes('image/jpeg'))
 images.add(image)
 assert.equal(d.querySelector('link[rel=canonical]').href,url)
 if(url.includes('/questions/')){assert.equal(d.querySelectorAll('.models .answer').length,18);assert(d.querySelector('.credit a').href.includes('/q/'))}
 else if(url.includes('/brands/'))assert(d.querySelector('.answer')&&d.querySelector('a[href^="/questions/"]'))
 else if(url.includes('/reports/'))assert(d.querySelector('#script')&&d.querySelectorAll('#script a[href*="/ko-kr/q/"]').length>=16)
 else assert(d.querySelector('.row'))
 }}))
 console.log(urls.length,titles.size,descriptions.size,images.size)
 for(const group of [titles,descriptions,images])assert.equal(group.size,urls.length)
 assert(urls.length>21)
 console.log(await(await get(base+'/robots.txt')).text())
})()
