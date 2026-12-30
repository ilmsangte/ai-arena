import {plan,designs,copyFor,publish} from './editor.js'
import {setupMusic} from './bgm.js'
import {storyboard} from './story-frame.js'
import {Output,BufferTarget,Mp4OutputFormat,CanvasSource,AudioBufferSource} from '/b.js'
const $=s=>document.querySelector(s), canvas=$('canvas'), c=canvas.getContext('2d',{alpha:false}), status=$('#status'),seek=$('#seek'),play=$('#play'),make=$('#make'),video=$('video'),link=$('#save')
import {tally} from './rank.js'
export async function init(data,items=[data],script,credit=()=>''){
if(!data.custom&&items.length===1)$('#post').insertAdjacentHTML('beforeend',credit(data))
let pack,overrideSpeed=''
let top
let story=data.story?.scenes.length?storyboard(data.story):null
if(story&&!items.some(q=>q.story.kind==='battle'))for(const id of ["layout","order"])$("#"+id).closest("label").hidden=true
if(data.custom)$('#layout').closest('label').hidden=false
if(!data.custom&&!data.survey)try{top=tally(data.rows)}catch(e){status.textContent=e.message;throw e}
let icon,ctx,source,raf,started,poster=true
const color=id=>$('#'+id).value,accent='#bcff58',dark='#121725'
function ink(hex){const [r,g,b]=hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b>.179?'#000000':'#ffffff'}
function box(x,y,w,h,r,col){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function txt(s,x,y,size,col,w,align='left'){
 c.textAlign=align;c.textBaseline='middle';c.fillStyle=col
 do{c.font='bold '+size--+'px "Malgun Gothic", Arial, sans-serif'}while(c.measureText(s).width>w&&size>16)
 c.fillText(s,x,y,w)
}
let duration,frames,starts,revealEnd,times,timeline,music,theme
let copy=copyFor(data)
const enabled=id=>$('#'+id).checked
const introLine=()=>color('introMode')==='custom'?color('introText').trim()||copy.hook:copy.hook
function updateTiming(){
 const open=enabled('intro')?introLine():''
 const close=enabled('outro')?(color('closing')+color('comment')).trim()||' ':''
 timeline=plan(data.story,overrideSpeed||color('speed'),open,close)
 ;({frames,starts,revealEnd}=timeline)
 duration=frames/30
 story=timeline.scenes.length?storyboard(timeline):null
 times=story?.times??timeline.times
 seek.max=duration-.01
 $('#script')?.querySelectorAll('[data-time]').forEach((el,i)=>el.textContent=+(timeline.intro+timeline.scenes[i].at).toFixed(2)+'초')
 $('#length').textContent='예상 '+duration.toFixed(2).replace(/\.?0+$/,'')+'초'
 const events=times.filter((_,i)=>story||i<18||i-18<stages().length).map(t=>t+timeline.intro)
 const level=enabled('fxOn')?+color('fxVolume')/100:0
 const buffer=effects(level,events)
 if(!music)music=setupMusic(prefs,persist,halt,context,buffer,level?events:[])
 else music.retime(buffer,level?events:[])
}
function pop(t,i,x,y,draw){
 const d=t-times[i];if(d<0)return
 const k=1-.24*Math.exp(-d*19)*Math.cos(d*42)
 c.save();c.translate(x,y+18*Math.exp(-20*d));c.scale(k,k);draw(d);c.restore()
}
const reverse=()=>color('order')==='3'
const stages=()=>[...new Set(top.map(v=>v.place))].sort((a,b)=>reverse()?b-a:a-b)
function titleCard(t,end,bg,cell,fg,fc){
 const age=t-(end?timeline.end:0)
 const appear=Math.min(1,age/.22+.88)
 c.save();c.globalAlpha=appear;c.translate(0,36*(1-appear))
 box(115,420,850,96,48,color('winner'))
 txt(end?(data.custom?'자체 제작':'AI Arena 자체 집계'):data.story.label,540,468,49,ink(color('winner')),780,'center')
 const lines=(str,y,size,col)=>{
 const words=str.trim().split(/\s+/).flatMap(x=>x.match(/.{1,15}/gu)||[])
 const rows=[]
 let width=Math.ceil(Array.from(str.trim()).length/Math.ceil(Array.from(str.trim()).length/15))
 for(const w of words){
 if(rows.length&&Array.from(rows.at(-1)+' '+w).length<=width+2)rows[rows.length-1]+=' '+w
 else rows.push(w)
 }
 const gap=Math.min(size+17,430/Math.max(1,rows.length-1))
 rows.forEach((line,i)=>txt(line,540,y+(i-(rows.length-1)/2)*gap,Math.min(size,Math.floor(gap*.9)),col,904,'center'))
 }
 lines(end?color('closing').trim()||'시청해 주셔서 감사합니다.':data.question,777,65,fg)
 box(48,1040,984,552,48,cell)
 lines(end?color('comment').trim()||'여러분의 선택은?':introLine(),1315,76,fc)
 c.restore()
 if(data.custom){txt(data.credit,540,1794,36,ink(bg),980,'center');txt(data.dateLine,540,1854,32,ink(bg),980,'center');return}
 txt('출처: GenRank.com   ·   '+(data.story.wiki?'한국어 '+data.week+' · AI Arena 자체 집계':data.story.dates||data.week),540,1794,36,ink(bg),980,'center')
 txt(data.story.wiki?'Wikimedia Analytics · 영어판 · '+data.story.wiki.end+' UTC 기준 7일 / 30일':'AI Arena 자체 집계',540,1854,32,ink(bg),980,'center')
}
function frame(t){
 const last=t+1e-7>=timeline.end&&enabled('outro')
 const subtitle=bg=>color('contrast')==='manual'?color('caption'):ink(bg)
 const bg=color('bg'),bar=color('bar'),cell=color('cell'),fg=subtitle(bg),fc=subtitle(cell),fb=ink(bar),two=color('layout')==='2'
 box(0,0,1080,1920,0,bg);if(!last||enabled('identity')){box(0,0,1080,164,0,bar)
 c.save();c.beginPath();c.arc(98,82,51,0,7);c.clip()
 if(icon){let m=Math.min(icon.width,icon.height);c.drawImage(icon,(icon.width-m)/2,(icon.height-m)/2,m,m,47,31,102,102)}
 else{box(46,30,104,104,0,accent);txt('A',98,82,68,dark,90,'center')}
 c.restore();txt(color('channel')||'AI Arena',174,82,49,fb,545)
 txt(data.custom?'자체 제작':'AI  /  06',1014,82,36,fb,230,'right')

 }
 if(t+1e-7<timeline.intro||last)return titleCard(t,last,bg,cell,fg,fc)
 t=Math.max(0,t-timeline.intro+1e-7)
 if(story)return story.draw(t,{c,box,txt,ink,pop,color,fg,fc,cell,bg,data})
 if(t<revealEnd){
 const round=t<starts[1]-timeline.transition?0:t<starts[2]-timeline.transition?1:2
 box(340,212,400,76,38,'#000000')
 const rank=reverse()?2-round:round
 txt('ROUND  0'+(round+1)+'   /   '+(rank+1)+'위',540,251,38,'#ffffff',350,'center')
 txt(data.question,540,369,76,fg,990,'center')
 data.rows.forEach((r,i)=>{
 const w=two?484:992,h=two?396:190,x=44+(two?i%2*508:0),y=465+(two?Math.floor(i/2)*420:i*206)
 c.save();c.globalAlpha=Math.max(0,Math.min(1,(t+.25-i*.05)*3));c.translate(x,y+40*(1-c.globalAlpha))
 box(0,0,w,h,30,cell);box(26,30,10,42,5,['#ff956b','#7faaff','#42dfb0','#ffcf62','#79f277','#bc91ff'][i])
 txt(r.name,52,52,41,fc,w-72)
 const ix=round*6+i, yy=two?232:133
 if(t<times[ix]){
   c.save();c.globalAlpha*=.16;box(w/2-75,yy-8,150,16,8,fc);c.restore()
 }else pop(t,ix,w/2,yy,()=>{
   const name=r.answers[rank].name
   let lines=[name]
   c.font='bold 64px "Malgun Gothic", Arial, sans-serif'
   if(two && c.measureText(name).width>w-64 && name.includes(' ')){
     const words=name.split(' ')
     const pairs=words.slice(1).map((_,k)=>[words.slice(0,k+1).join(' '),words.slice(k+1).join(' ')])
     const width=pair=>Math.max(...pair.map(word=>c.measureText(word).width))
     lines=pairs.sort((a,b)=>width(a)-width(b))[0]
   }
   lines.forEach((line,k)=>txt(line,0,(k-(lines.length-1)/2)*83,two?66:52,fc,w-64,'center'))
 })
 c.restore()
 })
 }else if(t<times[18]){
 txt('그렇다면',540,810,105,fg,950,'center');box(96,934,888,190,50,accent);txt('최종 순위는?',540,1029,124,dark,824,'center')
 }else{
 txt('AI Arena 자체 집계',540,350,53,fg,960,'center');txt(data.question.replace(/^가장 좋은 |는\?$|은\?$|\?$/g,'')+' TOP 3',540,480,90,fg,975,'center')
 const h=Math.min(310,1120/top.length)
 top.forEach((v,i)=>pop(t,18+stages().indexOf(v.place),540,630+h*(i+.5),()=>{
 let first=v.place===1,co=first?ink(color('winner')):fc
 box(-492,-h*.45,984,h*.9,32,first?color('winner'):cell)
 txt((top.filter(x=>x.place===v.place).length>1?'공동 ':'')+v.place+'위',-447,0,Math.min(55,h*.4),co,160)
 txt(v.name,-263,0,Math.min(71,h*.44),co,565);txt(v.score+'점',449,0,Math.min(56,h*.4),co,133,'right')
 }))
 }
 txt('출처: GenRank.com   ·   '+data.week,540,1794,36,ink(bg),980,'center')
 txt('AI Arena 자체 집계',540,1854,32,ink(bg),980,'center')
}
function effects(level,events){
const sound=new AudioBuffer({length:1600*frames,sampleRate:48000,numberOfChannels:2})
for(let ch=0;ch<2;ch++){
 const a=sound.getChannelData(ch)
 if(level)events.forEach((t,i)=>{for(let n=0;n<12000;n++){
 const s=n/48000
 a[Math.round(t*48000)+n]=(.64*Math.sin(6.283*((i>=18?90:148)*s+5*(1-Math.exp(-65*s))))*Math.exp(-s*23)+.19*Math.sin(n*n*17)*Math.exp(-s*172))*Math.min(1,n/20)*level
 }})
}
return sound
}
let request=0,waiting=false
function pause(){request++;waiting=false;cancelAnimationFrame(raf);source?.stop();source=null;play.textContent='▶ 재생'}
function preview(){if(video.parentElement!==canvas.parentElement)canvas.after(video);video.pause();video.hidden=true;canvas.hidden=false;frame(+seek.value)}
const context=()=>ctx??=new AudioContext()
play.onclick=async()=>{
 if(source||waiting)return pause()
 music.stop();video.pause()
 const seq=++request
 waiting=true;play.textContent='■ 준비 중'
 try{
 await context().resume()
 if(seq!==request)return
 const mixed=await music.audio()
 if(seq!==request)return
 if(!mixed){pause();return}
 waiting=false
 if(poster||+seek.value>=duration-.05)seek.value=0;poster=false
 preview();source=ctx.createBufferSource();source.buffer=mixed;source.connect(ctx.destination);source.start(0,+seek.value);started=ctx.currentTime-Number(seek.value);play.textContent='Ⅱ 정지'
 function tick(){let t=ctx.currentTime-started;seek.value=t;frame(t);if(t>=duration)pause();else raf=requestAnimationFrame(tick)}tick()
 }catch(e){if(seq===request){pause();$('#musicHint').textContent=e.message;$('#notice').textContent=e.message}}
}
seek.oninput=()=>{music.stop();poster=false;pause();preview()}
function reset(){make.textContent='영상 생성';$('.controls').hidden=false;$('#post').hidden=true;$('#copyState').textContent='';$('#savedRecord').hidden=true;if(link.href){URL.revokeObjectURL(link.href);link.removeAttribute('href');link.hidden=true}status.textContent='';preview()}

const fields=['layout','channel','bg','cell','bar','winner','caption','order','contrast','speed','introMode','introText','closing','comment','fxVolume']
const switches=['intro','outro','identity','fxOn']
let prefs={}
try{prefs=JSON.parse(localStorage.getItem('arena')||'{}')
 for(const id of switches)if(typeof prefs[id]==='boolean')$('#'+id).checked=prefs[id]
 for(const id of fields)if(typeof prefs[id]==='string')$('#'+id).value=prefs[id]
 if(prefs.icon?.startsWith('data:image/png')){icon=new Image();icon.src=prefs.icon;await icon.decode()}
}catch{prefs={};icon=null}
function uploadLabel(){$('#iconName').textContent=icon?'이미지 변경':'이미지 선택';$('#clear').hidden=!icon}
uploadLabel()
function persist(){
 uploadLabel()
 for(const id of switches)prefs[id]=enabled(id)
 for(const id of fields)if(id!=='introText'||color('introMode')==='custom')prefs[id]=color(id)
 try{localStorage.setItem('arena',JSON.stringify(prefs))}catch{$('#notice').textContent='브라우저 저장 공간을 확인해 주세요.'}
 reset();pack?.sync()
}
function halt(){pause();video.pause()}
function showOptions(){
 $('#opening').hidden=!enabled('intro');$('#ending').hidden=!enabled('outro')
 const auto=color('introMode')==='auto'
 $('#introText').readOnly=auto
 if(auto)$('#introText').value=copy.hook
 $('#fxValue').textContent=color('fxVolume')+'%'
 $('#fxVolume').disabled=!enabled('fxOn')
}
function focusBody(){
 seek.value=timeline.intro+(story?Math.min(3.2,(timeline.scenes[1]?.at??timeline.end-timeline.intro)-.4):times[5]+.32)
 poster=true
}
showOptions();updateTiming();focusBody()
theme=designs(prefs,()=>{halt();music.stop();focusBody();persist()})
publish(data,copy)
video.onplay=()=>{pause();music.stop()}
window.addEventListener('pagehide',()=>{halt();music.stop()})
$('fieldset').oninput=e=>{
 if(e.target.id==='caption')$('#contrast').value='manual'
 const id=e.target.id
 halt();music.stop()
 if(id==='introMode'&&color(id)==='custom')$('#introText').value=prefs.introText||''
 showOptions()
 if(['speed','intro','outro','introMode','introText','closing','comment','fxOn','fxVolume'].includes(id))updateTiming()
 if(['intro','introMode','introText'].includes(id)&&enabled('intro')){seek.value=.5;poster=true}
 else if(['outro','closing','comment','identity'].includes(id)&&enabled('outro')){seek.value=timeline.end+.5;poster=true}
 else if(id==='winner'){seek.value=timeline.end-.8;poster=true}
 else if(['speed','intro','outro','order','layout'].includes(id))focusBody()
 theme.mark();persist()
}
$('#clear').onclick=()=>{halt();icon=null;delete prefs.icon;$('#icon').value='';persist()}
$('#icon').onchange=async e=>{
 const f=e.target.files[0];if(!f)return
 make.disabled=true;$('fieldset').disabled=true
 try{const next=await createImageBitmap(f),m=Math.min(next.width,next.height)
 icon=document.createElement('canvas');icon.width=icon.height=256
 icon.getContext('2d').drawImage(next,(next.width-m)/2,(next.height-m)/2,m,m,0,0,256,256)
 next.close();prefs.icon=icon.toDataURL();persist()}catch{status.textContent='이미지를 읽지 못했습니다.'}finally{make.disabled=!window.VideoEncoder||!window.AudioEncoder;$('fieldset').disabled=false;pack?.sync()}
}
async function render(progress,cancelled=()=>false){
 let output
 const check=()=>{if(cancelled())throw Error('제작 취소')}
 try{
 check()
 if(!window.VideoEncoder||!window.AudioEncoder)throw Error('WebCodecs를 지원하는 PC Chrome에서 열어주세요.')
 const audio=await music.audio()
 check()
 if(!audio)throw Error('음악을 다시 선택해 주세요.')
 output=new Output({format:new Mp4OutputFormat(),target:new BufferTarget()})
 const v=new CanvasSource(canvas,{codec:'avc',bitrate:8000000,keyFrameInterval:2}),a=new AudioBufferSource({codec:'aac',bitrate:128000})
 output.addVideoTrack(v,{frameRate:30});output.addAudioTrack(a)
 await output.start();await a.add(audio);a.close()
 for(let i=0;i<frames;i++){
 check();frame(i/30);await v.add(i/30,1/30)
 if(i%15===0){progress(i+1,false);await new Promise(r=>setTimeout(r,0))}
 }
 check();progress(frames,true);v.close();await output.finalize();check()
 return new Blob([output.target.buffer],{type:'video/mp4'})
 }catch(e){if(output?.state==='started')await output.cancel().catch(()=>{});throw e}
}
make.onclick=async()=>{
 music.stop();pause();reset();status.textContent='영상 생성 준비 중'
 const controls=[make,play,seek,$('fieldset')]
 controls.forEach(x=>x.disabled=true)
 try{
 const start=performance.now()
 const blob=await render((done,finishing)=>{
 const meter=$('#meter');meter.hidden=false;meter.max=frames;meter.value=done
 status.textContent=finishing?'MP4 인코딩 마무리 중':'렌더링 및 인코딩 중 '+Math.floor(100*done/frames)+'%'
 })
 status.textContent='완료 · '+((performance.now()-start)/1000).toFixed(2)+'초 · '+(blob.size/1e6).toFixed(2)+' MB'
 $('.controls').hidden=true;$('#post').hidden=false;make.textContent='다시 생성'
 video.src=link.href=URL.createObjectURL(blob);link.hidden=video.hidden=false;canvas.hidden=true
 window.dispatchEvent(new CustomEvent('arena-created',{detail:data}))
 if(matchMedia('(max-width:720px)').matches)$('#post').prepend(video)
 link.scrollIntoView({block:'center'})
 }catch(e){make.textContent='다시 시도';status.textContent='생성 실패 · '+e.message+(e.message.includes('음악')?'':' · PC Chrome 또는 Edge에서 다시 시도해 주세요.');preview()}
 finally{$('#meter').hidden=true;controls.forEach(x=>x.disabled=false)}
}
link.download='AI-Arena-'+data.slug+'-'+(data.story?.kind||'battle')+'-'+data.week+'.mp4';preview();make.disabled=false
if(items.length>1){
 const {batch}=await import('./batch.js')
 const stop=()=>{halt();music.stop()}
 pack=batch(items,{
 settings:()=>prefs,render,stop,credit,
 show(job){
 stop();data=job.q;copy=copyFor(data);overrideSpeed=job.speed
 for(const id of ['layout','order'])$('#'+id).closest('label').hidden=data.custom?id==='order':data.story.kind!=='battle'
 $('#basisForEditor').innerHTML=script(data)
 showOptions();updateTiming();focusBody();preview()
 }
 })
}
if(!window.VideoEncoder||!window.AudioEncoder){
 status.textContent='이 브라우저는 MP4 인코딩을 지원하지 않습니다. 최신 PC Chrome 또는 Edge에서 열어 주세요.'
 make.disabled=true;make.textContent='이 기기에서 저장 불가'
}
}
