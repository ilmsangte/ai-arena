const $=s=>document.querySelector(s)
const palettes={
 Original:'101422 242b43 202842 bcff58',
 Paper:'f6f0e3 3f352c ffffff ffd979',
 Violet:'241742 6846b6 423166 e7ddf7',
 Midnight:'07142a 162f53 122544 70dcff',
 Forest:'102e27 225849 21463c c4ef9d',
 Mono:'060606 272727 202020 ffffff',
 Sunset:'fff1dc 933d23 ffd6af ff884c',
 Ocean:'e3f6ff 00588d ffffff 56cedd',
 Rose:'fff0f4 91395f ffffff f899bb',
 Graphite:'242629 44484e 383b41 dce1eb'
}
const paletteFields=['bg','bar','cell','winner','caption','contrast']
const frames=t=>Math.round(t*30)
export function plan(story,speed,opening,closing){
 const tier={fast:0,normal:1,slow:2}[speed]??1
 const intro=opening?Math.max([63,78,96][tier],Math.ceil(opening.length*2.3)):0
 const outro=closing?Math.max([72,90,114][tier],Math.ceil(closing.length*2.3)):0
 const round=[99,120,150][tier],first=[18,24,30][tier],spacing=[10,12,15][tier]
 const starts=[0,1,2].map(i=>(first+round*i)/30)
 const revealEnd=(first+round*3-6)/30
 const result=frames(revealEnd)+[33,42,54][tier]
 let body=result+2*[39,48,60][tier]+[72,84,108][tier]
 let scenes=[]
 if(story?.scenes.length){
 body=0
 scenes=story.scenes.map((scene,i)=>{
 const span=(story.scenes[i+1]?.at??story.duration??20)-scene.at
 const at=body/30
 const gap=Math.min([15,18,23][tier],Math.floor(15*span/scene.rows.length*[.85,1,1.25][tier]))
 const lead=[5,6,9][tier]
 const hold=[48,60,72][tier]
 const length=tier===1?frames(span):Math.max(frames(span*[.81,1,1.26][tier]),lead+(scene.rows.length-1)*gap+hold)
 body+=length
 return {...scene,at,gap,lead}
 })
 }
 const times=starts.flatMap(t=>Array.from({length:6},(_,j)=>(frames(t)+j*spacing)/30)).concat([0,1,2].map(i=>(result+i*[39,48,60][tier])/30))
 return {label:story?.label,dates:story?.dates,scenes,starts,revealEnd,times,frames:intro+body+outro,intro:intro/30,end:(intro+body)/30,transition:[5,6,8][tier]/30}
}
export function copyFor(q){
 if(q.custom){
 const s=q.story
 return {hook:s.fact,title:q.question+' | '+s.label,caption:[q.question,q.subtitle,s.label,s.fact,s.method,q.credit,q.dateLine,'','#자체제작 #'+s.label.replaceAll(' ','')+' #AIArena'].filter(Boolean).join('\n')}
 }
 const s=q.story,k=s.kind
 const hooks={battle:'AI 6곳에 같은 질문을 했습니다.',conflict:s.title,unity:'AI 6곳 모두 같은 1위를 골랐습니다.',reverse:'1위 표가 가장 많아도 종합 1위가 아닐 수 있습니다.',hidden:'1위 표만 보면 놓치는 추천이 있습니다.',solo:'다른 다섯 곳은 고르지 않은 1위가 있습니다.',change:'한 주 사이에 어떤 순위가 바뀌었을까요?',market:'한국과 북미의 추천은 어떻게 다를까요?',sectors:s.title,pairs:s.title,unique:s.title}
 const title=q.survey?s.title+' | '+q.question:q.question+' · '+({battle:'AI 6곳의 TOP 3',unity:'6곳 만장일치 1위는 '+q.rows[0].answers[0].name,market:'한국 vs 북미의 1위',reverse:'최다 득표자를 앞선 '+s.scenes.at(-1)?.rows[0][0].replace(/^1위\s+/,'')}[k]||s.title)
 const source=q.survey?'문항별 원문 https://ai-arena-genrank.vercel.app/reports/'+k+'#script':'https://www.genrank.com/ko-kr/q/'+q.slug
 const url=q.survey?'/reports/'+k:'/questions/'+q.slug+'?kind='+k
 const tags=['AI추천','GenRank','AIArena',s.label.replaceAll(' ',''),({products:'제품추천',software:'소프트웨어',content:'콘텐츠추천'})[q.category]||'데이터분석']
 return {hook:hooks[k]||s.title,title,caption:[q.question,s.fact,k==='battle'||k==='reverse'?'AI Arena 배점 · 1위 3점, 2위 2점, 3위 1점':s.why,k==='market'?'시장별 모델 구성과 측정일이 다릅니다.':q.survey?'분석 표본 안에서의 결과입니다.':'',s.dates||'측정 회차 '+q.week,'출처: GenRank.com · AI Arena 자체 집계',source,s.comparison&&k==='market'?'https://www.genrank.com/en-us/q/'+s.comparison.slug:'',s.wiki?.credit,'분석 근거 '+'https://ai-arena-genrank.vercel.app'+url,'\n#'+tags.join(' #')].filter(Boolean).join('\n')}
}
export function designs(prefs,refresh){
 const grid=$('#themes')
 const current=()=>paletteFields.map(id=>$('#'+id).value)
 const apply=values=>paletteFields.forEach((id,i)=>$('#'+id).value=values[i])
 const choices=Object.entries(palettes).map(([name,colors])=>[name,[...colors.split(' ').map(x=>'#'+x),'#ffffff','auto']])
 const same=values=>values?.join()===current().join()
 if(!choices.some(([n])=>n===prefs.theme)&&prefs.theme!=='나만의 프리셋')prefs.theme=choices.find(([,v])=>same(v))?.[0]||'사용자 설정'
 function mark(){
 const title=prefs.theme
 const values=title==='나만의 프리셋'?prefs.savedDesign:choices.find(([n])=>n===title)?.[1]
 $('#themeName').textContent=title+(values&&!same(values)?' · 수정됨':'')
 grid.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.title===title))
 $('#myTheme').hidden=!Array.isArray(prefs.savedDesign)
 }
 function choose(name,values){
 apply(values);prefs.theme=name;$('#themeMessage').textContent='';mark();refresh()
 }
 $('#saveTheme').onclick=()=>{
 prefs.savedDesign=current();prefs.theme='나만의 프리셋';mark();refresh()
 $('#themeMessage').textContent='이 브라우저에 디자인 1개를 저장했습니다.'
 }
 $('#myTheme').onclick=()=>choose('나만의 프리셋',prefs.savedDesign)
 grid.replaceChildren()
 for(const [name,values] of choices){
 const b=document.createElement('button')
 b.type='button';b.title=name
 const palette=document.createElement('span')
 palette.className='palette'
 palette.setAttribute('aria-hidden','true')
 for(const color of values.slice(0,4)){
 const swatch=document.createElement('span')
 swatch.style.backgroundColor=color
 palette.append(swatch)
 }
 const label=document.createElement('span')
 label.textContent=name
 b.append(palette,label)
 b.onclick=()=>choose(name,values)
 grid.append(b)
 }
 mark()
 return {mark}
}
export function publish(q,copy){
 const text=$('#titleText'),caption=$('#captionText'),msg=$('#copyState')
 text.value=copy.title;caption.value=copy.caption
 $('#post').querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{
 const el=$('#'+b.dataset.copy)
 try{await navigator.clipboard.writeText(el.value);msg.textContent=(el===text?'제목':'캡션')+'을 복사했습니다.'}
 catch{el.focus();el.select();msg.textContent='선택한 글을 직접 복사해 주세요.'}
 })
 $('#saveText').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['\ufeff'+text.value+'\n\n'+caption.value],{type:'text/plain;charset=utf-8'}))
 a.download='AI-Arena-'+q.slug+'-'+q.story.kind+'.txt';a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
}
