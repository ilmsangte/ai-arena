import {plan,copyFor} from './editor.js'
import {filename,contentPack,download} from './pack.js'
const $=s=>document.querySelector(s)
const seconds=n=>+(n/30).toFixed(2)+'초'
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function estimate(q,p){
 return plan(q.story,p.speed,p.intro?(p.introMode==='custom'&&p.introText?.trim()||copyFor(q).hook):'',p.outro?((p.closing??'시청해 주셔서 감사합니다.')+(p.comment??'여러분의 선택은?')).trim()||' ':'').frames
}
export function selection(q){
 const host=$('.choices')
 if(!host||!q.ready)return
 let prefs={}
 try{prefs=JSON.parse(localStorage.getItem('arena'))||{}}catch{}
 const boxes=[...host.querySelectorAll('[data-pick]')]
 const valid=boxes.map(el=>q.stories.find(s=>s.kind===el.value))
 const saved=new URLSearchParams(location.search).get('batch')?.split(',')
 const links=document.querySelectorAll('.plan .primary,aside .primary,#prepare')
 const lengths=valid.map(s=>estimate({...q,story:s},prefs))
 boxes.forEach((el,i)=>{
 el.checked=saved?saved.includes(el.value):el.value===q.story.kind
 el.closest('.option').querySelector('.duration').textContent=seconds(lengths[i])
 })
 function draw(){
 let total=0
 const kinds=[]
 boxes.forEach((el,i)=>{
 el.closest('.option').setAttribute('aria-current',el.checked)
 if(el.checked){total+=lengths[i];kinds.push(el.value)}
 })
 $('#picked').textContent=kinds.length+'편 선택 · 총 '+seconds(total)
 const url='/?page=make&slug='+encodeURIComponent(q.slug)+'&kind='+kinds[0]+(kinds.length>1?'&batch='+kinds.join(','):'')
 for(const a of links){
 if(kinds.length)a.href=url;else a.removeAttribute('href')
 a.setAttribute('aria-disabled',!kinds.length)
 a.textContent=kinds.length>1?kinds.length+'편 함께 설정하기':kinds.length?'영상 만들기':'영상을 선택하세요'
 }
 }
 host.onchange=draw
 for(const btn of host.querySelectorAll('[data-all]'))btn.onclick=()=>{
 boxes.forEach(el=>el.checked=btn.dataset.all==='yes');draw()
 }
 draw()
 for(const control of host.querySelectorAll("[data-pick],[data-all]"))control.disabled=false
}
export function batch(items,api){
 const jobs=items.map((q,index)=>({q,index,state:'제작 대기',speed:'',frames:0,done:0}))
 let busy=false,cancel=false,active=0,packing=false
 const make=$('#make'),studio=$('.studio')
 studio.insertAdjacentHTML('beforebegin',`<section class="panel queue"><div class="line"><h2>함께 만들 영상 ${jobs.length}편</h2><b id="totalTime"></b></div>
 <p>아래에서 미리볼 영상을 선택하세요. 설정은 모두 함께 바뀝니다. ${items[0].custom?'콘텐츠 수에 따라 행이 자동 조정됩니다.':'AI 배치와 공개 순서는 랭킹 대결에만 적용됩니다.'}</p>
 <div class="previewTabs">${jobs.map(j=>`<button class="tool" data-preview="${j.index}">${esc(j.q.story.label)} <small></small></button>`).join('')}</div>
 <details><summary>영상별 속도 조정</summary>${jobs.map(j=>`<label>${esc(j.q.story.label)}<select data-override="${j.index}"><option value="">공통 설정</option><option value="fast">빠르게</option><option value="normal">기본</option><option value="slow">여유롭게</option></select></label>`).join('')}</details></section>`)
 studio.insertAdjacentHTML('afterend',`<section class="panel pack" hidden><div class="line"><h2 id="packHead">제작 현황</h2><button class="tool" id="cancelPack">전체 취소</button></div>
 <p id="overall" role="status"></p><progress id="overallMeter" max="100"></progress>
 <p>이 탭을 닫거나 새로고침하면 작업이 중단되고 저장하지 않은 결과가 사라집니다.</p>
 <ol id="tasks">${jobs.map(j=>`<li><span>${esc(j.q.story.label)}</span><b></b></li>`).join('')}</ol>
 <div class="tools"><button class="tool launch" id="packZip">완성본 ZIP 저장</button><button class="tool" id="failedOnly">실패한 영상만 재시도</button><a class="origin" href="/workspace?view=history">제작 기록 →</a></div><p id="zipMessage" role="status"></p>
 <div id="results"></div></section>`)
 const overrides=[...document.querySelectorAll('[data-override]')]
 const tabs=[...document.querySelectorAll('[data-preview]')]
 const rows=[...document.querySelectorAll('#tasks b')]
 const box=$('.pack'),results=$('#results'),zip=$('#packZip'),retry=$('#failedOnly'),cancelBtn=$('#cancelPack')
 const successes=()=>jobs.filter(j=>j.result)
 function sync(){
 let sum=0
 jobs.forEach((j,i)=>{
 j.frames=estimate(j.q,{...api.settings(),speed:j.speed||$('#speed').value})
 sum+=j.frames
 tabs[i].querySelector('small').textContent=seconds(j.frames)+(j.speed?' · 개별':'')
 tabs[i].setAttribute('aria-pressed',active===i)
 })
 $('#totalTime').textContent='총 '+seconds(sum)
 if(!busy&&!make.disabled)make.textContent=jobs.length+'개 영상 생성하기'
 }
 function activate(i){
 active=i;api.show(jobs[i]);sync()
 }
 tabs.forEach((b,i)=>b.onclick=()=>activate(i))
 overrides.forEach((el,i)=>el.onchange=()=>{jobs[i].speed=el.value;activate(active)})
 function lock(on){
 for(const b of [make,$('#play'),$('#seek'),$('fieldset'),...tabs,...overrides,...results.querySelectorAll('[data-redo]')])b.disabled=on
 }
 function summary(group,job){
 jobs.forEach((j,i)=>rows[i].textContent=j.state+(j.state==='렌더링 중'?' '+Math.floor(j.done*100/j.frames)+'%':''))
 const done=group.reduce((s,j)=>s+j.done,0),total=group.reduce((s,j)=>s+j.frames,0)
 const percent=Math.floor(100*done/total)
 $('#overallMeter').value=percent
 $('#overall').textContent='완성 '+successes().length+' / '+jobs.length+'편 · 이번 요청 '+percent+'%'+(job?' · '+job.q.story.label:'')
 cancelBtn.hidden=!busy
 retry.hidden=busy||!jobs.some(j=>j.state==='제작 실패')
 zip.disabled=busy||packing||!successes().length
 }
 function cards(){
 results.replaceChildren()
 for(const j of jobs){
 const r=j.result,s=j.q.story
 const card=document.createElement('section')
 card.className='result'
 card.innerHTML=`<div class="line"><b>${esc(s.label)} · ${j.state}</b><button data-redo class="tool">다시 제작</button></div><h3>${esc(s.title)}</h3>`
 card.querySelector('button').onclick=()=>run([j])
 if(j.error){const error=document.createElement('p');error.className='alert';error.textContent=j.error;card.append(error)}
 if(r){
 card.insertAdjacentHTML('beforeend',`<div class="outputRow"><div><video playsinline controls preload="metadata"></video><p>${r.seconds}초 · ${(r.blob.size/1e6).toFixed(2)} MB</p><a class="tool launch">MP4 저장</a></div>
 <div><label>게시용 제목<button class="tool">제목 복사</button></label><textarea rows="2" aria-label="게시용 제목"></textarea><label>캡션과 해시태그<button class="tool">캡션 복사</button></label><textarea rows="6" aria-label="게시용 캡션"></textarea><small role="status"></small></div></div>`)
 const v=card.querySelector('video'),a=card.querySelector('a')
 v.src=a.href=r.url;a.download=filename(j.q)+'.mp4'
 v.onplay=()=>{api.stop();for(const other of results.querySelectorAll('video'))if(other!==v)other.pause()}
 card.querySelectorAll('textarea').forEach((el,i)=>{
 const key=i?'caption':'title'
 el.value=r[key];el.oninput=()=>r[key]=el.value
 el.previousElementSibling.querySelector('button').onclick=async e=>{
 e.preventDefault()
 try{await navigator.clipboard.writeText(el.value);card.querySelector('small').textContent='복사했습니다.'}
 catch{el.select();card.querySelector('small').textContent='선택된 글을 직접 복사해 주세요.'}
 }
 })
 }
 if(r&&!j.q.custom)card.insertAdjacentHTML('beforeend',api.credit(j.q))
 results.append(card)
 }
 }
 async function run(group){
 if(busy||packing||make.disabled||!group.length)return
 busy=true;cancel=false
 results.querySelectorAll('video').forEach(v=>v.pause())
 const previous=active
 api.stop();sync();lock(true);box.hidden=false
 $('#packHead').textContent='일괄 제작 중';$('#zipMessage').textContent=''
 cancelBtn.disabled=false
 for(const j of group){j.done=0;j.state='제작 대기';j.error=''}
 summary(group);box.scrollIntoView({block:'start'})
 try{
 for(const j of group){
 if(cancel){j.state='제작 취소';continue}
 try{
 j.state='렌더링 중';activate(j.index);summary(group,j)
 const blob=await api.render((done,finishing)=>{
 j.done=finishing?j.frames-1:Math.min(j.frames-1,done)
 j.state=finishing?'인코딩 중':'렌더링 중'
 summary(group,j)
 },()=>cancel)
 if(cancel){j.state='제작 취소';continue}
 const url=URL.createObjectURL(blob)
 if(j.result)URL.revokeObjectURL(j.result.url)
 j.result={blob,url,seconds:+(j.frames/30).toFixed(2),...copyFor(j.q)}
 j.done=j.frames;j.state='제작 완료'
 window.dispatchEvent(new CustomEvent('arena-created',{detail:j.q}))
 }catch(e){
 j.state=cancel?'제작 취소':'제작 실패'
 if(!cancel)j.error=(e.message||'인코딩 오류')+' · 설정이나 기기 지원 여부를 확인한 후 다시 제작하세요.'
 }
 if(j.state!=='제작 완료'&&j.result)j.error=(j.error||'')+' 이전 완성본을 유지합니다.'
 summary(group)
 }
 }finally{
 busy=false;lock(false);activate(previous);summary(group)
 $('#packHead').textContent=cancel?'제작을 취소했습니다':jobs.some(j=>j.state==='제작 실패')?'일부 제작 실패':'제작 결과'
 cards();box.scrollIntoView({block:'start'})
 }
 }
 make.onclick=()=>run(jobs)
 retry.onclick=()=>run(jobs.filter(j=>j.state==='제작 실패'))
 cancelBtn.onclick=()=>{cancel=true;cancelBtn.disabled=true;$('#packHead').textContent='작업을 중단하고 있습니다'}
 zip.onclick=async()=>{
 if(busy||packing)return
 packing=true;zip.disabled=true
 const msg=$('#zipMessage');msg.textContent='저장할 파일을 묶고 있습니다…'
 try{
 const done=successes()
 download(await contentPack(done),'AI-Arena-'+items[0].slug+'-'+items[0].week+'.zip')
 msg.textContent=done.length+'편의 저장을 요청했습니다. 다운로드되지 않으면 개별 MP4를 저장하세요.'
 }catch{msg.textContent='ZIP을 만들지 못했습니다. 각 영상의 MP4 저장을 이용하세요.'}
 finally{packing=false;zip.disabled=false}
 }
 window.addEventListener('beforeunload',e=>{if(busy||packing){e.preventDefault();e.returnValue=true}})
 window.addEventListener('pagehide',e=>{if(!e.persisted)successes().forEach(j=>URL.revokeObjectURL(j.result.url))})
 studio.addEventListener('click',()=>results.querySelectorAll('video').forEach(v=>v.pause()),true)
 sync()
 return {sync}
}
