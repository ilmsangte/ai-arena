const {chromium}=require('playwright-core'),fs=require('fs')
;(async()=>{const b=await chromium.launch({channel:'chrome'})
try{
const p=await b.newPage()
const data=require('./dist/catalog.json')
await p.route('**/catalog.json',route=>route.fulfill({json:data}))
for(const [i,q] of [...data.items,...data.reports].entries())for(const story of q.stories){
if(story.kind==='battle')continue
await p.goto((process.env.TEST_URL||'http://127.0.0.1:4174/')+'?page=make&slug='+q.slug+'&kind='+story.kind)
await p.waitForSelector('#make:enabled',{timeout:4000})
await p.locator('#seek').evaluate((el,t)=>{el.value=t;el.dispatchEvent(new Event('input'))},story.scenes[1].at-.35)
await p.fill('#cell',['#352857','#14384a','#412737','#203559'][i%4])
await p.fill('#bg',['#1c1435','#0c2029','#241523','#111c32'][i%4])
const s=await p.evaluate(()=>{let c=document.createElement('canvas');c.width=405;c.height=720;c.getContext('2d').drawImage(document.querySelector('canvas'),0,0,405,720);return c.toDataURL('image/jpeg',.94).split(',')[1]})
fs.writeFileSync('media/'+q.slug+'-'+story.kind+'-'+q.week+'.jpg',Buffer.from(s,'base64'))
}
}finally{await b.close()}})()
