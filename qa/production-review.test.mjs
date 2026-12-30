import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {openWorkspace,memoryDriver,digest} from '../docs/development-center/workspace.mjs'
import {catalogue,register,decisions,status,key,privateFile,verify,reuseGate,reviewStatus} from '../docs/development-center/production/registry.mjs'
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
test('an undone answer waits for the owner, also after an earlier request for changes',async()=>{
  const {m:plain,blob}=await sample(),m=reviewed(plain),ws=await workspace(),v=await register(ws,m,blob),lab={lab:'assets',version:v.id}
  // The model has an independent AI review, and is waiting for the owner.
  const seen=async()=>{const d=await decisions(ws,[m]);return [status(m,d),reviewStatus(m,d),reuseGate(m,d)]}
  assert.deepEqual(await seen(),['approved','ownerwait',false])
  const no=await ws.save('approval',{...lab,to:'rejected',verdict:'rejected',comment:'x'})
  assert.equal((await seen())[0],'changes')
  await ws.save('approval',{...lab,from:'rejected',to:'iteration',verdict:'reopened',clears:[no.id]})
  // Taken up again is work in progress, not a new question.
  assert.deepEqual(await seen(),['pending','pending',false])
  await ws.save('approval',{...lab,to:'approved',verdict:'approved',content:await contentHash(v),clears:[no.id]})
  assert.deepEqual(await seen(),['approved','approved',false])
  await ws.save('approval',{...lab,to:'testing',verdict:'withdrawn'})
  assert.deepEqual(await seen(),['pending','ownerwait',false])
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
  assert.equal(stats.percent,37)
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

import * as T from 'three'
import {spriteHash,spritePlayer} from '../docs/development-center/pipeline/sprite-player.mjs'
import {spriteGaze,spriteEyes,SPRITE_EYE_HASH} from '../docs/development-center/pipeline/sprite-eyes.mjs'
import {cruise} from '../docs/development-center/pipeline/sprite-cruise.mjs'

test('Sprite gaze and eyelids are limited to B and restore its material',()=>{
  const b=revisions.get('sprite/adult').find(m=>m.revision===2)
  assert.equal(b.file.sha256,spriteHash)
  assert.equal(SPRITE_EYE_HASH,spriteHash)
  const m=new T.MeshStandardMaterial({map:new T.Texture()})
  const before=m.onBeforeCompile,key=m.customProgramCacheKey
  assert.equal(spritePlayer(T,null,[],'other'),null)
  assert.equal(spritePlayer(T,new T.Group(),[],spriteHash),null)
  assert.equal(spriteEyes(T,m,'other'),null)
  assert.equal(m.onBeforeCompile,before)
  const eye=spriteEyes(T,m,spriteHash)
  assert.equal(spriteEyes(T,m,spriteHash),eye)
  assert.equal(eye.seek('idle',0),0)
  assert.equal(eye.seek('idle',1.89),1)
  assert.equal(eye.seek('idle',1.89,0),0)
  assert.deepEqual(spriteGaze('unknown',1),[0,0,0])
  assert.ok(spriteGaze('bite',.3)[1]<0)
  assert.ok(spriteGaze('takeoff',.3)[1]>0)
  assert.notEqual(m.customProgramCacheKey,key)
  eye.dispose()
  assert.equal(m.onBeforeCompile,before)
  assert.equal(m.customProgramCacheKey,key)
  m.map.dispose()
  m.dispose()
})

test('Sprite cruise loops the legs without editing the GLB tracks or damping the wings',()=>{
  const sample=name=>new T.VectorKeyframeTrack(name,[0,.5,1],[0,0,0,1,1,1,0,0,0])
  const original=new T.AnimationClip('glide',1,[sample('toesR.position'),sample('wingL.position')])
  const before=original.tracks[0].values.slice()
  const [legs,wings]=cruise(original).tracks
  assert.notDeepEqual(legs.values,before)
  assert.deepEqual(legs.values.slice(0,3),legs.values.slice(-3))
  assert.deepEqual(wings.values,before)
  assert.deepEqual(original.tracks[0].values,before)
})

import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {createHash} from 'node:crypto'

// Optional private input. Never commit the model or a path to it.
test('private Sprite Adult B · interrupts, seek, pause, blink and flight at four time steps',
    {skip:!process.env.SPRITE_ADULT_GLB},async()=>{
  const bin=readFileSync(process.env.SPRITE_ADULT_GLB)
  const sha=createHash('sha256').update(bin).digest('hex')
  assert.equal(sha,spriteHash)
  const eyes=spriteEyes
  const previous=['self','createImageBitmap'].map(k=>[k,Object.getOwnPropertyDescriptor(globalThis,k)])
  try{
    globalThis.self=globalThis
    globalThis.createImageBitmap=async()=>({width:1024,height:1024,close(){}})
    const {scene,animations}=await new GLTFLoader().parseAsync(bin.buffer.slice(bin.byteOffset,bin.byteOffset+bin.byteLength),'')
    const mesh=scene.getObjectByProperty('isSkinnedMesh',true),j=scene.getObjectByName('jaw')
    const sample=()=>mesh.skeleton.bones.flatMap(b=>[...b.position.toArray(),...b.quaternion.toArray(),...b.scale.toArray()]).concat(mesh.morphTargetInfluences)
    const start=sample()
    const gap=(a,b)=>Math.max(...a.map((v,i)=>Math.abs(v-b[i])))
    let switches=0
    const q=()=>j.quaternion.angleTo(new T.Quaternion())*180/Math.PI
    for (const h of [null,'',sha.slice(0,-1)+'0'])assert.equal(spritePlayer(T,scene,animations,h,{eyes,cruise}),null)
    const orig=mesh.material.onBeforeCompile
    for(const dt of [1/120,1/60,1/30,.1]){
     const p=spritePlayer(T,scene,animations,sha,{eyes,cruise})
     assert(p.blink)
     p.play('idle',1.89,false)
     assert.equal(p.expression[2],1)
     p.play('walk',dt,true)
     assert.equal(p.expression[2],1)
     p.advance(dt)
     p.play('bite',.3344,false)
     const ss=sample()
     p.play('idle',dt,true)
     assert(gap(ss,sample())<1e-5)
     p.play('bite',.3344,false)
     p.restart('bite')
     assert(gap(ss,sample())<1e-5)
     for(const [clip,next] of [['takeoff','hover'],['landing','idle']]){
      const d=animations.find(a=>a.name===clip).duration
      p.play(clip,d-.001,false)
      const before=sample()
      p.advance(.012)
      assert.equal(p.current,next)
      assert(gap(before,sample())<.02)
     }
     assert(p)
     let peak=0
     for (const clip of animations){
      p.play(clip.name,0,false)
      const keys=Array.from({length:21},(_,i)=>{p.play(clip.name,clip.duration*i/21,false);return sample()})
      for(let i=20;i>=0;i--){
       p.play(clip.name,clip.duration*i/21,false)
       assert(gap(keys[i],sample())<1e-5,clip.name+' seek')
      }
     }
     p.play('bite',.38*.88,false)
     const exact=sample()
     p.play('walk',0,true)
     p.restart('bite')
     p.play('bite',.04,true)
     p.blink.trigger()
     p.blink.update(.12)
     p.seek('bite',.04)
     const scrubbed=sample()
     p.seek('idle',.1)
     p.seek('bite',.04)
     assert(gap(scrubbed,sample())<1e-6&&!p.blink.active)
     p.seek('bite',.38*.88)
     assert(gap(exact,sample())<1e-6)
     const open=q()
     assert(open>14)
     let old=sample();p.play('idle',0,true)
     assert(gap(old,sample())<1e-5)
     const held=q()
     p.play('idle',.082,true);old=sample()
     const mid=q()
     assert(mid>1&&mid<held)
     p.play('idle',.082,false)
     if(p.blink){
      p.blink.trigger();for(let k=0;k<32;k++){p.blink.update(.01);p.play('idle',.082,false)}
     }
     assert(gap(old,sample())<1e-6,'paused')
     p.play('startle',0,true)
     assert(gap(old,sample())<1e-5,'reinterrupt')
     p.play('idle',0,true)
     for(let t=dt;t<.45;t+=dt)p.play('idle',t,true)
     assert(q()<.05)
     const order=['bite','idle','walk','idle','walk','startle','flap','takeoff','hover','flight','glide','flight','glide','landing','idle','tail']
     let last=null
     for(let i=0;i<3;i++)for(let name of order){
      old=sample()
      p.play(name,0,true)
      if(last&&last!==name){peak=Math.max(peak,gap(old,sample()));switches++}
      last=name
      for(let t=dt;t<.401;t+=dt){p.play(name,t,true);assert(sample().every(Number.isFinite))}
     }
     assert(peak<1e-5)
     p.dispose()
     assert(gap(start,sample())<1e-5)
     assert.equal(mesh.material.onBeforeCompile,orig)
    }
    assert.equal(switches,188)
  }finally{
    for(const [k,d] of previous)if(d)Object.defineProperty(globalThis,k,d);else delete globalThis[k]
  }
})

test('Serpent A1 M11b is a new trial, separate from the archive and its phone report',async()=>{
  const {serpentReview,serpentCard,isM11b}=await import('../docs/development-center/pipeline/serpent-review.mjs')
  const {archived}=await import('../docs/development-center/pipeline/history.mjs')
  const {delivered}=await import('../docs/development-center/pipeline/deliveries.mjs')
  const c=delivered({current:[],all:[]}),p=families.find(p=>p.id==='serpent')
  const m=forStage('serpent','adult',c)
  assert.ok(isM11b(m))
  assert.equal(m.file.sha256,'85a884fdd3846f5d89674c6d07aaa92fa355c10c741b701612681b58ee1ed22f')
  assert.equal(m.file.bytes,1334048)
  const identities=new Set([m.file.sha256])
  for(const age of p.stages){
    if(age!=='adult')assert.equal(forStage('serpent',age,c),undefined)
    for(const key of ['sjokrone','coilback']){
      const old=archived('serpent',age,key)
      assert.equal(serpentReview(old),null)
      identities.add(old.file.sha256)
    }
  }
  assert.equal(identities.size,7)
  for(const mobile of [false,true]){
    const r=progress(p,c,undefined,mobile)
    assert.equal(r.percent,27)
    assert.deepEqual(r.steps.map(s=>s.value),[3,1,1,11,2,0,0,0,0,0,0])
  }
  const key='version-serpent-adult-'+m.file.sha256.slice(0,12)+'-b'
  const alias='serpent-adult-m11b'
  assert.equal(serpentReview(m),'#modell/'+alias+'?v='+key)
  const a={id:'asset-example',type:'asset',arch:'serpent',age:'adult'}
  const f={role:'model',hash:m.file.sha256,bytes:m.file.bytes,ext:'glb'}
  const v={...a,id:key,asset:a.id,type:'version',lab:'assets',letter:'B',files:[f]}
  const ws={get:id=>id===a.id?a:id===key?v:undefined}
  assert.equal(serpentCard(ws,alias,key),a.id)
  assert.equal(serpentCard(ws,a.id,key),a.id)
  assert.equal(serpentCard(ws,alias,null),null)
  assert.equal(serpentCard(ws,'other',key),null)
  assert.equal(serpentCard(ws,a.id,'version-earlier'),a.id)
  for(const bad of [undefined,{...v,letter:'A'},{...v,kind:'turnaround'},{...v,age:'young'},{...v,deleted:true},{...v,files:[{...f,bytes:1}]},{...v,files:[{...f,hash:'1'.repeat(64)}]}]){
    const missing={get:id=>id===a.id?a:bad}
    for(const route of [a.id,alias])assert.equal(serpentCard(missing,route,key),null)
  }
})

test('Vent pauses this exact review, blocks a racing yes and can be undone',async()=>{
  const {m:base,blob}=await sample(),m=reviewed(base),ws=await workspace(),v=await register(ws,m,blob)
  const answer={lab:'assets',version:v.id,content:await contentHash(v)}
  const pause=await ws.save('approval',{...answer,to:'deferred',verdict:'deferred'})
  const state=async()=>{const d=await decisions(ws,[m]);return [reviewStatus(m,d),reuseGate(m,d)]}
  assert.deepEqual(await state(),['deferred',false])
  await ws.save('approval',{...answer,to:'approved',verdict:'approved',clears:[]})
  assert.deepEqual(await state(),['deferred',false])
  await ws.save('approval',{...answer,to:'testing',verdict:'withdrawn',clears:[pause.id]})
  assert.deepEqual(await state(),['ownerwait',false])
  await ws.save('approval',{...answer,to:'approved',verdict:'approved',scope:'same',clears:ws.all('approval').map(a=>a.id)})
  assert.deepEqual(await state(),['approved',false])
})

test('a later delivery does not remove a deferred exact revision from Vurder',async()=>{
  const {reviewModels}=await import('../docs/development-center/production/home.mjs')
  const {m,blob}=await sample(),ws=await workspace(),v=await register(ws,m,blob)
  const newer={...m,version:m.version+1}
  const c={current:[newer],all:[m,newer]}
  await ws.save('approval',{lab:'assets',version:v.id,content:await contentHash(v),to:'deferred',verdict:'deferred'})
  const list=reviewModels(c,'deferred'),d=await decisions(ws,list)
  assert.deepEqual(list.filter(x=>reviewStatus(x,d)==='deferred'),[m])
  assert.deepEqual(reviewModels(c,'pending'),[newer])
})

test('only explicit Studio reuse for the exact bytes can extend an earlier answer',async()=>{
  const {m,blob}=await sample(),ws=await workspace(),v=await register(ws,m,blob)
  const yes={lab:'assets',version:v.id,to:'approved',verdict:'approved',content:await contentHash(v)}
  const check=async expected=>{
    const d=await decisions(ws,[m]),exports=await assetPages(ws)
    const a=JSON.parse(exports['assets/'+v.asset+'.json'])
    const index=JSON.parse(exports['assets/INDEX.json']).assets.find(r=>r.id===v.asset)
    assert.equal(reuseGate(m,d),expected)
    assert.equal(reuseGate({...m,file:{...m.file,sha256:'b'.repeat(64)}},d),false)
    assert.equal(a.reuseApproved,expected)
    assert.equal(index.reuseApproved,expected)
    assert.equal(a.versions[0].reuseApproved,expected)
  }
  // Neither old yes nor descriptive text grants the right to derive other assets.
  const old=await ws.save('approval',{...yes,id:'approval-aaa',comment:'Kan brukes til nye ting'})
  await check(false)
  const chat=await ws.save('approval',{...yes,source:'chat',scope:'reuse',clears:[old.id]})
  await check(false)
  const same=await ws.save('approval',{...yes,source:'studio',scope:'same'})
  await check(false)
  const grant={...yes,source:'studio',scope:'reuse',clears:[old.id,chat.id,same.id]}
  await ws.save('approval',{...grant,id:'approval-zzz'})
  await check(true)
  // An offline same-model answer missed when confirming must take precedence.
  const late=await ws.save('approval',{...yes,source:'studio',scope:'same'})
  await check(false)
  await ws.save('approval',{...grant,clears:[...grant.clears,late.id]})
  await check(true)
  await ws.save('approval',{lab:'assets',version:v.id,verdict:'withdrawn',to:'testing'})
  await check(false)
})
