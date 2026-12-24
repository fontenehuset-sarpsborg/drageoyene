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
const page=readdirSync(dir).filter(f=>/\.(mjs|html|css)$/.test(f))
test('Everything opens inside the portal and the game save is left alone',()=>{
  for(const name of page){
    const code=readFileSync(new URL(name,dir),'utf8')
    assert.doesNotMatch(code,/vindfarerne|innerHTML|serviceWorker|WebSocket|XMLHttpRequest/,name)
    assert.doesNotMatch(code,/(src|href)(=|:)\s*["'`]https?:|url\(["']?https?:/,name)
    if(name!=='store.mjs')assert.doesNotMatch(code,/https:\/\/|indexedDB/,name)
    if(!['references.mjs'].includes(name))assert.doesNotMatch(code,/localStorage/,name)
  }
  for(const path of data.notes)assert.ok(existsSync(new URL(path,root)),path)
})
test('References accept only sensible files and get portable names',()=>{
  assert.equal(Store.classify('Drage.GLB'),'model');assert.equal(Store.classify('skisse.jpeg'),'image');assert.equal(Store.classify('fil.blend'),'source')
  for(const n of ['a.exe','a.html','uten'])assert.equal(Store.classify(n),null)
  assert.match(Store.check({name:'a.glb',size:0}),/tom/);assert.match(Store.check({name:'a.glb',size:Store.limit+1}),/40 MB/);assert.equal(Store.check({name:'a.glb',size:9}),null)
  assert.equal(Store.safeName('Blå Drage (ny) Ø.GLB'),'bla-drage-ny-o.glb');assert.equal(Store.safeName('../../x.png'),'x.png')
})
test('Sharing refuses a public repository before any file is sent',async()=>{
  const calls=[]
  const server=isPrivate=>async(url,o={})=>{
    calls.push([o.method||'GET',url]);assert.equal(o.headers.Authorization,'Bearer key')
    return new Response(JSON.stringify(o.method==='PUT'?{}:{private:isPrivate,permissions:{push:true},default_branch:'main'}),{status:200})
  }
  globalThis.FileReader??=class{readAsDataURL(b){b.arrayBuffer().then(x=>{this.result='data:;base64,'+Buffer.from(x).toString('base64');this.onload()})}}
  const item={id:'abcdef12',name:'Vinge',file:'Vinge.png',kind:'image',about:'Drager',note:'Formen',added:'2026-12-24T12:00:00Z',blob:new Blob(['x'])}
  await assert.rejects(Store.shared('o/r','key',server(false)).upload(item),/offentlig/)
  assert.ok(calls.every(([m])=>m==='GET'))
  const done=await Store.shared('o/r','key',server(true)).upload(item)
  const puts=calls.filter(([m])=>m==='PUT').map(([,u])=>u)
  assert.equal(puts.length,2);assert.match(puts[0],/references\/2026-12-24-vinge-abcdef\/vinge\.png$/);assert.match(puts[1],/info\.json$/)
  assert.equal(done.shared,true)
  assert.throws(()=>Store.shared('../x','key'),/eier/)
  await assert.rejects(Store.shared('o/r','key',async()=>new Response('{}',{status:401})).list(),/Nøkkelen/)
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
