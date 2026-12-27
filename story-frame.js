// A scene starts on a frame boundary. The same cue list drives sound and motion.
export function storyboard(story){
 const times=[]
 const scenes=story.scenes.map((s,i)=>{
 const span=(story.scenes[i+1]?.at??20)-s.at
 const offset=times.length
 s.rows.forEach((_,j)=>times.push(s.at+(6+j*Math.min(18,Math.floor(15*span/s.rows.length)))/30))
 return {...s,offset}
 })
 function draw(t,{c,box,txt,ink,pop,color,fg,fc,cell,bg,data}){
 const s=scenes.findLast(v=>v.at<=t),last=s===scenes.at(-1)
 const center=(text,y,size,col=fg,w=974)=>txt(text,540,y,size,col,w,'center')
 const pill=last?color('winner'):'#000000'
 box(218,210,644,82,40,pill)
 center(story.label+'   /   0'+(scenes.indexOf(s)+1),252,40,ink(pill),586)
 center(data.question,375,53)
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
 s.rows.forEach(([name,value],i)=>{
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
 center('출처: GenRank.com   ·   '+(story.dates||data.week),1794,36,ink(bg))
 center('AI Arena 자체 집계',1854,32,ink(bg))
 }
 return {times,draw}
}
