const fs=require('fs')
const files=new Map(Object.entries({'/':'index.html','/app.js':'app.js','/ui.js':'ui.js','/style.css':'style.css','/rank.js':'rank.js','/b.js':'node_modules/mediabunny/dist/bundles/mediabunny.min.mjs'}))
require('http').createServer((req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 res.setHeader('Cache-Control','no-store')
 res.setHeader('X-Content-Type-Options','nosniff')
 if(path==='/favicon.ico')return res.writeHead(204).end()
 if(path==='/catalog'){
  res.setHeader('Content-Type','application/json')
  try{
   const data=JSON.parse(fs.readFileSync(fs.existsSync('.cache/catalog.json')?'.cache/catalog.json':'snapshot.json'))
   const slug=new URL(req.url,'http://localhost').searchParams.get('slug')
   if(slug)data.items=data.items.filter(q=>q.slug===slug)
   else data.items=data.items.map(({rows,...q})=>q)
   return res.end(JSON.stringify(data))
  }catch{return res.writeHead(503).end('{}')}
 }
 if(!files.has(path))return res.writeHead(404).end()
 res.setHeader('Content-Type',path==='/'?'text/html; charset=utf-8':path.endsWith('.css')?'text/css':'text/javascript')
 fs.createReadStream(files.get(path)).on('error',()=>res.destroy()).pipe(res)
}).listen(4174,'127.0.0.1',()=>console.log('http://127.0.0.1:4174'))
