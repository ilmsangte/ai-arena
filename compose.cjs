// Offline stereo synthesizer. No external sample bank or MIDI input.
const fs=require('node:fs'),scores=require('./scores.cjs')
const SR=48000, tau=Math.PI*2,{sin,exp,tanh}=Math
const chord={M:[0,4,7,11],m:[0,3,7,10],s:[0,5,7,10],D:[0,4,7,10],d:[0,3,7,10,14],h:[0,3,6,10]}
fs.mkdirSync('masters',{recursive:true})
for(const [ix,[name,desc,bpm,changes,voice,swing,...parts]] of scores.entries()){
 const step=15/bpm,N=Math.round(128*step*SR),L=new Float64Array(N),R=L.slice(),send=L.slice()
 let seed=19007+ix
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const at=t=>Math.round(SR*step*(t+(t%2===1?swing:0)))
 function play(start,len,pitch,vol,pan,kind,wet=0){
 const w=tau*440*2**((pitch-69)/12),A=vol*Math.sqrt(1-pan),B=vol*Math.sqrt(1+pan)
 let f=0,prev=0
 const attack=kind==='pad'?.16:kind==='strings'?.042:kind==='brass'?.018:.003
 const decay=kind==='pad'?.21:kind==='strings'?.12:.055
 const drum=['kick','clap','tick','snap','rim','air','tom'].includes(kind)
 const stop=Math.ceil(SR*(len+(drum?0:decay*6)))
 for(let n=0;n<stop;n++){
 const t=n/SR,k=(start+n)%N,p=w*t,noise=2*rand()-1,high=noise-prev;prev=noise
 f+=.19*(noise-f)
 let y
 switch(kind){
 case 'kick':y=sin(tau*((ix===8?48:53)*t+2.05*(1-exp(-55*t))))*exp(-11*t)+.16*noise*exp(-350*t);break
 case 'clap':y=(f+.32*high)*(.58*exp(-16*t)+.52*exp(-100*(t%.011))*+(t<.034))+.24*sin(tau*187*t)*exp(-32*t);break
 case 'snap':y=(.45*high+f)*exp(-48*t)+.33*sin(tau*460*t)*exp(-72*t);break
 case 'tick':y=(.49*high+.15*sin(31840*t)*sin(18600*t))*exp(-6*t/len);break
 case 'rim':y=(sin(tau*746*t)+.4*sin(tau*1147*t)+noise*.3)*exp(-56*t);break
 case 'air':y=(.14*high+f)*sin(Math.PI*t/len)**2;break
 case 'tom':y=sin(p+5*(1-exp(-23*t)))*exp(-12*t);break
 case 'bass':y=(sin(p)+.32*sin(2*p)+.17*sin(3*p)*exp(-9*t)+.08*sin(4*p))*exp(-1.8*t);break
 case 'pad':y=.52*sin(p*.997)+.48*sin(p*1.003)+.16*sin(2*p+.4*sin(t*4));break
 case 'keys':case 'felt':y=sin(p+.86*exp(-12*t)*sin(2*p))*exp(-3*t)+.21*sin(2.002*p)*exp(-6*t)+.075*sin(4.01*p)*exp(-14*t);break
 case 'pulse':y=tanh(1.25*sin(p)+.5*sin(3*p)*exp(-12*t))*exp(-5*t);break
 case 'brass':y=(.52*sin(p*.996)+.48*sin(p*1.004)+(.5*sin(2*p)+.28*sin(3*p)+.16*sin(4*p))*exp(-5*t))*exp(-2*t);break
 case 'strings':y=(.55*sin(.997*p)+.45*sin(p*1.003)+.32*sin(p*2)+.18*sin(p*3)+.09*sin(p*4))*exp(-1.6*t);break
 case 'guitar':y=tanh(1.45*(sin(p+.5*exp(-22*t)*sin(3*p))+.38*sin(2*p)+.29*sin(3*p)))*exp(-4*t);break
 case 'glass':y=sin(p+.37*sin(3.004*p)*exp(-8*t))*exp(-4*t)+.15*sin(4.01*p)*exp(-9*t);break
 case 'wood':y=sin(p)*exp(-9*t)+.41*sin(p*3.95)*exp(-30*t)+.1*noise*exp(-170*t);break
 case 'silk':y=(sin(p+.18*sin(31*t))+.26*sin(2.001*p))*exp(-2*t);break
 case 'pluck':y=(sin(p)+.47*sin(2*p)*exp(-18*t)+.22*sin(3*p))*exp(-8*t);break
 }
 y*=Math.min(1,t/(drum?.00055:attack))*(drum?Math.min(1,(stop-n)/160):exp(-Math.max(0,t-len)/decay))
 L[k]+=y*A;R[k]+=y*B;send[k]+=y*vol*wet
 }
 }
 const bars=changes.split(' ')
 bars.forEach((sym,i)=>{
 const base=i*16,root=+sym.slice(0,-1),notes=chord[sym.at(-1)]
 const tick=t=>at(base+t)
 const pattern=j=>{let a=parts[j].split('|');return a[i%a.length].split(' ').map(Number)}
 const soft=[5,6,8,9].includes(ix),build=ix===2?.63+i*.055:ix===4?.73+i*.046:1
 const drop=i===7?13:16
 const groove=[.95,1.03,.92,1.1][i%4]*build
 const kicks=pattern(0)
 for(const t of kicks)if(t<drop)play(tick(t),.44,0,(soft?.37:.56)*(t%4?.68:1)*build,0,'kick')
 for(const t of pattern(1))play(tick(t)+Math.floor(SR*(soft?.012:.003)),.26,0,(soft?.23:.34)*groove,-.07,soft?'snap':'clap',.28)
 for(const t of pattern(2))if(t<drop)play(tick(t),t===14?.18:.071,0,(soft?.071:.104)*(.65+rand()*.45)*build,rand()*.76-.38,'tick')
 if(i>=4&&![8,9].includes(ix))for(let t=1;t<drop;t+=2)play(tick(t),.038,0,.043+rand()*.03,.38,'tick')
 if(ix===2&&i>=2)for(let t=0;t<drop;t+=i<4?4:i<6?2:1)play(tick(t),.16,0,.07+.12*(i*16+t)/128,.1,'clap',.22)
 if([5,6,7].includes(ix))for(const t of [3,9,14])play(tick(t),.11,0,.075,.45,'rim',.32)
 if(i===3||i===7){
 if(!soft)play(tick(10),step*8,0,.14,-.22,'air',.34)
 if(ix<5)for(const t of [11,13,14])play(tick(t),.32,47-(t-11)*2,.15,(t-12)*.25,'tom',.2)
 }
 const bass=pattern(3)
 bass.forEach((t,j)=>{
 const pitch=root+(j&&j===bass.length-1&&i%2?7:j%3===2?12:0)
 const beats=Math.min((bass[j+1]??16)-t-.35,soft?4.6:2.8)
 play(tick(t),step*beats,pitch,(soft?.21:.255)*groove,0,'bass')
 })
 const harmony=notes.map(x=>root+12+x).map(x=>x<51?x+12:x).sort((a,b)=>a-b)
 if(ix!==9&&(ix!==3||i>3))harmony.forEach((x,j)=>{
 play(tick(0),step*14,x,(ix===4||ix===2?.064:.036)*build,j%2?.65:-.65,'pad',.3)
 })
 for(const t of pattern(4))harmony.forEach((p,j)=>{
 const chordVoice=['brass','pulse','strings','guitar','glass','keys','pluck','keys','felt','pluck'][ix]
 play(tick(t)+j*(soft?390:80),step*([2,4,8].includes(ix)?5:1.55),p,(soft?.073:.057)*groove,j%2?.41:-.41,chordVoice,.35)
 })
 for(const event of parts[5].split('|')[i].split(' ')){
 const [t,p,l]=event.split(':').map(Number)
 play(tick(t),step*l*.88,p,(ix===6?.24:ix===9?.17:.155)*(.89+rand()*.2)*build,.09*sin(base+t),voice,.62)
 if((ix===4&&i>=4)||ix===3||ix===0&&i>=4)play(tick(t)+336,step*l*.84,p-12,.063,-.32,voice,.34)
 }
 })
 // Circular taps carry tails from the last bar over the downbeat.
 for(let k=0;k<N;k++){
 for(const [ms,g,pan] of [[.018,.14,.7],[.033,.13,-.75],[.054,.1,.8],[.083,.08,-.9],[.124,.08,.8],[step*3,.23,-.73],[step*6,.13,.8],[step*9,.066,-.42]]){
 const x=send[(k+N-Math.round(ms*SR))%N]*g;L[k]+=x*(1-pan);R[k]+=x*(1+pan)
 }
 }
 let sq=0,peak=0
 for(const channel of [L,R]){
 let lp=0
 for(let k=-4800;k<N;k++){
 const x=channel[(k+N)%N];lp+=.003*(x-lp)
 if(k>=0){const y=channel[k]=tanh((x-lp)*1.38);sq+=y*y;peak=Math.max(peak,Math.abs(y))}
 }
 }
 const gain=Math.min(.86/peak,.157/Math.sqrt(sq/(2*N)))
 const wav=Buffer.alloc(44+4*N)
 wav.write('RIFF');wav.writeUInt32LE(wav.length-8,4);wav.write('WAVEfmt ',8);wav.writeUInt32LE(16,16)
 wav.writeUInt16LE(1,20);wav.writeUInt16LE(2,22);wav.writeUInt32LE(SR,24);wav.writeUInt32LE(SR*4,28);wav.writeUInt16LE(4,32);wav.writeUInt16LE(16,34);wav.write('data',36);wav.writeUInt32LE(N*4,40)
 for(let n=0;n<N;n++){wav.writeInt16LE(Math.round(32767*L[n]*gain),44+n*4);wav.writeInt16LE(Math.round(32767*R[n]*gain),46+n*4)}
 fs.writeFileSync('masters/'+name+'.wav',wav)
 console.log(name,N,(gain*peak).toFixed(3))
}
