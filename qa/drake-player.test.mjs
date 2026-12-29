import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {drakePlayer} from '../docs/development-center/pipeline/drake-player.mjs'

import {gaze} from '../docs/development-center/pipeline/drake-eyes.mjs'
import assets from '../production/data/assets.json' with {type:'json'}

const amber='b0fbafdecf83b5ea1b5a8cbd4cdb7cab3783f87386a888e957e2764f5a80ab38'
const next=assets.assets.find(m=>m.id==='drake-adult-base'&&m.version===2)?.file.sha256
const previous='76c87f03af28b4174f88ca7b4d9a06317342070382025e531a8efacef4bc94f6'
const degrees=(a,b)=>T.MathUtils.radToDeg(a.angleTo(b))

// A tiny stand-in rig exercises the viewer without publishing private models.
function fixture(){
  const root=new T.Group(),mesh=new T.SkinnedMesh(new T.BufferGeometry(),new T.MeshStandardMaterial())
  const bones=[]
  function bone(name,parent,x=0,y=0){
    const node=new T.Bone()
    node.name=name
    parent.add(node)
    node.position.set(x,y,0)
    bones.push(node)
    return node
  }
  const head=bone('head',root),jaw=bone('jaw',head)
  for(const side of ['L','R'])for(const [a,b,c] of [['upperarm','forearm','hand'],['thigh','shin','hock']]){
    const top=bone(a+side,root,0,1.6)
    bone(c+side,bone(b+side,top,.25,-.7),-.25,-.9)
  }
  root.add(mesh)
  mesh.bind(new T.Skeleton(bones))
  const clips=['idle','bite','walk'].map(name=>{
    const q=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),name==='bite'?-.5:0)
    const track=new T.QuaternionKeyframeTrack('jaw.quaternion',[0,1,6],[0,0,0,1,...q.toArray(),0,0,0,1])
    return new T.AnimationClip(name,6,[track])
  })
  return {root,clips,mesh,jaw}
}

test('Drake face is bound to exact exports, supports paused blink and releases shader hooks',()=>{
  const {root,clips,mesh}=fixture(),material=mesh.material,original=material.onBeforeCompile,key=material.customProgramCacheKey
  for(const id of [null,undefined,amber.slice(0,8),amber.slice(0,-1)+'9'])assert.equal(drakePlayer(T,root,clips,id),null)
  assert.equal(material.onBeforeCompile,original)
  for(const hash of [previous,amber,next]){
    const p=drakePlayer(T,root,clips,hash)
    const shader={uniforms:{},vertexShader:'#include <begin_vertex>',fragmentShader:'#include <map_fragment>'}
    material.onBeforeCompile(shader)
    const {uBlink,uLook}=shader.uniforms
    assert.match(shader.fragmentShader,/eyeRoom/)
    assert.match(shader.vertexShader,/vEye =/)
    p.play('idle',1.8,false)
    assert.equal(uBlink.value,1)
    p.play('idle',1,false)
    assert.ok(uLook.value.x>0)
    assert.equal(uBlink.value,0)
    p.blink.trigger()
    p.blink.update(.1)
    assert.equal(uBlink.value,1)
    p.blink.update(.2)
    assert.equal(p.blink.active,false)
    assert.equal(uBlink.value,0)
    p.play('idle',1.8,false)
    assert.equal(uBlink.value,1)
    p.dispose()
    assert.equal(material.onBeforeCompile,original)
    assert.equal(material.customProgramCacheKey,key)
  }
})

test('interruption starts from the visible jaw even during an earlier blend, seeking restores the authored frame',()=>{
  const {root,clips,jaw}=fixture(),p=drakePlayer(T,root,clips,amber)
  p.play('bite',1,false)
  const open=jaw.quaternion.clone()
  assert.ok(degrees(open,new T.Quaternion())>28)
  p.play('walk',0)
  assert.ok(degrees(open,jaw.quaternion)<.05)
  p.play('walk',.15)
  const half=jaw.quaternion.clone()
  assert.ok(Math.abs(degrees(half,open)-14.32)<.05)
  p.play('walk',.15,false)
  assert.ok(degrees(half,jaw.quaternion)<.05)
  p.play('bite',0)
  assert.ok(degrees(half,jaw.quaternion)<.05)
  p.play('bite',1,false)
  assert.ok(degrees(open,jaw.quaternion)<.05)
  p.play('idle',0,false)
  assert.ok(degrees(jaw.quaternion,new T.Quaternion())<.05)
  p.dispose()
})

test('a planted paw takes a recovery step before being dragged beyond reach',()=>{
  // The fixture has no authored leg swing. It forces the solver to release a
  // planted paw on its own, even if the resumed clip does not lift it in time.
  for(const hz of [30,48,60,120]){
    const {root,clips}=fixture(),p=drakePlayer(T,root,clips,amber)
    const hock=root.getObjectByName('hockR'),pos=new T.Vector3()
    p.play('walk',1,false)
    for(let n=1;n<=hz/6;n++)p.play('idle',n/hz)
    let lift=0
    for(let n=1;n<=2*hz;n++){
      p.play('walk',n/hz)
      hock.getWorldPosition(pos)
      lift=Math.max(lift,pos.y)
    }
    assert.ok(lift>.05,'missing recovery step at '+hz+' Hz')
    assert.ok(pos.length()<.002,'foot failed to rejoin clip at '+hz+' Hz')
    p.dispose()
  }
})

test('a comparison without this clip returns to rest even from a paused bite at time zero',()=>{
  const {root,clips,jaw}=fixture(),p=drakePlayer(T,root,clips,amber)
  for(const paused of [false,true]){
    p.play('bite',1,false)
    if(paused){p.play('idle',0);p.play('idle',0,false)}
    assert.ok(degrees(jaw.quaternion,new T.Quaternion())>28)
    for(let n=0;n<60;n++)p.rest()
    assert.ok(degrees(jaw.quaternion,new T.Quaternion())<.01)
    assert.equal(p.travel,0)
    p.play('bite',1,false)
    assert.ok(degrees(jaw.quaternion,new T.Quaternion())>28)
  }
  p.dispose()
})
test('the three grounded gestures lead with the eyes and end at rest after seeking',()=>{
  for(const [name,at,end] of [['brace',.41,2.5],['turn',.34,4.5],['lunge',.40,2]]){
    const aim=gaze(name,at)
    assert.ok(Math.hypot(aim[0],aim[1])>.15)
    assert.deepEqual(gaze(name,end),[0,0,0])
    assert.deepEqual(gaze(name,at),aim)
    assert.deepEqual(gaze(name,0),[0,0,0])
  }
  assert.equal(gaze('lunge',.92)[2],0)
})

// DRAKE_GLB=<private amber file> node --test qa/drake-player.test.mjs
// GLTFLoader reads the actual clip, skin and joints. No GPU or image decode here.
async function openFile(path){
  const bytes=readFileSync(path),hash=createHash('sha256').update(bytes).digest('hex')
  assert.ok([amber,previous,next].includes(hash),'Uncalibrated rig')
  const oldSelf=globalThis.self,oldBitmap=globalThis.createImageBitmap
  try{
    globalThis.self=globalThis
    globalThis.createImageBitmap=async()=>({width:1024,height:1024})
    const {scene:root,animations:clips}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')
    const mesh=root.getObjectByProperty('isSkinnedMesh',true)
    assert.equal(mesh.skeleton.bones.length,37)
    return {root,mesh,clips,hash}
  }finally{
    globalThis.self=oldSelf
    globalThis.createImageBitmap=oldBitmap
  }
}

test('private Drake · interrupted bite and all clip changes at four time steps', {skip:!process.env.DRAKE_GLB},async t=>{
  const {root,clips,mesh,hash}=await openFile(process.env.DRAKE_GLB),p=drakePlayer(T,root,clips,hash)
  const jaw=root.getObjectByName('jaw')
  for(const next of ['idle','walk']){
    p.play('bite',.64,false)
    const opened=jaw.quaternion.clone()
    let step=0,prev=opened
    for(let n=1;n<=18;n++){
      p.play(next,n/60)
      step=Math.max(step,degrees(jaw.quaternion,prev))
      prev=jaw.quaternion.clone()
    }
    const closed=jaw.quaternion.clone()
    assert.ok(degrees(opened,closed)>28 && step<2.5)
    p.play(next,.3,false)
    assert.ok(degrees(closed,jaw.quaternion)<.05)
    t.diagnostic(next+' · max jaw step at 60 Hz '+step.toFixed(3)+'°')
  }
  // Claude's motion 4 measurement: track the same sole vertices at 48 Hz,
  // compensating for the ground speed during changes into and out of walk.
  const positions=mesh.geometry.attributes.position,soles=[[],[],[],[]],selected=[]
  let low=Infinity
  for(let i=0;i<positions.count;i++){
    const x=positions.getX(i),y=positions.getY(i),z=positions.getZ(i)
    if(y<.02&&Math.abs(z)>.3){
      soles[(x>.3?0:1)+(z<0?0:2)].push(selected.push(i)-1)
      low=Math.min(low,y)
    }else if(i%331===0)selected.push(i)
  }
  assert.ok(soles.every(x=>x.length>0))
  const home=soles.map(ids=>ids.reduce((s,i)=>s+positions.getY(selected[i]),0)/ids.length)
  const game=['idle','shift','walk','bite'],names=[...game,'lift','neck','gape','tail']
  if(hash===next){
    game.push('brace','turn','lunge')
    names.push('brace','turn','lunge')
  }
  assert.deepEqual(clips.map(c=>c.name).sort(),[...names].sort())
  const peak={under:0,slide:0,jerk:0},worst={}
  function measure(key,n,scenario){
    if(n>peak[key]){peak[key]=n;worst[key]=scenario}
  }
  let count=0
  function inspect(a,share,b,c,hz,pause=1/6){
    const dt=1/hz,turn=Math.round(hz*pause),pre=Math.round(hz/16)
    count++
    const start=share*clips.find(x=>x.name===a).duration,scenario=[a,share,b,c].filter(Boolean).join(' ')
    let travel=0
    const frames=[],anchor=[]
    for(let n=-pre;n<=Math.round(58*hz/48);n++){
      if(n<=0)p.play(a,start+n*dt,n!==-pre)
      else if(c&&n>turn)p.play(c,(n-turn)*dt)
      else p.play(b,n*dt)
      travel+=p.travel*dt
      const points=selected.map(i=>{
        const v=mesh.getVertexPosition(i,new T.Vector3())
        v.x+=travel
        return v
      })
      if(hz===48)frames.push(points)
      if(frames.length>4){
        const m=frames.at(-3),first=frames.shift()
        for(const [i,v] of points.entries()){
          const jerk=v.clone().add(first[i]).addScaledVector(m[i],-2).length()
          assert.ok(Number.isFinite(jerk),scenario)
          measure('jerk',jerk,scenario)
        }
      }
      for(const [i,ids] of soles.entries()){
        const mean=new T.Vector3()
        for(const j of ids){mean.add(points[j]);measure('under',low-points[j].y,scenario)}
        mean.divideScalar(ids.length)
        if(mean.y<home[i]+.006){
          anchor[i]??=mean
          measure('slide',Math.hypot(mean.x-anchor[i].x,mean.z-anchor[i].z),scenario)
        }else anchor[i]=null
      }
    }
  }
  // A restart at 35% of a stride after a 1/6 second stop exposed slipping at
  // 120 Hz. Half speed at 60 fps can give the same sampling. Compare the same
  // times, not frame numbers. Keep the four-frame jerk interval at 48 Hz.
  for(const hz of [48,30,60,120]){
    count=0
    peak.under=peak.slide=peak.jerk=0
    for(const key of Object.keys(worst))delete worst[key]
    for(const a of names)for(const b of names)if(a!==b){
      for(const share of game.includes(a)&&game.includes(b)?[.1,.3,.5,.7,.9]:[.3])inspect(a,share,b,null,hz)
    }
    for(const a of game)for(const b of game)for(const c of game)if(a!==b&&b!==c)inspect(a,.35,b,c,hz)
    // Resume before the pivot has started. Extending this fade slides a rear foot.
    if(hash===next)inspect('walk',83/128,'turn','walk',hz,1/15)
    assert.equal(count,hash===next?531:140)
    t.diagnostic(JSON.stringify({hz,count,peak:hz===48?peak:{under:peak.under,slide:peak.slide},worst}))
    for(const [k,limit] of Object.entries({under:.05,slide:.06,jerk:.30})){
      if(k!=='jerk'||hz===48)assert.ok(peak[k]<limit,hz+' Hz '+k+' '+peak[k]+' '+worst[k])
    }
  }
  p.dispose()
})
