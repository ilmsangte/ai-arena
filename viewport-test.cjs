const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('fs')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const width of [360,390,430,768,1440]){
 const p=await b.newPage({viewport:{width,height:900},isMobile:width<900,hasTouch:width<900})
 p.setDefaultTimeout(12000)
 const go=async path=>{await p.goto(process.env.TEST_URL+path);await p.waitForSelector('body[data-ready]')}
 const check=async(name,selector)=>{
 const btn=p.locator(selector).first()
 await btn.click({trial:true})
 const metrics=await p.evaluate(s=>{
 const el=document.querySelector(s),rect=e=>e.getBoundingClientRect()
 const texts=[el,...document.querySelectorAll('h1,.editor summary')].filter(x=>x.clientWidth&&x.scrollWidth>x.clientWidth+2)
 return [document.body.scrollWidth,Math.round(rect(el).height),texts.map(x=>x.innerText),getComputedStyle(document.querySelector('.studio')||el).gridTemplateColumns,getComputedStyle(document.querySelector('h1')||el).fontSize]
 },selector)
 console.log(width,name,...metrics)
 if(metrics[0]>width)console.log(await p.evaluate(()=>[...document.querySelectorAll('*')].filter(x=>x.getBoundingClientRect().right>innerWidth).slice(0,6).map(x=>[x.tagName,x.className,x.getBoundingClientRect().right])))
 assert(metrics[0]<=width&&metrics[2].length===0)
 await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(350)
 if(!process.env.CHECK_ONLY)await p.screenshot({path:'docs/live/'+name+width+'.jpg',quality:84})
 }
 await go('');await check('start','.create')
 if(width===390){const dl=p.waitForEvent('download');await p.click('.screen a[download],a[download]');assert(!(await(await dl).failure()))}
 await p.click('.create');await p.waitForSelector('[data-all=yes]');await p.click('[data-all=yes]');await check('choices','#prepare')
 await p.click('#prepare');await p.waitForSelector('#make:enabled');await p.waitForSelector('canvas:visible')
 await check('studio','#make')
 if(width===390){await p.fill('#channel','오늘의 픽');await p.locator('#channel').blur();await p.reload();await p.waitForSelector('#make:enabled');assert.equal(await p.inputValue('#channel'),'오늘의 픽')}
 await p.close()
 }
 }finally{await b.close()}
})()
