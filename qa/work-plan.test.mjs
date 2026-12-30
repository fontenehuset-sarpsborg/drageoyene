import test from 'node:test'
import assert from 'node:assert/strict'
import {openWorkspace,memoryDriver} from '../docs/development-center/workspace.mjs'
import {families} from '../docs/development-center/pipeline/milestones.mjs'
import {makePlan,nextStep,groups,planIndex,ratio,markKind,proposalKind,waitingProposals} from '../docs/development-center/pipeline/work-plan.mjs'

const wyvern=families.find(p=>p.id==='wyvern')
const mech=families.find(p=>p.id==='mech')
const mark=t=>({id:t.id,kind:markKind,sourceHash:t.hash,state:'done',finish:'custom'})
test('one plan per architecture, one card per type and no juvenile bosses or Mechs',()=>{
  assert.equal(families.length,10)
  const all=new Set()
  for(const p of families){
    const plan=makePlan(p)
    assert.equal(plan.models.length,20)
    assert.deepEqual(new Set(plan.models.map(m=>m.id)),new Set(['base',...groups.flatMap(g=>g.slice(1)),'boss']))
    assert.equal(plan.models.flatMap(m=>m.byAge).length,p===mech?20:58)
    assert.equal(plan.total,p===mech?142:370)
    for(const m of plan.models){
      assert.deepEqual(m.stages,p===mech||m.id==='boss'?['adult']:['baby','young','adult'])
      if(p===mech)assert.equal(m.group,null)
      assert.equal(m.total,1+6*m.stages.length)
    }
    for(const t of plan.tasks){assert.ok(!all.has(t.id));all.add(t.id)}
    assert.equal(plan.breakdown.reduce((n,x)=>n+x.done,0),plan.done)
    assert.equal(plan.breakdown.reduce((n,x)=>n+x.total,0),plan.total)
  }
})
test('adult comes first and new file hashes reopen checked steps',()=>{
  const index=planIndex()
  const start=makePlan(wyvern)
  assert.equal(nextStep(start).age,'adult')
  const t=nextStep(start)
  index.marks.set(t.id,mark(t))
  assert.equal(makePlan(wyvern,null,index).done,start.done+1)
  const sample={architecture:'wyvern',variant:'base',stage:'adult',kind:'registry',label:'v99',file:{sha256:'a'.repeat(64)},clips:10}
  const revised=makePlan(wyvern,{current:[sample]},index)
  assert.equal(revised.done,start.done-1)
  assert.equal(nextStep(revised).id,t.id)
  assert.equal(makePlan(wyvern,{current:[{...sample,kind:'reference'}]},index).done,start.done-2)
})
test('unfinished textures cannot round up to complete, equipment is counted just once',()=>{
  const index=planIndex(),plan=makePlan(mech)
  for(const t of plan.tasks)index.marks.set(t.id,mark(t))
  assert.equal(makePlan(mech,null,index).percent,100)
  assert.equal(nextStep(makePlan(mech,null,index)),undefined)
  assert.equal(plan.gear.length,2)
  index.marks.get(plan.tasks.find(t=>t.step==='surface').id).finish='open'
  const partial=makePlan(mech,null,index)
  assert.equal(partial.done,141)
  assert.ok(partial.percent<100)
  assert.equal(ratio(Array.from({length:3000},(_,i)=>({done:i>0}))).percent,99.9)
})
test('proposals, responses and their exact versions stay separate from status and approvals',async()=>{
  const ws=await openWorkspace(memoryDriver())
  const p=makePlan(mech)
  const target=p.models[1].target
  const row=await ws.save('config',{kind:proposalKind,target,title:'Vinger',text:'Uttrykk',arch:'mech',model:p.models[1].id,age:'adult'})
  await ws.save('config',{kind:proposalKind,target,title:'Feil',text:'Test',arch:'mech',model:p.models[1].id,age:'baby'})
  assert.equal((await waitingProposals(ws)).length,1)
  const note={kind:'studio-comment-v1',target,context:'pipeline/mech',proposal:row.id,sourceHash:'',state:'note',text:'Rundere'}
  await ws.save('thought',{...note,proposalUpdated:'2025-03-01'})
  assert.equal((await waitingProposals(ws)).length,1)
  await ws.save('thought',{...note,proposalUpdated:row.updated})
  assert.equal((await waitingProposals(ws)).length,0)
  const again=makePlan(mech,null,planIndex(ws))
  assert.equal(again.models[1].proposals.length,1)
  assert.equal(again.percent,p.percent)
  assert.equal(ws.all('approval').length,0)
})

test('concurrent progress never inherits a check from another file or tab',async()=>{
  const {mergeFields}=await import('../docs/development-center/workspace.mjs')
  const base={...mark(nextStep(makePlan(wyvern))),type:'config',state:'doing',updated:'2026-01-01'}
  const a={...base,state:'done',updated:'2026-01-02'}
  const b={...base,sourceHash:'b'.repeat(64),updated:'2026-01-03'}
  assert.deepEqual(mergeFields(base,a,b,'2026-01-04'),{record:b,lost:a})
  assert.deepEqual(mergeFields(base,b,a,'2026-01-04'),{record:b,lost:a})
  const driver=memoryDriver(),one=await openWorkspace(driver)
  const original=await one.save('config',base)
  const two=await openWorkspace(driver)
  const changed=await two.save('config',{...original,sourceHash:b.sourceHash})
  await assert.rejects(one.save('config',{...original,state:'done'}),/endret seg/)
  const copy=(await openWorkspace(driver)).get(base.id)
  assert.deepEqual(copy,changed)
  assert.equal(copy.state,'doing')
})

test('a three-age concept needs its own current version, checked separately from comments and turnarounds',async()=>{
  const {versionForSheet,matchSheet,sheetDecision}=await import('../docs/development-center/pipeline/concept-sheet.mjs')
  const {contentHash}=await import('../docs/development-center/approval.mjs')
  const ws=await openWorkspace(memoryDriver()),id='concept-test-meadow'
  const r=await ws.save('config',{id,kind:proposalKind,name:'Wyvern · Natur',title:'Hvile',text:'Aldersprøve',arch:'wyvern',model:'nature',
    age:'all',target:'plan-wyvern-nature-all',file:{ext:'png',name:'test.png',hash:'f'.repeat(64),bytes:40},sheetVersion:'version-'+id})
  assert.equal(matchSheet(ws,r),undefined)
  for(const overrides of [{model:'boss'},{age:'adult'},{arch:'mech',target:'plan-mech-nature-all'},{file:{...r.file,ext:'glb'}}]){
    assert.equal(versionForSheet({...r,...overrides}),undefined)
  }
  const v=await ws.save('version',versionForSheet(r))
  assert.ok(matchSheet(ws,r))
  const answer={lab:'assets',version:v.id,to:'approved',source:'studio',verdict:'approved',content:await contentHash(v)}
  await ws.save('thought',{context:'pipeline/wyvern/nature',target:r.target,kind:'studio-comment-v1',
    text:'Flott',proposal:id,proposalUpdated:r.updated,sourceHash:r.file.hash,state:'note'})
  assert.equal((await waitingProposals(ws)).length,1)
  const same=await ws.save('approval',{...answer,scope:'same',clears:[]})
  assert.equal((await sheetDecision(ws,r)).scope,'same')
  await ws.save('approval',{...answer,scope:'reuse',clears:[same.id]})
  assert.equal((await sheetDecision(ws,r)).scope,'reuse')
  assert.equal((await waitingProposals(ws)).length,0)
  const pending=sheetDecision(ws,r)
  await ws.save('approval',{lab:'assets',version:v.id,to:'testing',verdict:'withdrawn',clears:[]})
  assert.notEqual((await pending)?.scope,'reuse')
  assert.equal((await sheetDecision(ws,r)).status,'none')
  assert.equal((await waitingProposals(ws)).length,1)
  await ws.save('config',{...r,text:'En nyere versjon'})
  assert.equal(matchSheet(ws,r),undefined)
  assert.equal(await sheetDecision(ws,ws.get(id)),undefined)
})

test('a remote replacement or removal immediately disables a sheet without uploading the former original',async()=>{
  const {versionForSheet,matchSheet,sheetDecision}=await import('../docs/development-center/pipeline/concept-sheet.mjs')
  const {contentHash}=await import('../docs/development-center/approval.mjs')
  for(const deleted of [false,true]){
    const ws=await openWorkspace(memoryDriver()),id='concept-test-ember'
    const r=await ws.save('config',{id,kind:proposalKind,name:'Wyvern · Ild',title:'Hvile',text:'Visning',arch:'wyvern',model:'fire',
      age:'all',target:'plan-wyvern-fire-all',file:{ext:'png',name:'test.png',hash:'a'.repeat(64),bytes:40},sheetVersion:'version-'+id})
    const v=await ws.save('version',versionForSheet(r))
    await ws.sent(v,'before','test/refs')
    const answer={lab:'assets',version:v.id,to:'approved',source:'studio',verdict:'approved',content:await contentHash(v)}
    const same=await ws.save('approval',{...answer,scope:'same',clears:[]})
    await ws.save('approval',{...answer,scope:'reuse',clears:[same.id]})
    assert.equal((await sheetDecision(ws,r)).scope,'reuse')
    const next=deleted?{type:'version',id:v.id,added:v.added,updated:v.updated,deleted:true}:
      {...v,files:[{...v.files[0],hash:'b'.repeat(64)}]}
    await ws.receive(next,'after','test/refs')
    assert.equal(ws.row(v.id).dirty,false)
    assert.equal(matchSheet(ws,r),undefined)
    assert.equal(await sheetDecision(ws,r),undefined)
  }
})
