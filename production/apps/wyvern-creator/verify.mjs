// node apps/wyvern-creator/verify.mjs /path/to/verified/wyvern/directory
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { identify } from '../dragon-creator-model/index.mjs'
import { change, checkDraft, fresh } from '../dragon-creator-ui/drafts.mjs'
import { installWyvern,bindWyvern, attachWyvern, wyvernFeatures, wyvernExamples, wyvernTrial } from './index.mjs'
import { order } from './registry.mjs'

globalThis.self ??= globalThis
globalThis.createImageBitmap ??= async()=>({})
const unregister=installWyvern()
const defaults=Object.fromEntries(wyvernFeatures.map(f=>[f.id,f.neutral]))
const vector = new T.Vector3()
function visibleTriangles(scene){
 let n=0
 scene.traverseVisible(m=>{
  if(!m.isMesh)return
  const g=m.geometry,offset=g.drawRange.start
  n+=Math.min((g.index?.count??g.attributes.position.count)-offset,g.drawRange.count)/3
 })
 return n
}
for(const id of ['baby','young','adult']){
 const bytes=Uint8Array.from(readFileSync(join(process.argv[2],id+'.glb'))).buffer
 const profile=await identify(bytes)
 assert.equal(profile.id,'wyvern-'+id)
 const {scene,animations}=await new GLTFLoader().parseAsync(bytes,'')
 const mesh=scene.getObjectByName('Wyvern')
 const original=mesh.geometry
 const copy=original.attributes.position.array.slice()
 const wing=scene.getObjectByName('Fitted')
 const previous=wing?.geometry
 const mixer=new T.AnimationMixer(scene)
 const actions=new Map(animations.filter(c=>c.name!=='wyvern').map(c=>[c.name,mixer.clipAction(c)]))
 assert.equal(actions.size,11)
 const controller=bindWyvern({mesh,profile})
 const ext=attachWyvern({mesh,profile,controller,actions,scene,material:mesh.material,THREE:T})
 const stats={id,poses:0,maximum:0,trial:0,open:0}
 function sample(name,u,trial=false){
  controller.beforePose()
  mixer.stopAllAction()
  const a=actions.get(name)
  a.reset().play()
  mixer.setTime(a.getClip().duration*u)
  controller.afterPose()
  scene.updateMatrixWorld(true)
  ext.beforeRender({time:mixer.time,clip:name,camera:new T.PerspectiveCamera(),height:780,clay:false})
  const n=visibleTriangles(scene)
  if(trial)stats.trial=Math.max(stats.trial,n)
  stats.maximum=Math.max(stats.maximum,n)
  if(name==='bite'&&u===.31){
   assert.ok(controller.mouth.visible)
   stats.open++
  }
  scene.traverseVisible(m=>{
   if(!m.isSkinnedMesh)return
   const g=m.geometry
   assert.equal(g.attributes.position.count,g.attributes.skinIndex.count)
   for(let i=0;i<g.attributes.position.count;i+=43){
    m.getVertexPosition(i,vector)
    assert.ok(vector.toArray().every(Number.isFinite),[name,u,m.name,i].join('/'))
   }
  })
  stats.poses++
 }
 for(const [i,patch] of [...wyvernExamples.map(e=>e.patch),wyvernTrial].entries()){
  const draft=change(fresh(profile.id),patch)
  assert.deepEqual(checkDraft(JSON.parse(JSON.stringify(draft)),true),draft)
  const v=draft.extras.wyvern.values
  ext.apply(v)
  for(const name of actions.keys())for(const u of [.1,.31,.79])sample(name,u,i===12)
  for(const k of order)assert.notEqual(v[k],'none')
 }
 ext.apply(defaults)
 sample('idle',0)
 assert.ok(!controller.mouth.visible)
 assert.equal(visibleTriangles(scene),[16302,16172,18038][['baby','young','adult'].indexOf(id)])
 ext.dispose()
 controller.dispose()
 mixer.stopAllAction()
 assert.equal(mesh.geometry,original)
 assert.deepEqual(original.attributes.position.array,copy)
 assert.equal(wing?.geometry,previous)
 assert.ok(!scene.getObjectByName('WyvernSpecials'))
 console.log(stats)
}
unregister()
