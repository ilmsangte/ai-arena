const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
const base=process.env.TEST_URL||'http://127.0.0.1:4174/'
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const width of [390,320,430]){
 const p=await b.newPage({viewport:{width,height:844},isMobile:true,hasTouch:true})
 p.setDefaultTimeout(12000)
 const check=async name=>{
 await p.waitForTimeout(270)
 const dims=await p.evaluate(()=>[innerWidth,document.body.scrollWidth])
 assert.equal(dims[0],dims[1],name)
 if(width===390)await p.screenshot({path:'docs/editor-mobile-'+name+'.jpg',quality:90})
 }
 await p.goto(base+'?page=make&slug=ai-voice-generation-tools-ko&kind=unity')
 await p.waitForSelector('#make:enabled')
 await p.locator('.editor').evaluate(el=>el.scrollIntoView())
 await check('base')
 await p.tap('[title=Violet]')
 await p.selectOption('#speed','slow')
 await p.tap('#advanced summary')
 await p.tap('#intro');await p.tap('#outro')
 await p.locator('#opening').evaluate(el=>el.scrollIntoView({block:'center'}))
 await check('advanced')
 await p.tap('#make')
 await p.waitForSelector('#save:visible',{timeout:60000})
 await p.locator('#save').evaluate(el=>el.scrollIntoView({block:'start'}))
 await p.locator('main video').evaluate(async v=>{v.muted=true;await v.play();v.pause();v.controls=false});await check('post')
 assert((await p.inputValue('#titleText')).includes('ElevenLabs'))
 assert((await p.inputValue('#captionText')).includes('6표'))
 const dl=p.waitForEvent('download')
 await p.tap('#save');await(await dl).saveAs('output/editor/violet-unity.mp4')
 console.log(width,await p.innerText('#length'),await p.innerText('#status'))
 await p.close()
 }
 }finally{await b.close()}
})()
