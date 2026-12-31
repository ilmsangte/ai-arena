// Seeded torn edges. Nine slices keep the fibres small even on tall panels.
module.exports=()=>{
 let seed=371
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const svg=(size,body)=>'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'">'+body+'</svg>')+'")'
 function edge(fill){
 let d='',threads=''
 for(let side=0;side<4;side++){
 const point=(x,y)=>[[x,y],[200-y,x],[200-x,200-y],[y,200-x]][side].map(Math.round).join(',')
 let h=5
 for(let i=6;i<195;i+=1+rand()*4){
 h=Math.max(3,Math.min(9,h+rand()*4-2))
 const p=point(i,h+rand()*2)
 d+=(d?' L':'M')+p
 if(rand()<.55)threads+='M'+p+'L'+point(i+rand()*4-2,h-3)
 }
 }
 return svg(200,'<path d="'+d+'Z" fill="'+fill+'" stroke="#fffef8" stroke-width="2"/><path d="'+threads+'" stroke="#fffdf5" stroke-width=".65"/>')
 }
 function grain(count){
 let path=''
 for(let i=0;i<count;i++){
 path+='M'+Math.floor(rand()*128)+' '+Math.floor(rand()*128)+'l'+(rand()*6).toFixed(1)+' '+(rand()*3-1.5).toFixed(1)
 }
 return svg(128,'<path d="'+path+'" stroke="#674723" stroke-opacity=".095" stroke-width=".55"/>')
 }
 return ':root{--news:'+edge('#f9f5e9')+';--news2:'+edge('#fcf7e9')+';--white:'+edge('#fffdf7')+';--note:'+edge('#fae4c8')+';--pulp:'+grain(310)+';--linen:'+grain(90)+'}'
}