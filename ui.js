import {tally} from './rank.js'
const $=s=>document.querySelector(s),main=$('main'),params=new URLSearchParams(location.search),route=location.pathname.split('/'),categoryId=route[1]==='categories'?route[2]:null,page=['brands','workspace'].includes(route[1])?route[1]:['questions','reports'].includes(route[1])?'detail':categoryId||route[1]==='explore'?'explore':params.get('page')||'home'
const original=(path,text)=>'<a class="origin" target="_blank" rel="noopener noreferrer" href="https://www.genrank.com/'+path+'">'+esc(text)+'</a>'
const questionSource=q=>original('ko-kr/q/'+encodeURIComponent(q.slug),'GenRank.com · 질문 원문')
const categorySource=id=>original('ko-kr/c/'+encodeURIComponent(id),'카테고리 원문')
function brand(a,q){
 const path=a.slug?encodeURIComponent(a.slug):brands[a.id||a.key]?.split('/').pop()
 const id=a.id||a.key
 return '<span class="entity">'+(id?'<a href="/brands/'+encodeURIComponent(id)+'">'+esc(a.name)+'</a>':esc(a.name))+(path?original('ko-kr/e/'+path,'브랜드 원문'):original('ko-kr/q/'+encodeURIComponent(q.slug),'질문 원문'))+'</span>'
}
function footer(q){
 if(q)$('footer').innerHTML='출처: '+questionSource(q)+' · '+categorySource(q.category)
}
function brandPage(d,id){
 const list=d.items.filter(q=>q.rows.some(r=>r.answers.some(a=>a.id===id)))
 if(!list.length)throw Error('missing')
 footer(list[0])
 const a=list[0].rows.flatMap(r=>r.answers).find(a=>a.id===id)
 main.innerHTML=`<div class="wrap inner"><a href="/explore">‹ 영상 소재 탐색</a><h1>${esc(a.name)}</h1><p>출처: ${questionSource(list[0])} · ${brands[id]?original('ko-kr/e/'+brands[id].split('/').pop(),'브랜드 원문'):'브랜드 원문 주소 미확인 · 질문 원문에서 확인하세요.'}</p>
 ${list.map(q=>`<section class="panel"><h2><a href="/questions/${q.slug}">${esc(q.question)} →</a></h2><p>${q.week} 측정 · ${categorySource(q.category)} · ${questionSource(q)}</p>
 ${q.rows.map(r=>{const hit=r.answers.find(x=>x.id===id);return hit?'<div class="answer">'+esc(r.name)+' <b>'+hit.rank+'위</b></div>':''}).join('')}
 <a class="primary" href="${q.ready?makeUrl(choose(q,'battle')):'/questions/'+q.slug}">${q.ready?'바로 영상 만들기':'영상 기획서 보기'}</a></section>`).join('')}</div>`

}
function sources(q,type=q.story?.kind){
 if(q.survey)return '<details class="citations"><summary>GenRank.com · '+q.sample.length+'개 질문 원문</summary>'+q.sample.map(x=>original('ko-kr/q/'+encodeURIComponent(x.slug),x.question)).join('')+'</details>'
 const s=q.stories?.find(v=>v.kind===type),b=s?.comparison
 let html=questionSource(q)
 if(s?.wiki)html+=' · <a class="origin" target="_blank" rel="noopener noreferrer" href="https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/documentation/getting-started.html">Wikimedia Analytics · 영어판 '+esc(s.wiki.end)+' UTC 기준</a>'
 if(b&&type==='market')html+=' · '+original('en-us/q/'+encodeURIComponent(b.slug),'북미 질문 원문')
 if(b)html+='<small class="sourceDates">'+esc(s.dates)+(type==='change'?' · 같은 질문의 두 회차입니다. 원문은 최신 회차로 바뀔 수 있습니다.':' · 측정 시점과 모델 구성이 다릅니다.')+'</small>'
 return html
}
const credit=q=>'<div class="sourceNote">데이터 출처: '+sources(q)+' · GenRank '+esc(q.week)+' 회차</div>'
let desk,brands={}
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const labels={products:'제품',software:'소프트웨어',content:'콘텐츠'}
const paths=['M3 10 12 3l9 7v11h-6v-7H9v7H3Z','M20 20l-5-5M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0','M3 6h18M3 12h18M3 18h18M8 4v4m8 2v4m-9 2v4','M9 5l7 7-7 7']
paths.push('M3 6h7l2 3h9v11H3ZM9 13h6m-6 3h4')
const svg=i=>'<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>'
if(!['home','explore'].includes(page))document.body.classList.remove('home')
document.querySelectorAll('nav a').forEach((a,i)=>{a.classList.remove('active');a.insertAdjacentHTML('afterbegin',svg(i===3?4:i));if(i===(page==='workspace'?3:page==='home'?0:page==='settings'?2:1))a.className='active'})
function art(id){
 const shapes={
 all:'<rect x="10" y="9" width="26" height="26" rx="8"/><rect x="42" y="9" width="26" height="26" rx="8"/><rect x="10" y="41" width="26" height="26" rx="8"/><rect x="42" y="41" width="26" height="26" rx="8"/>',
 products:'<path d="M25 34V20a14 14 0 0 1 28 0v14" stroke="#ffad47" fill="none" stroke-width="7"/><path d="M12 26Q12 20 20 20H58Q66 20 66 26L70 60Q70 70 60 70H18Q8 70 8 60Z"/><path d="M26 33Q39 55 52 33" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
 software:'<rect x="7" y="11" width="64" height="48" rx="10"/><rect x="2" y="58" width="74" height="9" rx="5"/><path d="M30 26l-10 9 10 9m18-18 10 9-10 9" stroke="white" stroke-width="5" fill="none" stroke-linecap="round"/>',
 content:'<rect x="8" y="15" width="62" height="50" rx="14"/><path d="M32 27Q29 25 29 30V51Q29 55 33 53L51 42Q54 40 50 37Z" fill="white"/>'}
 const fill={all:'#C64B28',products:'#9B6327',software:'#48635D',content:'#9E493D'}[id]
 return `<svg class="art" viewBox="0 0 78 80"><g fill="${fill}">${shapes[id]}</g></svg>`
}
const makeUrl=q=>'/?page=make&slug='+encodeURIComponent(q.slug)+'&kind='+(q.story?.kind||'battle')
const poster=q=>'<img class="portrait" width="405" height="720" loading="lazy" src="/media/'+encodeURIComponent(q.slug)+'.jpg" alt="'+esc(q.question)+' 영상 미리보기">'
const planUrl=q=>q.survey?'/reports/'+q.story.kind:'/questions/'+encodeURIComponent(q.slug)+'?kind='+q.story.kind
const choose=(q,k)=>({...q,story:k?q.stories?.find(s=>s.kind===k):q.stories?.[0]})
function cover(q){
 const s=q.story
 if(!s||s.kind==='battle')return poster(q)
 if(s.poster)return '<img class="portrait" loading="lazy" src="/media/'+encodeURIComponent(s.poster)+'" alt="'+esc(s.label)+' 영상 프레임">'
 return '<div class="portrait concept"><small>AI ARENA</small><b>'+esc(s.label)+'</b><strong>'+esc(s.scenes.at(-1).title)+'</strong><span>▶　00:20</span></div>'
}
function choices(q){
 if(!q.ready||!q.stories?.length)return '<p class="panel">제작할 영상 자료가 부족합니다. <a class="origin" href="/explore">다른 소재 찾기</a></p>'
 return '<section class="choices" id="chooseVideos"><h2>이 소재로 만드는 영상 '+q.stories.length+'편</h2><div class="tools"><button class="tool" disabled data-all="yes">전체 선택</button><button class="tool" disabled data-all="no">전체 선택 해제</button></div><div class="options">'+q.stories.map(s=>{
 const v=choose(q,s.kind)
 return '<section class="panel option" aria-current="'+(q.story?.kind===s.kind)+'"><a href="'+planUrl(v)+'">'+cover(v)+'<div><b>'+s.label+' · <span class="duration">20초</span></b><h3>'+esc(s.title)+'</h3><p>'+esc(s.fact)+'</p><small>'+esc(s.why)+'</small></div></a>'+credit(v)+'<div class="line"><a class="origin" href="'+planUrl(v)+'#script">기획서 · 근거</a><a class="origin" href="'+makeUrl(v)+'">이 편 만들기</a><label class="pickToggle"><input type="checkbox" disabled data-pick value="'+s.kind+'" aria-label="'+s.label+' 선택"> 선택</label></div></section>'
 }).join('')+'</div><div class="packBar"><strong id="picked" aria-live="polite">영상 선택 준비 중…</strong><a id="prepare" class="tool launch">영상 설정</a></div></section>'
}
function script(q){
 const s=q.story
 if(!s)return ''
 const b=s.comparison
 const row=values=>'<tr>'+values.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>'
 const numeric=x=>{
 const a=x.rows.flatMap(r=>r.answers)
 return '<table><thead>'+row(['추천 대상','1위 표 (순위)','TOP 3','합산'])+'</thead><tbody>'+tally(x.rows,true).map(v=>{
 const hits=a.filter(z=>(z.id||z.name)===v.key),votes=hits.filter(z=>z.rank===1).length
 const rank=1+new Set(a.filter(z=>z.rank===1&&a.filter(w=>w.rank===1&&(w.id||w.name)===(z.id||z.name)).length>votes).map(z=>z.id||z.name)).size
 return row([v.name,votes+' ('+rank+'위)',hits.length+'회',v.score+'점 · '+v.place+'위'])
 }).join('')+'</tbody></table>'
 }
 const refs=s.wiki?questionSource(q)+'<h3>영어판 문서와 일별 조회수 원본</h3>'+s.wiki.links.map(i=>'<p><a class="origin" href="'+esc(i.href)+'" target="_blank" rel="noopener noreferrer">'+esc(i.title)+'</a> · <a class="origin" target="_blank" rel="noopener noreferrer" href="'+esc(i.api)+'">30일 원본 ↗</a></p>').join(''):''
 const compare=b?sources(q,s.kind)+'<h3>'+esc(b.question)+'</h3>'+numeric(b)+b.rows.map(r=>'<p>'+esc(r.name)+' · '+esc(r.answers.map(a=>a.name).join(' → '))+'</p>').join(''):''
 const sample=q.survey?q.sample.map(x=>'<p><a href="/questions/'+x.slug+'">'+esc(x.question)+'</a> · '+labels[x.category]+' · 공통 '+x.overlap+'/45 · 고유 '+x.div+'개 · 단독 '+esc(x.lone.join(', ')||'없음')+' · '+questionSource(x)+'</p>').join(''):numeric(q)
 return '<section class="panel evidence" id="script"><h3>'+s.label+' · '+esc(q.week)+' · '+(q.survey?q.sample.length+'문항':b?'AI 6곳씩 두 표본':'AI 6곳 · 18자리')+'</h3><strong>'+esc(s.fact)+'</strong><p>'+esc(s.why)+'</p><p>'+esc(s.method)+'</p>'+s.scenes.map(v=>'<p><b><span data-time>'+v.at+'초</span>　'+esc(v.title)+'</b> · '+esc(v.note)+(q.survey?'<br>'+v.rows.map(r=>r.map(esc).join(' ')).join(' · '):'')+'</p>').join('')+(q.survey?'출처: GenRank.com · 아래 문항별 원문':'출처: '+sources(q,s.kind))+'<details><summary>계산표와 분석 데이터 보기</summary>'+refs+compare+(s.matrix?'<table>'+s.matrix.map(row).join('')+'</table>':'')+sample+'</details>'+(page==='detail'?'<a class="origin" href="'+makeUrl(q)+'">이 분석으로 영상 만들기 →</a>':'')+'</section>'
}
function report(q){
 main.innerHTML='<div class="wrap inner"><a href="/">‹ 전체 소재</a><section class="plan panel">'+cover(q)+'<div><b>'+q.story.label+' · 기본 20초</b><h1>'+esc(q.story.title)+'</h1><p>'+esc(q.story.fact)+'</p>'+credit(q)+'<a class="primary" href="'+makeUrl(q)+'">미리보기 · 영상 만들기</a></div></section><div id="detailTools">'+(desk?.tools(q)||'')+'</div>'+script(q)+choices(q)+'</div>'
}


function searchBox(){return `<div class="search"><input type="search" placeholder="주제나 추천 이름 검색" aria-label="질문 검색"><button aria-label="검색">${svg(1)}</button></div>`}
function showcase(data){
 const movie=data.items.find(x=>x.ready&&x.slug==='film-hollywood-best-general-2'&&x.week==='2026-12-27'&&x.stories.some(s=>s.wiki?.end==='2026-12-29'))
 if(movie){
 const v=choose(movie,'wiki')
 return `<section class="wrap cutDesk">
 <div class="headline"><div class="edition"><svg width="33" height="23" viewBox="0 0 40 26" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="6" cy="6" r="5"/><circle cx="6" cy="20" r="5"/><path d="M10 8L38 24M10 18L38 2"/></svg> THE SHORTS PRESS　 /　 AI ARENA</div>
 <h1>질문 하나로<br><i>쇼츠</i> <strong>여러 편.</strong></h1>
 <p>오늘 올릴 소재부터 게시용 MP4까지, 한 번에.</p></div>
 <div class="cutSearch">${searchBox()}<div class="shortcuts"><a href="/explore">모든 소재 보기 ↗</a><a href="/?page=custom">＋ 자체 제작</a></div></div>
 <article class="clipping"><div class="screen"><video muted autoplay loop controls playsinline preload="metadata" poster="/media/${v.story.poster}" aria-label="프레스티지 비교 영상" src="/media/proof/wiki.mp4"></video><button hidden class="watch">▶ 재생</button></div>
 <div class="take"><b class="stamp">편집자 추천</b><h2>프레스티지</h2><p>영화 5편 중<br>위키 조회 <span class="ring">1위</span><br>AI 추천은 5위?</p>
 <svg class="doodle" viewBox="0 0 115 55" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="3"><path d="M106 8Q91 57 60 27C40 -3 96 13 58 35Q41 47 7 37M21 26L6 37L20 51"/></svg>
 <a href="/media/proof/wiki.mp4" download>샘플 MP4 저장 ↓</a></div>
 <div class="byline">${original('ko-kr/q/'+v.slug,'GenRank.com')} · <time>${v.week}</time><br><a class="origin" href="${v.story.wiki.links.find(x=>x.title==='The Prestige').api}">Wikimedia · 영어판<br>2026.11.30–12.29 UTC</a></div></article>
 <div class="cutStart"><a class="primary create" href="${makeUrl(v)}">▶　바로 영상 만들기</a><a href="${planUrl(v)}#chooseVideos">여러 편 선택 →</a></div></section>`
 }
 const example=data.items.find(x=>x.slug==='board-games-families-kids-ko'&&x.ready&&x.stories?.some(s=>s.kind==='reverse'))
 const story=example?.stories.find(s=>s.kind==='reverse')
 const useBoard=example?.week==='2026-12-27'
 const sample=useBoard?'board-games-reversal':'sample'
 const q=useBoard?example:data.items.find(x=>x.slug==='e-readers-overall-ko')
 return `<section class="launchpad wrap">
 <div class="lead"><h1>질문 하나로<br>쇼츠 <span>여러 편.</span></h1><p>매일 정보형 쇼츠를 만드는 1인 크리에이터라면, 오늘 올릴 소재를 골라 여러 편을 한 번에 만드세요.</p></div>
 <div class="startTools">${searchBox()}<div class="startActions"><a class="primary create" href="${example?'/questions/board-games-families-kids-ko?kind=reverse':'/explore'}">▶　영상 만들기</a><a class="tool" href="/?page=custom">＋ 자체 제작</a><a class="deskLink" href="/workspace">내 작업실 ↗</a></div></div>
 <div class="reel"><div class="screen"><video muted autoplay loop controls playsinline preload="metadata" poster="/media/${useBoard&&story.poster?story.poster:'sample.jpg'}" aria-label="실제 쇼츠 예시" src="/media/${sample}.mp4"></video><button hidden class="watch">▶ 재생</button></div>
 <div class="reelMeta"><b>${useBoard?'보드게임 역전 편':'전자책 리더기 편'}</b><a href="/media/${sample}.mp4" download="AI-Arena-${sample}.mp4">샘플 저장 ↓</a><small>출처: ${q?original('ko-kr/q/'+encodeURIComponent(q.slug),'GenRank.com'):''}</small></div></div></section>`
}
function findings(data){
 const examples=[...(data.reports||[]).filter(q=>q.ready).flatMap(q=>q.stories.map(s=>choose(q,s.kind))),...data.items.filter(q=>q.ready).flatMap(q=>q.stories.filter(s=>s.comparison).map(s=>choose(q,s.kind)))]
 if(!examples.length)return ''
 return '<section class="findings panel"><h2>여러 질문과 회차에서 찾은 영상 소재</h2><p>AI Arena 자체 분석 · 한국판 '+data.week+' 기준 · 표본 안에서 비교한 결과입니다.</p>'+examples.map(q=>'<article><a class="origin" href="'+planUrl(q)+'#script">'+esc(q.story.label)+' · 계산 근거 보기 →</a><h3>'+esc(q.story.fact)+'</h3><p>'+esc(q.story.method)+'</p>'+credit(q)+'<a class="origin" href="'+makeUrl(q)+'">바로 영상 만들기 →</a></article>').join('')+'</section>'
}
function home(data){ let cat=categoryId||params.get('cat')||'all'
 document.body.classList.add('home')
 if(categoryId)$('footer').innerHTML='출처: '+original('ko-kr/c/'+encodeURIComponent(categoryId),'GenRank.com · 카테고리 원문')
 else footer(data.items.find(q=>q.slug==='e-readers-overall-ko'))
 if(!$('.sheet')||params.get("page")==='explore')main.innerHTML=`${page==='home'?showcase(data):`<div class="hero"><div class="wrap"><h1>${categoryId?esc(data.categories.find(c=>c.id===categoryId)?.name):'영상 소재 탐색'}</h1><p>질문을 골라 내 채널의 쇼츠로 만들어 보세요. <a href="/?page=custom">내 데이터로 자체 제작 →</a></p></div></div>`}<div class="sheet"><div class="wrap">${page==='home'?'<section id="discover"></section>':searchBox()}
 <section id="catalog"><div class="cats">${[{id:'all',name:'전체'},...data.categories].map(({id,name})=>`<a href="${id==='all'?'/explore':'/categories/'+id}" data-id="${id}" title="${esc(name)}">${art(id)}<span>${labels[id]||'전체'}<small>${data.items.filter(q=>id==='all'||q.category===id).length}개 질문</small></span></a>`).join('')}</div>
 <div class="line"><h2>인기 영상 소재 <em></em></h2><small>한국판 · ${data.week}</small></div><p id="basis"></p><div class="sourceLinks">${data.categories.filter(c=>cat==='all'||c.id===cat).map(c=>original('ko-kr/c/'+c.id,labels[c.id]+' 원문')).join('')}</div><div id="list"></div>${page==='home'?'<a class="origin" href="/explore">모든 질문과 분석 사례 보기 →</a>':''}</section>${page==='explore'?findings(data):''}</div></div>`
 discovery(data)
 if(typeof window!=='undefined'&&$('.screen video')){
 const v=$('.screen video'),btn=$('.watch')
 v.muted=true
 v.onplaying=()=>btn.hidden=true
 v.onerror=()=>{btn.hidden=false;btn.textContent='재생 다시 시도'}
 const play=()=>v.play().catch(()=>btn.hidden=false)
 btn.onclick=()=>{if(v.error)v.load();play()}
 play()
 }
 const input=$('.search input')
 input.value=input.value||params.get('q')||''

 function draw(){
 const url=new URL(location.href)
 if(input.value)url.searchParams.set('q',input.value);else url.searchParams.delete('q');history.replaceState(null,'',url)
 document.querySelectorAll('.cats a').forEach(b=>b.setAttribute('aria-current',b.dataset.id===cat))
 if($('#discover'))$('#discover').hidden=!!input.value.trim()
 if($('#catalog'))$('#catalog').classList.toggle('searching',!!input.value.trim())
 const shown=data.items.filter(q=>(cat==='all'||q.category===cat)&&[q.question,labels[q.category],...(q.rows||[]).flatMap(r=>r.answers.map(x=>x.name))].some(v=>String(v).toLowerCase().replaceAll(' ','').includes(input.value.toLowerCase().replaceAll(' ','')))).sort((a,b)=>Number(b.ready)-Number(a.ready)||(cat==='all'?0:b.score-a.score)||a.question.localeCompare(b.question,'ko'))
 $('em').textContent=shown.length
 $('#basis').textContent=cat==='all'?'제작 가능 소재 우선 · 가나다순. 점수는 GenRank의 분야 내 질문 점수이며 실제 조회수가 아닙니다.':'제작 가능 질문 우선 · GenRank 질문 점수순 · 동점은 가나다순'
 if(!data.items.some(q=>cat==='all'||q.category===cat)){
 $('#list').innerHTML='<section class="panel" role="status">이 분야에는 수집된 질문이 없습니다. <a class="origin" href="/explore">전체 소재 보기</a></section>'
 return
 }
 $('#list').innerHTML=(!data.items.some(q=>(cat==='all'||q.category===cat)&&q.ready)?'<p class="panel">이 분야에는 제작 가능한 소재가 없습니다. <a class="origin" href="/explore">다른 분야 탐색</a></p>':'')+(shown.map(q=>`<div class="listing"><a class="row" href="/questions/${encodeURIComponent(q.slug)}">${page==="home"?"":poster(q)}<span class="tag ${q.category}">${labels[q.category]}</span><strong>${esc(q.question)}</strong><small>${q.stories?.length||0}편 · AI ${q.count}/6</small><b>${q.score??'–'}점</b><span class="ready">${q.ready?'제작 가능':'데이터 부족'}</span>${svg(3)}</a><div class="rowLinks">${questionSource(q)} · ${q.week}${q.ready?`<a class="origin" href="${makeUrl(choose(q,'battle'))}">바로 제작 →</a>`:""}</div></div>`).join('')||'<section class="panel">검색 결과가 없습니다. 다른 키워드로 검색해 보세요. <a class="origin" href="/explore">전체 질문 보기</a></section>')
 }
 input.oninput=draw;$('.search button').onclick=()=>{draw();$('#catalog').scrollIntoView({block:'start'})};input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing) $('.search button').click()}
 document.querySelectorAll('.cats a').forEach(b=>b.onclick=()=>{if(input.value)b.search='?q='+encodeURIComponent(input.value)})
 draw()
}
function detail(q,category){
 q=choose(q,q.story?.kind)
 footer(q)
 const top=q.ready?tally(q.rows):[]
 const dates=q.rows.map(r=>Date.parse(r.date)).filter(Number.isFinite);const measured=dates.length?new Date(Math.max(...dates)+32400000).toISOString().slice(0,10):'일자 미확인'
 main.innerHTML=`<div class="wrap inner"><a href="/explore" id="back">‹　영상 소재 탐색</a><section class="plan panel">${cover(q)}<div><b>${q.story?.label||"영상 기획서"}　/　기본 20초</b><h1>${esc(q.question)}</h1><p>${esc(q.story?.fact)}</p>${credit(q)}${q.ready?'<a class="primary" href="'+makeUrl(q)+'">이 소재로 영상 만들기</a><button class="origin" id="samplePlan">▶ 영상 미리보기</button> <a class="origin" href="#chooseVideos">여러 편 선택하기 ↓</a>':'현재 자료로는 제작할 수 없습니다.'}</div></section>
 <div id="detailTools">${desk?.tools(q)||""}</div><div hidden id="inlinePlan"></div>${choices(q)}${script(q)}<p>${esc(category.name)}　·　GenRank 질문 점수 ${q.score??'–'}점　·　수집 ${measured} KST</p><span class="credit">데이터 출처: ${questionSource(q)}</span> · ${categorySource(category.id)}<p class="legend">이름을 누르면 관련 소재가 열립니다. 브랜드 원문이 확인되지 않은 대상은 해당 질문 원문을 이용하세요.</p>
 <div class="detail"><div><h2>AI별 추천 TOP 3</h2><div class="models">${q.rows.map((r,i)=>`<section class="panel"><h3><i class="m${i}">${['✳','✦','◎','G','N','N'][i]}</i>${esc(r.name)}</h3>${r.answers.map(a=>`<div class="answer"><b>${a.rank}</b>${brand(a,q)}</div>`).join('')}<small>출처: ${questionSource(q)}</small></section>`).join('')}</div></div>
 <aside class="panel"><h2>종합 순위</h2><p><span class="credit">데이터 출처: ${questionSource(q)}</span> · AI Arena 자체 집계</p>
 ${top.map(t=>`<div class="answer"><b>${top.filter(v=>v.place===t.place).length>1?'공동 ':''}${t.place}위</b>${brand(t,q)}<strong>${t.score}점</strong></div>`).join('')}
 <p>AI별 1위 3점, 2위 2점, 3위 1점 합산</p><hr><h3>영상 구성 · 기본 20초</h3><p>${esc(q.story?.scenes.map(s=>s.title).join(" → ")||"질문 공개 → AI별 1·2·3위 순차 공개 → 최종 순위")}</p>
 ${q.ready?`<a class="primary" href="${makeUrl(q)}">영상 만들기</a>`:'데이터 부족으로 제작할 수 없습니다.'}</aside></div></div>`
 if(q.ready){
 const open=$('#samplePlan')
 open.onclick=async()=>{
 if(!$('#inlinePlan canvas')){
 $('#inlinePlan').innerHTML=$('#studio').innerHTML
 try{await (await import('/app.js')).init(q,[q],script,credit)}catch{$('#inlinePlan').textContent='미리보기를 열지 못했습니다. 최신 Chrome에서 다시 시도해 주세요.';return}
 }
 const panel=$('#inlinePlan')
 panel.hidden=!panel.hidden
 open.textContent=panel.hidden?'▶ 영상 미리보기':'미리보기 닫기'
 if(!panel.hidden){if($('#play').textContent.includes('재생'))$('#play').click();panel.scrollIntoView({block:'center'})}
 else if(!$('#play').textContent.includes('재생'))$('#play').click()
 }
 }
 if(document.referrer?.startsWith(location.origin+'/')&&!document.referrer.includes('slug=')&&!document.referrer.includes('/questions/'))$('#back').onclick=e=>{e.preventDefault();history.back()}
}
async function load(){
 if(page==='custom'){
 main.innerHTML='<div class="wrap inner">자체 제작 준비 중…</div>'
 $('nav a.active')?.classList.remove('active')
  $('footer').textContent='AI Arena · 자체 제작 · 사용자 입력 자료는 독립적으로 검증되지 않습니다.'
 document.title='자체 제작 | AI Arena'
 return (await import('/custom.js')).start(params)
 }
 if(page==='make'||page==='settings'){main.innerHTML='<div class="wrap panel" role="status">영상 편집기 준비 중…</div>'}
 let slug=route[1]==='reports'?'survey':page==='detail'&&route[2]?route[2]:params.get('slug')
 let selected,loaded;const get=async suffix=>{if(loaded)return loaded;
 let d,warning
 const valid=x=>{
 if(!x?.items?.length||!x.categories?.length)throw Error('empty')
 if(!x.week)throw Error('missing')
 for(const q of x.items){
 if(!q.question||!q.slug||!q.rows?.length||!x.categories.some(c=>c.id===q.category)||q.rows.some(r=>!Array.isArray(r.answers)))throw Error('missing')
 if(q.ready&&!Array.isArray(q.stories))throw Error("missing")
 if(q.ready)q.stories=q.stories.filter(s=>s.kind!=='wiki'||(s.wiki?.end&&s.wiki.links?.length>=3&&s.scenes?.length===4))
 if(q.ready)try{tally(q.rows)}catch{throw Error('missing')}
 }
 return x
 }
 desk=await import('/workspace.js')
 try{
 const r=await fetch('/catalog.json',{signal:AbortSignal.timeout(12000)})
 if(r.status===429)throw Error('limit')
 if(!r.ok)throw Error('offline')
 d=valid(await r.json())
 desk.put('arena.catalog.v2',d)
 }catch(e){
 const last=desk.get('arena.catalog.v2',null)
 if(!last)throw e
 d=valid(last)
 warning=e.message==='limit'?'요청 한도 초과':e.message==='missing'?'응답 데이터 누락':'네트워크 연결 또는 서버 응답 오류'
 }
 if(!d.items.some(q=>q.stories?.some(s=>s.kind==='wiki'))&&!warning&&!d.refreshError){
 $('header').insertAdjacentHTML('afterend','<div class="wrap alert" role="alert">위키 조회수 자료가 없습니다. GenRank 소재로 계속 제작할 수 있습니다. <button class="tool">다시 시도</button></div>')
 $('.alert button').onclick=()=>location.reload()
 }
 if(warning||d.refreshError){
 const reason=warning||('GenRank API '+(d.refreshError==='limit'?'호출 한도 초과':'요청 실패'))
 $('header').insertAdjacentHTML('afterend','<div role="alert" class="wrap alert">'+reason+' · 갱신 실패 · 마지막 정상 측정일 '+esc(d.week)+' 자료를 표시합니다. '+(warning?'연결을 확인한 후':'다음 배포 후')+' <button class="tool">다시 시도</button></div>')
 $('.alert button').onclick=()=>location.reload()
 }
 desk.init(d,()=>{discovery(d);if($('#detailTools'))$('#detailTools').innerHTML=desk.tools(selected)})
 loaded=d;brands=d.brands||{}
 return d
 }
 if(page==='detail'&&params.has('slug')&&!params.get('slug'))throw Error('missing')
 if(!slug&&['make','detail'].includes(page))throw Error('missing')
 if(page==='workspace'){await get();return desk.studio(params.get('view'))}
 if(page==='brands')return brandPage(await get(),route[2])
 if(!slug){
 const data=await get('')
 if(page!=='settings')return home(data)
 slug=data.items.find(x=>x.ready)?.slug
 }
 const d=await get('?slug='+encodeURIComponent(slug)),item=[...d.items,...(d.reports||[])].find(x=>x.slug===slug)
 if(!item)throw Error('missing')
 const q=selected=choose(item,route[1]==='reports'?route[2]:params.get('kind')||params.get('type'))
 if(!q.story&&q.ready&&params.get('kind')==='wiki'){
 main.innerHTML='<div class="wrap inner"><p role="alert">이 질문의 위키 비교 자료가 없습니다.</p><a class="primary" href="/questions/'+encodeURIComponent(q.slug)+'">GenRank 영상 선택</a> <button class="tool">다시 시도</button></div>'
 $('main button').onclick=()=>location.reload()
 return
 }
 if(!q.story&&q.ready)throw Error('missing')
 if(page==='detail'&&q.story)document.title=(q.survey?q.story.title:q.question+' · '+q.story.label)+' | AI Arena'
 if(q.survey&&page==='detail'){$('footer').innerHTML=credit(q);report(q);return (await import('/batch.js')).selection(q)}
 if(!q.survey&&(!q.rows?.length||q.rows.some(r=>!Array.isArray(r.answers))))throw Error('missing')
 if(!q.survey)footer(q)
 if(!q.ready||page==='detail'){detail(q,d.categories.find(c=>c.id===q.category));if(q.ready)(await import('/batch.js')).selection(q);return}
 const kinds=page==='make'&&params.has('batch')?[...new Set(params.get('batch').split(','))]:[q.story.kind]
 if(!kinds.includes(q.story.kind)||kinds.some(k=>!q.stories.some(s=>s.kind===k)))throw Error('missing')
 const items=kinds.map(k=>choose(q,k))
 document.title=(page==='settings'?'기본 영상 설정':(items.length>1?'일괄 제작':q.story.label)+' · '+q.question)+' | AI Arena'
 if(q.survey)$('footer').innerHTML=credit(q)
 const multi=items.length>1
 main.innerHTML=`<div class="wrap inner"><a href="${planUrl(q)+(multi?(q.survey?'?':'&')+'batch='+kinds.join(','):'')}">‹　영상 기획서</a><h1>${page==='settings'?'기본 영상 설정':(multi?'일괄 제작':q.story.label)+' · '+esc(q.question)}</h1>${page==='settings'?'<p>미리보기 질문 · '+esc(q.question)+'</p>':''}${page==='settings'?'<a class="tool" href="/?page=custom">내 데이터로 자체 제작 →</a>':''}${credit(q)}${multi?'':desk.mark(q)}${$('#studio').innerHTML}<div id="basisForEditor">${script(q)}</div></div>`
 await (await import('/app.js')).init(q,items,script,credit)
}
if(typeof window!=='undefined'){
const busy=document.createElement('div')
 busy.className='busy';busy.setAttribute('role','status');busy.textContent='자료 불러오는 중…';document.body.append(busy)
 const timer=setTimeout(()=>{busy.id='slow';busy.textContent='응답이 지연되고 있습니다. 잠시 기다려 주세요.'},1200)
load().then(()=>document.body.dataset.ready='true').catch(e=>{
 const msg=e.message==='empty'?'분야 또는 질문 목록이 비어 있습니다. 다시 시도하거나 다른 소재를 선택하세요.':e.message==='limit'?'요청 한도에 도달했습니다. 잠시 후 다시 시도해 주세요.':e.message==='missing'?'해당 질문 데이터가 없습니다. 질문 목록에서 다른 주제를 선택해 주세요.':e.name==='TimeoutError'?'응답이 지연되고 있습니다. 네트워크 연결을 확인해 주세요.':'데이터를 불러오지 못했습니다. 연결 상태를 확인해 주세요.'
 if((page==='home'||page==='explore')&&$('.sheet')){
 main.insertAdjacentHTML('afterbegin','<section role="alert" class="alert wrap">'+msg+' 정적 페이지의 자료가 표시됩니다. <button class="tool">다시 시도</button></section>')
 $('main [role=alert] button').onclick=()=>location.reload()
 return
 }
 main.innerHTML='<div class="wrap inner"><section class="panel" role="alert"><h2>'+msg+'</h2><button class="primary">다시 시도</button><a class="origin" href="/explore">질문 탐색</a></section></div>'
 $('main button').onclick=()=>location.reload()
}).finally(()=>{busy.remove();clearTimeout(timer);$('#slow')?.remove()})
}
function discovery(data){
 const host=$('#discover')
 if(!host)return
 const wiki=data.items.some(q=>q.stories?.some(s=>s.wiki))
 const types={...(wiki?{wiki:'위키 조회수 vs AI'}:{}),featured:'추천',reverse:'종합 역전',hidden:'숨은 공통 추천',solo:'소수 의견',survey:'여러 질문 분석',conflict:'AI 의견 충돌',change:'순위 급변',unity:'AI 만장일치',market:'국가별 차이'}
 function show(type){
 host.dataset.type=type
 const pool=type==='survey'?(data.reports||[]):data.items
 const featured=data.discoveries?.[type]
 const raw=pool.filter(q=>q.ready).flatMap(q=>(q.stories||[]).filter(s=>type==='survey'||s.kind===type||(type==='featured'&&s.kind!=='battle')).map(s=>{
 const old=featured?.find(x=>x.slug===q.slug)
 return {...choose(q,s.kind),reason:s.fact,metric:s.why,dates:s.dates||q.week,score:old?.score??s.score}
 })).filter(x=>!['conflict','unity','market','change'].includes(type)||featured?.some(v=>v.slug===x.slug)).sort((a,b)=>b.score-a.score)
 const ordered=desk?desk.order(raw):raw
 const list=[]
 for(const x of ordered){
 if(type==='featured'&&list.some(y=>y.slug===x.slug||y.story.kind===x.story.kind))continue
 list.push(x)
 if(type!=='wiki'&&list.length===3)break
 }
 host.innerHTML=`<div class="line"><h2>오늘의 스크랩</h2><a class="origin" href="/explore">전체 소재 →</a></div>
 <div class="tabs">${Object.entries(types).map(([k,v])=>`<button data-tab="${k}" aria-pressed="${k===type}">${v}</button>`).join('')}</div>
 ${type==="wiki"?'<p>영어판 위키피디아의 7일·30일 문서 조회수와 한국어 AI 추천 순위를 비교합니다.</p>':""}<div class="picks">${list.map((x,i)=>`<div class="panel pick"><a class="pickMain" href="${planUrl(x)}">${cover(x)}<div class="pickText"><span class="serial">SCRAP Nº 0${i+1}</span><b>${x.story.label} · ${labels[x.category]||"전체 표본"}</b><h3>${esc(x.survey?x.story.title:x.question)}</h3><p>${esc(x.reason)}</p><small>측정 · ${esc(x.dates)}</small></div></a><a class="primary" href="${makeUrl(x)}">바로 영상 만들기　→</a><a class="origin" href="${planUrl(x)}#chooseVideos">여러 편 선택 · 일괄 제작</a>${desk?.tools(x)||""}<div class="pickSource">데이터 출처: ${sources(x,x.story.kind)}</div></div>`).join('')||'<p>'+(raw.length?'제작한 소재가 숨겨져 있습니다. 숨기기를 해제하세요.':'추천 가능한 데이터가 아직 없습니다.')+' <a href="/explore" class="origin">전체 질문 보기</a></p>'}</div>
 ${desk?.filters()||""}<div class="sync">한국 · ${data.week} 측정 주 · 수집 ${data.fetched?new Date(data.fetched).toLocaleDateString('ko-KR',{timeZone:'Asia/Seoul'}):'미확인'}　<a class="origin" href="/workspace?view=changes">신규·변경 보기 ↗</a></div>`
 host.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{show(b.dataset.tab);host.querySelector('[aria-pressed=true][data-tab]').focus({preventScroll:true})})
 }
 show(Object.hasOwn(types,host.dataset.type)?host.dataset.type:(wiki?'wiki':'featured'))
}
