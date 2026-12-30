const fs=require('fs'),assert=require('assert/strict'),{chromium}=require('playwright-core'),d=require('./dist/catalog.json')
const base=process.env.TEST_URL||'http://127.0.0.1:4277/',out=__dirname+'/output/wiki/'+(process.env.TEST_URL?'live/':'')
fs.mkdirSync(out,{recursive:true})
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const errors=[]
 for(const width of [1366,390]){
 const p=await b.newPage({viewport:{width,height:width===390?844:950},isMobile:width===390})
 p.setDefaultTimeout(18000)
 p.on('pageerror',e=>{console.log('error',e.message);errors.push(e.message)})
 const go=async x=>{await p.goto(base+x);await p.waitForSelector('body[data-ready]')}
 const shot=async (el,n)=>{await p.locator(el).first().evaluate(x=>x.scrollIntoView());await p.waitForTimeout(240);assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth));await p.screenshot({path:out+n+width+'.jpg'})}
 if(width===1366&&process.argv.includes('--posters')){
 for(const q of d.items)for(const s of q.stories.filter(s=>s.wiki)){
 await go('?page=make&slug='+q.slug+'&kind='+s.kind)
 await p.waitForSelector('#make:enabled')
 await p.evaluate(()=>{let x=document.querySelector('#seek');x.value=4.8;x.dispatchEvent(new Event('input'))})
 const img=await p.locator('canvas').first().evaluate(x=>x.toDataURL('image/jpeg',.83))
 fs.writeFileSync('media/'+q.slug+'-wiki-'+q.week+'.jpg',Buffer.from(img.split(',')[1],'base64'))
 }
 }
 if(process.argv.includes('--posters'))return
 await go('')
 await p.click('[data-tab=wiki]')
 assert.equal(await p.locator('.pickMain').count(),d.items.filter(q=>q.stories.some(s=>s.wiki)).length)
 console.log(width,await p.locator('.pickMain').count())
 await shot('.tabs','home')
 await p.route('**/catalog.json',async route=>{
 await new Promise(resolve=>setTimeout(resolve,900))
 await route.continue()
 },{times:1})
 await p.click('.pickMain[href*="film-hollywood"]')
 assert(await p.locator('[data-all=no]').isDisabled())
 await p.waitForSelector('body[data-ready] #script')
 console.log((await p.innerText('#script')).slice(0,110))
 assert.equal(await p.locator('#script a[href*="per-article"]').count(),5)
 await p.click('[data-all=no]')
 for(const kind of ['wiki','battle'])await p.check('[data-pick][value='+kind+']')
 await shot('.choices','selection')
 assert.match(await p.getAttribute('#prepare','href'),/batch=/)
 await p.click('#prepare')
 await p.waitForSelector('.queue')
 await p.click('[title=Ocean]');await p.selectOption('#speed','fast')
 await p.click('[data-preview="1"]')
 await shot('canvas','editor')
 if(width===390){
 await go('')
 await p.click('.pick:has(.pickMain[href*="tools-software"]) .primary')
 await p.waitForSelector('#make:enabled')
 await p.click('#make')
 await p.waitForSelector('#save:visible',{timeout:90000})
 const pending=p.waitForEvent('download')
 await p.click('#save')
 await (await pending).saveAs(out+'developer.mp4')
 console.log('mobile single',fs.statSync(out+'developer.mp4').size)
 continue
 }
 if(process.argv.includes('--skip'))continue
 const start=Date.now()
 await p.click('#make')
 await p.waitForSelector('#packZip:enabled',{timeout:150000})
 console.log('sec',(Date.now()-start)/1000,await p.innerText('#tasks'))
 const dl=p.waitForEvent('download')
 await p.click('#packZip')
 await (await dl).saveAs(out+'pack.zip')
 const vids=p.locator('.result video')
 assert.equal(await vids.count(),2)
 for(let i=0;i<2;i++){
 const v=vids.nth(i)
 await v.evaluate(async v=>{v.muted=true;await v.play()})
 await p.waitForTimeout(350)
 console.log(await v.evaluate(v=>{v.pause();return [v.currentTime,v.duration,v.videoWidth,v.videoHeight,v.webkitAudioDecodedByteCount]}))
 }
 await shot('.result','result')
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('arena.workspace.v1')).history.length),2)
 }
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1})
