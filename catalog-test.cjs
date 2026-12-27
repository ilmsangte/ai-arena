const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 const base=process.env.TEST_URL||'http://127.0.0.1:4174/'
 const p=await browser.newPage({viewport:{width:320,height:780},isMobile:true,hasTouch:true})
 p.setDefaultTimeout(12000)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 const data=await (await p.request.get(base+'catalog.json')).json()
 const grouped={}
 for(const q of [...data.items,...data.reports]){
 for(const s of q.stories){
 const url=base+'?page=make&slug='+q.slug+'&kind='+s.kind
 await p.goto(url,{waitUntil:'domcontentloaded'})
 await p.waitForSelector('#make:enabled')
 await p.click('#script summary')
 const sizes=await p.evaluate(times=>{
 const el=document.querySelector('#seek')
 for(const at of times){el.value=at;el.dispatchEvent(new Event('input'))}
 return [innerWidth,document.body.scrollWidth]
 },s.scenes.map(v=>v.at+2.6))
 assert.equal(sizes[0],sizes[1],url)
 if(s.kind==='unity')assert.equal(new Set(q.rows.map(r=>r.answers[0].id)).size,1)
 if(s.kind==='reverse'){
 const top=require('./rank.js').tally(q.rows,true),votes=t=>q.rows.filter(r=>r.answers[0].id===t.key).length
 assert(votes(top[0])<Math.max(...top.map(votes)))
 }
 if(s.kind==='hidden')assert(require('./rank.js').tally(q.rows,true).some(t=>q.rows.filter(r=>r.answers.some(a=>a.id===t.key)).length>=4&&q.rows.filter(r=>r.answers[0].id===t.key).length<=1))
 grouped[s.kind]=(grouped[s.kind]||0)+1
 }
 }
 console.log(grouped)
 assert.deepEqual(errors,[])
 }finally{await browser.close()}
})()
