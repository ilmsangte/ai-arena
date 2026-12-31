const fs=require('fs')
const {tally}=require('./rank.js')
const source=process.argv.includes('--snapshot')?'.cache/catalog.json':'snapshot.json'
const data=JSON.parse(fs.readFileSync(source))
const keys='strength comparisons type fetched week categories id name items slug category score question version rows model status date answers rank count ready discoveries conflict unity market change dates reason metric evidence comparison'.split(' ')
const json=JSON.stringify(data,keys)
if(/grk_|Bearer |PRIVATE KEY|github_pat_|ghp_/i.test(json))throw Error('Unexpected credential pattern')
const clean=JSON.parse(json)
if(!clean.items?.length||!clean.discoveries||!clean.categories.length)throw Error('Missing catalog')
for(const q of clean.items){
 if(q.ready)tally(q.rows)
 if(q.week!==clean.week||!q.question||!q.slug)throw Error('Invalid snapshot')
}
if(process.argv.includes('--snapshot'))fs.writeFileSync('snapshot.json',json)
const dir='dist/'
fs.mkdirSync(dir,{recursive:true})
for(const name of ['custom.js','input-data.js','pack.js','batch.js','editor.js','bgm.js','story-frame.js','workspace.js','cut.css','style.css','rank.js','app.js'])fs.copyFileSync(name,dir+name)
fs.appendFileSync(dir+'cut.css',require('./paper.cjs')())
fs.mkdirSync(dir+'music',{recursive:true})
for(const file of ['list.js',...require('./music/list.js').tracks.map(t=>t.file)])fs.copyFileSync('music/'+file,dir+'music/'+file)
fs.copyFileSync('node_modules/mediabunny/dist/bundles/mediabunny.min.mjs',dir+'b.js')
fs.copyFileSync('node_modules/mediabunny/LICENSE',dir+'mediabunny-license.txt')

for(const job of ['compare','fetch']){
 const file='.cache/'+job+'.status'
 if(fs.existsSync(file))clean.refreshError=fs.readFileSync(file,'utf8')==='limit'?'limit':'error'
}
require('./stories.cjs')(clean)
if(fs.existsSync('wiki-data.json'))require('./wiki.cjs')(clean,require('./wiki-data.json'))
clean.brands=require('./brands.json')
for(const q of [...clean.items,...clean.reports])for(const s of q.stories||[]){
 const file=q.slug+'-'+s.kind+'-'+q.week+'.jpg'
 if(fs.existsSync('media/'+file)){
 fs.mkdirSync(dir+'media',{recursive:true})
 fs.copyFileSync('media/'+file,dir+'media/'+file)
 s.poster=file
 }
}
fs.writeFileSync(dir+'catalog.json',JSON.stringify(clean))
fs.copyFileSync('ui.js',dir+'ui.js')
fs.mkdirSync(dir+'media',{recursive:true})
for(const file of ['board-games-reversal.mp4','sample.mp4','sample.jpg',...clean.items.map(q=>q.slug+'.jpg')])fs.copyFileSync('media/'+file,dir+'media/'+file)
require('./seo.cjs')(clean,tally)
fs.copyFileSync('media/walkthrough.mp4',dir+'media/walkthrough.mp4')
fs.writeFileSync(dir+'404.html','<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>영상 소재를 찾을 수 없습니다 | AI Arena</title><link rel="stylesheet" href="/style.css"><main class="wrap inner"><h1>영상 소재를 찾을 수 없습니다.</h1><p>주소가 바뀌었거나 공개되지 않은 질문입니다.</p><a class="primary" href="/explore">영상 소재 탐색</a></main></html>')

require('./verification.cjs')()
