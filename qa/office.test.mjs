import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,mkdirSync,readFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import path from 'node:path'
import {clean,view,dragonFor,example,stations} from '../docs/development-center/office/status.mjs'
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
