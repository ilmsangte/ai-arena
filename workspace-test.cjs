const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 const p=await browser.newPage({viewport:{width:360,height:800},isMobile:true,hasTouch:true})
 const base=process.env.TEST_URL||'http://127.0.0.1:4174/'
 const go=async path=>{await p.goto(base+path);await p.waitForSelector('body[data-ready]')}
 await go('');await p.click('[data-tab=conflict]')
 await p.click('[data-task=interests][data-key=products]')
 const first=()=>p.locator('.pickMain').first().getAttribute('href')
 const link=await first()
 assert(link.includes('e-readers-overall-ko'))
 await p.locator('.pick [data-task=saved]').first().click()
 await p.locator('.pick .primary').first().click()
 await p.click('#make')
 await p.waitForSelector('#save:visible',{timeout:90000})
 await go('');await p.click('[data-tab=conflict]')
 assert.notEqual(await first(),link)
 await p.click('[data-task=hide]')
 assert.equal(await p.locator('.pickMain').count(),2)
 await go('workspace')
 assert.equal(await p.locator('.workline').count(),1)
 await p.click('[data-key=recent]');assert.equal(await p.locator('.workline').count(),1)
 const file='./.cache/ko-e-readers-overall-ko-2026-12-20.json'
 if(!require('fs').existsSync(file)){console.log('interest, bookmark, priority, hide and history OK. No prior edition cache, skipping change test.');return}
 const previous=require(file)
 const sample=structuredClone(require('./dist/catalog.json'))
 const idx=sample.items.findIndex(q=>q.slug===previous.slug)
 sample.items[idx]={...sample.items[idx],...previous}
 await p.route('**/catalog.json',r=>r.fulfill({json:sample}),{times:1})
 await go('');await p.click('[data-tab=conflict]')
 assert.equal(await first(),link)
 assert((await p.locator('.pick').first().innerText()).includes('결과 변경'))
 await go('workspace?view=changes')
 assert.equal(await p.locator('.workline').count(),1)
 console.log('interest, bookmark, unmade priority, hide, history and different edition OK')
 }finally{await browser.close()}
})()
