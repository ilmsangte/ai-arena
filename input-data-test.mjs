import assert from 'node:assert/strict'
import {analyze,table,mapped} from './input-data.js'
const data=table('A,1,"빵, 과자",3.3\r\nA,2,배,2\r\nB,1,배,1\r\nB,2,"빵, 과자",0.5')
const keys=['group','rank','name','value']
const groups=mapped(data,keys,'compare')
const base={question:'가상 예시',groups,type:'compare',source:'',date:'',unit:'',manual:'배\n빵, 과자',weights:'',method:'weighted'}
const result=opts=>analyze({...base,...opts}).stories[0].scenes.at(-1).rows
assert.deepEqual(result({}),[['1위 · 빵, 과자','3점'],['1위 · 배','3점']])
assert.deepEqual(result({method:'sum'}),[['1위 · 빵, 과자','3.8점'],['2위 · 배','3점']])
assert.deepEqual(result({method:'manual'}),[['1위','배'],['2위','빵, 과자']])
assert.deepEqual(result({method:'first'}).map(x=>x[1]),['1회','1회'])
assert.deepEqual(result({method:'count'}).map(x=>x[1]),['2회','2회'])
assert.equal(analyze(base).stories.some(x=>x.kind==='flip'),false)
assert.throws(()=>result({method:'manual',manual:'없는 항목'}))
assert.throws(()=>mapped([['A','1','가','2'],['B','3','나','4']],keys,'compare'))
assert.throws(()=>table('a,b\nc'))
assert.throws(()=>table('a,"b'))
assert.throws(()=>mapped([['가','-2']],['name','value'],'vote'))
assert.throws(()=>mapped([['가','5'],['가','6']],['name','value'],'score'))
assert.equal(table('가\t나\n다\t라')[1][1],'라')
const full=Array.from({length:8},(_,i)=>({name:'그룹'+i,rows:Array.from({length:12},(_,j)=>({name:i+'-'+j,value:''}))}))
const max=analyze({...base,groups:full})
assert(max.stories.every(s=>s.scenes.every(x=>x.rows.length<=6)))
assert.equal(max.stories[0].scenes.reduce((total,x)=>total+x.rows.length,0),192)
assert.throws(()=>analyze({...base,groups:[...full,{name:'9',rows:[]}]}))
console.log('input, aggregation, ties, CSV, validation, 8 x 12 pagination OK')
