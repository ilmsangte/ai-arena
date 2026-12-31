const {chromium}=require('playwright-core'),fs=require('fs')
;(async()=>{const b=await chromium.launch({channel:'chrome'})
try{for(const width of [390,1440,320,360,430,768]){
const p=await b.newPage({viewport:{width,height:width<720?844:980},isMobile:width<720})
p.setDefaultTimeout(9000)
p.on('pageerror',e=>console.log(e.message))
for(const [name,path] of Object.entries({home:'',explore:'explore',detail:'questions/film-hollywood-best-general-2?kind=wiki',editor:'?page=make&slug=film-hollywood-best-general-2&kind=wiki',workspace:'workspace',custom:'?page=custom'})){
await p.goto((process.env.TEST_URL||'http://127.0.0.1:4277/')+path)
await p.waitForSelector('body[data-ready]')
if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)){console.log(width,name,'overflow');process.exitCode=1}
if(name==='home')console.log(width,await p.locator('.create').evaluate(x=>x.offsetHeight))
if([390,1440].includes(width)&&['home','editor','explore'].includes(name))await p.screenshot({path:'docs/cut-'+name+width+'.jpg'})
}
await p.close()
}}finally{await b.close()}})()