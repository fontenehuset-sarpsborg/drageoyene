// Build a fresh rig for the downloadable asset. Export never changes the pose
// or material instances in the interactive scene.
import * as T from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {makeEmber} from './ember'

type Dragon = ReturnType<typeof makeEmber>
const motions = {idle:3, walk:1.1, flight:1.35, strike:1.42}
type Motion = keyof typeof motions

// Rigid attachments reproduce the procedural model's pivot hierarchy, while a
// glTF skin gives Blender an editable armature and a single vertex-painted mesh.
function bindRig(root:T.Group){
  root.updateMatrixWorld(true)
  const pivots:T.Group[]=[], bones:T.Bone[]=[]
  const materials:T.Material[]=[], parts:T.BufferGeometry[]=[]
  function attach(pivot:T.Group){
    const index=bones.length, bone=new T.Bone()
    bone.name=pivot.name
    bone.position.copy(pivot.position)
    bone.quaternion.copy(pivot.quaternion)
    bone.scale.copy(pivot.scale)
    pivots.push(pivot)
    bones.push(bone)
    for(const child of pivot.children){
      if(child instanceof T.Group)bone.add(attach(child))
      if(!(child instanceof T.Mesh))continue
      const geo=child.geometry.clone().applyMatrix4(child.matrixWorld)
      const n=geo.attributes.position.count
      const indices=new Uint8Array(n*4),weights=new Uint8Array(n*4)
      for(let i=0;i<n;i++){
        indices[i*4]=index
        weights[i*4]=255
      }
      geo.setAttribute('skinIndex',new T.BufferAttribute(indices,4))
      geo.setAttribute('skinWeight',new T.BufferAttribute(weights,4,true))
      const material=child.material
      if(!material.name)material.name=material.isMeshBasicMaterial?'Ember light':
        material.side===T.DoubleSide?'Wing membrane':material.roughness<.25?'Eyes':'Scales'
      parts.push(geo)
      materials.push(material)
    }
    return bone
  }
  const rig=attach(root)
  rig.updateMatrixWorld(true)
  const mesh=new T.SkinnedMesh(mergeGeometries(parts,true),materials)
  mesh.name='Embertail skin'
  mesh.bind(new T.Skeleton(bones))
  const scene=new T.Scene()
  scene.name='Dragon Isles'
  scene.add(rig,mesh)
  return {scene,pivots}
}

function clip(dragon:Dragon,pivots:T.Group[],mode:Motion){
  const duration=motions[mode],steps=Math.round(duration*30)
  const times=Array.from({length:steps+1},(_,i)=>duration*i/steps)
  const frames=pivots.map(()=>({position:[] as number[],quaternion:[] as number[],scale:[] as number[]}))
  function sample(t:number,phase:number){
    dragon.pose(mode,t,phase)
    dragon.root.position.y=mode==='flight'?.56+.12*Math.sin(2*Math.PI*phase):0
  }
  for(const t of times){
    const phase=t/duration
    sample(t,phase)
    // Crossfade only the non-periodic secondary motion near a loop seam.
    // The wing and foot cycle retains its current phase through the blend.
    const blend=mode==='strike'?0:T.MathUtils.smoothstep(phase,.72,1)
    const prior=blend?pivots.map(p=>[p.position.clone(),p.quaternion.clone(),p.scale.clone()] as const):null
    if(prior)sample(t-duration,phase)
    pivots.forEach((p,i)=>{
      // Blend on copies. Writing rotations back to the live pivot would alter
      // Euler axes which pose() intentionally leaves untouched on later frames.
      const [position,rotation,scale]=prior?prior[i]:[p.position,p.quaternion,p.scale] as const
      if(prior){
        position.lerp(p.position,blend)
        rotation.slerp(p.quaternion,blend)
        scale.lerp(p.scale,blend)
      }
      frames[i].position.push(...position.toArray())
      frames[i].quaternion.push(...rotation.toArray())
      frames[i].scale.push(...scale.toArray())
    })
  }
  const tracks:T.KeyframeTrack[]=[]
  pivots.forEach(({name},i)=>{
    // Keep constant tracks so switching actions also resets unused joints.
    tracks.push(new T.VectorKeyframeTrack(name+'.position',times,frames[i].position),
      new T.QuaternionKeyframeTrack(name+'.quaternion',times,frames[i].quaternion),
      new T.VectorKeyframeTrack(name+'.scale',times,frames[i].scale))
  })
  return new T.AnimationClip(mode[0].toUpperCase()+mode.slice(1),duration,tracks).optimize()
}

export async function dragonGLB():Promise<Blob>{
  const dragon=makeEmber()
  const {scene,pivots}=bindRig(dragon.root)
  const animations=(Object.keys(motions) as Motion[]).map(mode=>clip(dragon,pivots,mode))
  const bytes=await new GLTFExporter().parseAsync(scene,{binary:true,animations})
  return new Blob([bytes as ArrayBuffer],{type:'model/gltf-binary'})
}
