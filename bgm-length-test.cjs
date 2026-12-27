const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 const p=await browser.newPage()
 await p.goto(process.env.TEST_URL||'http://127.0.0.1:4174/')
 const checks=await p.evaluate(async()=>{
 const {mix}=await import('/bgm.js')
 const {tracks}=await import('/music/list.js')
 const {Output,BufferTarget,Mp4OutputFormat,CanvasSource,AudioBufferSource}=await import('/b.js')
 const ctx=new OfflineAudioContext(2,1,48000)
 const track=tracks[0]
 const pcm=await ctx.decodeAudioData(await(await fetch('/music/'+track.file)).arrayBuffer())
 const loop=ctx.createBuffer(2,track.frames,48000)
 for(let ch=0;ch<2;ch++)loop.copyToChannel(pcm.getChannelData(ch).subarray(track.offset,track.offset+track.frames),ch)
 const checks=[]
 for(const duration of [3.5,11.2,47.1]){
 const audio=mix(ctx.createBuffer(2,duration*48000,48000),loop,35,[])
 const output=new Output({format:new Mp4OutputFormat(),target:new BufferTarget()})
 const c=document.createElement('canvas');c.width=180;c.height=320
 const v=new CanvasSource(c,{codec:'avc',bitrate:150000}),a=new AudioBufferSource({codec:'aac',bitrate:128000})
 output.addVideoTrack(v,{frameRate:10});output.addAudioTrack(a);await output.start();await a.add(audio);a.close()
 for(let j=0;j<duration*10;j++){c.getContext('2d').fillRect(0,0,180,320);await v.add(j/10,.1)}
 v.close();await output.finalize()
 const buffer=await ctx.decodeAudioData(output.target.buffer)
 const y=buffer.getChannelData(0)
 const rms=(start,len)=>Math.sqrt(y.slice(start,start+len).reduce((s,x)=>s+x*x,0)/len)
 checks.push({duration,decoded:buffer.duration,before:rms(audio.length-36000,9600),tail:rms(audio.length-480,480)})
 }
 return checks
 })
 console.log(checks)
 assert(checks.every(x=>Math.abs(x.duration-x.decoded)<.05&&x.before>.01&&x.tail<.002))
 }finally{await browser.close()}
})()
