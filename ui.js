import {tally} from './rank.js'
const $=s=>document.querySelector(s),main=$('main'),params=new URLSearchParams(location.search),route=location.pathname.split('/'),categoryId=route[1]==='categories'?route[2]:null,page=['brands','workspace'].includes(route[1])?route[1]:route[1]==='questions'?'detail':categoryId||route[1]==='explore'?'explore':params.get('page')||'home'
const original=(path,text)=>'<a class="origin" target="_blank" rel="noopener noreferrer" href="https://www.genrank.com/'+path+'">'+esc(text)+'</a>'
const questionSource=q=>original('ko-kr/q/'+encodeURIComponent(q.slug),'GenRank.com')
const categorySource=id=>original('ko-kr/c/'+encodeURIComponent(id),'카테고리 원문')
function brand(a,q){
 const path=a.slug?encodeURIComponent(a.slug):brands[a.id||a.key]?.split('/').pop()
 const id=a.id||a.key
 return '<span class="entity">'+(id?'<a href="/brands/'+encodeURIComponent(id)+'">'+esc(a.name)+'</a>':esc(a.name))+(path?original('ko-kr/e/'+path,'브랜드 원문'):'')+'</span>'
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
 <a class="primary" href="/questions/${q.slug}">영상 기획서 보기</a></section>`).join('')}</div>`

}
const sources=(q,type)=>questionSource(q)+(type==='market'? ' · '+original('en-us/q/'+encodeURIComponent(q.slug.replace(/-ko$/,'')),'북미 질문 원문'):'')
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
 const colors={all:['#b997ff','#6124ed'],products:['#ffdf75','#ff8626'],software:['#83eaff','#3169ef'],content:['#ffaccb','#f13d72']}[id]
 return `<svg class="art" viewBox="0 0 78 80"><defs><linearGradient id="${id}" x2=".3" y2="1"><stop stop-color="${colors[0]}"/><stop offset="1" stop-color="${colors[1]}"/></linearGradient></defs><g transform="rotate(-9 39 40)" fill="url(#${id})">${shapes[id]}</g></svg>`
}
const makeUrl=q=>'/?page=make&slug='+encodeURIComponent(q.slug)
const poster=q=>'<img class="portrait" width="405" height="720" loading="lazy" src="/media/'+encodeURIComponent(q.slug)+'.jpg" alt="'+esc(q.question)+' 영상 미리보기">'
function showcase(data){
 const q=data.items.find(x=>x.slug==='e-readers-overall-ko')
 return `<section class="show wrap"><div class="intro"><span class="eyebrow">AI ARENA　/　SHORTS STUDIO</span><h1>오늘 올릴 <span>쇼츠,</span><br>질문 하나로 완성하세요.</h1><p>AI 6곳의 실제 답변에서 영상 소재를 자동으로 찾습니다.<br>채널 디자인만 고르면 편집 없이 20초 MP4가 완성돼요.</p>
 <div class="actions"><a class="create" href="${q?.ready?makeUrl(q):'/explore'}">▶　영상 만들기</a><a href="/media/sample.mp4" download="AI-Arena-sample.mp4">↓　샘플 MP4 저장</a></div>
 <div class="sampleInfo">전자책 리더기 편 · 1080 × 1920 · 2.8 MB　출처: ${q?questionSource(q):''}</div></div>
 <div class="screen"><video muted autoplay loop controls playsinline preload="metadata" poster="/media/sample.jpg" aria-label="전자책 리더기 쇼츠 실제 출력 예시" src="/media/sample.mp4"></video><button hidden class="watch">▶ 샘플 재생</button></div></section>`
}
function home(data){ let cat=categoryId||params.get('cat')||'all'
 document.body.classList.add('home')
 if(categoryId)$('footer a').href='https://www.genrank.com/ko-kr/c/'+encodeURIComponent(categoryId)
 else footer(data.items.find(q=>q.slug==='e-readers-overall-ko'))
 if(!$('.sheet')||params.get("page")==='explore')main.innerHTML=`${page==='home'?showcase(data):`<div class="hero"><div class="wrap"><h1>${categoryId?esc(data.categories.find(c=>c.id===categoryId)?.name):'영상 소재 탐색'}</h1><p>질문을 골라 내 채널의 쇼츠로 만들어 보세요.</p></div></div>`}<div class="sheet"><div class="wrap">${page==='home'?'<section id="discover"></section>':''}<div class="search"><input type="search" placeholder="궁금한 주제나 질문을 검색하세요" aria-label="질문 검색"><button aria-label="검색">${svg(1)}</button></div>
 <div class="cats">${[{id:'all',name:'전체'},...data.categories].map(({id,name})=>`<a href="${id==='all'?'/explore':'/categories/'+id}" data-id="${id}" title="${esc(name)}">${art(id)}<span>${labels[id]||'전체'}<small>${data.items.filter(q=>id==='all'||q.category===id).length}개 질문</small></span></a>`).join('')}</div>
 <div class="line"><h2>인기 영상 소재 <em></em></h2><small>한국판 · ${data.week}</small></div><p id="basis"></p><div class="sourceLinks">${data.categories.filter(c=>cat==='all'||c.id===cat).map(c=>original('ko-kr/c/'+c.id,labels[c.id]+' 원문')).join('')}</div><div id="list"></div></div></div>`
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
 const shown=data.items.filter(q=>(cat==='all'||q.category===cat)&&q.question.toLowerCase().replaceAll(' ','').includes(input.value.toLowerCase().replaceAll(' ',''))).sort((a,b)=>Number(b.ready)-Number(a.ready)||(cat==='all'?0:b.score-a.score)||a.question.localeCompare(b.question,'ko'))
 $('em').textContent=shown.length
 $('#basis').textContent=cat==='all'?'제작 가능 소재 우선 · 가나다순. 점수는 GenRank의 분야 내 질문 점수이며 실제 조회수가 아닙니다.':'제작 가능 질문 우선 · GenRank 질문 점수순 · 동점은 가나다순'
 $('#list').innerHTML=(cat!=='all'&&!data.items.some(q=>q.category===cat&&q.ready)?'<p class="panel">이 분야에는 제작 가능한 소재가 없습니다. <a class="origin" href="/explore">다른 분야 탐색</a></p>':'')+(shown.map(q=>`<div class="listing"><a class="row" href="/questions/${encodeURIComponent(q.slug)}"><span class="tag ${q.category}">${labels[q.category]}</span><strong>${esc(q.question)}</strong><small>AI ${q.count}/6</small><b>${q.score??'–'}점</b><span class="ready">${q.ready?'제작 가능':'데이터 부족'}</span>${svg(3)}</a>${questionSource(q)}</div>`).join('')||'<section class="panel">검색 결과가 없습니다. 다른 키워드로 검색해 보세요. <a class="origin" href="/explore">전체 질문 보기</a></section>')
 }
 input.oninput=draw;$('.search button').onclick=()=>{draw();input.focus()}
 document.querySelectorAll('.cats a').forEach(b=>b.onclick=()=>{if(input.value)b.search='?q='+encodeURIComponent(input.value)})
 draw()
}
function detail(q,category){
 footer(q)
 const top=q.ready?tally(q.rows):[]
 const dates=q.rows.map(r=>Date.parse(r.date)).filter(Number.isFinite);const measured=dates.length?new Date(Math.max(...dates)+32400000).toISOString().slice(0,10):'일자 미확인'
 main.innerHTML=`<div class="wrap inner"><a href="/explore" id="back">‹　영상 소재 탐색</a><section class="plan panel">${poster(q)}<div><b>영상 기획서　/　20초</b><h1>${esc(q.question)}</h1><p>AI 6곳의 추천 순위를 순서대로 공개하고 자체 집계 결과를 보여줍니다.</p>${q.ready?'<a class="primary" href="'+makeUrl(q)+'">이 소재로 영상 만들기</a><button class="origin" id="samplePlan">▶ 영상 미리보기</button>':'현재 자료로는 제작할 수 없습니다.'}</div></section>
 <div id="detailTools">${desk?.tools(q)||""}</div><div hidden id="inlinePlan"></div><p>${esc(category.name)}　·　GenRank 질문 점수 ${q.score??'–'}점　·　수집 ${measured} KST</p><span class="credit">데이터 출처: ${questionSource(q)}</span> · ${categorySource(category.id)}<p class="legend">이름을 누르면 관련 소재가 열립니다. 브랜드 원문이 확인되지 않은 대상은 모델별 질문 원문을 이용하세요.</p>
 <div class="detail"><div><h2>AI별 추천 TOP 3</h2><div class="models">${q.rows.map((r,i)=>`<section class="panel"><h3><i class="m${i}">${['✳','✦','◎','G','N','N'][i]}</i>${esc(r.name)}</h3>${r.answers.map(a=>`<div class="answer"><b>${a.rank}</b>${brand(a,q)}</div>`).join('')}<small>출처: ${questionSource(q)} · 질문 원문</small></section>`).join('')}</div></div>
 <aside class="panel"><h2>종합 순위</h2><p><span class="credit">데이터 출처: ${questionSource(q)}</span> · AI Arena 자체 집계</p>
 ${top.map(t=>`<div class="answer"><b>${top.filter(v=>v.place===t.place).length>1?'공동 ':''}${t.place}위</b>${brand(t,q)}<strong>${t.score}점</strong></div>`).join('')}
 <p>AI별 1위 3점, 2위 2점, 3위 1점 합산</p><hr><h3>영상 구성 · 20초</h3><p>질문 공개 → AI별 1·2·3위 순차 공개 → 최종 순위</p>
 ${q.ready?`<a class="primary" href="/?page=make&slug=${encodeURIComponent(q.slug)}">영상 만들기</a>`:'데이터 부족으로 제작할 수 없습니다.'}</aside></div></div>`
 if(q.ready){
 const open=$('#samplePlan')
 open.onclick=async()=>{
 if(!$('#inlinePlan canvas')){
 $('#inlinePlan').innerHTML=$('#studio').innerHTML
 try{await (await import('/app.js')).init(q)}catch{$('#inlinePlan').textContent='미리보기를 열지 못했습니다. 최신 Chrome에서 다시 시도해 주세요.';return}
 }
 const panel=$('#inlinePlan')
 panel.hidden=!panel.hidden
 open.textContent=panel.hidden?'▶ 영상 미리보기':'미리보기 닫기'
 if(!panel.hidden){if($('#play').textContent.includes('재생'))$('#play').click();panel.scrollIntoView({block:'center'})}
 else if($('#play').textContent.includes('정지'))$('#play').click()
 }
 }
 if(document.referrer?.startsWith(location.origin+'/')&&!document.referrer.includes('slug=')&&!document.referrer.includes('/questions/'))$('#back').onclick=e=>{e.preventDefault();history.back()}
}
async function load(){
 if(page==='make'||page==='settings'){main.innerHTML='<div class="wrap panel" role="status">영상 편집기 준비 중…</div>'}
 let slug=page==='detail'&&route[2]?route[2]:params.get('slug')
 let loaded;const get=async suffix=>{if(loaded)return loaded;
 let d,warning
 const valid=x=>{
 if(!x?.items?.length||!x.categories?.length||!x.week)throw Error('missing')
 for(const q of x.items){
 if(!q.question||!q.slug||!q.rows?.length||!x.categories.some(c=>c.id===q.category)||q.rows.some(r=>!Array.isArray(r.answers)))throw Error('missing')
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
 desk.put('arena.catalog',d)
 }catch(e){
 const last=desk.get('arena.catalog',null)
 if(!last)throw e
 d=valid(last)
 warning=e.message==='limit'?'요청 한도 초과':e.message==='missing'?'응답 데이터 누락':'네트워크 연결 또는 서버 응답 오류'
 }
 if(warning||d.refreshError){
 const reason=warning||('GenRank API '+(d.refreshError==='limit'?'호출 한도 초과':'요청 실패'))
 $('header').insertAdjacentHTML('afterend','<div role="alert" class="wrap alert">'+reason+' · 갱신 실패로 '+esc(d.week)+' 측정 자료를 표시합니다. '+(warning?'연결을 확인한 후':'다음 배포 후')+' <button class="tool">다시 시도</button></div>')
 $('.alert button').onclick=()=>location.reload()
 }
 desk.init(d,()=>{discovery(d);if($('#detailTools'))$('#detailTools').innerHTML=desk.tools(d.items.find(x=>x.slug===slug))})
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
 const d=await get('?slug='+encodeURIComponent(slug)),q=d.items.find(x=>x.slug===slug)
 if(!q||!q.rows?.length||q.rows.some(r=>!Array.isArray(r.answers)))throw Error('missing')
 footer(q)
 if(!q.ready||page==='detail'){detail(q,d.categories.find(c=>c.id===q.category));return evidence(q,d)}
 main.innerHTML=`<div class="wrap inner"><a href="/questions/${encodeURIComponent(slug)}">‹　영상 기획서</a><h1>${page==='settings'?'기본 영상 설정':esc(q.question)}</h1>${page==='settings'?'<p>미리보기 질문 · '+esc(q.question)+'</p>':''}${desk.mark(q)}${$('#studio').innerHTML}<p>데이터 출처: ${questionSource(q)} · ${categorySource(q.category)}</p></div>`
 await (await import('/app.js')).init(q)
}
if(typeof window!=='undefined'){
const busy=document.createElement('div')
 busy.className='busy';busy.setAttribute('role','status');busy.textContent='자료 불러오는 중…';document.body.append(busy)
 const timer=setTimeout(()=>{busy.id='slow';busy.textContent='응답이 지연되고 있습니다. 잠시 기다려 주세요.'},1200)
load().then(()=>document.body.dataset.ready='true').catch(e=>{
 const msg=e.message==='limit'?'요청 한도에 도달했습니다. 잠시 후 다시 시도해 주세요.':e.message==='missing'?'해당 질문 데이터가 없습니다. 질문 목록에서 다른 주제를 선택해 주세요.':e.name==='TimeoutError'?'응답이 지연되고 있습니다. 네트워크 연결을 확인해 주세요.':'데이터를 불러오지 못했습니다. 연결 상태를 확인해 주세요.'
 main.innerHTML='<div class="wrap inner"><section class="panel" role="alert"><h2>'+msg+'</h2><button class="primary">다시 시도</button><a class="origin" href="/explore">질문 탐색</a></section></div>'
 $('main button').onclick=()=>location.reload()
}).finally(()=>{busy.remove();clearTimeout(timer);$('#slow')?.remove()})
}
function discovery(data){
 const host=$('#discover')
 if(!host)return
 const types={conflict:'AI 의견 충돌',change:'순위 급변',unity:'AI 만장일치',market:'국가별 차이'}
 function show(type){
 host.dataset.type=type
 const raw=(data.discoveries?.[type]||[]).filter(x=>data.items.some(q=>q.slug===x.slug&&q.ready))
 const list=desk?desk.order(raw.map(x=>({...data.items.find(q=>q.slug===x.slug),...x}))):raw
 host.innerHTML=`<div class="line"><h2>이번 주 발견된 콘텐츠</h2><small>측정 ${data.week}</small></div><div class="sync">최근 수집 ${data.fetched?new Date(data.fetched).toLocaleString('ko-KR',{timeZone:'Asia/Seoul'})+' KST':'시점 미확인'} · <a class="origin" href="/workspace?view=changes">신규·변경 소재 보기</a></div>
 <div class="tabs">${Object.entries(types).map(([k,v])=>`<button data-tab="${k}" aria-pressed="${k===type}">${v}</button>`).join('')}</div>
 ${desk?.filters()||""}<div class="picks">${list.map((x,i)=>`<div class="panel pick"><a class="pickMain" href="/questions/${encodeURIComponent(x.slug)}?type=${type}">${poster(x)}<div class="pickText"><b>${types[type]} · ${labels[x.category]}</b><h3>${esc(x.question)}</h3><p>${esc(x.reason)}</p><strong>${esc(x.metric)}</strong><small>${esc(x.dates)}</small></div></a>${desk?.tools(x)||""}<a class="primary" href="${makeUrl(x)}">제작 가능 · 영상 만들기　→</a><div class="pickSource">데이터 출처: ${sources(x,type)}</div></div>`).join('')||'<p>'+(raw.length?'제작한 소재가 숨겨져 있습니다. 숨기기를 해제하세요.':'추천 가능한 데이터가 아직 없습니다.')+' <a href="/explore" class="origin">전체 질문 보기</a></p>'}</div>
 <p>미제작 → 관심 분야 → AI Arena 소재 적합도순${['change','market'].includes(type)?' · 영상은 한국 최신 회차의 기본 형식으로 제작됩니다.':''}</p>`
 host.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{show(b.dataset.tab);host.querySelector('[aria-pressed=true][data-tab]').focus({preventScroll:true})})
 }
 show(host.dataset.type||'conflict')
}
function evidence(q,data){
 const type=params.get('type')||Object.keys(data.discoveries||{}).find(k=>data.discoveries[k].some(v=>v.slug===q.slug));const x=data.discoveries?.[type]?.find(v=>v.slug===q.slug)
 if(!x)return
 $('.detail').insertAdjacentHTML('beforebegin',`<section class="panel evidence"><h3>추천 근거 · AI Arena 소재 적합도 ${x.score}점</h3><strong>${esc(x.reason)}</strong><div>분석 원문 · ${sources(q,type)}</div><p>${esc(x.metric)}</p>${x.evidence.map(v=>'<p>'+esc(v)+'</p>').join('')}${x.comparison?'<b>비교는 AI Arena 자체 집계 기준입니다. 영상에는 한국 최신 회차만 담깁니다.</b>':''}</section>`)
}
