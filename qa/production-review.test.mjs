import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {openWorkspace,memoryDriver,digest} from '../docs/development-center/workspace.mjs'
import {catalogue,register,decisions,status,key,privateFile,verify} from '../docs/development-center/production/registry.mjs'
import {contentHash} from '../docs/development-center/approval.mjs'
import {assetPages} from '../docs/development-center/pipeline/ai.mjs'

const read=path=>readFileSync(new URL('../production/'+path,import.meta.url),'utf8')
const assets=JSON.parse(read('data/assets.json')),plans=JSON.parse(read('data/architectures.json'))
const workspace=()=>openWorkspace(memoryDriver())
const sample=async(text='A')=>{
  const blob=new Blob([text])
  const m={id:'strider-adult-base',stage:'adult',architecture:'strider',variant:'base',version:1,status:'draft',label:'Strider',
    file:{bytes:blob.size,sha256:await digest(blob)},clips:[{name:'flap'}]}
  return {m,blob}
}

test('production registry and next pose agree with the current handover',()=>{
  const note=read('NOW.md'),c=catalogue(assets,plans,note)
  assert.equal(c.current.length,new Set(c.all.map(m=>m.id)).size)
  if(note.includes('<!-- review ')){
    assert.ok(c.pose)
    assert.ok(c.heading.toLowerCase().includes(c.focus.architecture))
  }
})
test('a new version replaces the row, not its history or an unrelated age',async()=>{
  const {m}=await sample()
  const list=[m,{...m,version:3,status:'retired'},{...m,version:2},{...m,id:'strider-baby-base',stage:'baby'}]
  const c=catalogue({version:1,assets:list},plans,'## Neste oppgave\n**En oppgave**\n<!-- review strider-adult-base flap 50 -->')
  assert.equal(c.all.length,3);assert.equal(c.current.length,2);assert.equal(c.focus.version,2)
  assert.deepEqual(c.pose,{clip:'flap',position:.5})
  assert.throws(()=>catalogue({version:1,assets:[m,m]},plans,''))
  assert.throws(()=>catalogue({version:1,assets:[{...m,id:'x/../y'}]},plans,''))
})
test('a wrong file never enters the library and a public connection gets no request for model bytes',async()=>{
  const {m}=await sample(),ws=await workspace()
  await assert.rejects(register(ws,m,new Blob(['B'])),/stemmer ikke/)
  assert.equal(ws.rows().length,0)
  await assert.rejects(privateFile({async inspect(){throw Error('public')},call(){assert.fail()}},m),/public/)
  let path=''
  await privateFile({async inspect(){},async call(p){path=p}},m)
  assert.equal(path,'/contents/rigged/2026-12-25-pilot/strider.glb')
  await privateFile({async inspect(){},async call(p){path=p}},{...m,version:2})
  assert.equal(path,'/contents/files/'+m.file.sha256+'.glb')
})
test('the owner decision stays on the exact file and version across repeated imports',async()=>{
  const {m,blob}=await sample(),ws=await workspace()
  const v=await register(ws,m,blob)
  await verify(m,await ws.file(m.file.sha256))
  await ws.save('approval',{lab:'assets',version:v.id,to:'approved',verdict:'approved',content:await contentHash(v)})
  const next={...m,version:2},changed=(await sample('B')).m
  assert.equal((await register(ws,m,blob)).id,v.id)
  assert.equal(ws.all('version').length,1)
  assert.equal(status(m,await decisions(ws,[m])),'approved')
  assert.equal(status(changed,await decisions(ws,[changed])),'pending')
  assert.notEqual((await register(ws,next,blob)).id,v.id)
  assert.equal(status(next,await decisions(ws,[next])),'pending')
})
test('a request for changes carries the exact pose and comment into the existing private AI export',async()=>{
  const {m,blob}=await sample(),ws=await workspace(),v=await register(ws,m,blob)
  await ws.save('approval',{lab:'assets',version:v.id,to:'rejected',verdict:'rejected',context:'Vingeslag · 50 %',comment:'Sjekk venstre vinge'})
  const map=await decisions(ws,[m])
  assert.equal(status(m,map),'changes');assert.equal(map.get(key(m)).comment,'Sjekk venstre vinge')
  const pages=await assetPages(ws)
  const review=JSON.parse(pages['assets/'+v.asset+'.json']).versions[0]
  assert.equal(review.approval,'rejected')
  assert.match(review.ownerSaid,/venstre vinge/);assert.match(review.reviewPose,/50 %/)
})
test('editing the shared asset never leaves a stale approval on the dashboard',async()=>{
  const {m,blob}=await sample(),ws=await workspace(),v=await register(ws,m,blob)
  await ws.save('approval',{lab:'assets',version:v.id,to:'approved',verdict:'approved',content:await contentHash(v)})
  const original=ws.get(v.asset)
  for(const patch of [{age:'baby'},{arch:'titan'},{category:'species'},{species:'other'},{productionId:'other'}]){
    await ws.save('asset',{...original,...patch})
    assert.equal(status(m,await decisions(ws,[m])),'pending')
    await assert.rejects(register(ws,m,blob),/Asset Pipeline/)
  }
  await ws.save('asset',original)
  assert.equal(status(m,await decisions(ws,[m])),'approved')
})
test('a public flag alone cannot grant approval or carry it to new bytes',async()=>{
  const {m,blob}=await sample(),ws=await workspace(),claimed={...m,status:'approved'}
  assert.equal(status(claimed,await decisions(ws,[claimed])),'pending')
  const v=await register(ws,claimed,blob)
  await ws.save('approval',{lab:'assets',version:v.id,to:'approved',verdict:'approved',content:await contentHash(v)})
  assert.equal(status(claimed,await decisions(ws,[claimed])),'approved')
  const changed={...claimed,file:(await sample('different')).m.file}
  assert.equal(status(changed,await decisions(ws,[changed])),'pending')
})
