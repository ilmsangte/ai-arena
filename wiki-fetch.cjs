const fs=require('fs')
const map=require('./wiki-map.json'),titles=map.map(m=>m.title)
async function get(url){
 const res=await fetch(url,{headers:{'User-Agent':'AIArena/1.0 (https://github.com/ilmsangte/ai-arena)'},signal:AbortSignal.timeout(18000)})
 if(!res.ok)throw Error(res.status+' '+url)
 return res.json()
}
async function main(){
 const r=await get('https://en.wikipedia.org/w/api.php?'+new URLSearchParams({action:'query',format:'json',formatversion:2,prop:'pageprops|langlinks',lllang:'ko',lllimit:50,redirects:1,titles:titles.join('|')}))
 const day=i=>new Date(Date.parse(end)+i*86400000).toISOString().slice(0,10)
 const stamp=i=>day(i).replaceAll('-','')+'00'
 const pages=[]
 for(const m of map){
 const p=r.query.pages.find(p=>p.title===m.title)
 if(!p||p.ns!==0||p.pageprops?.wikibase_item!==m.qid||'disambiguation' in p.pageprops)throw Error('Check mapping '+m.title)
 const article=m.title.replaceAll(' ','_')
 const api='https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/en.wikipedia.org/all-access/user/'+encodeURIComponent(article)+'/daily/'+stamp(-29)+'/'+stamp(0)
 const cache='.cache/views-'+m.qid+'-'+end+'.json'
 const {items}=fs.existsSync(cache)?JSON.parse(fs.readFileSync(cache)):await get(api)
 if(items.length!==30||items.some((x,i)=>x.timestamp!==stamp(i-29)||x.project!=='en.wikipedia'||decodeURIComponent(x.article)!==article||x.agent!=='user'||x.access!=='all-access'||x.granularity!=='daily'||!Number.isSafeInteger(x.views)||x.views<0))throw Error('invalid '+article+' '+items.length+' '+JSON.stringify(items.at(-1)))
 if(!fs.existsSync(cache))fs.writeFileSync(cache,JSON.stringify({items}))
 pages.push({...m,api,views:items.map(x=>x.views)})
 console.log(article,items.at(-1).views)
 await new Promise(r=>setTimeout(r,230))
 }
 fs.writeFileSync('wiki-data.json',JSON.stringify({end,pages})+'\n')
}
const end=process.argv[2]||new Date(Date.now()-86400000).toISOString().slice(0,10)
fs.mkdirSync('.cache',{recursive:true})
main().catch(e=>{console.error(e.message);process.exitCode=1})
