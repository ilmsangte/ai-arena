const {parseHTML}=require('linkedom'),assert=require('node:assert/strict'),fs=require('fs')
const site=process.env.TEST_URL||'http://127.0.0.1:4174/'
async function get(path){
 const r=await fetch(new URL(path,site))
 assert.equal(r.status,200,path)
 return r
}
;(async()=>{
 const paths=new Set()
 for(const path of ['/verification','/verification/errors']){
 const html=await(await get(path)).text()
 const {document:d}=parseHTML(html)
 assert(!d.querySelector('script'))
 assert(!/file:\/\/|[A-Z]:\\|localhost|127\.0\.0\.1/.test(html))
 assert(d.body.textContent.includes('요청 한도'))
 if(path==='/verification'){
 assert.equal(d.querySelectorAll('h3').length,24)
 assert(d.body.textContent.includes('GET /api/v2/runs'))
 }else assert(d.querySelector('button:disabled'))
 for(const el of d.querySelectorAll('a,img')){
 const u=new URL(el.href||el.src,site)
 if(/^\/(media\/proof|verification\/images)\//.test(u.pathname))paths.add(u.pathname)
 }
 }
 assert.equal([...paths].filter(x=>x.endsWith('.mp4')).length,5)
 paths.add('/media/promo-v2.mp4')
 paths.add('/media/sectors.mp4')
 for(const path of paths){
 const bytes=Buffer.from(await(await get(path)).arrayBuffer())
 assert(bytes.equals(fs.readFileSync('dist'+path)),path)
 }
 console.log(paths.size,'matching images and MP4 files')
 for(const line of fs.readFileSync('docs/SEO-VERIFICATION.md','utf8').split('\n').filter(x=>x.startsWith('| https://'))){
 const [url,status,title,description,img]=line.slice(2).split(' | ')
 const {document:d}=parseHTML(await(await get(new URL(url).pathname)).text())
 assert.equal(d.title,title.replace('&#124;','|'))
 assert.equal(d.querySelector('meta[name=description]').content,description)
 assert.equal(d.querySelector('meta[property="og:image"]').content,img)
 assert.equal(d.querySelector('link[rel=canonical]').href,url)
 assert((await get(new URL(img).pathname)).headers.get('content-type').includes('image/jpeg'))
 }
 console.log('metadata samples OK')
})()
