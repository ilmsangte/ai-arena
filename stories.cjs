const {tally}=require('./rank.js')
const labels={battle:'AI 랭킹 대결',reverse:'종합 순위 역전',hidden:'숨은 공통 추천',solo:'소수 의견',conflict:'AI 의견 충돌',unity:'AI 만장일치',change:'랭킹 변화',market:'국가별 추천 대결',sectors:'분야별 합의와 다양성',pairs:'AI 조합 유사도',unique:'독자 추천 빈도'}
const id=a=>a.id||a.name
const date=q=>new Date(Math.max(...q.rows.map(r=>Date.parse(r.date)))+32400000).toISOString().slice(0,10)
const pct=x=>(100*x).toFixed(1)+'%'
const count=(a,f)=>a.filter(f).length
const aliases={'VS Code':'Visual Studio Code','구글 캘린더':'Google Calendar'}
const card=(at,title,rows,note)=>({at,title,rows,note})
const totals=q=>{
 const a=q.rows.flatMap(r=>r.answers)
 const list=tally(q.rows,true).map(t=>{
 const ranks=[1,2,3].map(k=>count(a,x=>id(x)===t.key&&x.rank===k))
 return {...t,ranks,votes:ranks[0],hits:ranks.reduce((s,x)=>s+x)}
 })
 for(const t of list)t.voteRank=1+count(list,x=>x.votes>t.votes)
 return list
}
const podium=arr=>arr.filter(x=>x.place<=3)
const table=arr=>podium(arr).map(x=>[x.place+'위  '+x.name,x.score+'점'])
const rowVotes=x=>[x.name,'1위 '+x.votes+'표 · TOP 3 '+x.hits+'회']
const breakdown=x=>[x.name,x.ranks.map((n,i)=>n+'×'+(3-i)).join(' + ')+' = '+x.score+'점']
const formula='AI별 1·2·3위에 3·2·1점을 부여하고 대상 ID별 합산, 동점은 공동 순위. '
function add(q,kind,score,title,fact,why,method,scenes,extra={}){
 q.stories.push({kind,label:labels[kind],score:Math.min(100,Math.round(score)),title,fact,why,method,scenes,...extra})
}
function analyze(q){
 q.stories=[]
 if(!q.ready)return
 const rows=q.rows,all=totals(q),champ=all[0],first=all.filter(x=>x.votes),n=first.length
 const picks=rows.map(r=>[r.name,r.answers[0].name])
 let shared=0,same=0,gap=0
 const pairs=[]
 rows.forEach((a,i)=>rows.slice(i+1).forEach(b=>{
 let hits=0
 for(const x of a.answers){
 const y=b.answers.find(z=>id(z)===id(x))
 if(y){hits++;shared++;same+=Number(x.rank===y.rank);gap+=Math.abs(x.rank-y.rank)}
 }
 pairs.push({a:a.name,b:b.name,hits})
 }))
 add(q,'battle',100,q.question,'AI 6곳의 TOP 3와 종합 순위를 공개합니다.','각 모델의 선택과 전체 결과를 한 편에 담습니다.',formula,[])
 const winners=all.filter(x=>x.voteRank===1)
 if(winners.length===1&&winners[0].place>1&&all[1].place!==1){
 const v=winners[0],duo=[v,champ]
 add(q,'reverse',50+25*(v.votes-champ.votes)+5*(champ.score-v.score),'최다 1위 표를 받고도 밀린 이유',
 v.name+' '+v.votes+'표, '+champ.name+' '+champ.votes+'표. 합산하면 '+champ.name+'의 '+(champ.score-v.score)+'점 차 승리입니다.',
 '2·3위 점수가 단독 최다 득표자의 우위를 뒤집었습니다.',formula+'1위 횟수와 합계의 단독 선두가 다른 경우만 선정합니다.',[
 card(0,'1위 표만 세면',duo.map(x=>[x.name,x.votes+'표']),v.name+' 최다 득표'),
 card(5,'2·3위 표까지 보면',duo.map(x=>[x.name,'2위 '+x.ranks[1]+'회 · 3위 '+x.ranks[2]+'회']),'추천 폭이 승부를 바꿉니다'),
 card(10,'각 순위 횟수 × 배점',duo.map(breakdown),'AI Arena 자체 집계'),
 card(15,'종합 순위 역전',duo.reverse().map(x=>[x.place+'위  '+x.name,x.score+'점']),'최다 득표자를 '+(champ.score-v.score)+'점 차로 추월')])
 }
 const h=all.filter(x=>x.hits>=4&&x.votes<=1).sort((a,b)=>(b.hits-b.votes)-(a.hits-a.votes))[0]
 if(h)add(q,'hidden',100*(h.hits-h.votes)/6,'1위 표에 가려진 '+h.name,
 '1위는 '+h.votes+'표지만 6곳 중 '+h.hits+'곳이 TOP 3에 포함했습니다.','첫 선택만 집계하면 반복된 차선 추천을 놓칩니다.',formula+'TOP 3에 4회 이상, 1위는 1회 이하인 대상 중 2·3위 빈도 최댓값.',[
 card(0,'1위 표는 몇 개일까?',[[h.name,h.votes+'표']],'AI 6곳의 첫 선택 기준'),
 card(4,'TOP 3로 넓히면',rows.map(r=>[r.name,(r.answers.find(a=>id(a)===h.key)?.rank||'–')+'위']).map(([a,b])=>[a,b==='–위'?'미포함':b]),h.name),
 card(11,'추천 빈도의 차이',[['1위 추천',h.votes+' / 6'],['TOP 3 추천',h.hits+' / 6']],'2·3위에서 '+(h.hits-h.votes)+'회 추가'),
 card(15,'숨은 공통 추천',[[h.name,'종합 '+h.place+'위 · '+h.score+'점']],h.hits+'곳이 고른 대상')])
 const lone=rows.filter(r=>all.find(t=>t.key===id(r.answers[0])).hits===1)
 if(lone.length)add(q,'solo',lone.length*100/6,'다른 다섯 곳에 없는 1위',
 'AI '+lone.length+'곳의 1위는 다른 모델의 TOP 3에 한 번도 없었습니다.','선호가 갈린 정도를 넘어 한 모델에서만 등장한 선택입니다.','각 모델의 1위 ID를 나머지 15개 추천과 대조해 일치가 없는 모델을 셉니다.',[
 card(0,'각 AI의 첫 선택',picks,'다른 AI도 이 대상을 골랐을까?'),
 card(6,'나머지 5곳의 TOP 3 등장 횟수',rows.map(r=>[r.name,all.find(t=>t.key===id(r.answers[0])).hits-1+'회']),'모델마다 나머지 15개 답변과 비교'),
 card(13,'단독 추천 1위',lone.map(r=>[r.name,r.answers[0].name]),'6곳 중 '+lone.length+'곳만의 선택')])
 const stats=[['공통 추천 수 · 쌍 평균',(shared/15).toFixed(2)+' / 3'],['순서까지 일치',same+' / 45'],['공통 대상 평균 순위 차',shared?(gap/shared).toFixed(2)+'칸':'공통 없음']]
 const method='AI 6곳의 15쌍에서 공통 ID 수와 동일 순번 수, 공통 ID의 절대 순위 차를 집계합니다.'
 if(n>=4)add(q,'conflict',50*n/6+50*(1-shared/45),'AI 6곳, 1위가 '+n+'개로 갈렸다',
 '추천 18자리에서 서로 다른 대상 '+all.length+'개가 나왔습니다.','1위뿐 아니라 TOP 3 전체에서 얼마나 겹치는지 확인합니다.',method,[
 card(0,'첫 선택부터 갈립니다',picks,'서로 다른 1위 '+n+'개'),
 card(6,'가장 적게 겹친 한 쌍',pairs.slice().sort((a,b)=>a.hits-b.hits).slice(0,1).flatMap(p=>[p.a,p.b].map(name=>[name,rows.find(r=>r.name===name).answers[0].name]).concat([['TOP 3 공통',p.hits+'개']])),'두 모델의 1위와 공통 추천 수'),
 card(12,'전체 15쌍을 비교하면',stats,'18자리 · 서로 다른 대상 '+all.length+'개')])
 if(n===1)add(q,'unity',70+30*same/45,'6곳이 고른 하나의 1위',champ.name+'에 6표가 모였습니다.','2·3위까지 합의했을까요?',method,[
 card(0,'AI 6곳의 1위 공개',picks,'첫 선택을 하나씩 확인해 보세요'),
 card(7,'순서까지 같을까?',stats,'모든 순번 45개 비교'),
 card(13,'6곳 모두 TOP 3에 포함',all.filter(x=>x.hits===6).map(x=>[x.name,'1위 '+x.votes+'표']),'만장일치 1위 · '+champ.name)])
 for(const b of q.comparisons||[]){
 if(!['change','market'].includes(b.type)||!(b.strength>0))continue
 if(b.type==='change'&&(b.slug!==q.slug||b.question!==q.question||Date.parse(q.week)-Date.parse(b.week)!==604800000||!rows.every(r=>b.rows.some(x=>x.model===r.model))))continue
 if(b.type==='market'&&(q.slug!==b.slug+'-ko'||!q.approvedMarket))continue
 const market=b.type==='market',old=totals(b),key=x=>market?(aliases[x.name]||x.name):x.key
 const before=podium(old),after=podium(all),find=(a,x)=>a.find(y=>key(x)===key(y))
 const common=after.filter(x=>find(before,x)),changes=after.map(x=>{const y=find(old,x);return [x.name,!y?'새로 등장':y.place+'위 → '+x.place+'위']})
 if(market&&(old[1]?.place===1||all[1]?.place===1))continue
 const switched=market?[]:rows.filter(r=>id(r.answers[0])!==id(b.rows.find(v=>v.model===r.model).answers[0]))
 const left=market?'북미':'이전',right=market?'한국':'최신',dates=left+' '+date(b)+' · '+right+' '+date(q)
 const note=market?'모델 구성과 측정 시점이 다릅니다':'종합 TOP 3 · 공동 순위 포함'
 const scenes=[card(0,left+' · '+date(b),table(old),note),card(5,right+' · '+date(q),table(all),note)]
 if(market){
 scenes.push(card(10,'양쪽 TOP 3에 모두 등장',common.length?common.map(x=>[x.name,'북미 '+find(before,x).place+'위 · 한국 '+x.place+'위']):[['공통 대상','없음']],dates),
 card(15,'두 시장의 종합 1위',[[left,old[0].name],[right,champ.name]],note))
 }else{
 scenes.push(card(10,'최신 TOP 3의 이동',changes,switched.length+'곳이 첫 선택 변경'),
 card(15,'첫 선택 변경 · '+switched.length+'곳',switched.length?switched.map(r=>[r.name,r.answers[0].name]):[['1위 변경','없음']],'종합 1위 · '+old[0].name+' → '+champ.name))
 }
 add(q,b.type,100*b.strength,market?'한국과 북미의 선택은?':'한 주 사이 바뀐 순위',b.reason,b.metric,formula+dates+' · '+(market?'목적·조건을 검토한 질문 쌍. VS Code와 Visual Studio Code, 구글 캘린더와 Google Calendar는 각각 동일 처리. 시장별 모델과 측정일이 다릅니다.':'동일 질문·모델의 직전 회차와 비교합니다.'),scenes,{dates,comparison:b})
 }
 return {pairs,n,diversity:all.length,shared,lone:lone.map(r=>r.name)}
}
module.exports=d=>{
 for(const q of d.items)q.approvedMarket=!!d.discoveries.market?.some(x=>x.slug===q.slug)
 const sample=d.items.filter(q=>q.ready),stats=new Map(sample.map(q=>[q,analyze(q)]))
 d.reports=[]
 if(sample.length<10||!sample.every(q=>q.rows.every(r=>sample[0].rows.some(s=>s.model===r.model&&s.name===r.name))))return
 const n=sample.length,group=d.categories.map(c=>({name:c.name.split(' ')[0],items:sample.filter(q=>q.category===c.id)})).filter(c=>c.items.length>=4)
 const survey={question:'AI 추천 '+n+'문항 표본 분석',slug:'survey',week:d.week,ready:true,stories:[],survey:true}
 d.reports.push(survey)
 const note='분석 표본 '+n+'문항 기준'
 const samples=group.map(c=>[c.name,c.items.length+'문항'])
 const avg=(g,f)=>g.items.reduce((v,q)=>v+f(stats.get(q)),0)/g.items.length
 if(group.length>=2){
 const sectors=group.map(g=>({name:g.name,agree:avg(g,s=>s.shared/45),div:avg(g,s=>s.diversity)})).sort((a,b)=>a.agree-b.agree)
 add(survey,'sectors',100*(1-sectors[0].agree),'어느 분야에서 가장 덜 겹칠까?',
 sectors[0].name+'의 모델 간 TOP 3 중복률은 '+pct(sectors[0].agree)+'로 표본 최저입니다.','같은 18자리라도 분야에 따라 추천 폭이 다릅니다.','문항별 15쌍의 교집합 합계 ÷ 45를 분야별 평균. 다양성은 문항별 고유 ID 수의 평균. 4문항 이상 분야만 비교.',[
 card(0,'분야별 표본',samples,note),card(5,'평균 추천 다양성',sectors.map(x=>[x.name,x.div.toFixed(1)+'개 / 18자리']),'중복을 뺀 대상 수'),
 card(10,'AI 간 TOP 3 중복률',sectors.map(x=>[x.name,pct(x.agree)]),'모델 15쌍 · 공통 대상 수 기준'),card(15,'가장 덜 겹친 분야',sectors.filter(x=>x.agree===sectors[0].agree).map(x=>[x.name,pct(x.agree)]),note)])
 }
 const pairs=stats.get(sample[0]).pairs.map(({a,b})=>({a,b,hits:sample.reduce((s,q)=>s+stats.get(q).pairs.find(p=>[a,b].includes(p.a)&&[a,b].includes(p.b)).hits,0)})).sort((a,b)=>b.hits-a.hits)
 const pair=pairs[0],leaders=pairs.filter(x=>x.hits===pair.hits)
 const model=sample[0].rows.map(r=>[r.name,count(sample,q=>stats.get(q).lone.includes(r.name))]).sort((a,b)=>b[1]-a[1])
 if(leaders.length<=4)add(survey,'pairs',100*pair.hits/(3*n),'가장 비슷한 AI 조합은?',
 pair.a+' × '+pair.b+'의 공통 추천은 '+n*3+'자리 중 '+pair.hits+'개로 '+(leaders.length>1?'공동 ':'')+'최다입니다.','첫 선택이 달라도 TOP 3에는 같은 대상이 있을 수 있습니다.','같은 질문에서 두 모델의 TOP 3 ID 교집합 크기를 합산해 문항 수 × 3으로 나눕니다.',[
 card(0,'15개 조합 비교',samples,note),card(4,'겹치는 추천 수',pairs.slice(0,4).map(x=>[x.a+' × '+x.b,x.hits+' / '+3*n]),'순서와 무관한 TOP 3 교집합'),
 card(11,'최다 중복 조합',leaders.map(p=>[p.a,p.b]),pct(pair.hits/(3*n))+' · '+note)],{matrix:pairs.map(p=>[p.a+' × '+p.b,p.hits+' / '+3*n])})
 const max=model[0][1]
 if(max)add(survey,'unique',max*100/n,'나만의 1위를 자주 고른 AI',
 model.filter(x=>x[1]===max).map(x=>x[0]).join(' · ')+'의 단독 추천은 '+n+'문항에서 '+max+'회로 최다입니다.','다른 다섯 모델의 TOP 3에도 없는 선택입니다.','모델마다 1위 ID가 같은 문항의 다른 15자리에서 나오지 않은 문항 수를 합산합니다.',[
 card(0,'어떤 질문을 봤을까?',samples,note),card(5,'모델별 단독 1위 횟수',model.map(([name,v])=>[name,v+'회']),'다른 5곳의 TOP 3에 없는 1위'),
 card(14,'독자 추천 최다',model.filter(x=>x[1]===max).map(([name,v])=>[name,v+' / '+n]),note)],{matrix:model})
 survey.sample=sample.map(q=>({slug:q.slug,question:q.question,category:q.category,overlap:stats.get(q).shared,div:stats.get(q).diversity,lone:stats.get(q).lone}))
}
