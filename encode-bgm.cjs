const {chromium}=require('playwright-core'),fs=require('node:fs')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage()
 await p.route('http://localhost/**',r=>{
 const file=new URL(r.request().url()).pathname.slice(1)
 if(!file)return r.fulfill({contentType:'text/html',body:'<title>Offline encoder</title>'})
 if(file==='b.js')return r.fulfill({contentType:'text/javascript',path:'node_modules/mediabunny/dist/bundles/mediabunny.min.mjs'})
 return /^[A-Za-z]+\.wav$/.test(file)?r.fulfill({path:'masters/'+file}):r.abort()
 })
 await p.goto('http://localhost/')
 fs.mkdirSync('music',{recursive:true})
 const tracks=[]
 for(const [name,desc,bpm] of require('./scores.cjs')){
 const {base,frames,offset,correlation}=await p.evaluate(async name=>{
 const {Output,BufferTarget,Mp4OutputFormat,AudioBufferSource}=await import('/b.js')
 const ctx=new OfflineAudioContext(2,1,48000)
 const original=await ctx.decodeAudioData(await (await fetch('/'+name+'.wav')).arrayBuffer())
 const frames=original.length,pad=8192
 const audio=ctx.createBuffer(2,frames+pad*2,48000)
 for(let ch=0;ch<2;ch++){
 const src=original.getChannelData(ch),dst=audio.getChannelData(ch)
 dst.set(src.subarray(-pad));dst.set(src,pad);dst.set(src.subarray(0,pad),pad+frames)
 }
 const out=new Output({format:new Mp4OutputFormat(),target:new BufferTarget()})
 const a=new AudioBufferSource({codec:'aac',bitrate:160000})
 out.addAudioTrack(a);await out.start();await a.add(audio);a.close();await out.finalize()
 const decoded=await ctx.decodeAudioData(out.target.buffer.slice(0))
 const x=original.getChannelData(0),y=decoded.getChannelData(0)
 let offset=0,correlation=0
 for(let k=pad-1024;k<pad+4096;k++){
 let xy=0,xx=0,yy=0
 for(let j=0;j<frames;j+=283){xy+=x[j]*y[j+k];xx+=x[j]**2;yy+=y[j+k]**2}
 const r=xy/Math.sqrt(xx*yy)
 if(r>correlation){offset=k;correlation=r}
 }
 const base=await new Promise(resolve=>{const f=new FileReader();f.onload=()=>resolve(f.result.split(',')[1]);f.readAsDataURL(new Blob([out.target.buffer]))})
 return {base,frames,offset,correlation}
 },name)
 if(correlation<.92)throw Error('AAC correlation '+correlation)
 const bytes=Buffer.from(base,'base64'),file=name+'-'+require('node:crypto').createHash('sha256').update(bytes).digest('hex').slice(0,10)+'.m4a'
 fs.writeFileSync('music/'+file,bytes)
 tracks.push({name,desc,bpm,frames,offset,file})
 console.log(name,bytes.length,offset,correlation.toFixed(4))
 }
 fs.writeFileSync('music/list.js','export const tracks = '+JSON.stringify(tracks,null,2)+'\n')
 }finally{await b.close()}
})()
