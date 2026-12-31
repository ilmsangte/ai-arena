// Compile only reviewed repository documents. No request-time rendering.
const fs=require('node:fs')
const {marked}=require('marked')
const {parseHTML}=require('linkedom')
const root='https://github.com/ilmsangte/ai-arena/blob/main/'
const dir='dist/verification'
function article(file){
 const md=fs.readFileSync(file,'utf8').split('## 로컬 실행')[0]
 const {document:d}=parseHTML('<html><body>'+marked.parse(md)+'</body></html>')
 for(const a of d.querySelectorAll('a[href]')){
 const u=new URL(a.href,root+file)
 if(!u.href.startsWith(root))continue
 const path=u.href.slice(root.length)
 if(!fs.existsSync(path))throw Error('Missing evidence: '+path)
 if(path.endsWith('.jpg')){
 fs.mkdirSync(dir+'/images',{recursive:true})
 const name=path.split('/').pop()
 fs.copyFileSync(path,dir+'/images/'+name)
 a.href='/verification/images/'+name
 }else a.href=u.href
 }
 for(const img of d.querySelectorAll('img')){
 const src=img.getAttribute('src')
 if(!/^docs\/(live\/)?[\w-]+\.jpg$/.test(src))throw Error(src)
 fs.mkdirSync(dir+'/images',{recursive:true})
 const name=src.split('/').pop()
 fs.copyFileSync(src,dir+'/images/'+name)
 img.setAttribute('src','/verification/images/'+name)
 img.setAttribute('loading','lazy')
 }
 for(const h of d.querySelectorAll('h1'))h.outerHTML='<h2>'+h.textContent+'</h2>'
 return d.body.innerHTML
}
function emit(path,title,body){
 const dest=dir+path
 const url='https://ai-arena-genrank.vercel.app/verification'+path
 const id=path?'verification-errors':'verification'
 const description=path?'빈 결과부터 일괄 제작 실패까지 11개 상황의 실제 안내와 복구 방법을 확인하세요.':'가족 보드게임 질문으로 만든 쇼츠 5편과 계산 근거, 제작 화면, 오류 대응을 확인하세요.'
 require('./seo.cjs').og(id,title,path?'11개 상황과 복구 동작':'질문 하나로 만든 영상 5편')
 fs.mkdirSync(dest,{recursive:true})
 fs.writeFileSync(dest+'/index.html',`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <link rel="canonical" href="${url}"><meta name="description" content="${description}">
 <meta property="og:image" content="https://ai-arena-genrank.vercel.app/og/${id}.jpg">
 <meta property="og:title" content="${title} | AI Arena"><meta property="og:url" content="${url}"><meta property="og:description" content="${description}">
 <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23C64B28'/%3E%3Cpath d='M5 26L16 5L27 26H21L16 16L11 26Z' fill='white'/%3E%3C/svg%3E"><title>${title} | AI Arena</title><link rel="stylesheet" href="/style.css">
 <style>main{max-width:1100px;margin:auto;padding:30px 5% 90px;line-height:1.7;overflow-wrap:anywhere}main a{color:#99381d;text-decoration:underline}h2{margin:40px 0 12px}h3{margin-top:24px}table{display:block;overflow:auto;background:white;border-radius:12px}td,th{min-width:135px;padding:12px;border-bottom:1px solid #E2DBD0;text-align:left;vertical-align:top}th{background:#F3D9C8}main .busy{position:static;transform:none;width:auto}main .alert{width:100%}main img{width:100%;border-radius:12px}figure{margin:14px 0;width:min(45%,300px);display:inline-block;vertical-align:top}</style><link rel="stylesheet" href="/cut.css"></head><body class="proofDesk">
 <main><a href="/" style="font:bold italic 22px Arial;color:#C64B28">AI Arena 홈</a> · <a href="/verification">서비스 검증</a> · <a href="/verification/errors">오류 재현</a> · <a href="${root}EVALUATION.md">GitHub 근거</a>
 <h1>${title}</h1>${body}</main></body></html>`)
}
module.exports=()=>{
 for(const file of ['promo-v2.mp4','sectors.mp4'])fs.copyFileSync('media/'+file,'dist/media/'+file)
 fs.cpSync('media/proof','dist/media/proof',{recursive:true})
 const docs=['WIKI','VIDEO-RESULTS','DATA-FINDINGS','USER-WORKFLOW','MOBILE-VERIFICATION','ERROR-HANDLING','SEO-VERIFICATION']
 const content=docs.map(id=>'<section id="'+id+'">'+article('docs/'+id+'.md')+'</section>')
 emit('','쇼츠 제작 과정과 검증 자료',article('README.md')+docs.map(id=>'<a href="#'+id+'">'+({'WIKI':'위키 조회수 vs AI','VIDEO-RESULTS':'MP4 5편','DATA-FINDINGS':'계산표','USER-WORKFLOW':'재방문','MOBILE-VERIFICATION':'모바일','ERROR-HANDLING':'오류','SEO-VERIFICATION':'초기 HTML'})[id]+'</a>').join(' · ')+content.join('')+
 '<figure><img alt="모바일 편집" loading="lazy" src="/verification/images/studio390.jpg"></figure> <figure><img alt="게시 준비" loading="lazy" src="/verification/images/complete.jpg"></figure>'+article('EVALUATION.md'))
 const samples=Object.entries(require('./docs/states.json')).map(([id,html])=>{
 if(/<script| on\w+=|javascript:|<iframe/i.test(html))throw Error(id)
 return '<h3>'+({wiki:'위키 조회수 누락',429:'HTTP 429',503:'HTTP 503',slow:'응답 지연',offline:'오프라인',category:'빈 카테고리',empty:'제작 불가',search:'검색 결과 없음',refresh:'갱신 실패',render:'영상 생성 실패'})[id]?.toString()+'</h3>'+html.replace('<button ','<button disabled ')
 })
 emit('/errors','오류 안내와 복구 검증','<p>테스트로 재현한 상태입니다. 실제 장애가 아닙니다. 서비스가 출력한 HTML을 보존했습니다. 여기서는 다시 시도 버튼이 비활성화되며 API를 호출하지 않습니다. 복구 절차와 일괄 제작 결과는 아래 표에 있습니다.</p>'+samples.join('')+content[docs.indexOf('ERROR-HANDLING')])
}
