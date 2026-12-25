import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {snapshot,norwegianDate} from '../studio/development-center/build.mjs'
import * as Store from '../docs/development-center/store.mjs'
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
test('Parts and buildings cover the shipped rigs without empty or unnamed entries',()=>{
  for(const p of data.parts){assert.ok(p.triangles>0&&p.ids.length,p.name);assert.doesNotMatch(p.name,/Ny variant/,p.kind+'/'+p.ids[0]+' needs a name in records.json')}
  assert.equal(new Set(data.parts.map(p=>p.kind+p.name)).size,data.parts.length)
  for(const id of ids){
    const kinds=data.parts.filter(p=>p.ids.includes(id)).map(p=>p.kind)
    assert.ok(kinds.includes('tail'),id);assert.equal(new Set(kinds.filter(k=>k!=='body')).size,kinds.filter(k=>k!=='body').length,id)
    assert.equal(kinds.includes('shoulder'),book[id].tier>=3,id)
  }
  for(const b of data.buildings)assert.ok(b.triangles>0&&b.levels>=1,b.id)
  for(const e of data.effects)assert.equal(e.moves.length,5)
})
const dir=new URL('docs/development-center/',root)
const page=readdirSync(dir,{recursive:true}).map(String).filter(f=>/\.(mjs|html|css)$/.test(f)&&!/^build|fight\.mjs$/.test(f))
test('Everything opens inside the portal and the game save is left alone',()=>{
  assert.ok(page.length>20)
  for(const name of page){
    const code=readFileSync(new URL(name,dir),'utf8')
    assert.doesNotMatch(code,/vindfarerne|windfarers-|innerHTML|serviceWorker|WebSocket|XMLHttpRequest/,name)
    if(!/combat.index/.test(name))assert.doesNotMatch(code,/(src|href)(=|:)\s*["'`]https?:|url\(["']?https?:/,name)
    // Only sync, release reading and the owner's yes or no call GitHub. The page policy names it, to allow it.
    if(!['sync.mjs','release.mjs','changes.mjs','index.html'].includes(name))assert.doesNotMatch(code,/https:\/\/api/,name)
    if(!['studio.mjs','combat/lab.mjs','changes.mjs'].includes(name))assert.doesNotMatch(code,/localStorage/,name)
  }
  for(const path of data.notes)assert.ok(existsSync(new URL(path,root)),path)
})
test('The fight frame cannot open the player save or a service worker',()=>{
  const code=readFileSync(new URL('combat/fight.mjs',dir),'utf8')
  assert.doesNotMatch(code,/\blocalStorage\b|serviceWorker/)
  assert.match(code,/windfarers-arena-v1/)
})
test('Design tokens still occur in the game files they name',()=>{
  for(const t of data.design.groups.flatMap(g=>g.tokens)){
    const source=readFileSync(new URL(t.from,root),'utf8').toLowerCase()
    if(/^#/.test(t.value)){const h=t.value.slice(1).toLowerCase(),short=h.replace(/(.)\1(.)\2(.)\3/,'$1$2$3');assert.ok(source.includes('#'+h)||source.includes('#'+short)||t.id==='text',t.id+' '+t.value)}
    if(/ms$/.test(t.value)&&t.from.endsWith('feel.mjs'))assert.ok(source.includes(String(parseInt(t.value)/1000).replace(/^0/,'')),t.id)
  }
})
test('Files are sorted by what the page can do with them',()=>{
  assert.equal(Store.classify('Drage.GLB'),'model');assert.equal(Store.classify('skisse.jpeg'),'image');assert.equal(Store.classify('fil.blend'),'source')
  for(const n of ['a.exe','a.html','uten'])assert.equal(Store.classify(n),null)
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
