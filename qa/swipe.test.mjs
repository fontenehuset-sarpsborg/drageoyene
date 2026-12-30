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
test('whole and individual answers coexist, including their own reasons, drafts and revisions',async()=>{
  const ws=await openWorkspace(memoryDriver())
  const r=await ws.save('config',concept)
  const [whole]=deck(ws)
  const original=await recordVote(ws,whole,null,'change',['style'],'Original')
  const stages=deck(ws,true)
  assert.deepEqual(stages.map(i=>i.age),['baby','young','adult'])
  assert.equal(preferences(ws,stages).size,0)
  const [baby,young,adult]=stages
  const a=await recordVote(ws,adult,null,'like',[],'Keep')
  const b=await recordVote(ws,baby,null,'change',['boring','style'],'Rounder')
  const y=await recordVote(ws,young,null,'later')
  assert.equal(new Set([a.id,b.id,y.id,original.id]).size,4)
  await assert.rejects(recordVote(ws,{...adult,age:'young'},a,'like'))
  await assert.rejects(recordVote(ws,baby,y,'like'))
  await recordVote(ws,young,y,'change',['realistic'],'Shorter')
  const answers=preferences(ws,stages)
  assert.deepEqual(stages.map(i=>summary(answers.get(i.key))),['Tegn om · Stil · Kjedelig · Rounder','Tegn om · For realistisk · Shorter','Liker · Keep'])
  assert.equal(preferences(ws,[whole]).get(whole.key).updated,original.updated)
  await ws.save('config',{...r,file:{...r.file,hash:'c'.repeat(64)}})
  assert.equal(preferences(ws,deck(ws,true)).size,0)
  await assert.rejects(recordVote(ws,baby,b,'open'))
})
test('Mech and bosses have only their existing adult choice across both views',async()=>{
  const ws=await openWorkspace(memoryDriver())
  for(const [arch,model] of [['mech','fire'],['classic','boss']]){
    await ws.save('config',{...concept,arch,model,target:'plan-'+arch+'-'+model+'-all',age:'adult',panels:{adult:[0,0,1,1]}})
  }
  const cards=deck(ws)
  assert.equal(cards.length,2)
  const vote=await recordVote(ws,cards[0],null,'like')
  const ages=deck(ws,true)
  assert.deepEqual(ages.map(x=>x.key),cards.map(x=>x.key))
  assert.equal(preferences(ws,ages).get(ages[0].key).id,vote.id)
  await assert.rejects(recordVote(ws,{...ages[0],age:'baby',key:ages[0].key+'/baby'},null,'like'))
})
