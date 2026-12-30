import test from 'node:test'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import * as T from 'three'
import {inspectPlayer} from '../studio/development-center/player-profile.mjs'
import {orientModel,playbackSettings,profileFor,profileForHash} from '../docs/development-center/pipeline/player-profile.mjs'
import {rigPlayer} from '../docs/development-center/pipeline/rig-player.mjs'
import {revisions} from '../docs/development-center/pipeline/deliveries.mjs'
import profiles from '../docs/development-center/pipeline/player-profiles.json' with {type:'json'}

const sample=new URL('../docs/lab/ember/Embertail.glb',import.meta.url)
const cli=new URL('../studio/development-center/player-profile.mjs',import.meta.url)
const current=id=>revisions.get(id+'/adult')[0]

test('player command reads one GLB and emits facts, no paths, calibration guesses or owner decisions',()=>{
  const bytes=readFileSync(sample)
  const facts=inspectPlayer(bytes)
  const result=execFileSync(process.execPath,[fileURLToPath(cli),fileURLToPath(sample)],{encoding:'utf8'})
  assert.deepEqual(JSON.parse(result),facts)
  assert.doesNotMatch(result,/Embertail|assetId|approval|[A-Za-z]:\\/)
  assert.deepEqual(facts.file,{sha256:createHash('sha256').update(bytes).digest('hex'),bytes:bytes.length})
  assert.deepEqual(facts.clips.map(c=>c.name),['Idle','Walk','Flight','Strike'])
  assert.equal(facts.start,'Idle')
  assert.equal(facts.eyelids,null)
  assert.equal(facts.camera,null)
  assert.equal(facts.bones,40)
  assert.ok(facts.bounds.size[1]>0&&facts.triangles>0)
  assert.throws(()=>inspectPlayer(bytes.subarray(0,16)))
})

test('only exact releases get the calibrated view, transition and orientation',()=>{
  const sprite=current('sprite'),drake=current('drake'),coil=current('serpent')
  const fake={...sprite,file:{...sprite.file,bytes:sprite.file.bytes+1}}
  let angle=0
  const scene={root:{rotateY:x=>angle+=x}}
  for(const row of profiles.files){
    assert.match(row.file.sha256,/^[a-f0-9]{64}$/)
    assert.ok(Number.isSafeInteger(row.file.bytes)&&row.file.bytes>0)
    if(row.calibration)assert.ok(Object.hasOwn(profiles.calibrations,row.calibration))
    if(row.clips)assert.ok(row.start===null||row.clips.some(c=>c.name===row.start))
  }
  assert.equal(profileFor(fake),undefined)
  assert.equal(profileForHash(sprite.file.sha256.slice(0,8)),undefined)
  assert.equal(playbackSettings(fake).camera,undefined)
  assert.equal(playbackSettings(coil).camera.yaw,136)
  assert.equal(playbackSettings(drake).manualBlink,true)
  const pair=playbackSettings(revisions.get('sprite/adult')[1],sprite)
  assert.deepEqual(pair.next,{takeoff:'hover',landing:'idle'})
  assert.equal(pair.camera.yaw,73)
  assert.deepEqual(pair.sides,['right','front','left'])
  orientModel(fake,scene)
  orientModel(drake,scene)
  assert.equal(angle,0)
  orientModel(sprite,scene)
  assert.equal(angle,-Math.PI/2)
})

function standIn(){
  const root=new T.Group()
  const mesh=new T.SkinnedMesh(new T.BufferGeometry(),new T.MeshStandardMaterial({map:new T.Texture()}))
  const bones=Array.from({length:44},(_,i)=>{
    const bone=new T.Bone()
    bone.name=i?'joint'+i:'jaw'
    root.add(bone)
    return bone
  })
  root.add(mesh)
  mesh.bind(new T.Skeleton(bones))
  mesh.morphTargetInfluences=[0]
  mesh.morphTargetDictionary={mouth:0}
  mesh.name='face'
  const clips=['idle','bite','takeoff','hover','landing','walk','tail','flap','glide','flight','startle'].map(name=>{
    const x=name==='bite'?1:0
    return new T.AnimationClip(name,2,[
      new T.VectorKeyframeTrack('jaw.position',[0,1,2],[0,0,0,0,x,0,0,0,0]),
      new T.NumberKeyframeTrack('face.morphTargetInfluences[0]',[0,1,2],[0,x,0])
    ])
  })
  return {root,mesh,clips,jaw:bones[0]}
}

test('shared player handles interruption, explicit seek, missing clips, one-shots and cleanup on a stand-in',()=>{
  const {root,mesh,clips,jaw}=standIn()
  const hash=current('sprite').file.sha256
  const original=mesh.material.onBeforeCompile
  assert.equal(rigPlayer(T,root,clips,hash.slice(0,10)),null)
  assert.equal(rigPlayer(T,root,clips.slice(1),hash),null)
  const p=rigPlayer(T,root,clips,hash)
  assert.ok(p.blink)
  p.show('bite',1,false,'seek')
  assert.equal(jaw.position.y,1)
  p.show('walk',0,true,'start')
  assert.equal(jaw.position.y,1)
  p.advance(.09)
  assert.ok(Math.abs(jaw.position.y-.5)<1e-6)
  assert.ok(Math.abs(mesh.morphTargetInfluences[0]-.5)<1e-6)
  p.show('walk',.09,false,'seek')
  assert.equal(jaw.position.y,0)
  p.show('bite',1,false,'seek')
  p.show(null,0,false,null,true)
  assert.equal(jaw.position.y,0)
  p.show('idle',1.89,false,'seek')
  assert.equal(p.expression[2],1)
  for(const [name,target] of [['takeoff','hover'],['landing','idle']]){
    p.seek(name,1.99)
    p.advance(.025)
    assert.equal(p.current,target)
  }
  p.dispose()
  assert.equal(mesh.material.onBeforeCompile,original)
  assert.equal(mesh.morphTargetInfluences[0],0)
  mesh.material.map.dispose()
  mesh.material.dispose()
  mesh.geometry.dispose()
})
