const {chromium}=require('playwright-core'),fs=require('fs')
;(async()=>{const b=await chromium.launch({channel:'chrome'})
try{
const p=await b.newPage()
const data=require('./snapshot.json')
await p.route('**/catalog.json',route=>route.fulfill({json:data}))
for(const [i,q] of data.items.entries()){
await p.goto('http://127.0.0.1:4174/?page=make&slug='+q.slug)
await p.waitForSelector('#make:enabled',{timeout:4000})
await p.fill('#cell',['#352857','#14384a','#412737','#203559'][i%4])
await p.fill('#bg',['#1c1435','#0c2029','#241523','#111c32'][i%4])
const s=await p.evaluate(()=>{let c=document.createElement('canvas');c.width=405;c.height=720;c.getContext('2d').drawImage(document.querySelector('canvas'),0,0,405,720);return c.toDataURL('image/jpeg',.94).split(',')[1]})
fs.writeFileSync('media/'+q.slug+'.jpg',Buffer.from(s,'base64'))
}
}finally{await b.close()}})()
