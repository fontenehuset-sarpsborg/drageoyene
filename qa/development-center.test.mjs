import './element-balance.test.mjs'
import './element-identities.test.mjs'
import './type-shortlist.test.mjs'
import '../studio/development-center/smart-sync.test.mjs'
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
const page=readdirSync(dir,{recursive:true}).map(f=>String(f).replaceAll('\\','/')).filter(f=>/\.(mjs|html|css)$/.test(f)&&!/^build|fight\.mjs$/.test(f))
test('Only GitHub device approval opens outside Studio and the game save is left alone',()=>{
  assert.ok(page.length>20)
  for(const name of page){
    const code=readFileSync(new URL(name,dir),'utf8')
    assert.doesNotMatch(code,/vindfarerne|windfarers-|innerHTML|WebSocket|XMLHttpRequest/,name)
    if(name!=='live.mjs')assert.doesNotMatch(code,/serviceWorker/,name)
    else assert.match(code,/scope:new URL\('\.\/',import\.meta\.url\)\.pathname/,name)
    const consent="href:'https://github.com/login/device',target:'_blank',rel:'noopener noreferrer',referrerpolicy:'no-referrer'"
    if(name==='device-panel.mjs')assert.ok(code.includes(consent))
    const internal=name==='device-panel.mjs'?code.replace(consent,''):code
    if(!/combat.index/.test(name))assert.doesNotMatch(internal,/(src|href)(=|:)\s*["'`]https?:|url\(["']?https?:/,name)
    // Only sync, log and the exact read-only public datafeed call GitHub.
    if(name==='capabilities.mjs'){
      const feed='https://api.github.com/repos/fontenehuset-sarpsborg/drageoyene/contents/production/knowledge/capabilities.json?ref=capabilities-feed'
      assert.ok(code.includes(feed));assert.doesNotMatch(code.replace(feed,''),/https:\/\/api/,name)
      assert.match(code,/fetch\(feedURL,\{cache:'no-store',credentials:'omit'/)
    }else if(!['sync.mjs','log.mjs','index.html'].includes(name))assert.doesNotMatch(code,/https:\/\/api/,name)
    if(!['studio.mjs','combat/lab.mjs'].includes(name))assert.doesNotMatch(code,/localStorage/,name)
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

// Dev Studio identity, live updates and owner gate.
import {foreground,safePage,appName} from '../docs/development-center/live.mjs'
import {reuseGate,reviewStatus} from '../docs/development-center/production/registry.mjs'
const file=p=>readFileSync(new URL('../docs/development-center/'+p,import.meta.url))
test('installed app has a stable identity independent of the prototype and route',()=>{
  const m=JSON.parse(file('manifest.webmanifest')),html=file('index.html').toString()
  assert.equal(m.name,appName);assert.equal(m.short_name,'Dev Studio');assert.equal(m.scope,'./');assert.equal(m.id,'./')
  assert.equal(m.display,'standalone');assert.match(html,/<title>Dragon Isles Dev Studio<\/title>/)
  assert.match(html,/apple-touch-icon.*studio-180.png/);assert.match(html,/rel="manifest"/)
  for(const {src,sizes} of [...m.icons,{src:'icons/studio-180.png',sizes:'180x180'}]){
    const png=file(src),n=Number(sizes.split('x')[0]);assert.equal(png.readUInt32BE(16),n);assert.equal(png.readUInt32BE(20),n)
  }
  const marker=JSON.parse(file('release.json')).release;assert.match(marker,/^[a-f0-9]{16}$/);assert.ok(html.includes('content="'+marker+'"'))
  assert.equal(safePage('oversikt'),true);assert.equal(safePage('playground'),false);assert.equal(safePage('pipeline'),false)
})
test('foreground polling skips background, offline, repeated and concurrent requests',async()=>{
  let clock=0,called=0,timer,end;const doc=Object.assign(new EventTarget(),{visibilityState:'visible'}),win=Object.assign(new EventTarget(),{setInterval(f){timer=f;return 1},clearInterval(){timer=null}}),net={onLine:true}
  const live=foreground(async()=>{called++;if(called===1)await new Promise(ok=>end=ok)},{doc,win,net,now:()=>clock,interval:45000})
  const first=live.tick();clock=50000;await live.tick();assert.equal(called,1);end();await first
  doc.visibilityState='hidden';await live.tick();assert.equal(called,1)
  doc.visibilityState='visible';net.onLine=false;await live.tick();assert.equal(called,1)
  net.onLine=true;await live.tick();assert.equal(called,2);clock+=10;await live.tick();assert.equal(called,2)
  live.stop();assert.equal(timer,null);clock+=50000;await live.tick();assert.equal(called,2)
})
test('an AI approval does not clear the owner gate, and the approval is version specific',()=>{
  const m={id:'classic-adult-base',version:5,file:{sha256:'a'.repeat(64)}},d=new Map([['classic-adult-base@5',{source:'ai',status:'approved'}]])
  assert.equal(reuseGate(m,d),false);assert.equal(reviewStatus(m,d),'ownerwait')
  d.set('classic-adult-base@5',{source:'owner',status:'approved'});assert.equal(reuseGate(m,d),false)
  d.set('classic-adult-base@5',{source:'owner',status:'approved',scope:'reuse',sha256:m.file.sha256});assert.equal(reuseGate(m,d),true)
  assert.equal(reuseGate({...m,version:6},d),false)
  d.set('classic-adult-base@5',{source:'owner',status:'changes'});assert.equal(reuseGate(m,d),false)
})

test('external capabilities feed validates input and binds each private decision to its exact recommendation',async()=>{
  const {readFeed,findingIdentity,decisionRecord,joinSources}=await import('../docs/development-center/capabilities.mjs')
  const raw=JSON.parse(readFileSync(new URL('../production/knowledge/capabilities.json',import.meta.url),'utf8'))
  const feed=readFeed(raw)
  assert.equal(feed.findings.length,3)
  const f=feed.findings[0],key=await findingIdentity(f)
  assert.match(key.id,/^capability-[0-9a-f]{48}$/)
  assert.notEqual(key.id,(await findingIdentity({...f,proposal:f.proposal+' Endret.'})).id)
  const d=decisionRecord(f,key,'trial-approved')
  assert.equal(d.scope,'external-capability');assert.equal(d.state,'trial-approved')
  assert.equal(d.context,'external-capabilities/'+f.id);assert.equal(d.version,key.version)
  assert.throws(()=>decisionRecord(f,key,'installed'))
  const {openWorkspace,memoryDriver,recordPath}=await import('../docs/development-center/workspace.mjs')
  const ws=await openWorkspace(memoryDriver()),saved=await ws.save('decision',d)
  assert.equal(recordPath(saved),'workspace/decision/'+key.id+'.json')
  assert.equal(ws.get(key.id).state,'trial-approved')
  assert.equal(ws.all('approval').length,0)
  const sources=JSON.parse(readFileSync(new URL('../production/knowledge/sources.json',import.meta.url),'utf8')).sources
  const all=joinSources(sources,feed)
  assert.ok(all.length>=sources.length)
  assert.match(all.find(s=>s.name==='Blender / bpy').usage.lastUsed,/^2026-/)
  assert.equal(all.find(s=>s.name==='Meshy 3D').usage,undefined)
  assert.deepEqual(all.find(s=>s.name==='Three.js').mark,['actual','Brukes · overvåker versjon'])
  assert.throws(()=>readFeed({...raw,findings:[f,f]}))
  assert.throws(()=>readFeed({...raw,findings:[{...f,source:'javascript:alert(1)'}]}))
  assert.throws(()=>readFeed({...raw,lastChecked:'2099-01-01T12:00:00Z'}))
  assert.throws(()=>readFeed({...raw,usage:[{url:f.source,lastUsed:'2026-02-31',evidence:'No'}]}))
})
