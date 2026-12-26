const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
const url=process.env.TEST_URL||'http://127.0.0.1:4174/'
const p=await b.newPage()
p.setDefaultTimeout(12000)
for(const status of [429,503]){
 await p.route('**/catalog.json',r=>r.fulfill({status,json:{}}),{times:1})
 await p.goto(url,{waitUntil:'domcontentloaded'})
 const message=await p.innerText('[role=alert]')
 assert(message.includes(status===429?'한도':'연결'))
 await p.click('[role=alert] button');await p.waitForSelector('body[data-ready]')
}
await p.route('**/catalog.json',async r=>{await new Promise(f=>setTimeout(f,2000));await r.fulfill({json:{...require('./snapshot.json'),discoveries:{}}})},{times:1})
await p.goto(url,{waitUntil:'domcontentloaded'})
await p.fill('input[type=search]','전자책')
await p.waitForSelector('[role=status]');await p.waitForSelector('body[data-ready]')
assert.equal(await p.locator('#slow').count(),0);assert.equal(await p.locator('.row').count(),1)
assert((await p.innerText('.picks')).includes('없습니다'))
await p.goto(url+'?page=detail&slug=missing')
await p.waitForSelector('[role=alert]')
await p.goto(url+'?page=detail&slug=e-readers-overall-ko')
await p.waitForSelector('.models')
assert((await p.locator('.models a[href*="/e/"]').count())>0)
await p.addInitScript(()=>{Object.defineProperty(window,'VideoEncoder',{value:undefined})})
await p.click('.plan .primary');await p.waitForSelector('body[data-ready]')
assert(await p.isDisabled('#make'));assert((await p.innerText('#status')).includes('지원하지'))
console.log('429, 503, retry, delay, empty, input persistence, missing, old URL, entity links, unsupported OK')
}finally{await b.close()}
})()
