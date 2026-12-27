const fs=require('fs'),{tally}=require('./rank.js')
const cfg={common:[.85,.05,.05,.05],conflict:[.35,.30,.15,.20],unity:[.4,.2,.2,.2],change:[.25,.2,.15,.1,.1,.2],market:[.35,.3,.2,.15],minFirst:4}
const read=f=>fs.existsSync('.cache/'+f+'.json')?JSON.parse(fs.readFileSync('.cache/'+f+'.json')):null
const data=read('catalog'),items=data.items.filter(q=>q.ready)
const tabs={conflict:[],change:[],unity:[],market:[]}
const dot=(a,w)=>a.reduce((s,x,i)=>s+x*w[i],0)
const diff=(a,b)=>a.filter(x=>!b.includes(x))
const distance=(a,b)=>1-a.filter(x=>b.includes(x)).length/new Set([...a,...b]).size
const date=q=>new Date(Math.max(...q.rows.map(r=>Date.parse(r.date)))+32400000).toISOString().slice(0,10)
const aliases={'VS Code':'Visual Studio Code','구글 캘린더':'Google Calendar'}
const matches={
 'tools-software-development-ko':['소프트웨어 개발에 가장 좋은 도구는?','What are the best tools for software development?'],
 'apps-organizing-personal-life-ko':['개인 일정과 삶을 정리하기 좋은 앱은?','What are the best apps for organizing personal life?']
}
function compare(q,b,market){
 const ranks=x=>tally(x.rows,true).map(v=>({...v,key:market?(aliases[v.name]||v.name):v.key}))
 const a=ranks(q),old=ranks(b),keys=(r,n)=>r.filter(x=>x.place<=n).map(x=>x.key)
 const changed=distance(keys(a,1),keys(old,1)),turn=distance(keys(a,3),keys(old,3))
 const delta=a.flatMap(x=>old.filter(y=>y.key===x.key).map(y=>y.place-x.place))
 const up=Math.min(1,Math.max(0,...delta)/3),down=Math.min(1,-Math.min(0,...delta)/3)
 const fresh=diff(keys(a,3),keys(old,99)).length/keys(a,3).length
 const switched=market?0:q.rows.filter(r=>r.answers[0].id!==b.rows.find(s=>s.model===r.model).answers[0].id).length
 const strength=market?dot([changed,turn,Math.max(up,down),Math.max(fresh,diff(keys(old,3),keys(a,99)).length/keys(old,3).length)],cfg.market):dot([changed,turn,up,down,fresh,switched/6],cfg.change)
 const fmt=r=>r.filter(v=>v.place<=3).map(v=>v.place+'위 '+v.name+' '+v.score+'점').join(' · ')
 const leader=r=>r.filter(v=>v.place===1).map(v=>v.name).join('·')
 const reason=market?(changed?'한국 1위는 '+leader(a)+', 북미 1위는 '+leader(old)+'입니다.':'두 시장에서 '+leader(a)+'가 1위지만 순위 구성은 다릅니다.'):(changed?'자체 집계 1위가 '+leader(old)+'에서 '+leader(a)+'로 바뀌었습니다.':'이전 회차와 추천 순위가 달라졌습니다.')
 return {strength,reason,metric:market?'두 시장 TOP 3 공통 '+keys(a,3).filter(x=>keys(old,3).includes(x)).length+'개':'AI '+switched+'곳의 1위 변경',dates:(market?'북미 ':'이전 ')+date(b)+' / 한국 '+date(q),evidence:[(market?'북미 ':'이전 ')+date(b)+' · '+fmt(old),'한국 '+date(q)+' · '+fmt(a),market?'비교 질문 · '+b.question+' (서비스 구성과 측정 시점이 다릅니다.)':'이전 TOP 3에서 빠진 대상 '+diff(keys(old,3),keys(a,3)).length+'개'],comparison:true}
}
for(const q of items){
 const rows=q.rows.map(r=>r.answers.map(x=>x.id||x.name))
 const first=rows.map(r=>r[0]),n=new Set(first).size
 let overlap=0,order=0,gap=0,similar=0
 rows.forEach((a,i)=>rows.slice(i+1).forEach(b=>{
  a.forEach((x,j)=>{const k=b.indexOf(x);if(k>=0){overlap++;gap+=Math.abs(j-k);if(j===k)order++}})
  for(let k=1;k<=3;k++)similar+=a.slice(0,k).filter(x=>b.slice(0,k).includes(x)).length/k/45
 }))
 const peers=items.filter(x=>x.category===q.category),relative=peers.reduce((s,x)=>s+(x.score<q.score?1:x.score===q.score?.5:0),0)/peers.length
 function add(type,x,b=q){
 if(x.strength<=0)return
 if(b!==q)q.comparisons.push({type,slug:b.slug,week:b.week,question:b.question,rows:b.rows,...x})
 const age=Math.max(0,(Date.parse(data.week)-Date.parse(b.week))/86400000)
 const score=100*dot([x.strength,relative,Math.min(q.rows.length,b.rows.length)/6,Math.exp(-age/(type==='market'?60:14))],cfg.common)
 tabs[type].push({slug:q.slug,question:q.question,category:q.category,dates:'한국 '+date(q),...x,score:+score.toFixed(2)})
 }
 const evidence=['AI 15쌍의 TOP 3 평균 중복 '+(overlap/15).toFixed(2)+'개 · 같은 순번 일치 '+order+'/45',...q.rows.map(r=>r.name+' · '+r.answers[0].name)]
 if(n>=cfg.minFirst)add('conflict',{strength:dot([(n-1)/5,1-overlap/45,overlap?gap/(2*overlap):0,1-similar],cfg.conflict),reason:'AI 6곳의 1위가 '+n+'개 대상으로 갈렸습니다.',metric:'전체 추천 대상 '+new Set(rows.flat()).size+'개',evidence})
 if(n===1){
 const t=tally(q.rows),margin=t[0].score-t[1].score
 add('unity',{strength:dot([1,overlap/45,order/45,margin/18],cfg.unity),reason:'AI 6곳 모두 '+t[0].name+'를 1위로 꼽았습니다.',metric:'자체 집계 2위와 '+margin+'점 차이',evidence})
 }
 q.comparisons=[]
 const prev=new Date(Date.parse(data.week)-604800000).toISOString().slice(0,10)
 const old=read('snapshot-'+prev)?.items.find(v=>v.slug===q.slug)||read('ko-'+q.slug+'-'+prev)
 if(old?.ready&&old.week===prev&&old.question===q.question&&q.rows.every(r=>old.rows.some(x=>x.model===r.model)))add('change',compare(q,old,false),old)
 const en=read('en-'+q.slug.replace(/-ko$/,'')+'-'+data.week),pair=matches[q.slug]
 if(en?.ready&&pair&&q.question===pair[0]&&en.question===pair[1])add('market',compare(q,en,true),en)
}
data.discoveries={}
for(const [k,v] of Object.entries(tabs)){
 v.sort((a,b)=>b.score-a.score||a.slug.localeCompare(b.slug))
 data.discoveries[k]=v.slice(0,3)
 console.log(k,v.length,v.slice(0,3).map(x=>[x.question,x.score,x.reason,x.metric,x.dates]))
}
fs.writeFileSync('.cache/catalog.tmp',JSON.stringify(data))
fs.renameSync('.cache/catalog.tmp','.cache/catalog.json')
