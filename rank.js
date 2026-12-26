export function tally(rows,all=false){
 if(rows.length!==6||new Set(rows.map(r=>r.model)).size!==6)throw Error('AI 6곳 필요')
 const scores=new Map()
 for(const r of rows){
 const a=r.answers.sort((x,y)=>x.rank-y.rank)
 if(!r.model||r.status!=='ok'||a.length!==3||new Set(a.map(x=>x.id||x.name)).size!==3||a.some((x,i)=>!x.name?.trim()||x.rank!==i+1))throw Error('TOP 3 불완전')
 for(const x of a){const key=x.id||x.name.trim();scores.set(key,{key,name:x.name,score:(scores.get(key)?.score||0)+4-x.rank})}
 }
 const list=[...scores.values()].sort((a,b)=>b.score-a.score)
 return list.map(x=>({...x,place:list.findIndex(y=>y.score===x.score)+1})).filter(x=>all||x.place<=3)
}
