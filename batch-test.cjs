const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('fs'),{crc32}=require('node:zlib')
const base=process.env.TEST_URL||'http://127.0.0.1:4174/'
const dir='output/batch/'
fs.mkdirSync(dir,{recursive:true})
function unpack(path){
 const buf=fs.readFileSync(path),files={}
 let i=0
 while(buf.readUInt32LE(i)===0x04034b50){
 assert.equal(buf.readUInt16LE(i+8),0)
 const size=buf.readUInt32LE(i+18),len=buf.readUInt16LE(i+26)
 const name=buf.toString('utf8',i+30,i+30+len)
 const body=buf.subarray(i+30+len,i+30+len+size)
 assert.equal(crc32(body),buf.readUInt32LE(i+14))
 assert(!files[name]);files[name]=body
 i+=30+len+size
 }
 assert.equal(buf.readUInt32LE(i),0x02014b50)
 assert.equal(buf.readUInt32LE(buf.length-22),0x06054b50)
 assert.equal(buf.readUInt16LE(buf.length-12),Object.keys(files).length)
 return files
}
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-precise-memory-info']})
 try{
 const mobile=process.argv.includes('--mobile'),fail=process.argv.includes('--failure')
 const p=await b.newPage({viewport:{width:mobile?390:1366,height:mobile?844:960},isMobile:mobile,hasTouch:mobile,permissions:['clipboard-read','clipboard-write']})
 p.setDefaultTimeout(12000)
 const errors=[]
 p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)})
 const slug=fail?'e-readers-overall-ko':'board-games-families-kids-ko'
 const shot=async(name,selector)=>{
 await p.locator(selector).first().evaluate(x=>x.scrollIntoView())
 await p.waitForTimeout(180)
 assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
 await p.screenshot({path:'docs/batch-'+(mobile?'mobile-':'')+name+'.jpg',quality:90})
 }
 const history=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('arena.workspace.v1')||'{}').history||[])
 const download=async(el,file)=>{
 const pending=p.waitForEvent('download');await el.click()
 const d=await pending,path=dir+(file||d.suggestedFilename())
 await d.saveAs(path);return path
 }
 const finish=async()=>{await p.waitForSelector('#make:enabled',{timeout:100000});console.log(await p.innerText('#overall'),await p.innerText('#tasks'))}
 await p.goto(base+'questions/'+slug);await p.waitForSelector('body[data-ready]')
 await p.click('[data-all=no]');assert(!await p.getAttribute('#prepare','href'))
 await p.check('[data-pick][value=battle]');assert(!String(await p.getAttribute('#prepare','href')).includes('batch='))
 if(process.argv.includes('--single')){
 await p.click('#prepare');await p.waitForSelector('#make:enabled')
 assert(!await p.locator('.queue').count())
 await p.click('#make');await p.waitForSelector('#save:visible',{timeout:60000})
 const file=await download(p.locator('#save'),'single.mp4')
 assert.equal((await history()).length,1)
 assert.deepEqual(errors,[])
 console.log(file,fs.statSync(file).size);return
 }
 await p.click('[data-all=yes]')
 assert.equal(await p.locator('[data-pick]:checked').count(),fail?4:5)
 if(mobile){await p.uncheck('[data-pick][value=hidden]');await p.uncheck('[data-pick][value=solo]');await p.uncheck('[data-pick][value=conflict]')}
 if(!fail)await shot('select','.choices')
 await p.click('#prepare');await p.waitForSelector('.queue')
 await p.click('[title=Violet]');await p.fill('#channel','오늘의 픽')
 await p.selectOption('#speed','fast')
 await p.click('.queue summary')
 await p.selectOption('[data-override="1"]','normal')
 await p.click('.queue summary')
 await p.click('[data-preview="1"]')
 assert(!await p.isVisible('#layout'))
 assert.equal(await p.innerText('#length'),'예상 20초')
 await p.click('[data-preview="0"]')
 assert(await p.isVisible('#layout'))
 assert.equal(await p.inputValue('#channel'),'오늘의 픽')
 assert.equal(await p.innerText('#length'),'예상 16.4초')
 if(!fail)await shot('studio','.queue')
 if(fail){
 await p.evaluate(()=>{
 const create=URL.createObjectURL
 let count=0
 URL.createObjectURL=function(blob){
 if(blob.type==='video/mp4'&&++count===2)throw Error('테스트용 MP4 URL 생성 오류')
 return create.call(this,blob)
 }
 })
 }
 await p.evaluate(()=>{
 window.samples=[];window.completed=[]
 const sample=()=>samples.push(performance.memory.usedJSHeapSize)
 sample();window.timer=setInterval(sample,100)
 window.addEventListener('arena-created',e=>completed.push([e.detail.story.kind,performance.now()]))
 window.begin=performance.now()
 })
 await p.click('#make');await p.waitForSelector('#cancelPack:visible')
 if(!fail){await p.waitForFunction(()=>document.querySelector('#overallMeter').value>12);await shot('progress','.pack')}
 await finish()
 const count=mobile?2:5
 if(fail){
 assert.equal((await history()).length,3)
 assert((await p.innerText('#results')).includes('테스트용'))
 assert.equal(Object.keys(unpack(await download(p.locator('#packZip'),'partial.zip'))).length,8)
 await shot('failure','.pack')
 await p.click('#failedOnly');await finish()
 assert.equal((await history()).length,4)
 assert((await history()).some(r=>r.comparison?.week==='2026-12-20'))
 await p.locator('[data-redo]').first().click();await finish()
 assert.equal((await history()).length,5)
 await p.reload();await p.waitForSelector('.queue')
 await p.click('#make')
 await p.waitForFunction(()=>document.querySelectorAll('#tasks b')[0].textContent==='제작 완료')
 await p.click('#cancelPack');await finish()
 assert.equal((await history()).length,6)
 assert.equal(await p.locator('#results video').count(),1)
 assert.equal(Object.keys(unpack(await download(p.locator('#packZip'),'cancelled.zip'))).length,4)
 await shot('cancel','.pack')
 }else{
 const metrics=await p.evaluate(()=>{clearInterval(timer);return {heapMiB:[samples[0],Math.max(...samples),samples.at(-1)].map(v=>(v/1048576).toFixed(2)),times:completed.map(([k,t])=>[k,Math.round(t-begin)])}})
 console.log(metrics)
 assert.equal((await history()).length,count)
 assert.equal(new Set((await history()).map(x=>x.kind)).size,count)
 assert.equal(await p.locator('#results video').count(),count)
 const videos=await p.locator('.result video').evaluateAll(async list=>{
 const out=[]
 for(const v of list){v.muted=true;await v.play();v.pause();out.push([v.videoWidth,v.videoHeight,v.duration])}
 return out
 })
 await p.locator('.result video').evaluateAll(list=>Promise.all(list.map(v=>new Promise(resolve=>{v.onseeked=resolve;v.currentTime=v.duration-1}))))
 await shot('results','.result')
 console.log(videos)
 for(const [w,h,d] of videos)assert(w===1080&&h===1920&&d>15&&d<21)
 const texts=await p.locator('.result textarea').evaluateAll(list=>list.map(x=>x.value))
 assert.equal(new Set(texts).size,count*2)
 await p.locator('.result .outputRow button').first().click()
 assert.equal(await p.evaluate(()=>navigator.clipboard.readText()),texts[0])
 const files=unpack(await download(p.locator('#packZip'),mobile?'mobile.zip':'board-games.zip'))
 assert.equal(Object.keys(files).length,count*2+2)
 for(const [i,el] of (await p.locator('.outputRow a').all()).entries()){
 const path=await download(el,(mobile?'mobile-':'')+i+'.mp4')
 const key=Object.keys(files).find(k=>k.includes('/0'+(i+1)+'-')&&k.endsWith('.mp4'))
 assert(files[key].equals(fs.readFileSync(path)))
 assert(files[key.slice(0,key.lastIndexOf('/')+1)+'caption.txt'].toString().includes(texts[i*2+1]))
 }
 assert(files['AI-Arena-Content-Pack/sources.txt'].toString().includes(slug))
 }
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
