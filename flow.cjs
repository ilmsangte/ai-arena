const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{
const browser=await chromium.launch({channel:'chrome'})
try{
const p=await browser.newPage({ignoreHTTPSErrors:process.env.LOCAL_TLS==="1",viewport:{width:1280,height:880}})
p.setDefaultTimeout(15000)
p.on('pageerror',e=>console.log(e.message))
p.on('console',m=>{if(m.type()==='error')console.log(m.text())})
const home=process.env.TEST_URL||'http://127.0.0.1:4174/'
for(const [cat,word,name] of [['products','전자책','reader'],['software','음성','voice'],['content','미스터리','novel']]){
if(name==='novel')await p.setViewportSize({width:390,height:844})
await p.goto(home);await p.waitForSelector('.row')
const snap=async id=>{await p.screenshot({path:name+id+'.png'});assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))}
await snap('home')
await p.click('[data-id='+cat+']')
await p.fill('input[type=search]',word)
await p.click('.row')
await p.waitForSelector('aside')
assert.equal(await p.locator('.models .answer').count(),18)
console.log(await p.innerText('aside'))
await snap('detail')
await p.click('aside a.primary');await p.waitForSelector('#make:enabled')
if(name==='reader'){await p.fill('#channel','AI Arena Studio');await p.setInputFiles('#icon','logo.png');await p.waitForSelector('#make:enabled');await p.selectOption('#layout','1')}
else assert.equal(await p.inputValue('#channel'),'AI Arena Studio')
if(name==='voice')await p.selectOption('#layout','2')
await snap('studio')
await p.click('#make')
await p.waitForFunction(()=>/완료|실패/.test(document.querySelector('#status').textContent),null,{timeout:90000})
console.log(await p.innerText('#status'))
let dl=p.waitForEvent('download');await p.click('#save');await(await dl).saveAs(name+'.mp4')
console.log(await p.evaluate(()=>{let v=document.querySelector('video');return [v.videoWidth,v.videoHeight,v.duration]}))
}
}finally{await browser.close()}
})()
