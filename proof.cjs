const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('fs')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 const base=process.env.TEST_URL||'http://127.0.0.1:4174/'
 try{
 for(const width of [1366,390,320]){
 const p=await b.newPage({viewport:{width,height:width>720?930:844},isMobile:width<720,hasTouch:width<720})
 p.setDefaultTimeout(15000)
 p.on('pageerror',e=>console.log('Error',e.message))
 async function snap(id){
 await p.waitForTimeout(250)
 const w=await p.evaluate(()=>[innerWidth,document.body.scrollWidth])
 console.log(width,id,w)
 if(width!==320)await p.screenshot({path:'docs/'+(width>720?'pc':'mobile')+'-'+id+'.jpg',quality:87})
 assert(w[1]<=w[0])
 }
 await p.goto(base)
 await p.waitForSelector('.screen video')
 await p.waitForFunction(()=>document.querySelector('.screen video')?.currentTime>3.05)
 await snap('home')
 let download=p.waitForEvent('download');await p.click('a[download]');const file=await(await download).path();assert.equal(fs.statSync(file).size,fs.statSync('media/sample.mp4').size)
 await p.locator('#discover').evaluate(el=>el.scrollIntoView())
 await snap('recommend')
 await p.click('nav a[href="/explore"]')
 await p.waitForSelector('.row')
 await snap('explore')
 await p.click('[data-id=products]')
 await p.waitForURL(/categories\/products/)
 await p.fill('input[type=search]','zzzzzz');await p.waitForSelector('#list .panel')
 await p.fill('input[type=search]','전자책');await p.click('.row');await p.waitForSelector('.plan')
 await snap('detail');await p.waitForSelector('body[data-ready]');await p.click('#samplePlan');await p.waitForSelector('#inlinePlan canvas');await p.click('#samplePlan')
 await p.click('.plan a.primary');await p.waitForSelector('#make:enabled')
 await snap('studio')
 await p.locator('#make').evaluate(el=>el.scrollIntoView({block:'center'}))
 await snap('settings')
 if(width!==320){
 await p.click('#make');await p.waitForSelector('#save:visible',{timeout:90000})
 await p.locator('#save').evaluate(el=>el.scrollIntoView({block:'center'}))
 await snap('complete')
 download=p.waitForEvent('download');await p.click('#save');assert(fs.statSync(await(await download).path()).size>100000)
 }
 await p.close()
 }
 }finally{await b.close()}
})()
