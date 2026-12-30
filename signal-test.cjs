const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
const base=process.env.TEST_URL||'http://127.0.0.1:4174/'
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 for(const width of [360,390,430,768,1440]){
 const p=await browser.newPage({viewport:{width,height:900},isMobile:width<720,hasTouch:width<720})
 p.setDefaultTimeout(12000)
 const go=async(path,sel='body[data-ready]')=>{await p.goto(base+path);await p.waitForSelector(sel);assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth),path)}
 await go('')
 assert.equal(await p.locator('.brand').evaluate(el=>getComputedStyle(el).color),'rgb(198, 75, 40)')
 if(await p.locator('[data-tab=wiki]').count()){
 assert(await p.locator('.pick').count()>0)
 await p.click('[data-tab=featured]')
 }
 assert.equal(await p.locator('.pick').count(),3)
 await p.fill('[type=search]','노스페이스')
 assert.equal(await p.locator('.listing').count(),1)
 assert(await p.locator('.row').first().getAttribute('href').then(x=>x.includes('sports-outdoor')))
 await p.fill('[type=search]','')
 await p.locator('.pick .primary').first().click()
 await p.waitForSelector('#make:enabled')
 await go('explore')
 assert(await p.locator('.findings article').count()>0)
 await go('workspace')
 await go('?page=custom')
 await go('verification','main h1')
 await go('verification/errors','main h1')
 await p.close()
 console.log(width,'OK')
 }
 }finally{await browser.close()}
})()
