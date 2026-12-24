import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {snapshot,norwegianDate} from '../studio/development-center/build.mjs'
import * as Queue from '../docs/development-center/queue.mjs'
import {book,ids} from '../docs/species.mjs'
import {newNest,guide,hatch} from '../docs/pairings.mjs'

const root=new URL('../',import.meta.url)
const data=await snapshot()

test('The snapshot agrees with the species book and reachable nursery forms',()=>{
  let nest=newNest(),hatched=0
  for(let s=guide(nest);s;s=guide(nest)){nest=hatch(nest,...s.parents);hatched++}
  assert.equal(data.forms.total,ids.length+2*hatched)
  assert.deepEqual(data.species.map(s=>s.id),[...ids])
  for(const s of data.species){assert.equal(s.name,book[s.id].name);assert.equal(s.ages.length,book[s.id].parents.length?3:1)}
  assert.equal(data.families.reduce((n,f)=>n+f.species,0),ids.length)
  for(const f of data.families)assert.ok(f.rule,f.name+' needs its art rule')
})
test('Every linked file and source exists, and every model file is listed',()=>{
  for(const path of [...data.models.map(m=>m.path),...data.sources.map(s=>s.path)])assert.ok(existsSync(new URL(path,root)),path)
  for(const s of data.species)for(const f of s.files)assert.ok(data.models.some(m=>m.path===f))
})
test('Records carry evidence, reject invented numbers and stay free of secrets',()=>{
  for(const m of data.milestones)assert.ok(m.status==='planned'||m.evidence,m.name)
  for(const l of data.ledgers)assert.ok((l.used===null&&l.remaining===null)||l.updated,l.name+' has an undated number')
  const records=readFileSync(new URL('studio/development-center/records.json',root),'utf8')
  assert.doesNotMatch(records,/sk-[\w-]{12}|gh[pousr]_\w{12}|eyJ[\w-]{16}|password|[\w.]+@[\w-]+\.\w/i)
  assert.equal(norwegianDate('Gjennomgang 20. desember 2026.'),'2026-12-20')
})
test('The published page makes no external requests and leaves the game save alone',()=>{
  const dir=new URL('docs/development-center/',root)
  for(const name of readdirSync(dir).filter(f=>/\.(mjs|html|css)$/.test(f))){
    const code=readFileSync(new URL(name,dir),'utf8')
    assert.doesNotMatch(code,/localStorage|indexedDB|serviceWorker|innerHTML|WebSocket|XMLHttpRequest/,name)
    assert.doesNotMatch(code,/(src|href)="https?:|url\(["']?https?:|fetch\((?!'data\.json')/,name)
  }
})
test('The mock queue pauses, resumes, cancels and retries without mutating history',()=>{
  const first=Queue.fresh(),running=Queue.step(first)
  assert.equal(running.jobs[0].state,'running');assert.equal(first.jobs[0].state,'queued')
  const paused=Queue.act(running,1,'pause')
  const other=Queue.step(paused)
  assert.equal(other.jobs[0].progress,25);assert.equal(other.jobs[1].state,'running')
  assert.equal(Queue.act(paused,1,'resume').jobs[0].state,'queued')
  const cancelled=Queue.act(paused,1,'cancel')
  assert.equal(cancelled.jobs[0].state,'cancelled')
  assert.equal(Queue.act(cancelled,1,'resume'),cancelled)
  assert.equal(Queue.act(cancelled,1,'retry').jobs[0].progress,0)
  let q=first;for(let i=0;i<12;i++)q=Queue.step(q)
  assert.ok(q.jobs.every(j=>j.state==='done'));assert.equal(Queue.step(q),q)
  for(let i=0;i<20;i++)q=Queue.add(q)
  assert.equal(q.jobs.length,12)
  assert.deepEqual(Queue.restore(JSON.stringify(q)),q)
  assert.deepEqual(Queue.restore('{"jobs":3}'),Queue.fresh());assert.deepEqual(Queue.restore(null),Queue.fresh())
})
