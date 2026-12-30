import test from 'node:test'
import assert from 'node:assert/strict'
import {checkRecord} from '../../production/apps/dragon-creator-ui/library.mjs'
import {fresh} from '../../production/apps/dragon-creator-ui/drafts.mjs'
import {syncCreator,validDragon} from '../../docs/development-center/creator-sync.mjs'

const dragon=()=>checkRecord({id:'old / Import',v:2,name:'Lys',time:20,made:10,rev:1,favourite:true,folder:'Fjell',
  tags:['dag'],code:'abc',draft:fresh('adult'),versions:[{time:10,draft:{...fresh('adult'),size:0.3}}]})
function library(...items){
  const rows=new Map(items.map(draft=>[draft.id,{draft}]))
  return {
    rows,
    snapshot:async()=>structuredClone(rows),
    commit:async changes=>{
      for(const {id,seen,draft,base} of changes){
        if(JSON.stringify(rows.get(id))!==JSON.stringify(seen))return false
        rows.set(id,{draft,base})
      }
      return true
    }
  }
}
function workspace(){
  const records=new Map(),lost=[]
  return {
    records,lost,refresh:async()=>{},
    all:type=>[...records.values()].filter(r=>r.type===type),
    get:id=>records.get(id),row:id=>records.has(id)?{record:records.get(id)}:null,
    save:async(type,r)=>{
      const record={...r,type}
      assert.ok(validDragon(record))
      records.set(r.id,record)
      return record
    },
    conflicts:()=>lost,settle:async(id,i)=>lost.splice(i,1)
  }
}

test('a saved dragon travels with its history and metadata, never local revision or cached pictures',async()=>{
  const ws=workspace(),source=dragon(),a=library(source),b=library()
  await syncCreator(ws,a)
  const [record]=ws.all('dragon')
  assert.match(record.id,/^dragon-[a-f0-9]{56}$/)
  assert.equal(record.data.rev,undefined)
  await syncCreator(ws,b)
  assert.deepEqual(b.rows.get(source.id).draft,{...source,rev:1})
  const mine=b.rows.get(source.id).draft
  mine.rev++;mine.name='Stjerne'
  await syncCreator(ws,b)
  await syncCreator(ws,a)
  assert.equal(a.rows.get(source.id).draft.name,'Stjerne')
  assert.equal((await syncCreator(ws,a)).changed,0)
})

test('only explicit deletion removes a draft and undo can restore it',async()=>{
  const ws=workspace(),source=dragon(),a=library(source),b=library()
  await syncCreator(ws,a);await syncCreator(ws,b)
  const local=a.rows.get(source.id)
  local.marker=local.draft;local.draft=undefined
  await syncCreator(ws,a)
  assert.ok(ws.all('dragon')[0].removed)
  await syncCreator(ws,b)
  assert.equal(b.rows.get(source.id).draft,undefined)
  await syncCreator(ws,library())
  assert.ok(ws.all('dragon')[0].removed)
  a.rows.get(source.id).draft={...source,rev:2}
  await syncCreator(ws,a);await syncCreator(ws,b)
  assert.equal(b.rows.get(source.id).draft.name,source.name)
})

test('racing edits and a deletion racing a rename preserve both outcomes without duplicate copies',async()=>{
  for(const removed of [false,true]){
    const ws=workspace(),source=dragon(),a=library(source),b=library()
    await syncCreator(ws,a);await syncCreator(ws,b)
    const x=a.rows.get(source.id),y=b.rows.get(source.id)
    if(removed){x.marker=x.draft;x.draft=undefined}
    else x.draft.name='Nord'
    y.draft.name='Sør'
    await syncCreator(ws,a);await syncCreator(ws,b);await syncCreator(ws,a)
    const names=[...a.rows.values()].flatMap(r=>r.draft?[r.draft.name]:[])
    assert.ok(names.some(n=>n.startsWith('Sør')))
    assert.equal(names.length,removed?1:2)
    assert.equal(ws.all('dragon').length,2)
    assert.equal((await syncCreator(ws,a)).changed,0)
  }
})

test('the losing workspace revision survives as a second dragon and corrupt input stays untouched',async()=>{
  const ws=workspace(),a=library(dragon(),{id:'invalid'})
  assert.equal((await syncCreator(ws,a)).invalid,1)
  const [record]=ws.all('dragon')
  const lost={...record,data:{...record.data,name:'Annen'}}
  ws.lost.push({id:record.id,record,lost,index:0})
  await syncCreator(ws,a)
  assert.ok([...a.rows.values()].some(x=>x.draft?.name?.startsWith('Annen')))
  assert.equal(ws.lost.length,0)
  assert.equal(a.rows.get('invalid').draft.id,'invalid')
  for(const data of [{v:3},{versions:[{}]},{draft:{size:0}},{draft:{...record.data.draft,size:2}},{thumb:'pixels'}])
    assert.ok(!validDragon({...record,data:{...record.data,...data}}))
})

test('workspace preserves the entire saved version in conflicts and rejects generic deletion',async()=>{
  const {openWorkspace,memoryDriver,mergeFields,clean}=await import('../../docs/development-center/workspace.mjs')
  const ws=await openWorkspace(memoryDriver()),db=library(dragon())
  await syncCreator(ws,db)
  const [r]=ws.all('dragon')
  assert.equal(clean({...r,deleted:true}),null)
  const renamed={...r,data:{...r.data,name:'Ny'}}
  const removed={...r,removed:true}
  const clash=mergeFields(r,renamed,removed,new Date().toISOString())
  assert.ok(clash.lost)
  assert.ok([renamed,removed].includes(clash.record))
  await assert.rejects(ws.remove(r.id))
})

test('a newer restore explicitly supersedes the older deletion marker',async()=>{
  const {openWorkspace,memoryDriver}=await import('../../docs/development-center/workspace.mjs')
  const ws=await openWorkspace(memoryDriver()),source=dragon(),a=library(source)
  await syncCreator(ws,a)
  const x=a.rows.get(source.id)
  x.marker=x.draft;x.draft=undefined
  await syncCreator(ws,a)
  const [gone]=ws.all('dragon')
  assert.equal(gone.removed,true)
  const newer={...gone,removed:false,updated:new Date(Date.parse(gone.updated)+1000).toISOString()}
  assert.equal(await ws.restore(newer),'used')
  assert.equal((await syncCreator(ws,a)).count,1)
  assert.equal(a.rows.get(source.id).draft.name,source.name)
})

test('a reused conflict name cannot swallow a later edit after the first copy was renamed',async()=>{
  const ws=workspace(),source=dragon(),a=library(source),b=library()
  const both=async()=>{await syncCreator(ws,a);await syncCreator(ws,b);await syncCreator(ws,a);await syncCreator(ws,b)}
  await both()
  const rename=async name=>{
    a.rows.get(source.id).draft.name=name
    b.rows.get(source.id).draft.name='Sør'
    await both()
  }
  await rename('Nord')
  const copy=[...a.rows.keys()].find(id=>id!==source.id)
  a.rows.get(copy).draft.name='Vest'
  await both()
  await rename('Øst')
  const names=[...a.rows.values()].map(x=>x.draft?.name)
  assert.deepEqual(names.sort(),['Sør (kopi)','Vest','Øst'].sort())
  assert.equal((await syncCreator(ws,a)).changed,0)
})

test('first sync on a fresh device respects a newer restore even after receive and sent',async()=>{
  const {openWorkspace,memoryDriver}=await import('../../docs/development-center/workspace.mjs')
  const ws=await openWorkspace(memoryDriver()),source=dragon(),a=library(source)
  await syncCreator(ws,a)
  const [old]=ws.all('dragon')
  const deleted={...old,removed:true}
  const newer={...old,updated:new Date(Date.parse(old.updated)+1000).toISOString()}
  const freshWs=await openWorkspace(memoryDriver()),freshLib=library()
  await freshWs.restore(newer)
  assert.equal((await syncCreator(freshWs,freshLib)).count,1)
  await freshWs.receive(deleted,'older','private')
  await freshWs.sent(freshWs.get(old.id),'newer','private')
  assert.equal((await syncCreator(freshWs,freshLib)).count,1)
  assert.equal(freshWs.get(old.id).removed,false)
  assert.equal(freshWs.row(old.id).dirty,false)
})
