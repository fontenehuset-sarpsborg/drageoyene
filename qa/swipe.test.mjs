import test from 'node:test'
import assert from 'node:assert/strict'
import {openWorkspace,memoryDriver} from '../docs/development-center/workspace.mjs'
import {deck,preferences,recordVote,summary} from '../docs/development-center/pipeline/swipe-data.mjs'
import {planIndex,answered} from '../docs/development-center/pipeline/work-plan.mjs'

const thumb='data:image/png;base64,QQ==',hash='a'.repeat(64)
const panels={baby:[0,0,.25,1],young:[.25,0,.25,1],adult:[.5,0,.5,1]}
const concept={type:'config',kind:'studio-concept-v1',arch:'classic',model:'base',target:'plan-classic-base-all',
  title:'Base',text:'Test',age:'all',file:{hash,ext:'png'},thumb,panels}
test('swipes stay on the exact image and never approve, enqueue or answer a proposal',async()=>{
  const ws=await openWorkspace(memoryDriver())
  const r=await ws.save('config',concept)
  const [item]=deck(ws)
  const vote=await recordVote(ws,item,null,'change',['style','realistic','style','other'],' mer form ')
  assert.equal(summary(vote),'Tegn om · Stil · For realistisk · mer form')
  assert.equal(preferences(ws,[item]).get(item.key).id,vote.id)
  await assert.rejects(recordVote(ws,item,null,'like'))
  const keep=await recordVote(ws,item,vote,'like',vote.reasons)
  assert.deepEqual(keep.reasons,[])
  assert.equal(keep.id,vote.id)
  assert.equal(answered(planIndex(ws),r),false)
  assert.equal(ws.all('approval').length+ws.all('thought').length,0)
  await ws.save('config',{...r,file:{...r.file,hash:'b'.repeat(64)}})
  await assert.rejects(recordVote(ws,item,keep,'change'))
  assert.equal(preferences(ws,deck(ws)).size,0)
})
test('only complete private sheets and valid variants enter the deck',async()=>{
  const ws=await openWorkspace(memoryDriver())
  await ws.save('config',concept)
  const extra={kind:'studio-swatch-v1',group:'style',sourceHash:hash,arch:'classic',model:'base',age:'all',thumb,panels}
  await ws.save('config',extra)
  await ws.save('config',{...extra,thumb:'https://example.invalid/image'})
  await ws.save('config',{...extra,model:'boss'})
  await ws.save('config',{...extra,panels:{...panels,young:panels.baby}})
  await ws.save('config',{...extra,group:'test',arch:'mech',model:'boss',age:'adult',panels:{adult:[0,0,1,1]}})
  const items=deck(ws)
  assert.deepEqual(items.map(i=>i.group),['studio','style','test'])
  assert.deepEqual(Object.keys(items[2].panels),['adult'])
  await recordVote(ws,items[1],null,'later')
  assert.equal(preferences(ws,items).get(items[0].key),undefined)
  assert.equal(planIndex(ws).proposals.get(concept.target).length,1)
})
