import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {DURATION} from '../docs/lab/motion.mjs'

const bytes=await readFile(new URL('../docs/lab/ember/Embertail.glb',import.meta.url))
const {scene,animations,parser}=await new GLTFLoader().parseAsync(
  bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
const skin=scene.getObjectByProperty('isSkinnedMesh',true)

test('Embertail download is self-contained, painted and rigged',()=>{
  const {asset,buffers,images=[],skins}=parser.json
  assert.equal(asset.version,'2.0')
  assert.equal(buffers.length,1)
  assert.ok([...buffers,...images].every(entry=>!entry.uri))
  assert.equal(skins.length,1)
  const joints=skin.skeleton.bones
  assert.equal(new Set(joints.map(j=>j.name)).size,joints.length)
  assert.equal(scene.getObjectByName('Jaw').parent.name,'Head')
  assert.ok(scene.getObjectByName('Breath_socket').isBone)
  scene.traverse(node=>{
    if(!node.isMesh)return
    assert.ok(node.isSkinnedMesh && node.material.vertexColors)
    const {position,normal,color,skinIndex,skinWeight}=node.geometry.attributes
    assert.ok(position.count>0 && node.geometry.index.count>0)
    for(const attr of [normal,color,skinIndex,skinWeight])assert.equal(attr.count,position.count)
  })
  assert.equal(animations.length,4)
})

const movement={
  Idle:['Left_eyelid.scale','Right_eyelid.scale'],
  Walk:['Front_L_paw.quaternion','Hind_R_paw.quaternion'],
  Flight:['Right_wing.quaternion','Left_wing.quaternion'],
  Strike:['Jaw.quaternion','Breath_socket.position']
}
for(const [name,targets] of Object.entries(movement)){
  test('Embertail GLB '+name+' moves its joints and closes the loop',()=>{
    const clip=animations.find(c=>c.name===name)
    assert.ok(clip?.validate())
    assert.ok(Math.abs(clip.duration-DURATION[name.toLowerCase()])<1e-5)
    const moving=new Set()
    for(const track of clip.tracks){
      const {times,values}=track,size=track.getValueSize()
      assert.ok(scene.getObjectByName(track.name.split('.')[0])?.isBone,track.name)
      assert.equal(times[0],0)
      assert.equal(times.at(-1),clip.duration)
      assert.ok(values.every(Number.isFinite))
      for(let i=0;i<size;i++)assert.ok(Math.abs(values[i]-values.at(i-size))<1e-5,track.name)
      if(values.some((v,i)=>Math.abs(v-values[i%size])>.01))moving.add(track.name)
    }
    for(const target of targets)assert.ok(moving.has(target),target)
  })
}
