const fs=require('fs')
fs.mkdirSync('.cache',{recursive:true})
const read=f=>fs.existsSync('.cache/'+f)?JSON.parse(fs.readFileSync('.cache/'+f)):null
function save(f,data){fs.writeFileSync('.cache/'+f+'.tmp',JSON.stringify(data));fs.renameSync('.cache/'+f+'.tmp','.cache/'+f)}
async function sync(key){
let left=Infinity,calls=0
async function api(path,lang){
 if(left<1)throw Error('quota')
 const r=await fetch('https://www.genrank.com/api/v2/'+path+(path.includes('?')?'&':'?')+'language='+lang,{headers:{Authorization:'Bearer '+key},redirect:'error',signal:AbortSignal.timeout(30000)})
 left=Math.min(...['x-quota-remaining','x-quota-month-remaining'].map(k=>Number(r.headers.get(k)??Infinity)))
 console.log(++calls,r.status,'remaining',left,'retry',r.headers.get('retry-after'))
 if(!r.ok||r.headers.has('x-genrank-stale'))throw Error(r.status===429?'GenRank 호출 한도 초과. Retry-After 이후 다시 실행하세요.':'GenRank 응답 오류 또는 오래된 응답입니다. 기존 캐시를 확인하고 다시 실행하세요.')
 const a=await r.json()
 if(r.headers.get('x-ratelimit-remaining')==='0')await new Promise(resolve=>setTimeout(resolve,61000))
 return a
}
const {items,week}=read('catalog.json')
const previous=new Date(Date.parse(week)-604800000).toISOString().slice(0,10)
const en=['tools-software-development','apps-organizing-personal-life','workflow-automation-tools','ai-voice-generation-tools']
const queue=items.filter(q=>q.ready).sort((a,b)=>['e-readers-overall-ko','tools-software-development-ko'].includes(b.slug)-['e-readers-overall-ko','tools-software-development-ko'].includes(a.slug))
const jobs=queue.map(q=>[q.slug,'ko',previous])
jobs.splice(1,0,...en.slice(0,2).map(id=>[id,'en',null]))
for(const [slug,lang,date] of jobs){
 const file=lang+'-'+slug+'-'+(date||week)+'.json'
 if(lang==='en'&&!read(file)){
 const cached=fs.readdirSync('.cache').filter(x=>x.startsWith('en-'+slug+'-')).sort().at(-1)
 if(cached){
 const entry=read(cached)
 const month=d=>new Date(Date.parse(d)+3*86400000).toISOString().slice(0,7)
 if(month(entry.week)===month(week))save(file,entry)
 }
}
 if(read(file)||date&&read('snapshot-'+date+'.json')?.items.some(q=>q.slug===slug))continue
 if(left<1)break
 const a=await api('questions/'+slug+'/results'+(date?'?week='+date:''),lang)
 const rows=a.responses.map(x=>({model:x.model_id,name:a.models.find(m=>m.model_id===x.model_id)?.name,status:x.status,date:x.measured_at,answers:x.entities.filter(e=>e.rank>=1&&e.rank<=3).map(({rank,id,name,slug})=>({rank,id,name,slug})).sort((a,b)=>a.rank-b.rank)}))
 const count=rows.filter(r=>r.model&&r.name&&r.status==='ok'&&r.answers.length===3&&r.answers.every((x,i)=>x.rank===i+1&&x.name?.trim())&&new Set(r.answers.map(x=>x.id||x.name.trim())).size===3).length

 const entry={slug:a.question.slug,question:a.question.text,week:a.week_start,rows,ready:count===6&&rows.length===6&&new Set(rows.map(r=>r.model)).size===6}
 save(file,entry)
 console.log(slug,entry.question,count,entry.week,rows.map(r=>r.answers.map(x=>x.name)))
}
}
function start(key){sync(key).then(()=>require("./discover.cjs")).then(()=>fs.rmSync('.cache/compare.status',{force:true})).catch(e=>{fs.mkdirSync('.cache',{recursive:true});fs.writeFileSync('.cache/compare.status',/quota|한도/.test(e.message)?'limit':'error');console.log('Sync stopped',e.name,e.message==='quota'?'잔여 한도 부족':e.message.startsWith('GenRank')?e.message:'데이터 또는 연결 오류. 이전 배포본을 유지하세요.');process.exitCode=1})}
module.exports=sync
if(require.main!==module){}
else if(process.env.GENRANK_API_KEY)start(process.env.GENRANK_API_KEY)
else if(process.stdin.isTTY){process.stdin.setRawMode(true);let k='';console.log('Key (hidden)');process.stdin.on('data',b=>{k+=b;if(/[!\r\n]/.test(k)){process.stdin.pause();start(k.split(/[!\r\n]/)[0])}})}
else throw Error('GENRANK_API_KEY required')
