import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {catalogue} from '../docs/development-center/production/registry.mjs'
import {currentModels,selection,stageEditions} from '../docs/development-center/pipeline/editions.mjs'
import {localThumbnail} from '../docs/development-center/pipeline/pictures.mjs'
import {memoryDriver,openWorkspace,digest} from '../docs/development-center/workspace.mjs'
import {modelLink} from '../docs/development-center/inbox.mjs'

const read=name=>JSON.parse(readFileSync(new URL('../production/data/'+name+'.json',import.meta.url)))
const registry=catalogue(read('assets'),read('architectures'),'')

test('Pipeline and library agree on exact editions, even for historical links',()=>{
  const models=currentModels(registry)
  assert.ok(models.length)
  for(const m of models){
    const rows=stageEditions(m.architecture,m.stage,registry)
    assert.equal(modelLink(rows[0]),modelLink(m))
    assert.equal(new Set(rows.map(modelLink)).size,rows.length)
    for(const [i,r] of rows.entries()){
      const link=modelLink(r),q=new URLSearchParams(link.split('?')[1])
      assert.equal(link.split('?')[0],'#pipeline/'+m.architecture)
      assert.equal(q.get('age'),m.stage)
      assert.deepEqual(selection(rows,q.get('rev'),q.get('v')),{current:r,prior:rows[i+1]})
      assert.equal(selection(rows,q.get('rev'),'999999').current,undefined)
    }
  }
  const adult=stageEditions('classic','adult',registry)
  const v8=adult.find(m=>m.version===8)
  assert.equal(selection(adult,v8.file.sha256,'8').prior.version,7)
  const drake=stageEditions('drake','adult',registry)
  const i=drake.findIndex(r=>r.label==='Bevegelse 5')
  assert.deepEqual(drake.slice(i,i+3).map(r=>r.label),['Bevegelse 5','Bevegelse 4','Bevegelse 3'])
  assert.ok(!models.some(m=>m.kind==='history'))
})

const picture='data:image/webp;base64,AA=='
test('Local thumbnails wait for the correct bytes, share work and survive reopening without synced changes',async()=>{
  const driver=memoryDriver(),ws=await openWorkspace(driver)
  const blob=new Blob(['public fixture']),hash=await digest(blob),file={hash,bytes:blob.size,ext:'glb'}
  let runs=0,changes=0
  const render=()=>{runs++;return picture}
  const get=(workspace=ws,f=file)=>localThumbnail(workspace,f,[],undefined,render)
  const stop=ws.watchFiles(h=>{assert.equal(h,hash);changes++})
  assert.equal(await get(),undefined)
  await assert.rejects(ws.keepFile(hash,new Blob(['wrong'])))
  assert.equal(changes,0)
  await ws.keepFile(hash,blob)
  assert.equal(changes,1)
  stop()
  assert.equal(await get(ws,{...file,bytes:10}),undefined)
  assert.deepEqual(await Promise.all([get(),get()]),[picture,picture])
  await ws.keepFile(hash,blob)
  assert.equal(await get(await openWorkspace(driver)),picture)
  assert.equal(changes,1)
  assert.equal(runs,1)
  assert.equal(ws.pending(),0)
  assert.deepEqual(await driver.all('records'),[])
  assert.equal(await digest(await ws.file(hash)),hash)
  await ws.sweep(-1)
  assert.equal(await get(),undefined)
})

test('Texture changes invalidate local previews and late work never brings back a deleted file',async()=>{
  const ws=await openWorkspace(memoryDriver())
  const file={hash:await ws.addFile(new Blob(['mesh'])),ext:'gltf'}
  const tex={name:'ALBEDO.png',hash:await digest(new Blob(['red']))}
  let runs=0
  const render=async(_,ext,parts)=>{assert.equal(ext,'gltf');assert.ok(parts.has('albedo.png'));runs++;return picture}
  const get=()=>localThumbnail(ws,file,[tex],undefined,render)
  assert.equal(await get(),undefined)
  await ws.addFile(new Blob(['red']))
  assert.equal(await get(),picture)
  assert.equal(await get(),picture)
  tex.hash=await ws.addFile(new Blob(['blue']))
  assert.equal(await get(),picture)
  assert.equal(runs,2)
  await localThumbnail(ws,file,[],undefined,async()=>{await ws.sweep(-1);return picture})
  assert.equal(await ws.hasFile(file.hash),false)
})
