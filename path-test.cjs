const {chromium}=require('playwright-core'),fs=require('fs'),assert=require('node:assert/strict')
const root=process.env.TEST_URL||'http://127.0.0.1:4277/',out='output/path-'+(root.startsWith('https')?'live':'local')+'/'
fs.mkdirSync(out,{recursive:true})
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
const shot=async(name,sel)=>{
 await p.locator(sel).first().evaluate(el=>el.scrollIntoView({block:'center'}))
 await p.waitForTimeout(400)
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 await p.screenshot({path:out+name+'.jpg'})
}
const download=async(sel,name)=>{
 const [d]=await Promise.all([p.waitForEvent('download'),p.locator(sel).first().click()])
 await d.saveAs(out+name)
 console.log(name,fs.statSync(out+name).size)
}
await p.goto(root);await p.waitForSelector('body[data-ready]')
await shot('story','.clipping')
await p.click('.cutStart .create')
await p.waitForSelector('#make:enabled')
assert(p.url().includes('kind=wiki'))
await shot('editor','#play')
await p.click('#make')
await p.waitForSelector('#save:visible',{timeout:100000})
await download('#save','wiki.mp4')
await download('#saveText','post.txt')
assert(fs.readFileSync(out+'post.txt','utf8').includes('genrank.com/ko-kr/q/film-hollywood'))
await shot('save','#save');await shot('text','#saveText')
await p.goto(root);await p.waitForSelector('body[data-ready]')
await p.click('.cutStart a:not(.create)')
await p.waitForSelector('body[data-ready] #prepare')
await p.click('[data-all=no]')
for(const k of ['wiki','battle'])await p.check('[data-pick][value='+k+']')
await shot('selection','#chooseVideos .option')
await p.click('#prepare');await p.waitForSelector('.queue')
await p.click('#make')
await p.waitForSelector('#packZip:enabled',{timeout:120000})
assert.equal(await p.locator('.result video').count(),2)
await download('#packZip','pair.zip')
await download('.result .outputRow a[download]','battle.mp4')
await shot('zip','#packZip')
for(const sel of ['.result .sourceNote a[href*="/q/"]']){
 for(const a of await p.locator(sel).all()){
 await a.evaluate(x=>x.scrollIntoView({block:'center'}))
 await p.waitForTimeout(350)
 await a.click({trial:true,timeout:4000})
 }
}
console.log('results',await p.locator('.result .sourceNote a[href*="/q/"]').count())
}finally{await b.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1})
