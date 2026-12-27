import {storyboard} from './story-frame.js'
import {Output,BufferTarget,Mp4OutputFormat,CanvasSource,AudioBufferSource} from '/b.js'
const $=s=>document.querySelector(s), canvas=$('canvas'), c=canvas.getContext('2d',{alpha:false}), status=$('#status'),seek=$('#seek'),play=$('#play'),make=$('#make'),video=$('video'),link=$('#save')
import {tally} from './rank.js'
export async function init(data){
let top
const story=data.story?.scenes.length?storyboard(data.story):null
if(story)for(const id of ["layout","order"])$("#"+id).closest("label").hidden=true
if(!data.survey)try{top=tally(data.rows)}catch(e){status.textContent=e.message;throw e}
let icon,ctx,source,raf,started,poster=true
const color=id=>$('#'+id).value,accent='#bcff58',dark='#121725'
function ink(hex){const [r,g,b]=hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b>.179?'#000000':'#ffffff'}
function box(x,y,w,h,r,col){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function txt(s,x,y,size,col,w,align='left'){
 c.textAlign=align;c.textBaseline='middle';c.fillStyle=col
 do{c.font='bold '+size--+'px "Malgun Gothic", Arial, sans-serif'}while(c.measureText(s).width>w&&size>16)
 c.fillText(s,x,y,w)
}
const duration=20,frames=duration*30
const starts=[0.8,4.8,8.8], revealEnd=12.6
const times=story?.times??starts.flatMap(start=>Array.from({length:6},(_,i)=>Math.round(start*30+i*12)/30)).concat([14,15.6,17.2])
function pop(t,i,x,y,draw){
 const d=t-times[i];if(d<0)return
 const k=1-.24*Math.exp(-d*19)*Math.cos(d*42)
 c.save();c.translate(x,y+18*Math.exp(-20*d));c.scale(k,k);draw(d);c.restore()
}
const reverse=()=>color('order')==='3'
const stages=()=>[...new Set(top.map(v=>v.place))].sort((a,b)=>reverse()?b-a:a-b)
function frame(t){
 const subtitle=bg=>color('contrast')==='manual'?color('caption'):ink(bg)
 const bg=color('bg'),bar=color('bar'),cell=color('cell'),fg=subtitle(bg),fc=subtitle(cell),fb=ink(bar),two=color('layout')==='2'
 box(0,0,1080,1920,0,bg);box(0,0,1080,164,0,bar)
 c.save();c.beginPath();c.arc(98,82,51,0,7);c.clip()
 if(icon){let m=Math.min(icon.width,icon.height);c.drawImage(icon,(icon.width-m)/2,(icon.height-m)/2,m,m,47,31,102,102)}
 else{box(46,30,104,104,0,accent);txt('A',98,82,68,dark,90,'center')}
 c.restore();txt(color('channel')||'AI Arena',174,82,49,fb,545)
 txt('AI  /  06',1014,82,36,fb,230,'right')

 if(story)return story.draw(t,{c,box,txt,ink,pop,color,fg,fc,cell,bg,data})
 if(t<revealEnd){
 const round=t<starts[1]-.2?0:t<starts[2]-.2?1:2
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
const sound=new AudioBuffer({length:48000*duration,sampleRate:48000,numberOfChannels:2})
for(let ch=0;ch<2;ch++){
 const a=sound.getChannelData(ch)
 times.forEach((t,i)=>{if(!story&&i>=18&&i-18>=stages().length)return;for(let n=0;n<12000;n++){
 const s=n/48000
 a[Math.round(t*48000)+n]=(.64*Math.sin(6.283*((i>=18?90:148)*s+5*(1-Math.exp(-65*s))))*Math.exp(-s*23)+.19*Math.sin(n*n*17)*Math.exp(-s*172))*Math.min(1,n/20)
 }})
}
function pause(){cancelAnimationFrame(raf);source?.stop();source=null;play.textContent='▶ 재생'}
function preview(){video.pause();video.hidden=true;canvas.hidden=false;frame(+seek.value)}
play.onclick=()=>{
 if(source)return pause()
 ctx??=new AudioContext();ctx.resume()
 if(poster||+seek.value>=duration-.05)seek.value=0;poster=false
 preview();source=ctx.createBufferSource();source.buffer=sound;source.connect(ctx.destination);source.start(0,+seek.value);started=ctx.currentTime-Number(seek.value);play.textContent='Ⅱ 정지'
 function tick(){let t=ctx.currentTime-started;seek.value=t;frame(t);if(t>=duration)pause();else raf=requestAnimationFrame(tick)}tick()
}
seek.oninput=()=>{poster=false;pause();preview()}
function reset(){$('#savedRecord').hidden=true;if(link.href){URL.revokeObjectURL(link.href);link.removeAttribute('href');link.hidden=true}status.textContent='';preview()}

const fields=['layout','channel','bg','cell','bar','winner','caption','order','contrast']
let prefs={}
try{prefs=JSON.parse(localStorage.getItem('arena')||'{}')
 for(const id of fields)if(typeof prefs[id]==='string')$('#'+id).value=prefs[id]
 if(prefs.icon?.startsWith('data:image/png')){icon=new Image();icon.src=prefs.icon;await icon.decode()}
}catch{prefs={};icon=null}
function persist(){
 for(const id of fields)prefs[id]=color(id)
 try{localStorage.setItem('arena',JSON.stringify(prefs))}catch{$('#notice').textContent='브라우저 저장 공간을 확인해 주세요.'}
 reset()
}
$('fieldset').oninput=e=>{
 if(e.target.id==='caption')$('#contrast').value='manual'
 if(e.target.id==='winner'){pause();seek.value=19;poster=true}
 if(e.target.id==='order'){pause();seek.value=3.2;poster=true}
 persist()
}
$('#clear').onclick=()=>{icon=null;delete prefs.icon;$('#icon').value='';persist()}
$('#icon').onchange=async e=>{
 const f=e.target.files[0];if(!f)return
 make.disabled=true;$('fieldset').disabled=true
 try{const next=await createImageBitmap(f),m=Math.min(next.width,next.height)
 icon=document.createElement('canvas');icon.width=icon.height=256
 icon.getContext('2d').drawImage(next,(next.width-m)/2,(next.height-m)/2,m,m,0,0,256,256)
 next.close();prefs.icon=icon.toDataURL();persist()}catch{status.textContent='이미지를 읽지 못했습니다.'}finally{make.disabled=!window.VideoEncoder||!window.AudioEncoder;$('fieldset').disabled=false}
}
make.onclick=async()=>{
 pause();reset();let output;status.textContent='영상 생성 준비 중'
 const controls=[make,play,seek,$('fieldset')]
 controls.forEach(x=>x.disabled=true)
 try{
 const start=performance.now()
 if(!window.VideoEncoder||!window.AudioEncoder)throw Error('WebCodecs를 지원하는 PC Chrome에서 열어주세요.')
 output=new Output({format:new Mp4OutputFormat(),target:new BufferTarget()})
 const v=new CanvasSource(canvas,{codec:'avc',bitrate:8000000,keyFrameInterval:2}),a=new AudioBufferSource({codec:'aac',bitrate:128000})
 output.addVideoTrack(v,{frameRate:30});output.addAudioTrack(a)
 await output.start();await a.add(sound);a.close()
 for(let i=0;i<frames;i++){
 frame(i/30);await v.add(i/30,1/30)
 if(i%15===0){const meter=$('#meter');meter.hidden=false;meter.max=frames;meter.value=i+1;status.textContent='렌더링 및 인코딩 중 '+Math.floor(100*i/frames)+'%';await new Promise(r=>setTimeout(r,0))}
 }
 status.textContent='MP4 인코딩 마무리 중';$('#meter').value=frames;v.close();await output.finalize()
 let blob=new Blob([output.target.buffer],{type:'video/mp4'})
 status.textContent='완료 · '+((performance.now()-start)/1000).toFixed(2)+'초 · '+(blob.size/1e6).toFixed(2)+' MB'
 video.src=link.href=URL.createObjectURL(blob);link.hidden=video.hidden=false;canvas.hidden=true
 window.dispatchEvent(new CustomEvent('arena-created',{detail:data}))
 }catch(e){make.textContent='다시 시도';if(output?.state==='started')await output.cancel().catch(()=>{});status.textContent='생성 실패 · PC Chrome 또는 Edge에서 다시 시도해 주세요. '+e.message;preview()}
 finally{$('#meter').hidden=true;controls.forEach(x=>x.disabled=false)}
}
link.download='AI-Arena-'+data.slug+'-'+(data.story?.kind||'battle')+'-'+data.week+'.mp4';preview();make.disabled=false
if(!window.VideoEncoder||!window.AudioEncoder){
 status.textContent='이 브라우저는 MP4 인코딩을 지원하지 않습니다. 최신 PC Chrome 또는 Edge에서 열어 주세요.'
 make.disabled=true;make.textContent='이 기기에서 저장 불가'
}
}
