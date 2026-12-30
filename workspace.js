// All personal data stays on this browser. Store identifiers and results, never video bytes.
const $=s=>document.querySelector(s)
const key='arena.workspace.v1'
const get=(k,fallback)=>{try{return JSON.parse(localStorage.getItem(k))??fallback}catch{return fallback}}
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const empty={saved:[],plans:[],history:[],interests:[],hide:false}
let state={...empty,...get(key,{})},catalog,changes={}
const uid=q=>[q.slug,q.story?.kind||'battle',q.week].join('|')
const signature=q=>q.story?.wiki?q.story.wiki.signature+JSON.stringify(q.rows):q.custom?q.revision:q.survey?JSON.stringify(q.sample):JSON.stringify(q.rows.map(r=>[r.model,...r.answers.map(a=>a.id||a.name)]).sort())
const records=q=>state.history.filter(r=>r.slug===q.slug&&(r.kind||'battle')===(q.story?.kind||'battle'))
const done=q=>records(q).some(r=>r.week===q.week&&r.signature===signature(q))
const liked=q=>state.interests.includes(q.category)
const toggle=(list,item)=>list.includes(item)?list.filter(v=>v!==item):[item,...list]
const variants=()=>[...catalog.items,...(catalog.reports||[])].flatMap(q=>(q.stories||[]).map(story=>({...q,story})))
const topic=id=>variants().find(q=>uid(q)===id||q.slug===id&&q.story.kind==='battle')
const button=(kind,label,id,on)=>`<button type="button" class="tool" data-task="${kind}" data-key="${escape(id)}" aria-pressed="${!!on}">${label}</button>`
function save(){
 if(!put(key,state)&&!$('#storeError'))document.querySelector('header').insertAdjacentHTML('afterend','<p id="storeError" class="alert" role="alert">브라우저 저장이 차단되어 이번 화면에서만 변경됩니다. 저장 공간과 권한을 확인하세요.</p>')
}
function mark(q){
 return [changes[q.slug],done(q)?'제작 완료':records(q).length?'이전 결과 제작함':'미제작',liked(q)?'관심 분야':''].filter(Boolean).map(v=>'<small class="pill">'+v+'</small>').join(' ')
}
function tools(q){
 const saved=state.saved.includes(uid(q)),planned=state.plans.includes(uid(q))
 return `<div class="tools">${button('saved',saved?'✓ 저장됨':'소재 저장',uid(q),saved)}${button('plans',planned?'✓ 제작 예정':'일정에 담기',uid(q),planned)}${mark(q)}</div>`
}
function order(list){
 return [...list].filter(q=>!state.hide||!done(q)).sort((a,b)=>Number(done(a))-Number(done(b))||Number(liked(b))-Number(liked(a)))
}
function filters(){
 return '<div class="filters"><span>관심 분야</span>'+catalog.categories.map(c=>button('interests',escape(c.name.split(' ')[0]),c.id,state.interests.includes(c.id))).join('')+button('hide',state.hide?'✓ 제작한 소재 숨김':'제작한 소재 숨기기','',state.hide)+'</div>'
}
function line(q,record){
 const slug=encodeURIComponent(q.slug),link=q.survey?'/reports/'+q.story.kind:'/questions/'+slug+'?kind='+q.story.kind
 const status=record?button('published',record.published?'게시 완료 ✓':'게시 완료로 표시',record.id,record.published):tools(q)
 return `<div class="workline">${q.survey?'<b>분석</b>':`<img src="/media/${q.story.poster||slug+'.jpg'}" alt="" width="54" height="96">`}<div><a class="workTitle" href="${link}">${q.story.label} · ${escape(q.question)}</a><small>${escape(q.week)}</small> ${q.survey?'<a class="origin" href="'+link+'#script">문항별 원문</a>':'<a class="origin" href="https://www.genrank.com/ko-kr/q/'+slug+'">GenRank.com · 질문 원문</a>'}
 ${record?'<p>'+new Date(record.at).toLocaleString('ko-KR')+' · '+escape(record.comparison?.dates||record.week)+' · '+(record.published?'게시 완료':'영상 생성 완료 · 미게시')+'</p>':''}${status}</div>
 ${q.ready?'<a class="tool launch" href="/?page=make&slug='+slug+'&kind='+q.story.kind+'">'+(records(q).length?'다시 제작':'영상 만들기')+'</a>':'현재 제작 불가'}</div>`
}
function studio(section='saved'){
 const targets=variants().filter(q=>q.ready&&q.story.kind!=='battle'&&!done(q))
 const recent=[...new Set(state.history.map(r=>r.uid||r.slug))].slice(0,5)
 const sections={
 saved:['저장한 소재',state.saved,'관심 있는 추천 카드나 기획서에서 ‘소재 저장’을 눌러 보세요.'],
 plans:['제작 예정',state.plans,'만들고 싶은 소재에서 ‘일정에 담기’를 눌러 보세요.'],
 history:['제작 기록',state.history,'MP4 생성에 성공하면 여기에 기록됩니다.'],
 recent:['최근 제작',recent,'최근 제작한 소재가 없습니다. 첫 쇼츠를 만들어 보세요.'],
 unseen:['미제작 추천',order(targets).map(uid),'아직 만들지 않은 추천 소재가 없습니다. 다른 소재를 찾아보세요.'],
 changes:['신규·변경',Object.keys(changes).filter(id=>topic(id)),'지난 방문 이후 추가되거나 추천 순서가 바뀐 소재가 없습니다.']}
 if(!Object.hasOwn(sections,section))section='saved'
 const [title,list,message]=sections[section]
 const lines=list.map(item=>{
 const record=section==='history'?item:null,q=topic(record?.uid||record?.slug||item)
 const own=record||state.history.find(r=>r.uid===item)
 if(own?.custom)return '<p><a class="origin" href="/?page=custom&id='+encodeURIComponent(own.slug)+'">자체 제작 · '+escape(own.question)+'</a> · '+escape(own.label)+' · '+escape(own.week)+' · '+new Date(own.at).toLocaleDateString('ko-KR')+(record?button('published',record.published?'게시 완료':'게시 완료로 표시',record.id,record.published):'')+'</p>'
 if(record&&!q)return '<p>'+escape(record.question)+' · '+escape(record.week)+' · '+escape(record.label||'AI 랭킹 대결')+button('published',record.published?'게시 완료':'게시 완료로 표시',record.id,record.published)+'</p>'
 return q?line(q,record):'<p>현재 공개 목록에 없는 소재입니다. '+escape(record?.question||item)+'</p>'
 }).join('')
 $('main').innerHTML=`<div class="wrap inner workspace"><h1>내 작업실</h1><a class="tool" href="/?page=custom">자체 제작 프로젝트 관리 →</a><p>이 브라우저에 기록을 보관합니다. 영상 파일은 생성 후 따로 저장해 주세요.</p>${filters()}
 <div class="tabs">${Object.entries(sections).map(([k,v])=>button('section',v[0]+' '+v[1].length,k,k===section)).join('')}</div>
 <section class="panel"><h2>${title}</h2>${section==='history'?'<p>SNS 게시 여부는 직접 표시하세요. 버튼을 다시 누르면 미게시로 돌아갑니다.</p>':''}
 ${lines||'<div class="empty"><p>'+message+'</p><a class="tool" href="/explore">영상 소재 탐색 →</a></div>'}</section></div>`
 history.replaceState(null,'','/workspace?view='+section)
}
function init(data,refresh){
 catalog=data
 for(const field of ['saved','plans'])state[field]=state[field].map(id=>id.includes('|')||!topic(id)?id:uid(topic(id)))
 const prior=get('arena.seen',null),now=Object.fromEntries(data.items.map(q=>[q.slug,signature(q)]))
 if(prior){
 for(const [id,sig] of Object.entries(now))if(prior[id]!==sig)changes[id]=prior[id]?'결과 변경':'새 소재'
 }
 try{
 if(Object.keys(changes).length)sessionStorage.setItem('arena.delta',JSON.stringify(changes))
 else changes=JSON.parse(sessionStorage.getItem('arena.delta')||'{}')
 }catch{}
 put('arena.seen',now)
 document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-task]');if(!btn)return
 const {task,key:id}=btn.dataset
 if(task==='section')return studio(id)
 if(task==='hide')state.hide=!state.hide
 else if(task==='published'){const r=state.history.find(x=>x.id===id);if(r)r.published=!r.published}
 else if(['interests','saved','plans'].includes(task))state[task]=toggle(state[task],id)
 else return
 save()
 if($('.workspace'))studio(new URL(location.href).searchParams.get('view'))
 else refresh()
 const next=Array.from(document.querySelectorAll('[data-task]')).find(el=>el.dataset.task===task&&el.dataset.key===id)
 next?.focus({preventScroll:true})
 })
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
 track()
}
export function track(){
 window.addEventListener('arena-created',({detail:q})=>{
 state.history=get(key,{}).history||state.history
 state.history.unshift({custom:q.custom||false,source:q.source,id:crypto.randomUUID(),uid:uid(q),kind:q.story.kind,label:q.story.label,at:Date.now(),week:q.week,comparison:q.story.comparison?{kind:q.story.kind,slug:q.story.comparison.slug,week:q.story.comparison.week,dates:q.story.dates}:null,question:q.question,slug:q.slug,signature:signature(q),published:false})
 state.plans=state.plans.filter(id=>id!==uid(q))
 save()
 $('#savedRecord').hidden=false
 })
}
export {init,studio,filters,tools,mark,order,done,get,put}
