const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('fs')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const base=process.env.TEST_URL||'http://127.0.0.1:4174/'
 const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
 const errors=[]
 p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)})
 p.setDefaultTimeout(16000)
 const go=async path=>{await p.goto(base+path);await p.waitForSelector('body[data-ready]');assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth),path)}
 const capture=async name=>p.screenshot({path:'docs/'+name+'.jpg',quality:88})
 await go('')
 await p.locator('#discover').evaluate(x=>x.scrollIntoView());await capture('new-feed')
 const d=await (await p.request.get(base+'catalog.json')).json()
 const list=[...d.items,...d.reports]
 const work=new Map()
 for(const q of list)for(const s of q.stories){
 assert(Number.isFinite(s.score))
 if(!work.has(s.kind)||q.slug.startsWith('board-games'))work.set(s.kind,q)
 }
 for(const k of ['reverse','hidden','solo','survey','conflict','unity','market','change']){
 await p.click('[data-tab='+k+']');assert(await p.locator('.pick').count()>0)
 }
 fs.mkdirSync('output',{recursive:true})
 for(const [kind,q] of work){
 const path=(q.survey?'?page=detail&slug=survey&':'questions/'+q.slug+'?')+'kind='+kind
 await go(path)
 await p.click('#script summary')
 if(kind==='reverse'){
 await p.locator('.choices').evaluate(x=>x.scrollIntoView());await capture('new-options')
 await p.locator('#script').evaluate(x=>x.scrollIntoView());await capture('new-proof')
 }
 await p.click('[data-task=saved]')
 await p.click('.plan a.primary');await p.waitForSelector('#make:enabled')
 await p.click('#make')
 await p.waitForSelector('#save:visible',{timeout:90000})
 const event=p.waitForEvent('download');await p.click('#save')
 const file='output/'+kind+'.mp4'
 await(await event).saveAs(file)
 assert(fs.statSync(file).size>100000)
 const v=p.locator('main video')
 await v.evaluate(async el=>{el.muted=true;await el.play();el.pause()})
 const dims=await v.evaluate(el=>[el.videoWidth,el.videoHeight,el.duration])
 assert(dims[0]===1080&&dims[1]===1920&&Math.abs(dims[2]-20)<.1)
 await v.evaluate(el=>new Promise(r=>{el.onseeked=r;el.currentTime=18.9}))
 await v.evaluate(el=>el.controls=false)
 await v.screenshot({path:'docs/result-'+kind+'.jpg',quality:90})
 console.log(kind,q.slug,await p.innerText('#status'))
 }
 await go('workspace?view=history')
 assert.equal(await p.locator('.workline').count(),work.size)
 await p.click('[data-key=saved]');assert.equal(await p.locator('.workline').count(),work.size)
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
