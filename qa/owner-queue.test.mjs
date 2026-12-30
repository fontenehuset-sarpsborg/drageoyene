import test from 'node:test'
import assert from 'node:assert/strict'
import {openWorkspace,memoryDriver} from '../docs/development-center/workspace.mjs'
import {inventory,filtered} from '../docs/development-center/inbox.mjs'
import {revisions} from '../docs/development-center/pipeline/deliveries.mjs'
import {spriteReview} from '../docs/development-center/pipeline/sprite-review.mjs'
import {serpentReview} from '../docs/development-center/pipeline/serpent-review.mjs'
import {contentHash} from '../docs/development-center/approval.mjs'
import {view} from '../docs/development-center/office/status.mjs'

const waiting=async(ws,agents=[])=>filtered(new URLSearchParams('venter'),
  await inventory(ws,{current:[],all:[]},{known:true,agents}))
async function card(ws,arch){
  const m=revisions.get(arch+'/adult')[0],href=spriteReview(m)||serpentReview(m)
  const [asset,id]=href.slice(8).split('?v=')
  const common={arch,age:'adult',category:'architecture'}
  await ws.save('asset',{...common,id:asset})
  const v=await ws.save('version',{...common,id,letter:'B',asset,lab:'assets',stage:'testing',
    files:[{ext:'glb',role:'model',hash:m.file.sha256,bytes:m.file.bytes,name:'test.glb'}]})
  return {v,href}
}
test('both adult trial cards wait once, only after the exact card arrives, until answered',async()=>{
  const ws=await openWorkspace(memoryDriver())
  assert.deepEqual(await waiting(ws),[])
  const a=await card(ws,'sprite'),b=await card(ws,'serpent')
  assert.deepEqual((await waiting(ws)).map(x=>x.href).sort(),[a.href,b.href].sort())
  await ws.save('approval',{id:'approval-test',version:a.v.id,lab:'assets',to:'approved',content:await contentHash(a.v)})
  assert.deepEqual((await waiting(ws)).map(x=>x.href),[b.href])
  await ws.save('approval',{id:'approval-stop',version:a.v.id,lab:'assets',verdict:'withdrawn'})
  assert.equal((await waiting(ws)).length,2)
})
test('waiting on a colleague is not a request to the owner',async()=>{
  const ws=await openWorkspace(memoryDriver())
  const {room}=view(['peer','owner','done'].map(id=>({id,task:id,who:'gpt',state:id==='done'?'done':'waiting',
    needsOwner:id!=='peer',updated:new Date().toISOString()})))
  assert.deepEqual((await waiting(ws,room)).map(x=>x.href),['#kontor?oppdrag=owner'])
})

test('a trial on hold stays available without asking for another answer',async()=>{
  const ws=await openWorkspace(memoryDriver()),{v,href}=await card(ws,'sprite')
  await ws.save('approval',{version:v.id,lab:'assets',verdict:'deferred',to:'deferred',content:await contentHash(v)})
  assert.deepEqual(await waiting(ws),[])
  const rows=await inventory(ws,{current:[],all:[]},{known:true})
  assert.deepEqual(rows.filter(x=>x.deferred).map(x=>x.href),[href])
})
