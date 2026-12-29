import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {openWorkspace,memoryDriver,digest} from '../docs/development-center/workspace.mjs'
import {catalogue,register,decisions,status,key,privateFile,verify,reuseGate} from '../docs/development-center/production/registry.mjs'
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

test('a claimed built-in asset cannot impersonate an owner decision',async()=>{
  const {m,blob}=await sample(),a=await workspace(),b=await workspace(),v=await register(a,m,blob)
  await b.save('asset',a.get(v.asset))
  await b.save('version',{...v,by:'Spillet',builtIn:true})
  const d=await decisions(b,[m])
  assert.equal(status(m,d),'pending')
  assert.equal(reuseGate(m,d),false)
  assert.equal(JSON.parse((await assetPages(b))['assets/'+v.asset+'.json']).reuseApproved,false)
})

const reviewed=(m,fields={})=>({...m,review:{
  key:key(m),sha256:m.file.sha256,author:'Byggeren',reviewer:'Kontrolløren',
  status:'approved',technical:true,visual:true,attempts:1,reason:'Sømmen ser hel ut.',
  evidence:'Vingeslag ved 50 % og 100 %.',...fields,
}})
test('an independent AI decision follows the registered version without creating an owner record',async()=>{
  const {m,blob}=await sample(),ws=await workspace(),model=reviewed(m)
  const result=await decisions(ws,[model])
  assert.equal(status(model,result),'approved')
  assert.equal(result.get(key(model)).source,'ai')
  assert.equal(result.get(key(model)).comment,model.review.reason)
  assert.equal(ws.rows().length,0)
  await register(ws,model,blob)
  assert.equal(status(model,await decisions(ws,[model])),'approved')
  assert.equal(ws.all('approval').length,0)
  const next={...model,version:2},other={...model,id:'strider-baby-base',stage:'baby'}
  for(const entry of [next,other,{...model,file:(await sample('B')).m.file}]){
    assert.equal(status(entry,await decisions(ws,[entry])),'pending')
  }
})
test('incomplete reviews, self-reviews and failed checks cannot grant approval',async()=>{
  const {m}=await sample(),ws=await workspace()
  for(const fields of [
    {status:'unknown'},{technical:false},{visual:false},{technical:'yes'},{visual:1},{attempts:0},
    {attempts:4},{attempts:1.5},{author:'  '},{reviewer:'   bYGGEren '},{reviewer:'a'.repeat(61)},
    {reason:' '},{evidence:null},{reason:'x'.repeat(301)},{evidence:'x'.repeat(301)},
    {key:undefined},{sha256:undefined},{status:'parked',attempts:3},{status:'parked',visual:false,attempts:2},
  ]){
    const model=reviewed(m,fields)
    assert.equal(status(model,await decisions(ws,[model])),'pending',JSON.stringify(fields))
  }
})
test('parking takes three tries and either kind of failed check, private choices always win',async()=>{
  const {m,blob}=await sample()
  for(const changes of [{technical:false},{visual:false}]){
    const ws=await workspace(),parked=reviewed(m,{status:'parked',attempts:3,...changes})
    assert.equal(status(parked,await decisions(ws,[parked])),'parked')
    const v=await register(ws,parked,blob)
    await ws.save('approval',{lab:'assets',version:v.id,to:'approved',verdict:'approved',content:await contentHash(v)})
    const own=await decisions(ws,[parked])
    assert.equal(status(parked,own),'approved')
    assert.notEqual(own.get(key(parked)).source,'ai')
    const approved=reviewed(m)
    await ws.save('approval',{lab:'assets',version:v.id,to:'iteration',verdict:'withdrawn'})
    assert.equal(status(approved,await decisions(ws,[approved])),'pending')
    await ws.save('approval',{lab:'assets',version:v.id,to:'rejected',verdict:'rejected',comment:'Se på nytt.'})
    const after=await decisions(ws,[approved])
    assert.equal(status(approved,after),'changes')
    assert.equal(after.get(key(approved)).comment,'Se på nytt.')
  }
})

import {families,progress,forStage} from '../docs/development-center/pipeline/milestones.mjs'

test('Each architecture has its own denominator, six additional shapes and a 100 point ceiling',()=>{
  assert.deepEqual(families.map(f=>f.id).sort(),plans.list.map(f=>f.id).sort())
  for(const p of families){
    const row=progress(p)
    assert.equal(row.names.length,6)
    assert.equal(row.steps.reduce((n,s)=>n+s.weight,0),100)
    assert.equal(row.steps.at(-1).weight,12)
    assert.equal(row.steps.find(s=>s.label==='Grunnformer').max,12*p.slots.length)
    for(const age of p.stages){
      const m=forStage(p.id,age)
      if(m){assert.match(m.file.sha256,/^[0-9a-f]{64}$/);assert.ok(m.file.bytes>0)}
    }
  }
  const mech=families.find(p=>p.id==='mech')
  assert.deepEqual(mech.stages,['adult'])
  assert.equal(forStage('mech','baby'),undefined)
  const m={architecture:'mech',file:{sha256:'0'.repeat(64),bytes:123},stage:'adult',variant:'base',version:1,clips:Array.from({length:11},(_,i)=>({name:'clip'+i}))}
  const registry={current:[m]}
  const full={signature:2,base:72,creator:3,surface:3,checks:[true,true,true],baseIds:['original']}
  assert.equal(progress(mech,registry,full).percent,88)
  assert.equal(progress(mech,registry,{...full,extraIds:['original','b','b','c','d','e']}).percent,96)
  full.extraIds=['a','b','c','d','e','f']
  assert.equal(progress(mech,registry,full).percent,100)
  assert.equal(progress(mech,registry,{...full,base:71}).percent,99)
  assert.equal(progress(mech,registry,{...full,base:0}).percent,85)
})

import {revisions,delivered} from '../docs/development-center/pipeline/deliveries.mjs'
import {spriteReview,orientSprite,missingSpriteB} from '../docs/development-center/pipeline/sprite-review.mjs'

test('Sprite Adult B retains the original, selects its own review and counts only one rig',()=>{
  const list=revisions.get('sprite/adult'),a=list.find(m=>m.revision===1),b=list.find(m=>m.revision===2)
  const family=families.find(p=>p.id==='sprite')
  const c=delivered(catalogue(assets,plans,''))
  assert.equal(a.clips,0)
  assert.equal(b.clips,11)
  assert.equal(b.kind,'trial')
  assert.equal(b.file.sha256,'4105b67fab28602aaedcd183a4fb3168b8b45bf7a2a2d5dca68b3d0155176f5c')
  assert.equal(b.file.bytes,1496208)
  assert.equal(forStage('sprite','adult',c),b)
  assert.equal(spriteReview(b),'#modell/asset-sprite-adult-966e58ef37a7?v=version-sprite-adult-4105b67fab28-b')
  for(const other of [a,forStage('sprite','young',c),forStage('sprite','baby',c),forStage('drake','adult',c),forStage('serpent','adult',c)])assert.equal(spriteReview(other),null)
  const asset='asset-sprite-adult-966e58ef37a7',id='version-sprite-adult-4105b67fab28-b'
  const version={asset,id,arch:'sprite',age:'adult',files:[{role:'model',hash:b.file.sha256,bytes:b.file.bytes}]}
  assert.equal(missingSpriteB(asset,id,version),false)
  for(const wrong of [undefined,{...version,id:'a'},{...version,files:[]},{...version,age:'baby'}])assert.equal(missingSpriteB(asset,id,wrong),true)
  assert.equal(missingSpriteB(asset,null,version),false)
  assert.equal(spriteReview({...b,architecture:'drake'}),null)
  assert.equal(spriteReview({...b,kind:'registry'}),null)
  const stats=progress(family,c),counts=Object.fromEntries(stats.steps.map(s=>[s.label,s.value]))
  assert.equal(counts['Rigg i bevegelse'],1)
  assert.equal(counts.Animasjoner,11)
  assert.equal(counts.Grunnformer,0)
  assert.equal(stats.extras,0)
  assert.equal(stats.percent,33)
})
test('The family camera points at the same side of Sprite A and B',()=>{
  const list=revisions.get('sprite/adult'),a=list.find(m=>m.revision===1),b=list.find(m=>m.revision===2)
  let angle=0
  const scene={root:{rotateY(a){angle+=a}}}
  orientSprite(a,scene)
  orientSprite(forStage('drake','adult'),scene)
  orientSprite(forStage('serpent','adult'),scene)
  assert.equal(angle,0)
  orientSprite(b,scene)
  assert.equal(angle,-Math.PI/2)
})
