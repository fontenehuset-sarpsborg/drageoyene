import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile,stat} from 'node:fs/promises'
import {DURATION,FRAMES,travel,projected} from '../docs/lab/motion.mjs'
import {poses} from '../docs/lab/poses.mjs'

const path=name=>new URL('../docs/lab/'+name,import.meta.url)
test('The lab does not inflate the main game cache or write progress',async()=>{
 const main=await readFile(new URL('../docs/sw.js',import.meta.url),'utf8')
 const sw=await readFile(path('sw.js'),'utf8')
 assert.ok(!main.includes('./lab/'))
 const files=JSON.parse(sw.match(/const files=(.+)/)[1].replaceAll("'",'"'))
 assert.ok(files.includes('export.mjs')&&!files.includes('Embertail.glb'))
 for(const f of files)assert.ok((await stat(path(f==='./'?'index.html':f))).size)
 const app=await readFile(path('ui.mjs'),'utf8')
 assert.doesNotMatch(app,/localStorage|indexedDB|supabase|player_progress/)
})

test('All baked motions have matching WebP cells and valid jaw coordinates',async()=>{
 for(const [mode,count] of Object.entries(FRAMES)){
  const file=await readFile(path(mode+'.webp'))
  assert.equal(file.toString('ascii',8,16),'WEBPVP8X')
  assert.equal(1+file.readUIntLE(24,3),poses.sizes.w*4)
  assert.equal(1+file.readUIntLE(27,3),poses.sizes.h*Math.ceil(count/4))
  assert.equal(poses.mouth[mode].length,count)
  for(const [i,pt] of poses.mouth[mode].entries()){
   const phase=i/count
   const {x,y,z}=travel(mode,phase*DURATION[mode],phase)
   assert.ok(pt.every(Number.isFinite)&&projected(x,y,z,0).every(Number.isFinite))
   assert.ok(Math.abs(pt[0])<2.87&&pt[1]>0&&pt[1]<4.11)
  }
 }
})
test('Export is a self-contained skinned glTF with complete named actions',async()=>{
 const bytes=await readFile(path('Embertail.glb'))
 assert.equal(bytes.toString('ascii',0,4),'glTF')
 assert.equal(bytes.readUInt32LE(4),2)
 assert.equal(bytes.readUInt32LE(8),bytes.length)
 const doc=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)))
 assert.equal(doc.buffers.length,1)
 assert.equal(doc.buffers[0].uri,undefined)
 assert.equal(doc.skins.length,1)
 const joints=doc.skins[0].joints
 assert.equal(joints.length,19)
 const names=joints.map(i=>doc.nodes[i].name)
 for(const joint of ['Head','Jaw','Ember','WingFar','WingNear','Tail','FrontNearFoot'])assert.ok(names.includes(joint))
 let triangles=0
 for(const m of doc.meshes[0].primitives){
  for(const attr of ['JOINTS_0','WEIGHTS_0','POSITION','COLOR_0','NORMAL'])assert.ok(doc.accessors[m.attributes[attr]])
  triangles+=doc.accessors[m.indices].count/3
 }
 assert.ok(triangles>10000&&triangles<=45000)
 assert.deepEqual(doc.animations.map(a=>a.name.toLowerCase()),Object.keys(DURATION))
 for(const a of doc.animations){
  assert.equal(a.channels.length,joints.length*3)
  const duration=doc.accessors[a.samplers[0].input].max[0]
  assert.ok(Math.abs(duration-DURATION[a.name.toLowerCase()])<1e-5)
  assert.ok(a.channels.every(c=>joints.includes(c.target.node)))
 }
})
