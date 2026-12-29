import test from 'node:test'
import assert from 'node:assert/strict'
import {openWorkspace,memoryDriver,digest} from '../../docs/development-center/workspace.mjs'
import {planDownloads,changes,cacheModels,modelSnapshot,readSetting,writeSetting} from '../../docs/development-center/smart-sync.mjs'

const model=async(id,version,content=id+version)=>{const blob=new Blob([content]);return {m:{id,version,label:id,file:{sha256:await digest(blob),bytes:blob.size}},blob}}
const cat=(current,all=current,focus=current[0])=>({current,all,focus})
test('smart prioritises focus, then its preceding revision, deduplicates and bounds bytes',async()=>{
  const [a,b,c]=await Promise.all([model('classic',2),model('classic',1),model('titan',1)])
  const catalogue=cat([c.m,a.m],[a.m,b.m,c.m],a.m)
  assert.deepEqual(planDownloads(catalogue,'smart').map(x=>x.version),[2,1,1])
  assert.deepEqual(planDownloads(catalogue,'minimal'),[])
  assert.deepEqual(planDownloads(catalogue,'full').map(x=>x.id),['classic','titan'])
  assert.deepEqual(planDownloads(catalogue,'smart',{limitBytes:a.blob.size}).map(x=>x.file.sha256),[a.m.file.sha256])
})
test('replacement is stable ID and exact bytes, not title or approval',async()=>{
  const a=await model('classic',1),b=await model('classic',2),c=await model('titan',1)
  const old=modelSnapshot(cat([a.m,c.m]))
  const delta=changes(old,modelSnapshot(cat([b.m])))
  assert.deepEqual(delta.replaced.map(x=>[x.id,x.from,x.to]),[['classic',1,2]])
  assert.deepEqual(delta.removed.map(x=>x.id),['titan'])
  assert.equal(changes(null,modelSnapshot(cat([b.m]))).added.length,0)
  const bad=await model('classic',1,'different')
  assert.equal(changes(old,modelSnapshot(cat([bad.m,c.m]))).replaced.length,1)
})
test('cache only verified file bytes, not records or approvals; restart skips old bytes',async()=>{
  const a=await model('classic',1),b=await model('classic',2)
  const ws=await openWorkspace(memoryDriver()),seen=[]
  const load=async m=>{seen.push(m.version);return m.version===1?a.blob:b.blob}
  await cacheModels(ws,[a.m],load)
  await cacheModels(ws,[b.m,a.m],load)
  assert.deepEqual(seen,[1,2])
  assert.equal(await (await ws.file(a.m.file.sha256)).text(),await a.blob.text())
  assert.equal(ws.rows().length,0)
  assert.equal(ws.all('approval').length,0)
})
test('failure preserves previous version, corrupt input never enters cache',async()=>{
  const a=await model('classic',1),b=await model('classic',2)
  const ws=await openWorkspace(memoryDriver())
  await cacheModels(ws,[a.m],async()=>a.blob)
  const result=await cacheModels(ws,[b.m],async()=>new Blob(['wrong']))
  assert.equal(result.failed,1)
  assert.equal(await ws.hasFile(b.m.file.sha256),false)
  assert.equal(await ws.hasFile(a.m.file.sha256),true)
})
test('limited budget, connection cancellation, and offline mode do not write or claim success',async()=>{
  const a=await model('classic',1),ws=await openWorkspace(memoryDriver())
  const result=await cacheModels(ws,[a.m],()=>assert.fail(),{available:0})
  assert.equal(result.deferred,1)
  let current=true
  const stopped=await cacheModels(ws,[a.m],async()=>{current=false;return a.blob},{current:()=>current})
  assert.equal(stopped.cancelled,true)
  assert.equal(await ws.hasFile(a.m.file.sha256),false)
  const storage={getItem(){throw Error()},setItem(){throw Error()}}
  assert.equal(readSetting(storage),'smart')
  assert.doesNotThrow(()=>writeSetting('minimal',storage))
})

import {mirrorModels} from './smart-sync-worker.mjs'
import {mkdtemp,mkdir,writeFile,readFile,rm,readdir} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
test('desktop bridge validates bytes, copies once, never overwrites or moves a source',async()=>{
  const root=await mkdtemp(join(tmpdir(),'dragon-sync-'))
  try{
    const source=join(root,'source'),cache=join(root,'cache')
    await mkdir(source);await mkdir(cache)
    const a=await model('classic',1),b=await model('classic',2),c=await model('titan',1),name=m=>m.file.sha256+'.glb'
    await writeFile(join(source,name(a.m)),Buffer.from(await a.blob.arrayBuffer()))
    await writeFile(join(source,name(b.m)),'invalid')
    await writeFile(join(cache,name(c.m)),'never replace')
    const first=await mirrorModels([a.m,b.m,c.m],source,cache)
    assert.deepEqual(first,{ready:1,copied:1,missing:0,invalid:1,conflicts:1})
    assert.equal((await mirrorModels([a.m],source,cache)).copied,0)
    assert.equal(await readFile(join(source,name(a.m)),'utf8'),await a.blob.text())
    assert.equal(await readFile(join(cache,name(c.m)),'utf8'),'never replace')
    assert.equal((await readdir(cache)).some(n=>n.startsWith('.sync-')),false)
    await assert.rejects(mirrorModels([a.m],source,source),/separate/)
  }finally{await rm(root,{recursive:true,force:true})}
})

import {predecessor} from '../../docs/development-center/smart-sync.mjs'
test('two failed successive revisions keep the last available predecessor',async()=>{
  const a=await model('classic',1),b=await model('classic',2),c=await model('classic',3)
  const ws=await openWorkspace(memoryDriver());await ws.keepFile(a.m.file.sha256,a.blob)
  assert.equal(await predecessor(ws,{current:modelSnapshot(cat([b.m])),fallbacks:{classic:a.m.file.sha256}},c.m),a.m.file.sha256)
})
test('a missing-file storm counts attempts, not just successful bytes',async()=>{
  const list=await Promise.all(Array.from({length:25},(_,i)=>model('dragon-'+i,1)))
  const ws=await openWorkspace(memoryDriver());let calls=0
  const stats=await cacheModels(ws,list.map(x=>x.m),async()=>{calls++;throw Object.assign(Error('missing'),{status:404})},{maxAttempts:4})
  assert.equal(calls,4);assert.equal(stats.deferred,21)
})
test('same-size corrupt local bytes are repaired rather than considered ready',async()=>{
  const a=await model('classic',1),driver=memoryDriver(),ws=await openWorkspace(driver)
  await driver.update('files',a.m.file.sha256,()=>({hash:a.m.file.sha256,blob:new Blob([new Uint8Array(a.blob.size)]),at:Date.now()}))
  const stats=await cacheModels(ws,[a.m],async()=>a.blob)
  assert.equal(stats.downloaded,1)
  assert.equal(await digest(await ws.file(a.m.file.sha256)),a.m.file.sha256)
})
test('mode persists for the session even when the previous saved mode cannot be replaced',()=>{
  const storage={getItem(){return 'smart'},setItem(){throw Error('quota')}}
  writeSetting('minimal',storage)
  assert.equal(readSetting(storage),'minimal')
  const okay={value:'minimal',getItem(){return this.value},setItem(k,v){this.value=v}}
  writeSetting('smart',okay);assert.equal(readSetting(okay),'smart')
})
test('logout while reading local storage prevents a network request',async()=>{
  const a=await model('classic',1)
  let connected=true
  const ws={file:async()=>{connected=false;return null},keepFile:()=>assert.fail()}
  assert.equal((await cacheModels(ws,[a.m],()=>assert.fail(),{current:()=>connected})).cancelled,true)
})

import {rotated} from '../../docs/development-center/smart-sync.mjs'
test('full mode missing entries cannot starve the end of the library',async()=>{
  const list=(await Promise.all(Array.from({length:50},(_,i)=>model('dragon-'+i,1)))).map(x=>x.m)
  const ws=await openWorkspace(memoryDriver()),tried=new Set(),positions=new Map(list.map((m,i)=>[m.file.sha256,i]))
  let cursor=0
  for(let pass=0;pass<5;pass++)await cacheModels(ws,rotated(list,cursor),async m=>{
    tried.add(m.file.sha256);cursor=(positions.get(m.file.sha256)+1)%list.length
    throw Object.assign(Error('missing'),{status:404})
  },{maxAttempts:12})
  assert.equal(tried.size,50)
})

import {modelFromTree} from '../../docs/development-center/smart-sync.mjs'
test('a missing private model is deferred without a network request; available bytes use immutable Git blob SHA',async()=>{
  const a=await model('classic',1),sha='a'.repeat(40)
  await assert.rejects(modelFromTree({blob:()=>assert.fail('missing file requested')},{files:new Map()},a.m),{status:404})
  const files=new Map([['files/'+a.m.file.sha256+'.glb',sha]])
  const blob=await modelFromTree({blob:s=>{assert.equal(s,sha);return a.blob}},{files},a.m)
  assert.equal(await digest(blob),a.m.file.sha256)
})

import {readModel,reconcile} from '../../docs/development-center/smart-sync.mjs'
import {delivered,published,resolveStage} from '../../docs/development-center/pipeline/deliveries.mjs'
import {backup,restore,verifyBackup} from '../../docs/development-center/studio.mjs'

test('a new delivered trial outside the registry shares one verified request with direct opening',async()=>{
  const {m,blob}=await model('hydra-young-base',2)
  const item={arch:'hydra',stage:'young',kind:'trial',label:'Trial B',revision:2,file:m.file,
    clips:4,changed:'2026-12-29',change:'Rig'}
  const index=published([item]),c=delivered(cat([]),{index})
  assert.throws(()=>published([{...item,arch:'mech'}]))
  assert.throws(()=>published([{...item,kind:'branch'}]))
  const direct=resolveStage('hydra','young',c,index)
  assert.equal(c.current.length,1)
  assert.deepEqual(planDownloads(c,'minimal'),[])
  assert.deepEqual(planDownloads(c,'full'),[direct])
  let calls=0
  const driver=memoryDriver(),ws=await openWorkspace(driver),load=async()=>{calls++;await new Promise(r=>setTimeout(r,12));return blob}
  const [auto,opened]=await Promise.all([cacheModels(ws,planDownloads(c,'smart'),load,{sharedScope:ws}),readModel(ws,direct,load)])
  assert.equal(auto.ready,1);assert.equal(await digest(opened),m.file.sha256);assert.equal(calls,1)
  const offline=await openWorkspace(driver)
  assert.equal(await digest(await readModel(offline,direct,()=>assert.fail('offline'))),m.file.sha256)
  assert.equal((await reconcile([direct],x=>offline.file(x.file.sha256)))[0].state,'verified')
  assert.equal(offline.rows().length,0)
})
test('tampered bytes of identical length fail before the first write; offline work reopens in an empty profile',async()=>{
  const ws=await openWorkspace(memoryDriver()),other=await openWorkspace(memoryDriver())
  const blob=new Blob(['local-only']),hash=await ws.addFile(blob)
  await ws.save('ref',{title:'sample',file:{name:'photo.png',hash,bytes:blob.size,ext:'png'}})
  await ws.save('thought',{text:'offline note',context:'pipeline',state:'note'})
  const copy=await backup(ws),bad=new Blob([copy.slice(0,-1),'x'])
  await assert.rejects(restore(other,bad),/SHA-256/)
  assert.equal(other.rows().length,0);assert.equal(await other.hasFile(hash),false)
  assert.equal((await verifyBackup(copy)).missing,0)
  assert.equal((await restore(other,copy)).used,2)
  assert.equal(await digest(await other.file(hash)),hash)
  assert.equal(other.all('thought')[0].text,'offline note')
  assert.equal(other.pending(),2)
})
test('two local jobs can copy the same file without overwrite',async t=>{
  const {mkdtemp,writeFile,readFile,mkdir,rm}=await import('node:fs/promises')
  const {tmpdir}=await import('node:os'),{join}=await import('node:path')
  const {mirrorModels}=await import('./smart-sync-worker.mjs')
  const root=await mkdtemp(join(tmpdir(),'di-')),src=join(root,'source'),dst=join(root,'copy')
  t.after(()=>rm(root,{recursive:true,force:true}))
  await mkdir(src);await mkdir(dst)
  const {m,blob}=await model('drake',1),name=m.file.sha256+'.glb'
  await writeFile(join(src,name),await blob.text())
  const pair=await Promise.all([mirrorModels([m],src,dst),mirrorModels([m],src,dst)])
  assert.equal(pair.reduce((a,r)=>a+r.copied,0),1)
  assert.equal(await digest(new Blob([await readFile(join(dst,name))])),m.file.sha256)
})
test('a remote deletion with a local edit restores the conflict without applying or uploading deletion',async()=>{
  const ws=await openWorkspace(memoryDriver()),other=await openWorkspace(memoryDriver())
  const old=await ws.save('thought',{text:'keep this',context:'pipeline',state:'note'})
  await ws.receive({...old,deleted:true,updated:new Date(Date.now()+100).toISOString()},'abc','other')
  const data=await backup(ws)
  await restore(other,data)
  assert.equal(other.conflicts()[0].lost.text,old.text)
  assert.equal(other.pending('other'),0)
  await other.receive(old,'sha','other')
  assert.equal(other.get(old.id).text,old.text)
  assert.equal(other.pending('other'),0)
  const live=await openWorkspace(memoryDriver())
  await live.save('thought',{...old,text:'new text'})
  await restore(live,data)
  assert.equal(live.get(old.id).text,'new text')
  assert.equal(live.conflicts()[0].lost.text,old.text)
})
