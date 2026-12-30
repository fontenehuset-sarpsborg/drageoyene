import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,mkdirSync,readFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import path from 'node:path'
import {clean,view,dragonFor,example,stations,teams,order,front,since} from '../docs/development-center/office/status.mjs'
import {recent,fetchAgents} from '../docs/development-center/office/page.mjs'
import {report} from '../studio/development-center/agent-status.mjs'

const now=Date.parse('2026-12-25T20:00:00Z'),ago=m=>new Date(now-m*60000).toISOString()
const one=(id,extra={})=>({id,who:'claude',task:'Bygge noe',station:'code',updated:ago(1),...extra})

test('a report from the shared folder is checked before it is shown',()=>{
  for(const bad of [null,1,{},one('x y'),one('ok',{who:'eve'}),one('ok',{task:''}),one('ok',{updated:'nå'})])assert.equal(clean(bad),null)
  const r=clean(one('ok',{station:'moon',state:'flying',task:'Hent https://a.data.tripo3d.com/x.fbx?Signature=hemmelig nå',log:[{at:ago(2),text:'se http://x.no/k=1'},{},null]}))
  assert.equal(r.station,'plan');assert.equal(r.state,'working');assert.equal(r.task,'Hent (adresse) nå');assert.deepEqual(r.log.map(l=>l.text),['se (adresse)'])
})
test('a quiet agent is never shown as working',()=>{
  const {room,history}=view([one('fresh'),one('quiet',{updated:ago(45)}),one('gone',{updated:ago(500)}),one('just',{state:'done',updated:ago(5)}),one('old',{state:'done',updated:ago(90)}),one('ancient',{updated:ago(3000)})],now)
  assert.deepEqual(room.map(r=>[r.id,r.shown,r.at]),[['fresh','working','code'],['just','done','rest'],['quiet','silent','rest']])
  assert.deepEqual(history.map(r=>[r.id,r.shown]),[['old','done'],['gone','silent']])
})
test('dragons tell Claude from ChatGPT and are not shared',()=>{
  const taken=[]
  for(const a of example(now)){const d=dragonFor(a,taken);assert.ok(!taken.includes(d));taken.push(d)}
  assert.equal(dragonFor(one('same')),dragonFor(one('same')))
  assert.ok(example(now).every(a=>clean(a)&&stations.some(s=>s.id===a.station)))
})
test('only the last days are read, and no folder means no agents',async()=>{
  assert.ok(recent('20261225-a.json',now));assert.ok(!recent('20261201-a.json',now));assert.ok(!recent('README.md',now))
  assert.deepEqual(await fetchAgents({call:async()=>{throw Object.assign(Error('nei'),{status:404})}}),[])
})
test('a busy day never hides an agent because of its name, and unchanged files are read once',async()=>{
  // 29 December: 138 recent files, and only the 60 last in the alphabet were read.
  const day=new Date().toISOString().slice(0,10).replaceAll('-',''),files=[],reads=[]
  const put=(id,state,m)=>{const sha='sha-'+id;files.push({type:'file',name:day+'-'+id+'.json',sha,text:JSON.stringify(one(id,{state,updated:ago(m)}))})}
  put('a1j2-lead','working',3);put('a1j2-review','working',2);put('design','waiting',9)
  for(let i=0;i<140;i++)put('z'+i,'done',60+i)
  const hub={call:async()=>files,blob:async sha=>{reads.push(sha);return new Blob([files.find(f=>f.sha===sha).text])}}
  const {room}=view(await fetchAgents(hub),now)
  assert.deepEqual(room.map(a=>a.id).sort(),['a1j2-lead','a1j2-review','design'])
  assert.equal(reads.length,143)
  await fetchAgents(hub);assert.equal(reads.length,143)
})
test('helpers on one job become one line, and what waits comes first',()=>{
  const {room}=view([one('a1j2-lid',{updated:ago(1)}),one('a1j2-lead',{updated:ago(4)}),one('a1j2-review',{updated:ago(2)}),one('sprite-adult',{state:'waiting',updated:ago(8)}),one('alone')],now)
  const rows=teams(room).sort((a,b)=>order[a.shown]-order[b.shown])
  assert.deepEqual(rows.map(a=>[a.id,a.helpers]).sort(),[['a1j2-lead',2],['alone',0],['sprite-adult',0]])
  assert.equal(rows[0].id,'sprite-adult')
  // Whoever waits or has stopped is never folded away, and numbers are not roles.
  const seen=teams(view([one('b2-lead'),one('b2-form'),one('b2-test',{state:'waiting'}),one('b2-save',{state:'failed'}),one('job-1'),one('job-2')],now).room)
  assert.deepEqual(seen.map(a=>[a.id,a.helpers]).sort(),[['b2-lead',1],['b2-save',0],['b2-test',0],['job-1',0],['job-2',0]])
})
test('a question that was asked last night is still there in the morning',()=>{
  const {room}=view([one('night',{state:'waiting',updated:ago(500)}),one('days',{state:'waiting',updated:ago(2900)}),one('gone',{updated:ago(500)})],now)
  assert.deepEqual(room.map(a=>[a.id,a.shown]),[['night','waiting'],['days','waiting']])
  assert.equal(since(ago(500),now),'8 t 20 min');assert.equal(since(ago(2900),now),'2 d 0 t')
})
test('the front page never drops anyone who waits without saying so',()=>{
  const list=(...x)=>teams(view(x,now).room),bad=i=>one('fail'+i,{state:'failed',updated:ago(i)}),wait=(i,m=60)=>one('wait'+i,{state:'waiting',updated:ago(m+i)})
  const ids=r=>r.top.map(a=>a.id)
  assert.deepEqual(ids(front(list(bad(1),bad(2),bad(3),wait(1),one('busy')))),['fail1','wait1','busy'])
  const many=front(list(wait(1),wait(2),wait(3),wait(4),wait(5),bad(1),bad(2),one('busy')))
  assert.deepEqual(ids(many),['fail1','wait1','wait2','wait3','busy']);assert.equal(many.waiting,2);assert.equal(many.failed,1);assert.equal(many.total,8)
  assert.deepEqual(ids(front(list(one('aa'),one('bb'),one('cc'),one('dd')))),['aa','bb','cc']);assert.deepEqual(ids(front([])),[])
  assert.deepEqual(ids(front(list(one('quiet',{updated:ago(45)}),one('busy')))),['busy','quiet'])
})
test('a dropped line is tried again, and only a damaged file is left out',async()=>{
  const day=new Date().toISOString().slice(0,10).replaceAll('-',''),text={ok1:JSON.stringify(one('ask',{state:'waiting'})),bad1:'{ødelagt'}
  let down=true
  const hub={call:async()=>Object.keys(text).map(sha=>({type:'file',name:day+'-'+sha+'.json',sha})),blob:async sha=>{if(down&&sha==='ok1')throw TypeError('Failed to fetch');return new Blob([text[sha]])}}
  await assert.rejects(fetchAgents(hub),/fetch/)
  down=false
  assert.deepEqual(view(await fetchAgents(hub),now).room.map(a=>a.id),['ask'])
})
test('the script keeps one file for a task and never stores an address',()=>{
  const dir=mkdtempSync(path.join(tmpdir(),'office-'));mkdirSync(path.join(dir,'workspace'))
  const a=report(dir,{id:'kontoret',who:'claude',task:'Lage kontoret',station:'code',step:'Tegner rommet'},new Date(now))
  const b=report(dir,{id:'kontoret',step:'Tester https://x.no/?key=1',station:'test'},new Date(now+60000))
  const c=report(dir,{id:'kontoret',state:'done'},new Date(now+120000))
  assert.equal(a.file,b.file);assert.equal(b.file,c.file)
  const r=JSON.parse(readFileSync(path.join(dir,c.file),'utf8'))
  assert.equal(r.state,'done');assert.equal(r.started,a.record.started);assert.deepEqual(r.log.map(l=>l.text),['Tegner rommet','Tester (adresse)'])
  assert.throws(()=>report(dir,{id:'ny'}),/needed/);assert.throws(()=>report(dir,{id:'kontoret',station:'moon'}),/one of/)
  assert.throws(()=>report(tmpdir(),{id:'kontoret'}),/private folder/)
})
