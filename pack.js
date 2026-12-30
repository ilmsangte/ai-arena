// STORE-only ZIP32. Keep video blobs intact; checksum one stream chunk at a time.
const crcTable=Uint32Array.from({length:256},(_,n)=>{
 for(let i=0;i<8;i++)n=n&1?0xedb88320^(n>>>1):n>>>1
 return n>>>0
})
async function checksum(blob){
 let crc=-1
 const reader=blob.stream().getReader()
 try{
 for(;;){
 const {value,done}=await reader.read()
 if(done)break
 for(const byte of value)crc=crcTable[(crc^byte)&255]^(crc>>>8)
 }
 }finally{reader.releaseLock()}
 return ~crc>>>0
}
function record(size,fields){
 const bytes=new Uint8Array(size),view=new DataView(bytes.buffer)
 for(const [pos,x,len] of fields)if(len===4)view.setUint32(pos,x,true);else view.setUint16(pos,x,true)
 return bytes
}
export async function zip(files){
 const parts=[],directory=[],encoder=new TextEncoder()
 const now=new Date(),time=(now.getHours()<<11)|(now.getMinutes()<<5)|(now.getSeconds()>>1)
 const day=((now.getFullYear()-1980)<<9)|((now.getMonth()+1)<<5)|now.getDate()
 let offset=0,length=0
 if(files.length>=65535)throw Error('ZIP32')
 for(const [path,body] of files){
 const name=encoder.encode(path),data=body instanceof Blob?body:new Blob(['\ufeff',body])
 if(name.length>65535||offset+data.size+name.length+30>=0xffffffff)throw Error('ZIP32')
 const crc=await checksum(data)
 const fields=[[4,20],[6,2048],[10,time],[12,day],[14,crc,4],[18,data.size,4],[22,data.size,4],[26,name.length]]
 parts.push(record(30,[[0,0x04034b50,4],...fields]),name,data)
 directory.push(record(46,[[0,0x02014b50,4],[4,20],...fields.map(([p,...v])=>[p+2,...v]),[42,offset,4]]),name)
 offset+=30+name.length+data.size;length+=46+name.length
 }
 if(offset+length>=0xffffffff)throw Error('ZIP32')
 return new Blob([...parts,...directory,record(22,[[0,0x06054b50,4],[8,files.length],[10,files.length],[12,length,4],[16,offset,4]])],{type:'application/zip'})
}
export function filename(q){
 return 'AI-Arena-'+q.slug+'-'+q.story.kind+'-'+q.week
}
export function download(blob,name){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(blob);a.download=name;a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
export async function contentPack(jobs){
 const root='AI-Arena-Content-Pack/',files=[],list=['AI Arena · '+jobs[0].q.question],sources=[jobs[0].q.custom?'자체 제작 · 사용자 입력 자료':'출처: GenRank.com · AI Arena 자체 집계']
 for(const {q,result,index} of jobs){
 const id=String(index+1).padStart(2,'0')+'-'+q.story.kind
 const dir=root+id+'/',name=filename(q)
 files.push([dir+name+'.mp4',result.blob],[dir+'caption.txt',result.title+'\n\n'+result.caption])
 list.push([id,q.story.label,result.title,result.seconds+'초',result.blob.size+' bytes',name+'.mp4'].join(' · '))
 if(q.custom){sources.push(id+' · '+q.credit+' · '+q.dateLine+' · '+q.story.method);continue}
 const refs=q.survey?q.sample:[q]
 sources.push('\n'+id+' · '+q.story.label+' · '+(q.story.dates||q.week),...refs.map(x=>x.question+' · '+q.week+' · https://www.genrank.com/ko-kr/q/'+x.slug))
 if(q.story.wiki)sources.push(q.story.wiki.credit,...q.story.wiki.links.map(x=>x.name+' · '+x.href+' · '+x.api))
 if(q.story.kind==='market')sources.push('북미 · https://www.genrank.com/en-us/q/'+q.story.comparison.slug)
 }
 files.push([root+'content-list.txt',list.join('\n')],[root+'sources.txt',sources.join('\n')])
 return zip(files)
}
