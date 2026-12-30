const fs=require('fs'),{parseHTML}=require('linkedom'),{createCanvas,GlobalFonts}=require('@napi-rs/canvas')
GlobalFonts.registerFromPath('node_modules/pretendard/dist/public/static/Pretendard-Bold.otf','Arena')
const base='https://ai-arena-genrank.vercel.app'
function og(name,title,subtitle){
 const g=createCanvas(1200,630),c=g.getContext('2d')
 c.fillStyle='#F8F4EB';c.fillRect(0,0,1200,630);c.fillStyle='#C64B28';c.fillRect(70,55,12,55);c.font='46px Arena';c.fillText('AI Arena   /   SHORTS STUDIO',105,102)
 c.fillStyle='#292722';c.font='78px Arena'
 let lines=[''];for(const word of title.split(' ')){if(c.measureText(lines.at(-1)+word).width>1040)lines.push('');lines[lines.length-1]+=word+' '}
 lines.forEach((l,i)=>c.fillText(l,70,310-44*(lines.length-1)+i*92,1050))
 c.fillStyle='#99381d';c.font='40px Arena';c.fillText(subtitle,70,492,1050);c.fillStyle='#655F56';c.font='31px Arena';c.fillText('20초 MP4   ·   출처: GenRank.com',70,564)
 fs.writeFileSync('dist/og/'+name+'.jpg',g.toBuffer('image/jpeg',90))
}
module.exports=function generate(data,tally){
 const template=fs.readFileSync('template.html','utf8')
 const ui=fs.readFileSync('ui.js','utf8').split('\n').slice(1).join('\n')
 const render=new Function('window','document','location','history','tally','catalog',ui+`
 brands=catalog.brands
 if(route[1]==='reports'){const q=choose(catalog.reports[0],route[2]);report(q);$('footer').innerHTML=credit(q)}else if(page==='brands')brandPage(catalog,route[2]);else if(page==='detail'){
 const q=catalog.items.find(x=>x.slug===route[2]);detail(q,catalog.categories.find(x=>x.id===q.category))
 }else home(catalog)
 `)
 const urls=[]
 fs.mkdirSync('dist/og',{recursive:true})
 function emit(path,id,title,description,subtitle){
 const {document}=parseHTML(template)
 render(undefined,document,new URL(base+path),{replaceState(){}},tally,data)
 document.querySelectorAll('nav svg').forEach(el=>el.remove())
 document.title=title+' | AI Arena'
 document.querySelector('meta[name=description]').content=description
 const canonical=base+path
 const link=document.createElement('link');link.rel='canonical';link.href=canonical;document.head.appendChild(link)
 for(const [key,value] of Object.entries({'og:type':'website','og:locale':'ko_KR','og:title':document.title,'og:description':description,'og:image':base+'/og/'+id+'.jpg','og:url':canonical,'twitter:card':'summary_large_image','twitter:title':document.title,'twitter:description':description,'twitter:image':base+'/og/'+id+'.jpg'})){
 const tag=document.createElement('meta');tag.setAttribute(key.startsWith('og')?'property':'name',key);tag.content=value;document.head.appendChild(tag)}
 og(id,title,subtitle)
 fs.mkdirSync('dist'+path,{recursive:true})
 fs.writeFileSync('dist'+path+(path==='/'?'':'/')+'index.html',document.toString())
 urls.push(canonical)
 }
 emit('/','home','질문 하나로 여러 편의 쇼츠 만들기','GenRank 추천 데이터에서 종합 순위 역전과 숨은 공통 추천을 발견하세요. 한 번의 설정으로 여러 MP4와 제목·캡션을 제작해 ZIP으로 저장합니다.','AI 6곳의 답변으로 만드는 나만의 쇼츠')
 emit('/explore','explore','쇼츠 영상 소재 탐색','제품, 소프트웨어, 콘텐츠 분야의 AI 추천 질문을 검색하고 20초 쇼츠 영상으로 제작하세요.','소재 검색부터 MP4 저장까지')
 for(const cat of data.categories)emit('/categories/'+cat.id,cat.id,cat.name+' 쇼츠 소재',cat.name+' 분야의 GenRank 질문 '+data.items.filter(q=>q.category===cat.id).length+'개에서 영상 주제를 찾고 20초 MP4를 제작하세요.','AI 추천으로 영상 만들기')
 for(const q of data.items)emit('/questions/'+q.slug,q.slug,q.question+' 쇼츠 만들기',q.question+' AI '+q.count+'곳의 추천과 자체 집계를 확인하고 20초 MP4를 만드세요. '+(q.ready?tally(q.rows).slice(0,3).map(t=>t.name).join(' · '):'').slice(0,86),'영상 기획서  /  '+q.week)
 for(const q of data.reports||[])for(const s of q.stories)emit('/reports/'+s.kind,'report-'+s.kind,s.title+' · '+s.label,s.fact+' '+s.method,'한국판 '+q.sample.length+'문항 · '+q.week)
 const entities=new Map()
 for(const q of data.items)for(const a of q.rows.flatMap(r=>r.answers))if(a.id)entities.set(a.id,{a,q})
 for(const [id,{a,q}] of entities)emit('/brands/'+id,id,a.name+' 추천 영상 소재',a.name+' 관련 질문과 모델별 추천 순위를 확인하세요. '+q.question,q.question)
 fs.mkdirSync('dist/workspace',{recursive:true})
 fs.writeFileSync('dist/workspace/index.html',template.replace('AI Arena · 쇼츠 스튜디오','내 작업실 | AI Arena').replace('<main></main>','<main><div class="wrap inner"><h1>내 작업실</h1><p>저장한 소재, 제작 예정 영상과 이전 제작 기록은 이 브라우저에서 확인할 수 있습니다.</p><a href="/explore">영상 소재 탐색</a></div></main>').replace('</head>','<meta name="robots" content="noindex"></head>'))
 fs.writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(url=>'<url><loc>'+url+'</loc></url>').join('')+'</urlset>')
 fs.writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n')
 if(process.argv.includes('--publish-html'))fs.copyFileSync('dist/index.html','index.html')
 console.log(urls.length,'static pages')
}

module.exports.og=og
