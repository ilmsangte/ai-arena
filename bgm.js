import {tracks} from './music/list.js'
const rate=48000,encoded=new Map(),decoded=new Map()
const $=s=>document.querySelector(s)
async function loadTrack(track){
 const {file,frames,offset}=track
 if(decoded.has(file))return decoded.get(file)
 if(!encoded.has(file))encoded.set(file,fetch('/music/'+file,{signal:AbortSignal.timeout(15000)}).then(res=>{
 if(!res.ok)throw Error('music')
 return res.arrayBuffer()
 }))
 try{
 const ctx=new OfflineAudioContext(2,1,rate)
 const raw=await ctx.decodeAudioData((await encoded.get(file)).slice(0))
 if(raw.length<offset+frames||raw.numberOfChannels!==2)throw Error('format')
 const loop=ctx.createBuffer(2,frames,rate)
 for(let ch=0;ch<2;ch++){
 const arr=loop.getChannelData(ch),input=raw.getChannelData(ch)
 arr.set(input.subarray(offset,offset+frames))
 // Blend the matching pre-roll into the last 5 ms, without changing tempo.
 for(let j=0;j<240;j++){
 const k=frames-240+j
 arr[k]+=(input[offset-240+j]-arr[k])*(j+1)/240
 }
 }
 if(decoded.size>=2)decoded.delete(decoded.keys().next().value)
 decoded.set(file,loop)
 return loop
 }catch{
 encoded.delete(file)
 throw Error(track.name+' 음악을 불러올 수 없습니다. 연결을 확인하고 재시도하거나 배경음악을 꺼 주세요.')
 }
}
export function mix(effects,loop,level,cues){
 if(!loop||!level)return effects
 const n=effects.length,buffer=new AudioBuffer({numberOfChannels:2,sampleRate:rate,length:n})
 const volume=Math.max(0,Math.min(1,level/100))
 for(let c=0;c<2;c++){
 const out=buffer.getChannelData(c),fx=effects.getChannelData(c),music=loop.getChannelData(c)
 let j=0
 for(let i=0;i<n;i++){
 const t=i/rate
 while(j<cues.length&&t>cues[j]+.21)j++
 const d=t-cues[j]
 const dip=d>=-.024&&d<.21?Math.min(1,1+d/.024,(.21-d)/.155):0
 const fade=Math.min(1,t/.018,(n-i-1)/(.58*rate))
 const gain=volume*fade*(1-.56*dip)
 const x=fx[i]+gain*music[i%music.length]
 out[i]=Math.abs(x)<.82?x:Math.sign(x)*(.82+.1*Math.tanh((Math.abs(x)-.82)*10))
 }
 }
 return buffer
}
export function setupMusic(prefs,save,halt,context,fx,cues){
 let enabled=prefs.bgmOn!==false
 let track=tracks.find(v=>v.name===prefs.bgm)||tracks[0]
 let level=Number.isFinite(prefs.bgmVolume)?Math.max(0,Math.min(100,prefs.bgmVolume)):35
 const host=$('#music')
 host.innerHTML=`<div class="line"><strong>배경음악</strong><label class="toggle"><span></span><input type="checkbox" aria-label="배경음악 사용" role="switch" id="bgmOn"></label></div>
 <div class="musicVolume"><label for="bgmVolume">음량</label><input id="bgmVolume" type="range" min="0" max="100" value="${level}"><output for="bgmVolume"></output></div>
 <details><summary></summary><div class="library">${tracks.map(v=>`<div class="song"><button type="button" data-song="${v.name}"><b>${v.name}</b> <small>${v.bpm} BPM</small><span>${v.desc}</span></button><button type="button" data-listen="${v.name}"></button></div>`).join('')}</div></details>
 <small id="musicHint" role="status"></small>`
 $('#volumeSlot').append(host.querySelector('.musicVolume'))
 const checkbox=$('#bgmOn'),volume=$('#bgmVolume'),hint=$('#musicHint')
 checkbox.checked=enabled
 let token=0,node,gain,listening,mixed
 function draw(){
 host.querySelector('.toggle span').textContent=enabled?'ON':'OFF'
 $('#volumeSlot output').textContent=level+'%'
 host.querySelector('summary').textContent=track.name+' · '+track.desc
 host.querySelectorAll('[data-song]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.song===track.name))
 host.querySelectorAll('[data-listen]').forEach(el=>{
 const active=el.dataset.listen===listening
 el.textContent=active?'■ 정지':'▶ 듣기'
 el.setAttribute('aria-label',el.dataset.listen+(active?' 정지':' 미리 듣기'))
 })
 }
 function stop(){
 token++
 node?.stop();node?.disconnect();gain?.disconnect()
 node=gain=listening=null;hint.textContent='';draw()
 }
 function update(){
 mixed=null
 Object.assign(prefs,{bgm:track.name,bgmVolume:level,bgmOn:enabled})
 save();draw()
 }
 volume.oninput=host.oninput=e=>{
 e.stopPropagation()
 halt()
 if(e.target===volume){
 level=+volume.value
 if(gain)gain.gain.setTargetAtTime(level/100,context().currentTime,.008)
 }else{stop();enabled=checkbox.checked}
 update()
 }
 host.onclick=async e=>{
 const b=e.target.closest('button');if(!b)return
 const again=listening===b.dataset.listen
 halt();stop()
 if(b.dataset.song){
 track=tracks.find(v=>v.name===b.dataset.song);update();return
 }
 if(again)return
 const seq=token
 listening=b.dataset.listen;draw()
 hint.textContent=listening+' 준비 중…'
 try{
 const ctx=context()
 await ctx.resume()
 if(seq!==token)return
 const loop=await loadTrack(tracks.find(v=>v.name===listening))
 if(seq!==token)return
 node=ctx.createBufferSource();node.buffer=loop;node.loop=true
 gain=ctx.createGain();gain.gain.value=level/100
 node.connect(gain).connect(ctx.destination);node.start()
 hint.textContent=listening+' 미리 듣는 중 · 곡 이름을 눌러 선택하세요.'
 }catch(err){if(seq===token){stop();hint.textContent=err.message}}
 }
 host.querySelector('details').ontoggle=e=>{if(!e.target.open)stop()}
 draw()
 return {stop,retime(buffer,events){fx=buffer;cues=events;mixed=null},async audio(){
 if(!enabled||!level)return fx
 if(mixed)return mixed
 const seq=token,song=track,vol=level
 const loop=await loadTrack(song)
 if(seq!==token)return null
 return mixed=mix(fx,loop,vol,cues)
 }}
}
