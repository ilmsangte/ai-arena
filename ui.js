import {tally} from './rank.js'
const $=s=>document.querySelector(s),main=$('main'),params=new URLSearchParams(location.search),page=params.get('page')||'home'
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const labels={products:'제품',software:'소프트웨어',content:'콘텐츠'}
const paths=['M3 10 12 3l9 7v11h-6v-7H9v7H3Z','M20 20l-5-5M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0','M3 6h18M3 12h18M3 18h18M8 4v4m8 2v4m-9 2v4','M9 5l7 7-7 7']
const svg=i=>'<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>'
document.querySelectorAll('nav a').forEach((a,i)=>{a.insertAdjacentHTML('afterbegin',svg(i));if(i===(page==='home'?0:page==='settings'?2:1))a.className='active'})
function art(id){
 const shapes={
 all:'<rect x="10" y="9" width="26" height="26" rx="8"/><rect x="42" y="9" width="26" height="26" rx="8"/><rect x="10" y="41" width="26" height="26" rx="8"/><rect x="42" y="41" width="26" height="26" rx="8"/>',
 products:'<path d="M25 34V20a14 14 0 0 1 28 0v14" stroke="#ffad47" fill="none" stroke-width="7"/><path d="M12 26Q12 20 20 20H58Q66 20 66 26L70 60Q70 70 60 70H18Q8 70 8 60Z"/><path d="M26 33Q39 55 52 33" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
 software:'<rect x="7" y="11" width="64" height="48" rx="10"/><rect x="2" y="58" width="74" height="9" rx="5"/><path d="M30 26l-10 9 10 9m18-18 10 9-10 9" stroke="white" stroke-width="5" fill="none" stroke-linecap="round"/>',
 content:'<rect x="8" y="15" width="62" height="50" rx="14"/><path d="M32 27Q29 25 29 30V51Q29 55 33 53L51 42Q54 40 50 37Z" fill="white"/>'}
 const colors={all:['#b997ff','#6124ed'],products:['#ffdf75','#ff8626'],software:['#83eaff','#3169ef'],content:['#ffaccb','#f13d72']}[id]
 return `<svg class="art" viewBox="0 0 78 80"><defs><linearGradient id="${id}" x2=".3" y2="1"><stop stop-color="${colors[0]}"/><stop offset="1" stop-color="${colors[1]}"/></linearGradient></defs><g transform="rotate(-9 39 40)" fill="url(#${id})">${shapes[id]}</g></svg>`
}
function home(data){
 document.body.classList.add('home')
 main.innerHTML=`<div class="hero"><div class="wrap"><h1>${page==='home'?'질문 하나면, 쇼츠 하나.':'질문 탐색'}</h1><p>AI 6곳의 실제 답변을 나만의 쇼츠로 만들어 보세요.</p></div></div>
 <div class="sheet"><div class="wrap">${page==='home'?'<section id="discover"></section>':''}<div class="search"><input type="search" placeholder="궁금한 주제나 질문을 검색하세요" aria-label="질문 검색"><button aria-label="검색">${svg(1)}</button></div>
 <div class="cats">${[{id:'all',name:'전체'},...data.categories].map(({id,name})=>`<button data-id="${id}" title="${esc(name)}">${art(id)}<span>${labels[id]||'전체'}<small>${data.items.filter(q=>id==='all'||q.category===id).length}개 질문</small></span></button>`).join('')}</div>
 <div class="line"><h2>질문 랭킹 <em></em></h2><small>한국판 · ${data.week}</small></div><p id="basis"></p><div id="list"></div></div></div>`
 discovery(data)
 const input=$('.search input')
 input.value=params.get('q')||''
 let cat=params.get('cat')||'all'
 function draw(){
 const url=new URL(location.href)
 url.searchParams.set('cat',cat);url.searchParams.set('q',input.value);history.replaceState(null,'',url)
 document.querySelectorAll('.cats button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===cat))
 const shown=data.items.filter(q=>(cat==='all'||q.category===cat)&&q.question.toLowerCase().replaceAll(' ','').includes(input.value.toLowerCase().replaceAll(' ',''))).sort((a,b)=>Number(b.ready)-Number(a.ready)||(cat==='all'?0:b.score-a.score)||a.question.localeCompare(b.question,'ko'))
 $('em').textContent=shown.length
 $('#basis').textContent=cat==='all'?'제작 가능 질문 우선 · 가나다순. GenRank 질문 점수는 분야별로 해석해 주세요.':'제작 가능 질문 우선 · GenRank 질문 점수순 · 동점은 가나다순'
 $('#list').innerHTML=shown.map(q=>`<a class="row" href="/?page=detail&slug=${encodeURIComponent(q.slug)}"><span class="tag ${q.category}">${labels[q.category]}</span><strong>${esc(q.question)}</strong><small>AI ${q.count}/6</small><b>${q.score??'–'}점</b><span class="ready">${q.ready?'제작 가능':'데이터 부족'}</span>${svg(3)}</a>`).join('')||'<section class="panel">검색 결과가 없습니다. 다른 키워드로 검색해 보세요.</section>'
 }
 input.oninput=draw;$('.search button').onclick=()=>{draw();input.focus()}
 document.querySelectorAll('.cats button').forEach(b=>b.onclick=()=>{cat=b.dataset.id;draw()})
 draw()
}
function detail(q,category){
 const top=q.ready?tally(q.rows):[]
 const dates=q.rows.map(r=>Date.parse(r.date)).filter(Number.isFinite);const measured=dates.length?new Date(Math.max(...dates)+32400000).toISOString().slice(0,10):'일자 미확인'
 main.innerHTML=`<div class="wrap inner"><a href="/?page=explore" id="back">‹　질문 탐색</a><h1>${esc(q.question)}</h1>
 <p>${esc(category.name)}　·　GenRank 질문 점수 ${q.score??'–'}점　·　수집 ${measured} KST</p><span class="credit">데이터 출처: <a href="https://www.genrank.com/">GenRank.com</a></span>
 <div class="detail"><div><h2>AI별 추천 TOP 3</h2><div class="models">${q.rows.map((r,i)=>`<section class="panel"><h3><i class="m${i}">${['✳','✦','◎','G','N','N'][i]}</i>${esc(r.name)}</h3>${r.answers.map(a=>`<div class="answer"><b>${a.rank}</b>${esc(a.name)}</div>`).join('')}</section>`).join('')}</div></div>
 <aside class="panel"><h2>종합 순위</h2><p><span class="credit">데이터 출처: <a href="https://www.genrank.com/">GenRank.com</a></span> · AI Arena 자체 집계</p>
 ${top.map(t=>`<div class="answer"><b>${top.filter(v=>v.place===t.place).length>1?'공동 ':''}${t.place}위</b>${esc(t.name)}<strong>${t.score}점</strong></div>`).join('')}
 <p>AI별 1위 3점, 2위 2점, 3위 1점 합산</p><hr><h3>영상 구성 · 20초</h3><p>질문 공개 → AI별 1·2·3위 순차 공개 → 최종 순위</p>
 ${q.ready?`<a class="primary" href="/?page=make&slug=${encodeURIComponent(q.slug)}">영상 만들기</a>`:'데이터 부족으로 제작할 수 없습니다.'}</aside></div></div>`
 if(document.referrer.startsWith(location.origin+'/')&&!document.referrer.includes('slug='))$('#back').onclick=e=>{e.preventDefault();history.back()}
}
async function load(){
 let slug=params.get('slug')
 const get=async suffix=>{const r=await fetch('/catalog'+suffix);if(!r.ok)throw Error();return r.json()}
 if(!slug){
 const data=await get('')
 if(page!=='settings')return home(data)
 slug=data.items.find(x=>x.ready).slug
 }
 const d=await get('?slug='+encodeURIComponent(slug)),q=d.items.find(x=>x.slug===slug)
 if(!q)throw Error()
 if(page==='detail'||!q.ready){detail(q,d.categories.find(c=>c.id===q.category));return evidence(q,d)}
 main.innerHTML=`<div class="wrap inner"><a href="/?page=detail&slug=${encodeURIComponent(slug)}">‹　질문 상세</a><h1>${page==='settings'?'기본 영상 설정':esc(q.question)}</h1>${page==='settings'?'<p>미리보기 질문 · '+esc(q.question)+'</p>':''}${$('#studio').innerHTML}</div>`
 await (await import('/app.js')).init(q)
}
load().catch(e=>{console.error(e);main.innerHTML='<div class="wrap inner">질문을 불러올 수 없습니다. <a href="/">홈으로 돌아가기</a></div>'})
function discovery(data){
 const host=$('#discover')
 if(!host)return
 const types={conflict:'AI 의견 충돌',change:'순위 급변',unity:'AI 만장일치',market:'국가별 차이'}
 function show(type){
 const list=data.discoveries?.[type]||[]
 host.innerHTML=`<div class="line"><h2>이번 주 발견된 콘텐츠</h2><small>${data.week} 기준</small></div><span class="credit">데이터 출처: <a href="https://www.genrank.com/">GenRank.com</a></span>
 <div class="tabs">${Object.entries(types).map(([k,v])=>`<button data-tab="${k}" aria-pressed="${k===type}">${v}</button>`).join('')}</div>
 <div class="picks">${list.map((x,i)=>`<a class="panel pick" href="/?page=detail&slug=${encodeURIComponent(x.slug)}&type=${type}"><div class="line"><b>0${i+1}　${labels[x.category]}</b><small>제작 가능</small></div><h3>${esc(x.question)}</h3><p>${esc(x.reason)}</p><strong>${esc(x.metric)}</strong><small>${esc(x.dates)}</small></a>`).join('')||'<p>비교할 수 있는 데이터가 아직 없습니다.</p>'}</div>
 <p>AI Arena 영상 소재 적합도순${['change','market'].includes(type)?' · 영상은 한국 최신 회차의 기본 형식으로 제작됩니다.':''}</p>`
 host.querySelectorAll('button').forEach(b=>b.onclick=()=>show(b.dataset.tab))
 }
 show('conflict')
}
function evidence(q,data){
 const x=data.discoveries?.[params.get('type')]?.find(v=>v.slug===q.slug)
 if(!x)return
 $('.detail').insertAdjacentHTML('beforebegin',`<section class="panel evidence"><h3>추천 근거 · AI Arena 소재 적합도 ${x.score}점</h3><strong>${esc(x.reason)}</strong><p>${esc(x.metric)}</p>${x.evidence.map(v=>'<p>'+esc(v)+'</p>').join('')}${x.comparison?'<b>비교는 AI Arena 자체 집계 기준입니다. 영상에는 한국 최신 회차만 담깁니다.</b>':''}</section>`)
}
