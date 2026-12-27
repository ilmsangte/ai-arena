import {analyze,types,methods,many,group,row,table,mapped} from './input-data.js'
import {get,put,track} from './workspace.js'
import {plan,copyFor} from './editor.js'
const $=s=>document.querySelector(s),main=$('main')
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const key='arena.own.v1.',url='/?page=custom',link=id=>url+'&id='+encodeURIComponent(id)
const options=(obj,v)=>Object.entries(obj).map(([k,l])=>`<option value="${k}" ${k===v?'selected':''}>${l}</option>`).join('')
const btn=(action,text,disabled=false)=>`<button class="tool" data-act="${action}" ${disabled?'disabled':''}>${text}</button>`
const field=(path,label,val,limit=24,placeholder='',type='text')=>`<label>${label}<input type="${type}" data-path="${path}" maxlength="${limit}" value="${esc(val)}" placeholder="${esc(placeholder)}"></label>`
const getRef=(p,path)=>path.split('.').reduce((o,k)=>o[k],p)
function fresh(){return {id:crypto.randomUUID(),name:'새 프로젝트',type:'compare',question:'',subtitle:'',unit:'',date:'',source:'',method:'weighted',manual:'',weights:'',groups:[group(),group()]}}
async function editor(q,kinds){
 const items=q.stories.filter(s=>kinds.includes(s.kind)).map(story=>({...q,story}))
 if(!items.length)throw Error('제작할 영상을 선택하세요.')
 await Promise.all([...q.icons].map(async([k,src])=>{
 if(!src.startsWith('data:image/webp')&&!src.startsWith('data:image/png'))return
 const img=new Image();img.src=src;await img.decode();q.images.set(k,img)
 }))
 const script=({story:s})=>`<section id="script" class="panel evidence"><h3>${s.label}</h3><p>${esc(s.fact)}</p><p>${esc(s.method)}</p>${s.scenes.map(v=>`<p><b data-time></b>　${esc(v.title)} · ${esc(v.rows.map(r=>r.slice(0,2).join(' ')).join(' / '))}</p>`).join('')}<p>${esc(q.credit)} · ${esc(q.dateLine)}</p></section>`
 main.innerHTML=`<div class="wrap inner"><a class="origin" href="${link(q.slug)}">‹　자체 제작 데이터 수정</a><h1>${items.length}편 제작 · ${esc(q.question)}</h1><p>${esc(q.credit)} · ${esc(q.dateLine)}</p>${$('#studio').innerHTML}<div id="basisForEditor">${script(items[0])}</div></div>`
 $('#layout').closest('label').firstChild.textContent='콘텐츠 배치'
 for(const o of $('#layout').options)o.text=o.value+'열 · 행 자동'
 track()
 await (await import('./app.js')).init(items[0],items,script)
}
export async function start(params){
 let list=[]
 try{list=Object.keys(localStorage).filter(k=>k.startsWith(key)).map(k=>get(k,null)).filter(Boolean).sort((a,b)=>b.updated-a.updated)}catch{}
 let p=list.find(x=>x.id===params.get('id'))||fresh()
 const save=()=>{
 p.updated=Date.now()
 const ok=put(key+p.id,p)
 if($('#saved'))$('#saved').textContent=ok?'이 브라우저에 자동 저장됨':'저장 실패 · 브라우저 권한이나 저장 공간을 확인하세요.'
 if(ok&&$('#projects')){
 const select=$('#projects')
 let opt=Array.from(select.options).find(o=>o.value===p.id)
 if(!opt){opt=new Option('',p.id);select.add(opt,1)}
 opt.textContent=(p.name||p.question||'이름 없음')+' · '+new Date(p.updated).toLocaleDateString('ko-KR')
 }
 if(ok&&!location.search.includes(p.id))history.replaceState(null,'',link(p.id))
 return ok
 }
 if(params.has('clips')&&params.get('id')===p.id){
 try{return await editor(analyze(p),params.get('clips').split(','))}
 catch(e){main.innerHTML=`<div class="wrap inner"><p>${esc(e.message)}</p><a class="tool" href="${link(p.id)}">입력 화면으로 돌아가기</a></div>`;return}
 }
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
 const missing=params.has('id')&&p.id!==params.get('id')
 main.innerHTML=`<div class="wrap inner own">
 <div class="ownHead"><div><a class="origin" href="/explore">← GenRank 기반 제작</a><h1>자체 제작</h1><p>내가 가진 순위와 수치를 입력해 쇼츠로 만드세요.</p></div><a class="tool" href="${url}">＋ 새 프로젝트</a></div>
 <section class="panel"><div class="ownGrid">${field('name','프로젝트 이름',p.name,40)}<label>저장한 프로젝트 열기<select id="projects"><option value="">목록에서 선택</option>${list.map(x=>`<option value="${esc(x.id)}">${esc(x.name||x.question||'이름 없음')} · ${new Date(x.updated).toLocaleDateString('ko-KR')}</option>`).join('')}</select></label></div>
 <div class="tools">${btn('clone','프로젝트 복제')}${btn('delete','삭제')}<small id="saved" role="status">${missing?'삭제되었거나 이 브라우저에 없는 프로젝트입니다.':list.includes(p)?'저장된 프로젝트':'입력하면 자동 저장됩니다.'}</small></div></section>
 <section class="panel"><h2>01　영상 유형 선택</h2><div id="types">${Object.entries(types).map(([id,name])=>btn('type:'+id,name)).join('')}</div><p id="guide"></p></section>
 <section class="panel"><h2>02　영상 정보</h2><div class="ownGrid">${field('question','제목 또는 질문',p.question,48,'예시 · 우리 동네 인기 간식은?')}${field('subtitle','부제목 (선택)',p.subtitle,32)}${field('source','출처 (선택)',p.source,64,'비워 두면 사용자 입력 데이터로 표시')}${field('date','기준 날짜 (선택)',p.date,10,'','date')}${field('unit','수치 단위 (선택)',p.unit,6,'점, %, 원 등')}</div><p>공개 권한이 있는 자료만 사용하세요. 입력한 출처는 영상에 그대로 표시됩니다.</p></section>
 <section class="panel"><h2>03　데이터 입력</h2><details id="importer"><summary>표 붙여넣기 · CSV 가져오기</summary>
 <p>예시 형식이며 실제 조사 결과가 아닙니다. 탭 또는 쉼표로 열을 구분하세요. 단일 목록은 한 줄에 이름 하나만 넣어도 됩니다.</p>
 <input id="csv" type="file" accept=".csv,.tsv,.txt"><textarea id="raw" rows="5"></textarea>
 <label><input id="headers" type="checkbox"> 첫 행은 열 제목</label>${btn('preview','열과 데이터 확인')}<div id="mapping"></div><p role="alert" id="importError"></p></details>
 <div id="groups"></div><div id="calc"></div></section>
 <section class="panel" id="discoverOwn"><h2>04　만들 영상 선택</h2><p>입력한 자료에서 확인할 수 있는 영상만 제안합니다.</p>${btn('analyze','제작 가능한 영상 찾기')}<p id="error" role="alert"></p><div id="clips"></div></section></div>`
 const msg=(s,id='#error')=>$(id).textContent=s
 const invalidate=()=>{$('#clips').replaceChildren();msg('');save()}
 $('#projects').onchange=e=>{if(e.target.value)location.href=link(e.target.value)}
 const photo=(path,obj)=>`<div class="photo"><label title="이미지 선택">${obj.icon?`<img src="${esc(obj.icon)}" alt="등록 이미지">`:'＋ 사진'}<input type="file" accept="image/png,image/jpeg,image/webp" data-photo="${path}"></label>${obj.icon?btn('clear:'+path,'제거'):''}</div>`
 const moves=(path,i,len,limit)=>`<div class="ownMoves">${btn('up:'+path,'↑',!i)}${btn('down:'+path,'↓',i===len-1)}${btn('dup:'+path,'복제',len>=limit)}${btn('remove:'+path,'삭제',len<=1)}</div>`
 function draw(){
 const multi=many(p.type),change=p.type==='change'
 for(const b of $('#types').children)b.setAttribute('aria-pressed',b.dataset.act==='type:'+p.type)
 $('[data-path=unit]').parentElement.hidden=p.type==='vote'
 $('#guide').textContent=change?'첫 그룹은 이전, 다음 그룹은 현재입니다. 각 목록을 1위부터 입력하세요.':multi?'그룹 2~8개의 순위를 1위부터 입력하세요. 그룹별 항목 수는 달라도 됩니다.':p.type==='top'?'입력 순서가 최종 순위입니다.':'입력한 값이 큰 순서로 정렬합니다. 동점은 공동 순위입니다.'
 if(p.type==='compare')$('#guide').textContent+=' 같은 순위의 결과를 한 화면에 모아 보여줍니다.'
 if(p.type==='group')$('#guide').textContent+=' 한 그룹의 결과를 모두 보여준 후 다음 그룹으로 넘어갑니다.'
 $('#raw').placeholder=multi?'그룹,항목,점수\n가팀,사과,7\n나팀,배,8':'항목,수치\n사과,7\n배,8'
 $('#groups').innerHTML=p.groups.map((g,i)=>{
 const path='groups.'+i
 return `<article class="ownGroup">${multi?`<div class="ownBar">${photo(path,g)}${field(path+'.name',change?(i?'현재':'이전'):'비교 대상 '+(i+1),g.name,20,'예시 · '+(change?(i?'이번 달':'지난달'):'A팀'))}${change?btn('up:groups.1','순서 교체'):moves(path,i,p.groups.length,8)}</div>`:''}
 ${g.rows.map((r,j)=>{
 const k=path+'.rows.'+j
 return `<div class="ownRow"><b>${j+1}</b>${multi?'':photo(k,r)}${field(k+'.name','항목',r.name,24,'항목 이름')}${field(k+'.value',p.type==='vote'?'표 수':p.type==='score'?'수치':'점수 (선택)',r.value,15,'숫자')}${moves(k,j,g.rows.length,12)}</div>`
 }).join('')}
 ${btn('add:'+path+'.rows','＋ 항목 추가',g.rows.length>=12)}</article>`
 }).join('')+(multi&&!change?btn('add:groups','＋ 비교 대상 추가',p.groups.length>=8):'')
 $('#calc').innerHTML=multi?`<h3>항목 일치 확인</h3><p>앞뒤 공백을 제외하고 이름이 같으면 하나로 집계합니다. 다른 표기는 아래에서 통일하세요.</p>
 <div id="matches"></div><div class="tools"><select id="from"></select><span>→</span><select id="to"></select>${btn('merge','이름 통일')}</div>
 ${change?'':`<label>종합 순위 계산<select data-path="method">${options(methods,p.method)}</select></label>
 ${p.method==='weighted'?field('weights','가중치 · 비우면 최대 순위 N부터 1까지',p.weights,64,'예시 · 3,2,1'):p.method==='manual'?`<label>최종 1위부터 한 줄에 한 항목<textarea data-path="manual">${esc(p.manual)}</textarea></label>`:''}
 <p>자동 집계 동점은 공동 순위이며 다음 순위는 건너뜁니다. 예시 · 1위, 1위, 3위</p>`}`:''
 matches()
 }
 function matches(){
 if(!$('#matches'))return
 const counts=new Map()
 for(const g of p.groups)for(const name of new Set(g.rows.map(r=>r.name.trim()).filter(Boolean)))counts.set(name,(counts.get(name)||0)+1)
 $('#matches').textContent=[...counts].map(([k,n])=>k+' × '+n).join('　')
 $('#from').innerHTML=$('#to').innerHTML=[...counts.keys()].map(k=>'<option>'+esc(k)+'</option>').join('')
 }
 draw()


 let parsed
 function preview(){
 $('#mapping').replaceChildren()
 const rows=table($('#raw').value),first=rows[0]
 const header=$('#headers').checked
 parsed=rows.slice(+header)
 if(!parsed.length)throw Error('제목 외에 데이터 행이 필요합니다.')
 const guess=many(p.type)?['group','name','value']:['name','value']
 const roles={'':'무시',...(many(p.type)?{group:'그룹'}:{}),name:'항목',rank:'순위',value:'점수·수치'}
 $('#mapping').innerHTML=`<p>총 ${parsed.length}행 · 열 역할을 확인하세요. 적용하면 현재 목록을 교체합니다.</p><div class="ownTable"><table><thead><tr>${first.map((x,i)=>{
 const k=!header?guess[i]:/순위|rank/i.test(x)?'rank':/그룹|group|국가|대상|시점/i.test(x)?'group':/점수|수치|score|표|value/i.test(x)?'value':/항목|name|이름/i.test(x)?'name':guess[i]
 return `<th>${esc(header?x:i+1+'열')}<select>${options(roles,k)}</select></th>`
 }).join('')}</tr></thead><tbody>${parsed.map(line=>'<tr>'+line.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')}</tbody></table></div>${btn('apply','확인한 표로 교체')}`
 }
 main.oninput=({target:el})=>{
 if(['raw','headers'].includes(el.id))$('#mapping').replaceChildren()
 if(!el.dataset.path)return
 const path=el.dataset.path.split('.'),k=path.pop()
 const ref=path.length?getRef(p,path.join('.')):p
 ref[k]=el.value
 invalidate()
 if(k==='method')draw();else if(k==='name')matches()
 }
 main.onchange=async({target:el})=>{
 const file=el.files?.[0]
 if(!file)return
 try{
 if(el.id==='csv'){
 if(file.size>150000)throw Error('150KB 이하 UTF-8 파일을 선택하세요.')
 $('#raw').value=await file.text()
 $('#headers').checked=/항목|이름|그룹|순위|name|group/i.test($('#raw').value.split('\n')[0])
 $('#mapping').replaceChildren();msg('','#importError');preview()
 }else if(el.dataset.photo){
 const ref=getRef(p,el.dataset.photo)
 if(file.size>8000000||!['image/jpeg','image/png','image/webp'].includes(file.type))throw Error('8MB 이하 PNG, JPEG, WebP 이미지를 선택하세요.')
 const img=await createImageBitmap(file),c=document.createElement('canvas'),m=Math.min(img.width,img.height)
 c.width=c.height=144
 c.getContext('2d').drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,144,144)
 img.close();ref.icon=c.toDataURL('image/webp',.86);invalidate();draw()
 }
 }catch(e){msg(e.message,el.id==='csv'?'#importError':'#error')}
 el.value=''
 }
 function discover(){
 const q=analyze(p),prefs=get('arena',{})
 const times=q.stories.map(story=>plan(story,prefs.speed,prefs.intro?(prefs.introMode==='custom'&&prefs.introText?.trim()||copyFor({...q,story}).hook):'',prefs.outro?((prefs.closing??'시청해 주셔서 감사합니다.')+(prefs.comment??'여러분의 선택은?')).trim()||' ':'').frames)
 $('#clips').innerHTML=`<details><summary>입력 자료와 집계 결과 확인</summary>${q.stories[0].scenes.map(s=>'<h3>'+esc(s.title)+'</h3><p>'+s.rows.map(r=>r.slice(0,2).map(esc).join('　')).join('<br>')+'</p>').join('')}</details><div class="tools">${btn('all','전체 선택') }${btn('none','선택 해제')}</div>${q.stories.map((s,i)=>`<label class="ownClip"><input type="checkbox" value="${s.kind}" ${i?'':'checked'}><span><b>${s.label} · ${+(times[i]/30).toFixed(2)}초</b><br>${esc(s.fact)}<small>${esc(s.method)}</small></span></label>`).join('')}<button id="next" class="primary">편집하기</button>`
 function update(){
 const selected=[];let frames=0
 $('#clips').querySelectorAll('input').forEach((el,i)=>{if(el.checked){selected.push(el.value);frames+=times[i]}})
 $('#next').disabled=!selected.length
 $('#next').textContent=selected.length+'편 · '+ +(frames/30).toFixed(2)+'초　편집하기 →'
 $('#next').onclick=()=>{if(selected.length&&save())location.href=link(p.id)+'&clips='+selected.join(',');else msg('저장 공간을 확인하세요.')}
 }
 $('#clips').onchange=update;update()
 $('#discoverOwn').scrollIntoView({block:'start'})
 }
 main.onclick=e=>{
 const action=e.target.closest('[data-act]')?.dataset.act
 if(!action)return
 const [a,path]=action.split(':')
 try{
 msg('');msg('','#importError')
 if(a==='preview')return preview()
 if(a==='analyze')return discover()
 if(['all','none'].includes(a)){
 $('#clips').querySelectorAll('input').forEach(x=>x.checked=a==='all')
 return $('#clips').onchange()
 }
 if(a==='apply'){
 p.groups=mapped(parsed,Array.from($('#mapping').querySelectorAll('select'),s=>s.value),p.type)
 $('#importer').open=false;$('#mapping').replaceChildren()
 }else if(a==='delete'){
 if(confirm('이 프로젝트를 삭제할까요? 제작 기록은 유지됩니다.')){localStorage.removeItem(key+p.id);location.href=url}
 return
 }else if(a==='clone'){
 const copy={...p,id:crypto.randomUUID(),name:p.name.slice(0,35)+' 복사본',updated:Date.now()}
 if(!put(key+copy.id,copy))throw Error('프로젝트를 복제할 저장 공간이 없습니다.')
 location.href=link(copy.id);return
 }else if(a==='type'){
 if(path===p.type)return
 const limit=path==='change'?2:many(path)?8:1
 if(p.groups.slice(limit).some(g=>g.name||g.icon||g.rows.some(r=>r.name||r.icon||r.value))&&!confirm('유형 변경 시 초과 그룹은 삭제됩니다. 계속할까요?'))return
 p.type=path;p.groups=p.groups.slice(0,limit)
 if(many(path)&&p.groups.length===1)p.groups.push(group())
 $('#mapping').replaceChildren()
 }else if(a==='merge'){
 const from=$('#from').value,to=$('#to').value
 if(!from||!to||from===to)throw Error('서로 다른 이름 두 개를 선택하세요.')
 if(p.groups.some(g=>[from,to].every(x=>g.rows.some(r=>r.name.trim()===x))))throw Error('같은 그룹에 두 항목이 모두 있어 통일할 수 없습니다.')
 for(const g of p.groups)for(const r of g.rows)if(r.name.trim()===from)r.name=to
 }else if(a==='add')getRef(p,path).push(path==='groups'?group():row())
 else if(a==='clear')getRef(p,path).icon=''
 else{
 const parts=path.split('.'),i=+parts.pop(),arr=getRef(p,parts.join('.'))
 if(a==='remove')arr.splice(i,1)
 if(a==='dup')arr.splice(i+1,0,structuredClone(arr[i]))
 if(a==='up'||a==='down')arr.splice(i+(a==='up'?-1:1),0,arr.splice(i,1)[0])
 }
 invalidate();draw()
 }catch(err){
 const id=['preview','apply'].includes(a)?'#importError':'#error'
 msg(err.message,id);$(id).scrollIntoView({block:'center'})
 }
 }
}
