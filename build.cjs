const fs=require('fs')
const {tally}=require('./rank.js')
const source=process.argv.includes('--snapshot')?'.cache/catalog.json':'snapshot.json'
const data=JSON.parse(fs.readFileSync(source))
const keys='week categories id name items slug category score question version rows model status date answers rank count ready discoveries conflict unity market change dates reason metric evidence comparison'.split(' ')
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
for(const name of ['style.css','rank.js','app.js'])fs.copyFileSync(name,dir+name)
fs.copyFileSync('node_modules/mediabunny/dist/bundles/mediabunny.min.mjs',dir+'b.js')
fs.copyFileSync('node_modules/mediabunny/LICENSE',dir+'mediabunny-license.txt')
fs.writeFileSync(dir+'catalog.json',json)
fs.writeFileSync(dir+'ui.js',fs.readFileSync('ui.js','utf8').replace("fetch('/catalog'+suffix)","fetch('/catalog.json')").replace('q=d.items[0]','q=d.items.find(x=>x.slug===slug)'))
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const html='<section class="wrap"><h1>AI Arena · 질문 하나면, 쇼츠 하나.</h1><p>GenRank.com의 AI 6곳 추천을 비교하고 20초 MP4 쇼츠를 만듭니다. AI Arena 자체 집계 · '+clean.week+'</p><h2>이번 주 발견된 콘텐츠</h2><span class="credit">데이터 출처: <a href="https://www.genrank.com/">GenRank.com</a></span>'+Object.values(clean.discoveries).flat().map(q=>'<p><a href="/?page=detail&amp;slug='+encodeURIComponent(q.slug)+'">'+esc(q.question)+'</a> '+esc(q.reason)+'</p>').join('')+'<noscript>검색과 영상 생성에는 자바스크립트가 필요합니다.</noscript></section>'
fs.writeFileSync(dir+'index.html',fs.readFileSync('index.html','utf8').replace('질문을 불러오는 중입니다.',html))
fs.writeFileSync(dir+'robots.txt','User-agent: *\nAllow: /\n')
console.log(clean.week,clean.items.length,'questions')
