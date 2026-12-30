import assert from 'node:assert/strict'
import test from 'node:test'
import manifest from '../production/data/assets.json' with {type:'json'}
import plans from '../production/data/architectures.json' with {type:'json'}
import {catalogue,reuseGate} from '../docs/development-center/production/registry.mjs'
import {delivered,revisions,resolveStage} from '../docs/development-center/pipeline/deliveries.mjs'
import {families,progress} from '../docs/development-center/pipeline/milestones.mjs'
import {versionProfile} from '../docs/development-center/pipeline/intake.mjs'

test('Motion number, owner decision and registry version are separate',()=>{
  const c=catalogue({...manifest,assets:manifest.assets.filter(m=>m.id!=='drake-adult-base'||m.version===1)},plans,'')
  const row=manifest.assets.find(m=>m.id==='drake-adult-base'&&m.version===1)
  const all=revisions.get('drake/adult'),old=all.find(m=>m.revision===3)
  const next=all.find(m=>m.revision===4)
  assert.equal(next.file.sha256,row.file.sha256)
  assert.equal(next.version,1)
  assert.equal(next.file.bytes,row.file.bytes)
  assert.equal(next.wingless,plans.list.find(p=>p.id===next.arch).without.includes('wings'))
  assert.equal(next.clips,row.clips.length)
  assert.notEqual(old.file.sha256,next.file.sha256)
  const current=resolveStage('drake','adult',c)
  assert.equal(current.label,next.label)
  assert.equal(current.version,current.entry.version)
  assert.equal(delivered(c).current.filter(m=>m.architecture==='drake').length,1)
  assert.equal(reuseGate(current,new Map()),false)
  const p=families.find(p=>p.id==='drake')
  const summary=progress(p,c)
  assert.equal(summary.models,1)
  assert.equal(summary.steps.find(s=>s.label==='Animasjoner').value,8)
  assert.equal(summary.steps.find(s=>s.label==='Sluttkontroll').value,0)
  assert.equal(summary.percent,28)
})
test('the wingless profile applies only to the matching production version',()=>{
  const model=manifest.assets.find(m=>m.id==='drake-adult-base'&&m.version===1)
  const v={productionKey:'drake-adult-base@1',age:'adult',arch:'drake',category:'architecture',files:[{role:'model',ext:'glb',hash:model.file.sha256}]}
  const required=patch=>versionProfile(null,{...v,...patch},'architecture').animations
  assert.deepEqual(required({}),['idle','walk','bite'])
  for(const patch of [{arch:'classic'},{productionKey:'classic-adult-base@1'},{age:'young'},{species:'x'},{files:[]},
      {files:[{...v.files[0],hash:'a'.repeat(64)}]}])assert.ok(required(patch).includes('flap'))
})

test('Bevegelse 5 keeps all eight clips and has its own owner gate',()=>{
  const c=catalogue(manifest,plans,''),key='drake-adult-base'
  const old=c.all.find(m=>m.id===key&&m.version===1)
  const m=resolveStage('drake','adult',c)
  const row=revisions.get('drake/adult').find(r=>r.revision===5)
  assert.equal(m.label,'Bevegelse 5')
  assert.equal(m.version,2)
  assert.deepEqual(row.file,m.file)
  assert.equal(row.version,m.version)
  assert.equal(m.clips,11)
  assert.equal(row.clips,m.clips)
  assert.notEqual(old.file.sha256,m.file.sha256)
  assert.deepEqual(m.entry.clips.slice(0,8),old.clips)
  assert.deepEqual(m.entry.clips.slice(8).map(x=>x.name).sort(),['brace','lunge','turn'])
  const verdicts=new Map([[key+'@1',{source:'owner',status:'approved',sha256:old.file.sha256,scope:'reuse'}],[key+'@2',{source:'ai',status:'approved'}]])
  assert.equal(reuseGate(old,verdicts),true)
  assert.equal(reuseGate(m,verdicts),false)
  assert.equal(delivered(c).current.filter(x=>x.architecture==='drake').length,1)
  const summary=progress(families.find(p=>p.id==='drake'),c)
  assert.equal(summary.steps.find(s=>s.label==='Animasjoner').value,11)
  assert.equal(summary.steps.find(s=>s.label==='Sluttkontroll').value,0)
  assert.equal(summary.percent,30)
  const v={productionKey:key+'@2',age:'adult',arch:'drake',category:'architecture',files:[{role:'model',ext:'glb',hash:m.file.sha256}]}
  assert.deepEqual(versionProfile(null,v,'architecture').animations,['idle','walk','bite'])
  assert.ok(versionProfile(null,{...v,productionKey:key+'@1'},'architecture').animations.includes('flap'))
})
