const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('fs')
const base=process.env.TEST_URL||'http://127.0.0.1:4174/'
const songs=require('./music/list.js').tracks
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 fs.mkdirSync('output/music',{recursive:true})
 const p=await b.newPage({viewport:{width:1366,height:930}})
 p.setDefaultTimeout(15000)
 const errors=[],requests=[]
 p.on('request',r=>{if(r.url().endsWith('.m4a'))requests.push(r.url())})
 p.on('pageerror',e=>{console.error(e);errors.push(e.message)})
 await p.addInitScript(()=>{
 const start=AudioBufferSourceNode.prototype.start,stop=AudioBufferSourceNode.prototype.stop
 window.active=new Set()
 AudioBufferSourceNode.prototype.start=function(...args){
 window.active.add(this)
 this.addEventListener('ended',()=>window.active.delete(this))
 if(!this.loop)window.reference=this.buffer
 return start.apply(this,args)
 }
 AudioBufferSourceNode.prototype.stop=function(...args){window.active.delete(this);return stop.apply(this,args)}
 })
 const go=async(path='?page=make&slug=board-games-families-kids-ko&kind=reverse')=>{
 await p.goto(base+path);await p.waitForSelector('#make:enabled')
 assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
 }
 await go()
 assert.equal(requests.length,0)
 assert(await p.isChecked('#bgmOn'));assert.equal(await p.inputValue('#bgmVolume'),'35')
 assert.equal(await p.getAttribute('[data-song][aria-pressed=true]','data-song'),'Arena')
 await p.click('#music summary')
 const shot=async name=>{
 await p.locator('#music').evaluate(x=>x.scrollIntoView({block:'center'}))
 await p.screenshot({path:'docs/bgm-'+name+'.jpg',quality:90})}
 await shot('pc')
 for(const {name,frames} of songs){
 await p.click('[data-listen='+name+']')
 await p.waitForFunction(name=>document.querySelector('#musicHint').textContent.includes(name+' 미리 듣는 중'),name)
 await p.waitForTimeout(180)
 const check=await p.evaluate(()=>{
 const x=[...active][0],a=x.buffer.getChannelData(0)
 return [active.size,a.length,x.context.state,Math.abs(a[0]-a.at(-1)),a.subarray(0,9600).some(v=>Math.abs(v)>.05)]
 })
 console.log(name,check)
 assert(check[0]===1&&check[1]===frames&&check[2]==='running'&&check[3]<.15&&check[4])
 }
 await p.click('[data-listen=Minimal]');assert.equal(await p.evaluate(()=>active.size),0)
 await p.click('[data-listen=Arena]')
 await p.waitForFunction(()=>active.size===1)
 assert.equal(requests.length,10)
 await p.click('#play');await p.waitForFunction(()=>window.reference)
 assert.equal(await p.evaluate(()=>active.size),1)
 await p.click('[data-listen=Focus]');await p.waitForFunction(()=>[...active][0]?.loop)
 assert.equal(await p.evaluate(()=>active.size),1)
 await p.click('[data-song=Pulse]')
 if(!await p.isVisible('#bgmVolume'))await p.click('#advanced summary');await p.locator('#bgmVolume').fill('53')
 await go('?page=make&slug=e-readers-overall-ko')
 assert.equal(await p.inputValue('#bgmVolume'),'53')
 assert.equal(await p.getAttribute('[data-song][aria-pressed=true]','data-song'),'Pulse')
 async function exportCheck(label){
 await p.evaluate(()=>window.reference=null)
 await p.click('#play');await p.waitForFunction(()=>!!window.reference)
 await p.click('#play')
 await p.click('#make');await p.waitForSelector('#save:visible',{timeout:90000})
 const download=p.waitForEvent('download');await p.click('#save')
 await(await download).saveAs('output/music/'+label+'.mp4')
 const result=await p.evaluate(async()=>{
 const el=document.querySelector('main video')
 el.muted=false;await el.play();await new Promise(r=>setTimeout(r,220));el.pause()
 const decoded=await new OfflineAudioContext(2,1,48000).decodeAudioData(await(await fetch(el.src)).arrayBuffer())
 const x=reference.getChannelData(0),y=decoded.getChannelData(0)
 let best=-1,lag=0,peak=0
 for(const v of y)peak=Math.max(peak,Math.abs(v))
 for(let i=-128;i<3200;i++){
 let xy=0,xx=0,yy=0
 for(let k=400;k<x.length-3400;k+=277){xy+=x[k]*y[k+i];xx+=x[k]**2;yy+=y[k+i]**2}
 const c=xy/Math.sqrt(xx*yy)
 if(c>best){best=c;lag=i}
 }
 const rms=(a,b)=>{let sum=0;for(let i=a;i<b;i++)sum+=y[i+lag]**2;return Math.sqrt(sum/(b-a))}
 return {best,lag,peak,time:el.currentTime,bed:rms(7200,28800),fx:rms(38400,41800),end:rms(959500,960000)}
 })
 console.log(label,result)
 assert(result.time>0&&result.best>.94&&Math.abs(result.lag)<1600&&result.peak<1&&result.end<.01)
 return result
 }
 const on=await exportCheck('Pulse-53')
 await p.uncheck('#bgmOn');await go('?page=make&slug=e-readers-overall-ko')
 assert(!await p.isChecked('#bgmOn'))
 const off=await exportCheck('FX-only')
 assert(on.bed>.03&&off.bed<.001&&off.fx>.10&&on.fx>.10)
 await p.check('#bgmOn')
 await p.click('#music summary');await p.click('[data-song=Arena]')
 if(!await p.isVisible('#bgmVolume'))await p.click('#advanced summary');await p.locator('#bgmVolume').fill('35')
 const normal=await exportCheck('Arena-35')
 assert(normal.bed>.015&&normal.bed<on.bed)
 const lengths=await p.evaluate(async()=>{
 const {mix}=await import('/bgm.js')
 return [2.75,11.2,20,47.125].map(len=>{
 const empty=new AudioBuffer({length:len*48000,numberOfChannels:2,sampleRate:48000})
 const a=mix(empty,reference,70,[]).getChannelData(0)
 return [a.length,a[0],a.at(-1),a.slice(-22000,-11000).some(v=>Math.abs(v)>.02)]
 })
 })
 console.log(lengths);assert(lengths.every(x=>!x[1]&&!x[2]&&x[3]))
 for(const width of [320,390,430]){
 const m=await b.newPage({viewport:{width,height:844},isMobile:true,hasTouch:true})
 await m.goto(base+'?page=make&slug=board-games-families-kids-ko&kind=reverse')
 await m.tap('#music summary');await m.tap('[data-listen=Arena]');await m.waitForFunction(()=>document.querySelector('#musicHint').textContent.includes('듣는 중'))
 await m.locator('#music').evaluate(x=>x.scrollIntoView({block:'center'}))
 assert(await m.evaluate(()=>document.body.scrollWidth<=innerWidth))
 if(width===390)await m.screenshot({path:'docs/bgm-mobile.jpg',quality:90})
 await m.tap('[data-song=Discovery]');await m.tap('#make')
 await m.waitForSelector('#save:visible',{timeout:90000})
 if(width===390){const dl=m.waitForEvent('download');await m.click('#save');await(await dl).saveAs('output/music/Discovery-reverse.mp4')}
 console.log(width,await m.innerText('#status'))
 await m.close()
 }
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
