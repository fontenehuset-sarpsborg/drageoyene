// Build-time export. The viewer and the game never load the exporter itself.
import * as T from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {DURATION} from '../../../docs/lab/motion.mjs'
import {makeEmbertail} from './model'

type Dragon=ReturnType<typeof makeEmbertail>
type Mode=keyof typeof DURATION
const channels=['position','quaternion','scale'] as const

// Copy every pivot, including mesh pivots, because several of them are animated.
// Bind vertices at full weight to their pivot. This reproduces the in-game
// hierarchy while keeping the armature and vertex colors editable in Blender.
function bind(root:T.Group){
  const pivots:T.Object3D[]=[],bones:T.Bone[]=[]
  const materials=new Map<T.Material,T.BufferGeometry[]>()
  const names=new Set<string>()
  function add(node:T.Object3D){
    const index=bones.length,bone=new T.Bone()
    if(index>=256)throw Error('Too many joints for byte-sized indices')
    const fallback=node.children[0]?.name ? node.children[0].name+' pivot' : 'Joint'
    const base=T.PropertyBinding.sanitizeNodeName(node.name||fallback)
    let name=base,n=1
    while(names.has(name))name=base+'_'+(++n)
    names.add(name)
    bone.name=name
    bone.position.copy(node.position)
    bone.quaternion.copy(node.quaternion)
    bone.scale.copy(node.scale)
    pivots.push(node)
    bones.push(bone)
    if(node instanceof T.Mesh){
      const geo=node.geometry.clone().applyMatrix4(node.matrixWorld)
      const {position,color}=geo.attributes
      const count=position.count
      const joints=new Uint8Array(count*4),weights=new Uint8Array(count*4)
      const rgb=new T.Uint8BufferAttribute(count*3,3,true)
      for(let i=0;i<count;i++){
        joints[4*i]=index
        weights[4*i]=255
        // glTF colors are in [0,1]. Preserve warm wing hues when packing
        // highlights that the live shader can take above 1.
        const r=color.getX(i),g=color.getY(i),b=color.getZ(i)
        const peak=Math.max(1,r,g,b)
        rgb.setXYZ(i,r/peak,g/peak,b/peak)
      }
      geo.setAttribute('color',rgb)
      geo.setAttribute('skinIndex',new T.BufferAttribute(joints,4))
      geo.setAttribute('skinWeight',new T.BufferAttribute(weights,4,true))
      if(!geo.index)geo.setIndex(Array.from({length:count},(_,i)=>i))
      const mat=node.material
      if(!mat.name)mat.name=name+(mat.isMeshBasicMaterial?' light':' paint')
      if(!materials.has(mat))materials.set(mat,[])
      materials.get(mat)!.push(geo)
    }
    for(const child of node.children)bone.add(add(child))
    return bone
  }
  root.updateMatrixWorld(true)
  const armature=add(root)
  armature.updateMatrixWorld(true)
  const parts=Array.from(materials.values(),group=>mergeGeometries(group))
  const mesh=new T.SkinnedMesh(mergeGeometries(parts,true),[...materials.keys()])
  mesh.name='Embertail_Skin'
  mesh.bind(new T.Skeleton(bones))
  const scene=new T.Scene()
  scene.name='Dragon Isles'
  scene.add(armature,mesh)
  return {scene,pivots,bones}
}

function animate(actor:Dragon,rig:ReturnType<typeof bind>,mode:Mode){
  const duration=DURATION[mode],count=Math.ceil(duration*30)
  const times=Array.from({length:count+1},(_,i)=>i*duration/count)
  const frames=rig.pivots.map(()=>({position:[] as number[],quaternion:[] as number[],scale:[] as number[]}))
  for(let i=0;i<=count;i++){
    actor.pose(mode,times[i],i/count)
    rig.pivots.forEach((pivot,j)=>{
      for(const channel of channels)frames[j][channel].push(...pivot[channel].toArray())
    })
  }
  const tracks:T.KeyframeTrack[]=[]
  rig.bones.forEach((bone,j)=>{
    for(const channel of channels){
      const values=frames[j][channel]
      const rest=bone[channel].toArray()
      if(values.every((v,i)=>Math.abs(v-rest[i%rest.length])<1e-7))continue
      const Track=channel==='quaternion'?T.QuaternionKeyframeTrack:T.VectorKeyframeTrack
      tracks.push(new Track(bone.name+'.'+channel,times,values))
    }
  })
  const title=mode[0].toUpperCase()+mode.slice(1)
  return new T.AnimationClip(title,duration,tracks).optimize()
}

export async function dragonGLB(){
  const actor=makeEmbertail(false)
  actor.pose('idle',0,0)
  const rig=bind(actor.root)
  const animations=(Object.keys(DURATION) as Mode[]).map(mode=>animate(actor,rig,mode))
  return new GLTFExporter().parseAsync(rig.scene,{binary:true,animations}) as Promise<ArrayBuffer>
}
