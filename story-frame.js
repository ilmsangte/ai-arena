// A scene starts on a frame boundary. The same cue list drives sound and motion.
export function storyboard(story){
 const times=[]
 const scenes=story.scenes.map((s,i)=>{
 const span=(story.scenes[i+1]?.at??story.duration??20)-s.at
 const offset=times.length
 s.rows.forEach((_,j)=>times.push(s.at+((s.lead??6)+j*(s.gap??Math.min(18,Math.floor(15*span/s.rows.length))))/30))
 return {...s,offset}
 })
 function draw(t,{c,box,txt,ink,pop,color,fg,fc,cell,bg,data}){
 const s=scenes.findLast(v=>v.at<=t+1e-7),last=s===scenes.at(-1)
 const center=(text,y,size,col=fg,w=974)=>txt(text,540,y,size,col,w,'center')
 const pill=last?color('winner'):'#000000'
 box(218,210,644,82,40,pill)
 center((story.label||data.story.label)+'   /   '+String(scenes.indexOf(s)+1).padStart(2,'0'),252,40,ink(pill),586)
 center(data.question,data.subtitle?352:375,53)
 if(data.subtitle)center(data.subtitle,415,35)
 center(s.title,509,81)
 const h=Math.min(334,930/s.rows.length)
 function lines(text,w,font,max){
 c.font='bold '+font+'px "Malgun Gothic", sans-serif'
 const width=v=>c.measureText(v).width
 const str=String(text)
 if(width(str)<w*1.28)return [str]
 const words=str.split(' ')
 if(words.length>1&&max===2){
 const halves=words.slice(1).map((_,i)=>[words.slice(0,i+1).join(' '),words.slice(i+1).join(' ')])
 const widest=pair=>Math.max(...pair.map(width))
 return halves.sort((a,b)=>widest(a)-widest(b))[0]
 }
 let a=['']
 for(const ch of String(text)){
 if(a.length<max&&c.measureText(a.at(-1)+ch).width>w)a.push('')
 a[a.length-1]+=ch
 }
 return a
 }
 if(data.custom){
 const cols=color('layout')==='2'&&s.rows.length>1?2:1
 const rows=Math.ceil(s.rows.length/cols),width=cols===2?474:976,height=Math.min(342,916/rows)
 s.rows.forEach(([name,value,key],i)=>{
 const x=cols===1||i===s.rows.length-1&&i%2===0?540:i%2?790:290
 const y=1040+(Math.floor(i/cols)-(rows-1)/2)*height
 pop(t,s.offset+i,x,y,()=>{
 const highlighted=s.ranked?/^1위(?: · |$)/.test(name):s.title==='종합 1위'
 const img=data.images.get(key),fill=highlighted?color('winner'):cell
 const co=fill===cell?fc:ink(fill)
 box(-width/2,-height*.46,width,height*.92,26,fill)
 const side=height<212,icon=side?86:74
 if(img){
 c.save();const xx=side?-width/2+72:0,yy=side?0:-height*.28
 c.beginPath();c.arc(xx,yy,icon/2,0,Math.PI*2);c.clip();c.drawImage(img,xx-icon/2,yy-icon/2,icon,icon);c.restore()
 }
 if(side){
 txt(name,img?-343:-446,47,co,img?338:440)
 txt(value,450,53,co,440,'right')
 }else{
 txt(name,0,img?6:-height*.16,46,co,width-36,'center')
 txt(value,0,height*(img ? .255 : .13),58,co,width-36,'center')
 }
 })
 })
 }else s.rows.forEach(([name,value],i)=>{
 const y=1050+(i-(s.rows.length-1)/2)*h
 pop(t,s.offset+i,540,y,()=>{
 const highlight=last&&s.rows.length===1
 const fill=highlight?color('winner'):cell,co=highlight?ink(fill):fc
 box(-488,-h*.45,976,h*.9,32,fill)
 const stacked=h>215
 if(stacked){
 const a=lines(name,880,50,2),b=lines(value,890,66,2)
 const unit=Math.min(71,h*.78/(a.length+b.length))
 ;[...a,...b].forEach((v,k)=>txt(v,0,(k-(a.length+b.length-1)/2)*unit,Math.floor(unit*(k<a.length?.73:.95)),co,890,'center'))
 }else{
 const split=String(value).length>5?0:215
 for(const [str,x,w,align] of [[name,-448,425+split,'left'],[value,448,425-split,'right']]){
 const a=lines(str,w,44,2)
 a.forEach((v,k)=>txt(v,x,(k-(a.length-1)/2)*51,44,co,w,align))
 }
 }
 })
 })
 const note=lines(s.note,960,48,2)
 note.forEach((v,k)=>center(v,1612+k*60,48))
 if(data.custom){center(data.credit,1794,36,ink(bg));center(data.dateLine,1854,32,ink(bg));return}
 center('출처: GenRank.com   ·   '+(data.story.wiki?'한국어 '+data.week+' · AI Arena 자체 집계':story.dates||data.week),1794,36,ink(bg))
 center(data.story.wiki?'Wikimedia Analytics · 영어판 · '+data.story.wiki.end+' UTC 기준 7일 / 30일':'AI Arena 자체 집계',1854,32,ink(bg))
 }
 return {times,draw}
}
