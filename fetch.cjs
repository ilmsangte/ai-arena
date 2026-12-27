const fs=require('fs')
fs.mkdirSync('.cache',{recursive:true})
const read=f=>fs.existsSync('.cache/'+f)?JSON.parse(fs.readFileSync('.cache/'+f)):null
function save(f,data){fs.writeFileSync('.cache/'+f+'.tmp',JSON.stringify(data));fs.renameSync('.cache/'+f+'.tmp','.cache/'+f)}
async function sync(key){
let left=Infinity,calls=0
async function api(path,cost=1){
 if(left<cost)throw Error('quota')
 const r=await fetch('https://www.genrank.com/api/v2/'+path+(path.includes('?')?'&':'?')+'language=ko',{headers:{Authorization:'Bearer '+key},redirect:'error',signal:AbortSignal.timeout(30000)})
 left=Math.min(...['x-quota-remaining','x-quota-month-remaining'].map(k=>Number(r.headers.get(k)??Infinity)))
 console.log(++calls,r.status,'remaining',left,'retry',r.headers.get('retry-after'))
 if(!r.ok||r.headers.has('x-genrank-stale'))throw Error(r.status===429?'GenRank 호출 한도 초과. Retry-After 이후 다시 실행하세요.':'GenRank 응답 오류 또는 오래된 응답입니다. 기존 캐시를 확인하고 다시 실행하세요.')
 const a=await r.json()
 if(r.headers.get('x-ratelimit-remaining')==='0')await new Promise(resolve=>setTimeout(resolve,61000))
 return a
}
const run=(await api('runs')).runs.find(x=>x.status==='completed')
const week=run.week_start, prev=read('catalog.json')
if(prev?.week===week)return
const groups=['products','software','content'], picks=new Set(["brands-sports-outdoor-gear-ko","e-readers-overall-ko","electric-cars-offer-value-money-ko","power-banks-ko","board-games-families-kids-ko","ai-voice-generation-tools-ko","apps-organizing-personal-life-ko","online-learning-platforms-ko","tools-software-development-ko","workflow-automation-tools-ko","cloud-storage-file-sharing-services-ko","documentaries-ever-made-ko","documentary-series-watch-ko","mystery-novels-ever-written-ko","non-fiction-books-read-ko","film-hollywood-best-general-2"])
const candidates=[],categories=[]
for(const [i,g] of groups.entries()){
 const a=await api('categories/'+g+'/questions?limit=200')
 save(g+'.json',a)
 categories.push({id:g,name:a.category.name_ko})
 const active=a.questions.filter(x=>x.status==='active')
 const chosen=active.filter(x=>picks.has(x.slug))
 for(const q of chosen.filter(Boolean))candidates.push({slug:q.slug,category:g,score:q.rank?.score??null,computed:q.rank?.computed_at})
}
if(!candidates.length)throw Error('empty')
const result=await api('questions/results?slugs='+candidates.map(q=>q.slug).join(','),candidates.length)
const items=[]
for(const q of candidates){
 const a=result.results.find(x=>x.question.slug===q.slug)
 if(!a||a.week_start!==week||a.question.status!=='active')continue
 const rows=a.responses.map(x=>({model:x.model_id,name:a.models.find(m=>m.model_id===x.model_id)?.name,status:x.status,date:x.measured_at,answers:x.entities.filter(e=>e.rank>=1&&e.rank<=3).map(({rank,id,name,slug})=>({rank,id,name,slug})).sort((a,b)=>a.rank-b.rank)}))
 const count=rows.filter(r=>r.model&&r.name&&r.status==='ok'&&r.answers.length===3&&r.answers.every((x,i)=>x.rank===i+1&&x.name?.trim())&&new Set(r.answers.map(x=>x.id||x.name.trim())).size===3).length
 items.push({...q,week,question:a.question.text,version:a.methodology_version,rows,count,ready:count===6&&rows.length===6&&a.models.length===6&&new Set(rows.map(r=>r.model)).size===6})
}
if(items.length!==candidates.length||!items.some(q=>q.ready))throw Error('no valid results')
if(prev)save('snapshot-'+prev.week+'.json',prev)
save('catalog.json',{week,categories,items,fetched:new Date()})
console.log(items.length,items.filter(q=>q.ready).length)
if(left>0){require('./discover.cjs');await require('./compare.cjs')(key)}
}
function start(key){sync(key).then(()=>require("./discover.cjs")).then(()=>fs.rmSync('.cache/fetch.status',{force:true})).catch(e=>{fs.mkdirSync('.cache',{recursive:true});fs.writeFileSync('.cache/fetch.status',/quota|한도/.test(e.message)?'limit':'error');console.log('Sync stopped',e.name,e.message==='quota'?'잔여 한도 부족':e.message.startsWith('GenRank')?e.message:'데이터 또는 연결 오류. 이전 배포본을 유지하세요.');process.exitCode=1})}
if(process.env.GENRANK_API_KEY)start(process.env.GENRANK_API_KEY)
else if(process.stdin.isTTY){process.stdin.setRawMode(true);let k='';console.log('Key (hidden)');process.stdin.on('data',b=>{k+=b;if(/[!\r\n]/.test(k)){process.stdin.pause();start(k.split(/[!\r\n]/)[0])}})}
else throw Error('GENRANK_API_KEY required')
