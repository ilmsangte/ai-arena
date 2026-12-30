// One language edition, one canonical article per entity. Re-rank only matched candidates.
const {tally}=require('./rank.js')
const sum=a=>a.reduce((x,y)=>x+y,0)
const num=x=>x.toLocaleString('en-US')
const url='https://en.wikipedia.org/wiki/'
function addWiki(data,snapshot){
 const {end,pages}=snapshot
 const start=n=>new Date(Date.parse(end)-(n-1)*86400000).toISOString().slice(0,10)
 const range=n=>start(n)+' ~ '+end
 const credit='Wikimedia Analytics · 영어판 위키피디아 · UTC '+range(30)+' / 최근 7일 '+range(7)
 if(!Number.isFinite(Date.parse(end))||Math.abs(Date.parse(end)-Date.parse(data.week))>7*86400000)return
 for(const q of data.items.filter(x=>x.ready)){
 const ai=tally(q.rows,true)
 const list=[]
 for(const p of pages.filter(p=>p.slug===q.slug)){
 const hits=ai.filter(x=>x.name===p.name)
 if(hits.length!==1||p.views.length!==30||p.views.some(v=>!Number.isSafeInteger(v)||v<0))continue
 list.push({...p,score:hits[0].score,week:sum(p.views.slice(-7)),month:sum(p.views),href:url+encodeURIComponent(p.title.replaceAll(' ','_'))})
 }
 const n=list.length
 if(n<3||new Set(list.map(p=>p.qid)).size!==n)continue
 const rank=(p,k)=>1+list.filter(x=>x[k]>p[k]).length
 const pos=(p,k)=>(list.some(x=>p!==x&&x[k]===p[k])?'공동 ':'')+rank(p,k)+'위'
 const gap=(p,k)=>Math.abs(rank(p,k)-rank(p,'score'))
 const diff=p=>Math.max(gap(p,'week'),gap(p,'month'))
 const x=list.slice().sort((a,b)=>diff(b)-diff(a)||gap(b,'week')-gap(a,'week'))[0]
 if(!diff(x))continue
 const score=Math.round(100*(.65*diff(x)+.35*sum(list.map(diff))/n)/(n-1))
 const focus=gap(x,'week')>=gap(x,'month')?'week':'month'
 const label=focus==='week'?'7일':'30일'
 const title=x.name+' · '+label+' 조회 '+pos(x,focus)+' vs AI '+pos(x,'score')
 const fact=n+'개 후보 중 '+x.name+'의 영어판 문서 조회수는 '+label+'간 '+num(x[focus])+'회로 '+pos(x,focus)+', AI 추천은 '+pos(x,'score')+'입니다.'
 const why='영어판 위키피디아 · 7일 '+num(x.week)+'회 / 30일 '+num(x.month)+'회 · AI 6곳 합산 '+x.score+'점. 문서 조회수는 선호도 지표가 아닙니다.'
 const rows=k=>list.slice().sort((a,b)=>b[k]-a[k]).map(p=>[pos(p,k)+'  '+p.name,num(p[k])+(k==='score'?'점':'회')])
 q.stories.push({kind:'wiki',label:'위키 조회수 vs AI',score,title,fact,why,dates:q.week,
 wiki:{end,credit,links:list.map(({name,title,href,api})=>({name,title,href,api})),signature:[end,...list.map(p=>[p.qid,p.week,p.month])].join('|')},
 method:credit+'. 한국어 GenRank '+q.week+' 회차. 아래 문서만 대상으로 순위를 다시 매겼습니다. 두 기간은 겹치며, 리다이렉트 조회수는 더하지 않습니다. AI는 3·2·1점 합산, 동점은 공동 순위입니다. 후보별로 두 기간 중 큰 순위 차를 구해 (최대 × 65% + 평균 × 35%) ÷ (후보 수 − 1) × 100 = '+score+'점(반올림).',
 matrix:[['비교 후보','7일 조회','30일 조회','AI 합산'],...list.map(p=>[p.name,...['week','month','score'].map(k=>num(p[k])+' · '+pos(p,k))])],
 scenes:[
 {at:0,title:'최근 7일 문서 조회수',rows:rows('week'),note:'영어판 위키피디아 · '+range(7)+' UTC'},
 {at:5,title:'30일로 넓혀 보면?',rows:rows('month'),note:'영어판 위키피디아 · '+range(30)+' UTC'},
 {at:10,title:'AI 추천 순위',rows:rows('score'),note:'같은 '+n+'개 후보 · AI 6곳의 3·2·1점 합산'},
 {at:15,title:x.name,rows:[['영어판 '+label+' 조회 '+pos(x,focus)+'  /  AI '+pos(x,'score'),diff(x)+'계단 차이']],note:n+'개 후보 기준 · 조회수는 선호도를 뜻하지 않습니다'}
 ]})
 }
}
module.exports=addWiki
