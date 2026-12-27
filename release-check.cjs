// Review public HTML without executing JS, then test a new mobile browser profile.
const {parseHTML}=require('linkedom'),{chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('node:fs')
const base=process.env.TEST_URL||'http://127.0.0.1:4174/'
const origin='https://ai-arena-genrank.vercel.app/'
const url='https://www.genrank.com/'
const slug='board-games-families-kids-ko'
const out=process.env.PROOF_DIR||'output/review'
fs.mkdirSync(out,{recursive:true})
async function raw(path){
 const r=await fetch(base+path)
 assert.equal(r.status,200,path)
 const html=await r.text()
 assert(!html.includes('질문을 불러오는 중입니다.'),path)
 const {document:d}=parseHTML(html)
 assert.equal(d.querySelector('link[rel=canonical]').href,origin+path)
 return d
}
;(async()=>{
const catalog=await(await fetch(base+'catalog.json')).json()
const home=await raw('')
assert(home.querySelector('.screen video[src]')&&home.querySelector('a[download]'))
assert.equal(home.querySelectorAll('.listing').length,catalog.items.length)
assert(home.querySelectorAll('#discover .pick').length>0)
for(const x of home.querySelectorAll('.pick,.listing,.findings article'))assert(x.querySelector('a[href*="/ko-kr/q/"]'))
const entities=new Set()
let options=0
for(const q of catalog.items){
 const d=await raw('questions/'+q.slug)
 const ref='a[href="'+url+'ko-kr/q/'+q.slug+'"]'
 for(const x of d.querySelectorAll('.plan,.option,.models section,aside,#script'))assert(x.querySelector(ref),q.slug)
 assert.equal(d.querySelectorAll('.option').length,q.stories.length)
 for(const a of d.querySelectorAll('.models a[href*="/ko-kr/e/"]'))entities.add(a.href)
 for(const s of q.stories)if(s.kind==='market')assert(d.querySelector('a[href="'+url+'en-us/q/'+s.comparison.slug+'"]'))
 options+=q.stories.length
}
for(const c of catalog.categories){
 const d=await raw('categories/'+c.id)
 assert(d.querySelector('a[href="'+url+'ko-kr/c/'+c.id+'"]'))
}
for(const s of catalog.reports[0].stories){
 const d=await raw('reports/'+s.kind)
 if(s.kind==='sectors')assert(s.scenes[2].rows.every(([,pct])=>d.querySelector('#script').textContent.includes(pct)))
 assert.equal(d.querySelectorAll('#script a[href*="/ko-kr/q/"]').length,catalog.reports[0].sample.length)
}
console.log({base,options,brandLinks:entities.size})
if(process.argv.includes('--raw'))return
const b=await chromium.launch({channel:'chrome'})
try{
 const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 async function go(path){await p.goto(base+path);await p.waitForSelector('body[data-ready]')}
 async function snap(name,selector){
 if(selector)await p.locator(selector).first().evaluate(x=>x.scrollIntoView({block:'start'}))
 await p.waitForTimeout(320)
 assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth),name)
 await p.screenshot({path:out+'/'+name+'.jpg',quality:90})
 }
 await go('')
 await p.waitForFunction(()=>document.querySelector('.screen video').currentTime>2.9)
 await snap('home')
 await snap('discover','#discover')
 await p.click('.create');await p.waitForSelector('body[data-ready]')
 await p.click('[data-all=yes]')
 assert.equal(await p.locator('[data-pick]:checked').count(),5)
 await snap('select','.choices')
 await p.click('#prepare');await p.waitForSelector('#make:enabled')
 await snap('batch','.queue')
 await snap('editor','.editor')
 await p.click('#make');await p.waitForFunction(()=>document.querySelector('#overallMeter').value>12)
 await snap('progress','.pack')
 await p.waitForSelector('#packZip:enabled',{timeout:120000})
 assert.equal(await p.locator('.result video').count(),5)
 assert.equal(await p.locator('.result .sourceNote a[href*="/ko-kr/q/"]').count(),5)
 await p.locator('.result video').first().evaluate(async v=>{v.muted=true;await v.play();v.pause();await new Promise(resolve=>{v.onseeked=resolve;v.currentTime=v.duration-1})})
 await snap('complete','.result')
 const dl=p.waitForEvent('download')
 await p.click('#packZip');await(await dl).saveAs('output/review-batch.zip')
 await go('workspace?view=history')
 assert.equal(await p.locator('.workline').count(),5)
 await snap('workspace')
 await go('?page=custom');await snap('custom')
 await go('reports/sectors')
 assert.equal(await p.locator('#script a[href*="/ko-kr/q/"]').count(),16)
 await go('?page=make&slug=apps-organizing-personal-life-ko&kind=market')
 await p.click('#make');await p.waitForSelector('#save:visible',{timeout:90000})
 assert.equal(await p.locator('#post .sourceNote a').count(),2)
 await snap('sources','#post .sourceNote')
 assert.deepEqual(errors,[])
 console.log('mobile home, selection, production, ZIP, history, custom, report, market OK')
}finally{await b.close()}
})()
