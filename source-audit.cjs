const fs=require('fs'),{parseHTML}=require('linkedom')
const root=process.argv[2]||'dist'
const data=JSON.parse(fs.readFileSync(root+'/catalog.json'))
const normalize=u=>decodeURIComponent(u).replace(/\/$/,'')
const valid=new Set(Object.values(data.brands).map(normalize))
const base='https://www.genrank.com/'
for(const c of data.categories)valid.add(base+'ko-kr/c/'+c.id)
for(const q of data.items){
 valid.add(base+'ko-kr/q/'+q.slug)
 for(const s of q.stories)if(s.kind==='market')valid.add(base+'en-us/q/'+s.comparison.slug)
}
const all=new Set(),counts={q:0,e:0,c:0},bad=new Set(),missing=[]
let pages=0,areas=0,home
for(const f of fs.readdirSync(root,{recursive:true}).filter(f=>f.endsWith('index.html'))){
 const d=parseHTML(fs.readFileSync(root+'/'+f,'utf8')).document
 pages++
 for(const a of d.querySelectorAll('a')){
 const u=normalize(a.href||''),m=u.match(/^https:\/\/www.genrank.com\/(?:ko-kr|en-us)\/([qce])\//)
 if(!m)continue
 counts[m[1]]++;all.add(u);if(!valid.has(u))bad.add(u)
 }
 for(const entity of d.querySelectorAll('.entity')){
 const id=entity.querySelector('a[href^="/brands/"]')?.href.split('/').pop()
 const expected=data.brands[id]
 check(entity,expected?normalize(expected):'/q/'+f.split(/[\\/]/)[1])
 }
 const slug=f.split(/[\\/]/)[1]
 if(f==='index.html')home=[d.querySelectorAll('.pick').length,d.querySelector('.create')?.href]
 function check(el,part){
 areas++
 if(!Array.from(el.querySelectorAll('a')).some(a=>normalize(a.href||'').includes(part)))missing.push([f,part])
 }
 if(f.startsWith('questions'))check(d,'/q/'+slug)
 if(f.startsWith('categories'))check(d,'/c/'+slug)
 if(f.startsWith('brands'))check(d,data.brands[slug]?normalize(data.brands[slug]):'/q/')
 if(f.startsWith('verification')&&!f.includes('errors'))check(d,'/q/film-hollywood-best-general-2')
 for(const el of d.querySelectorAll('.clipping,.listing,.pick,.option,.models .panel,.plan,.findings article,#script,aside.panel,.inner>section.panel:not(.plan,.evidence)')){
 const q=el.querySelector('a[href^="/questions/"]')?.href.split(/[?#]/)[0].split('/')[2]
 check(el,'/q/'+(q||(f.startsWith('questions')?slug:'')))
 }
}
console.log({pages,areas,counts,unique:all.size,missing:missing.length,first:missing.slice(0,2),bad:[...bad].slice(0,4),unknown:bad.size,home})
if(bad.size||missing.length)process.exitCode=1
