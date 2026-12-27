export const types={compare:'비교 대상별 순위',top:'단일 TOP N',score:'수치 비교',change:'순위 변화',group:'그룹별 결과',vote:'투표 결과'}
export const methods={weighted:'순위별 가중치',first:'1위 선택 횟수',count:'전체 추천 횟수',sum:'입력 점수 합계',manual:'직접 지정 순위',none:'집계 안 함'}
export const many=t=>['compare','group','change'].includes(t)
export const row=()=>({name:'',value:'',icon:''})
export const group=(name='')=>({name,icon:'',rows:[row(),row(),row()]})
const need=(ok,msg)=>{if(!ok)throw Error(msg)}
export function table(text){
 text=text.trim().replace(/^\uFEFF/,'')
 need(text&&text.length<50000,'1~49,999자의 표 또는 목록을 넣어 주세요.')
 const sep=text.split('\n')[0].includes('\t')?'\t':','
 const records=[]
 let quoted=false,line=[],field=''
 for(let i=0;i<=text.length;i++){
 const c=text[i]??'\n'
 if(c==='"'){
 if(quoted&&text[i+1]==='"'){field+='"';i++}
 else{need(quoted||!field.trim(),'따옴표 위치를 확인하세요.');quoted=!quoted}
 }else if(!quoted&&(c===sep||c==='\n')){
 line.push(field.trim());field=''
 if(c==='\n'){if(line.some(Boolean))records.push(line);line=[]}
 }else if(c!=='\r')field+=c
 }
 need(!quoted,'닫히지 않은 큰따옴표가 있습니다.')
 need(records.length&&records[0].length<=12,'열은 최대 12개입니다.')
 records.forEach((r,i)=>need(r.length===records[0].length,(i+1)+'행의 열 개수가 첫 행과 다릅니다.'))
 return records
}
export function mapped(data,keys,type){
 const used=keys.filter(Boolean)
 need(used.includes('name')&&new Set(used).size===used.length,'항목 열을 지정하고 중복된 열 역할을 해제하세요.')
 need(!many(type)||used.includes('group'),'그룹 열이 필요합니다.')
 const groups=new Map()
 for(const [i,line] of data.entries()){
 const get=k=>line[keys.indexOf(k)]||''
 const name=get('name'),g=many(type)?get('group'):'목록'
 need(g&&name&&g.length<=20&&name.length<=24&&!/[\r\n]/.test(g+name),(i+1)+'번째 데이터의 그룹(20자)과 항목(24자)을 확인하세요.')
 if(!groups.has(g))groups.set(g,group(g)),groups.get(g).rows=[]
 const rows=groups.get(g).rows
 rows.push({name,value:get('value'),rank:used.includes('rank')?Number(get('rank')):rows.length+1})
 }
 for(const g of groups.values()){
 g.rows.sort((a,b)=>a.rank-b.rank)
 g.rows.forEach((r,i)=>need(r.rank===i+1,g.name+' 순위는 1부터 빠짐없이 중복 없이 입력하세요.'))
 }
 const result=[...groups.values()]
 validate(result,type)
 return result
}
function validate(groups,type){
 const multi=many(type)
 need(type==='change'?groups.length===2:multi?groups.length>=2&&groups.length<=8:groups.length===1,'비교는 2~8개 그룹, 순위 변화는 이전과 현재 두 그룹이 필요합니다.')
 const names=new Set()
 for(const [i,g] of groups.entries()){
 const title=multi?g.name.trim():'목록'
 need(title&&!names.has(title),(i+1)+'번째 그룹 이름이 비어 있거나 중복됩니다.')
 names.add(title)
 need(g.rows.length>=1&&g.rows.length<=12,title+'에 1~12개 항목을 입력하세요.')
 const seen=new Set()
 g.rows.forEach(({name,value},j)=>{
 name=name.trim()
 const where=title+' '+(j+1)+'행'
 need(name&&!seen.has(name),where+'의 항목 이름이 비었거나 중복됩니다.')
 seen.add(name)
 if(value!==''||['score','vote'].includes(type)){
 need(/^-?\d{1,9}(\.\d{1,4})?$/.test(value),where+'에 숫자를 입력하세요. 정수 9자리, 소수 4자리까지 가능합니다.')
 if(type==='vote')need(Number.isInteger(+value)&&+value>=0,where+'의 표 수는 0 이상의 정수여야 합니다.')
 }
 })
 }
}
export function analyze(p){
 const t=p.type,gs=structuredClone(p.groups),multi=many(t)
 need(p.question.trim(),'영상 제목이나 질문을 입력하세요.')
 validate(gs,t)
 need(!p.weights.trim()||!multi||t==='change'||p.method!=='weighted'||/^\d+(?:[ ,]+\d+)*$/.test(p.weights.trim()),'가중치를 쉼표 또는 공백으로 구분해 주세요.')
 const q={custom:true,slug:p.id,revision:p.updated,question:p.question.trim(),subtitle:p.subtitle,week:p.date||'기준일 미입력',source:p.source.trim()||'사용자 입력 데이터',stories:[],images:new Map()}
 q.credit='출처: '+q.source
 q.dateLine=(p.source.trim()?'사용자 입력 자료':'자체 제작')+(p.date?' · 기준일 '+p.date:'')
 const add=(kind,label,fact,method,parts)=>{
 let duration=0
 const scenes=[]
 for(const [title,rows,note] of parts){
 for(let i=0;i<rows.length;i+=6){
 const page=rows.slice(i,i+6)
 scenes.push({at:duration,ranked:['TOP '+gs[0].rows.length,'종합 순위','직접 지정 결과','추천 빈도','가중치 합산','1위 선택 횟수'].includes(title),title:title+(rows.length>6?' · '+(i/6+1)+'/'+Math.ceil(rows.length/6):''),rows:page,note:note||method})
 duration+=Math.max(4,2+page.length)
 }
 }
 if(scenes.length)q.stories.push({kind,label,title:q.question+' · '+label,fact,method,scenes,duration})
 }
 const icons=new Map()
 gs.forEach((g,i)=>{
 g.name=g.name.trim()
 if(g.icon)icons.set('g'+i,g.icon)
 g.rows.forEach((r,j)=>{
 r.name=r.name.trim()
 r.key='r'+i+'-'+j
 if(r.icon)icons.set(r.key,r.icon)
 })
 })
 q.icons=icons
 const fmt=r=>r.value===''?'':Number(r.value).toLocaleString('ko-KR',{maximumFractionDigits:4})+(t==='vote'?'표':p.unit)
 if(!multi){
 const a=gs[0].rows,sort=t!=='top'
 if(sort)a.sort((x,y)=>y.value-x.value)
 const place=r=>(sort?a.findIndex(v=>+v.value===+r.value):a.indexOf(r))+1
 const rows=a.map(r=>[place(r)+'위 · '+r.name,fmt(r)||r.name,r.key])
 if(!sort)a.forEach((r,i)=>{if(!fmt(r))rows[i][0]=place(r)+'위'})
 const winners=a.filter(r=>place(r)===1)
 const fact=(winners.length>1?'공동 1위 '+winners.length+'개':'1위 · '+a[0].name)+(fmt(a[0])?' · '+fmt(a[0]):'')
 add(t,types[t],fact,sort?'입력 수치 내림차순 · 동점은 공동 순위':'사용자 지정 순서',[['TOP '+a.length,rows]])
 return q
 }
 const n=Math.max(...gs.map(g=>g.rows.length))
 const rounds=t==='group'?gs.map((g,i)=>[g.name,g.rows.map((r,j)=>[(j+1)+'위',r.name+(fmt(r)?' · '+fmt(r):''),'g'+i]),'그룹별 입력 순위']):Array.from({length:n},(_,j)=>[(j+1)+'위 공개',gs.flatMap((g,i)=>{
 const r=g.rows[j]
 return r?[[g.name,r.name+(fmt(r)?' · '+fmt(r):''),'g'+i]]:[]
 }),'입력 순위 · '+gs.length+'개 그룹'])
 if(t==='change'){
 const [a,b]=gs
 const names=[...new Set(gs.flatMap(g=>g.rows.map(r=>r.name)))]
 const changes=names.map(name=>{
 const [x,y]=gs.map(g=>g.rows.findIndex(r=>r.name===name)+1)
 return [name,!x?'진입 · '+y+'위':!y?'목록 이탈':x+'위 → '+y+'위',y?'g1':'g0']
 })
 const count=changes.filter((_,i)=>a.rows.findIndex(r=>r.name===names[i])!==b.rows.findIndex(r=>r.name===names[i])).length
 add(t,types[t],a.name+' → '+b.name+' · 순위 또는 포함 여부가 달라진 항목 '+count+'개','입력 목록 기준 · 미등장은 목록 밖으로 표시',[...gs.map((g,i)=>[g.name,g.rows.map((r,j)=>[(j+1)+'위',r.name+(fmt(r)?' · '+fmt(r):''),'g'+i])]),['순위 변화',changes,a.name+' → '+b.name]])
 return q
 }
 const map=new Map(),weights=p.weights.trim()?p.weights.trim().split(/[,\s]+/).map(Number):Array.from({length:n},(_,i)=>n-i)
 if(p.method==='weighted')need(weights.length===n&&weights.every(x=>Number.isInteger(x)&&x>=0&&x<=9999),'가중치는 순위별 0~9999 정수 '+n+'개를 쉼표로 구분하세요.')
 for(const g of gs)g.rows.forEach((r,i)=>{
 if(!map.has(r.name))map.set(r.name,{name:r.name,first:0,count:0,sum:0,weighted:0})
 const x=map.get(r.name)
 x.count++;x.first+=+(i===0);x.sum+=Math.round(+r.value*10000);x.weighted+=weights[i]||0
 if(p.method==='sum')need(r.value!=='',g.name+'의 '+r.name+' 점수가 없습니다.')
 })
 const all=[...map.values()]
 const order=k=>all.slice().sort((a,b)=>b[k]-a[k])
 const ranking=k=>{const a=order(k).filter(x=>k!=='first'||x.first)
 return a.map(x=>[1+a.findIndex(y=>y[k]===x[k])+'위 · '+x.name,(k==='sum'?x.sum/10000:x[k])+(k==='sum'?p.unit||'점':k==='weighted'?'점':'회')])}
 let result=[],method=methods[p.method]
 if(p.method==='manual'){
 const list=p.manual.split('\n').map(x=>x.trim()).filter(Boolean)
 need(list.length&&list.every(x=>map.has(x))&&new Set(list).size===list.length,'직접 지정 순위에는 입력된 이름을 중복 없이 한 줄에 하나씩 넣으세요.')
 result=list.map((x,i)=>[i+1+'위',x])
 }else if(p.method!=='none'){
 result=ranking(p.method)
 method='자동 · '+method+(p.method==='weighted'?' ('+weights.join('/')+')':'')+' · 동점 공동 순위'
 }
 const leaders=order('first').filter(x=>x.first),common=all.filter(x=>x.count===gs.length)
 const fact=gs.length+'개 그룹의 1위는 '+leaders.length+'종류입니다.'
 add(t,types[t],result.length?fact+' '+(p.method==='manual'?'지정 1위 · '+result[0][1]:(result[1]?.[0].startsWith('1위 · ')?'공동 1위 '+result.filter(r=>r[0].startsWith('1위 · ')).length+'개':'종합 '+result[0].join(' · '))):fact,method,[...rounds,...(result.length?[[p.method==='manual'?'직접 지정 결과':'종합 순위',result,method]]:[])])
 if(common.length)add('shared','공통 추천',gs.length+'개 그룹 모두에 등장한 항목 '+common.length+'개','그룹별 목록 교집합',[['모든 그룹의 선택',common.map(x=>[x.name,x.count+'곳'])]])
 if(leaders.length>1)add('different','1위 차이',fact,'각 그룹의 첫 번째 항목',[['그룹별 1위',gs.map((g,i)=>[g.name,g.rows[0].name,'g'+i])],['1위 선택 횟수',ranking('first')]])
 if(n>1&&all.some(x=>x.count>1))add('frequency','추천 빈도',order('count')[0].name+' · '+order('count')[0].count+'개 그룹에 등장','그룹당 한 번 집계 · 동점 공동 순위',[['추천 빈도',ranking('count')]])
 const a=leaders[0],b=order('weighted')[0]
 if(p.method==='weighted'&&a.first>(leaders[1]?.first||0)&&a!==b&&b.weighted>order('weighted')[1]?.weighted)
 add('flip','종합 순위 역전','최다 1위 '+a.name+' · 가중치 우승 '+b.name,method,[['1위 선택 횟수',ranking('first')],['가중치 합산',ranking('weighted')],['종합 1위',[[b.name,b.weighted+'점']]]])
 return q
}
