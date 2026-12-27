const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('fs'),{crc32}=require('node:zlib')
const base=process.env.TEST_URL||'http://127.0.0.1:4192/'
const dir='output/custom/'
fs.mkdirSync(dir,{recursive:true})
function unpack(path){
 const buf=fs.readFileSync(path),files={}
 let i=0
 while(buf.readUInt32LE(i)===0x04034b50){
 assert.equal(buf.readUInt16LE(i+8),0)
 const size=buf.readUInt32LE(i+18),len=buf.readUInt16LE(i+26)
 const name=buf.toString('utf8',i+30,i+30+len)
 const body=buf.subarray(i+30+len,i+30+len+size)
 assert.equal(crc32(body),buf.readUInt32LE(i+14))
 assert(!files[name]);files[name]=body
 i+=30+len+size
 }
 assert.equal(buf.readUInt32LE(i),0x02014b50)
 assert.equal(buf.readUInt32LE(buf.length-22),0x06054b50)
 assert.equal(buf.readUInt16LE(buf.length-12),Object.keys(files).length)
 return files
}
;(async()=>{
const zip=unpack(dir+'snacks.zip')
assert.equal(Object.keys(zip).length,12)
let n=0
for(const [k,v] of Object.entries(zip)){
 if(k.endsWith('.mp4'))assert(v.equals(fs.readFileSync(dir+'group-'+n+++'.mp4')))
 else{assert(!/genrank/i.test(v.toString()));if(!k.endsWith('content-list.txt'))assert(v.toString().includes('테스트용 예시 설문'))}
}
const b=await chromium.launch({channel:'chrome'})
try{
 const p=await b.newPage()
 p.setDefaultTimeout(10000)
 const act=a=>p.click('[data-act="'+a+'"]')
 const cases=[
 ['vote','과일 투표','사과,9\n포도,9\n딸기,7','공동 1위 2개'],
 ['score','종목별 점수','점프,2.5\n회전,7.1\n착지,4','회전'],
 ['change','주간 선호도','지난주,쿠키\n지난주,사과\n이번주,사과\n이번주,귤','3개'],
 ['group','계절별 순위','봄,사과\n봄,배\n여름,배\n여름,포도\n가을,포도\n가을,사과','3개']]
 for(const [type,title,raw,expected] of cases){
 await p.goto(base+'?page=custom')
 await act('type:'+type)
 await p.fill('[data-path=question]',title+' · 가상 예시')
 await p.click('#importer summary')
 await p.fill('#raw',raw)
 await act('preview');await act('apply')
 await act('analyze')
 assert((await p.innerText('#clips')).includes(expected),type+await p.innerText('#error'))
 await p.click('#next');await p.waitForSelector('#make:enabled')
 await p.selectOption('#layout','1')
 await p.click('#make');await p.waitForSelector('#save:visible',{timeout:50000})
 assert(!/genrank/i.test(await p.inputValue('#captionText')))
 const next=p.waitForEvent('download')
 await p.click('#save');await (await next).saveAs(dir+type+'.mp4')
 }
 await p.setContent('<input type=file><video muted></video>')
 for(const file of fs.readdirSync(dir).filter(x=>x.endsWith('mp4'))){
 await p.setInputFiles('input',dir+file)
 const info=await p.evaluate(async file=>{
 const v=document.querySelector('video')
 v.src=URL.createObjectURL(document.querySelector('input').files[0])
 await v.play();v.pause()
 const c=document.createElement('canvas');c.width=324;c.height=576
 const shots=[]
 for(const time of file==='group-0.mp4'?[1,5,v.duration-1]:[v.duration*.8]){
 await new Promise(resolve=>{v.onseeked=resolve;v.currentTime=time})
 c.getContext('2d').drawImage(v,0,0,c.width,c.height)
 shots.push(c.toDataURL('image/jpeg',.94).split(',')[1])
 }
 URL.revokeObjectURL(v.src)
 return {w:v.videoWidth,h:v.videoHeight,d:v.duration,shots}
 },file)
 assert(info.w===1080&&info.h===1920&&info.d>3)
 const buf=fs.readFileSync(dir+file)
 assert(buf.includes('mp4a')&&buf.includes('avc1'))
 info.shots.forEach((x,i)=>fs.writeFileSync(dir+file+'-'+i+'.jpg',Buffer.from(x,'base64')))
 console.log(file,info.d.toFixed(2),buf.length)
 }
}finally{await b.close()}
})()
