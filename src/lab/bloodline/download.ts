// Lazy-loaded export. Build a fresh full-detail animal so a paused preview,
// camera, temporary particle effects and other scene objects cannot leak in.
import * as T from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {DURATION} from '../../../docs/lab/motion.mjs'
import {makeDragon} from './dragon'
import {getLook} from './spec'

type Actor=ReturnType<typeof makeDragon>
type Mode=keyof typeof DURATION
const channels=['position','quaternion','scale'] as const

function bind(root:T.Group){
  root.updateMatrixWorld(true)
  const nodes:T.Object3D[]=[],names=new Set<string>()
  const bones:T.Bone[]=[],joints=new Map<T.Object3D,T.Bone>()
  let count=0
  // Include mesh pivots and sockets. Skip entire hidden subtrees, such as
  // replaced flame tips, even if the meshes inside are individually visible.
  root.traverseVisible(node=>{
    const bone=new T.Bone()
    const name=node.name||((node.children[0]?.name||'Joint')+' pivot')
    const stem=T.PropertyBinding.sanitizeNodeName(name)||'Joint'
    bone.name=stem
    for(let i=2;names.has(bone.name);i++)bone.name=stem+'_'+i
    names.add(bone.name)
    bone.position.copy(node.position)
    bone.quaternion.copy(node.quaternion)
    bone.scale.copy(node.scale)
    joints.set(node,bone)
    if(node!==root)joints.get(node.parent!)!.add(bone)
    bones.push(bone)
    nodes.push(node)
    if(node instanceof T.Mesh)count+=node.geometry.attributes.position.count
  })

  // Pack one rigid skin. Each vertex inherits 100% of its own pivot. Sharing
  // buffers among material groups keeps the memory peak low on phones.
  const pos=new T.Float32BufferAttribute(count*3,3)
  const normal=new T.Float32BufferAttribute(count*3,3)
  const color=new T.Uint16BufferAttribute(count*3,3,true)
  const Joint=bones.length>256?T.Uint16BufferAttribute:T.Uint8BufferAttribute
  const joint=new Joint(count*4,4)
  const weight=new T.Uint8BufferAttribute(count*4,4,true)
  const batches=new Map<T.Material,number[]>()
  const point=new T.Vector3(),direction=new T.Vector3(),matrix=new T.Matrix3()
  let offset=0
  nodes.forEach((node,index)=>{
    if(!(node instanceof T.Mesh))return
    const g=node.geometry as T.BufferGeometry
    if(!g.attributes.normal)g.computeVertexNormals()
    const {position,normal:n,color:c}=g.attributes
    matrix.getNormalMatrix(node.matrixWorld)
    for(let i=0;i<position.count;i++){
      const j=i+offset
      point.fromBufferAttribute(position,i).applyMatrix4(node.matrixWorld)
      direction.fromBufferAttribute(n,i).applyNormalMatrix(matrix)
      if(direction.lengthSq()===0)direction.set(0,1,0)
      pos.setXYZ(j,point.x,point.y,point.z)
      normal.setXYZ(j,direction.x,direction.y,direction.z)
      joint.setX(j,index)
      weight.setX(j,1)
      // Preserve deep shadow gradients. Compress overbright colors to the
      // legal glTF color range without shifting a highlight's hue.
      const r=Math.max(0,c?.getX(i)??1),green=Math.max(0,c?.getY(i)??1),b=Math.max(0,c?.getZ(i)??1)
      const peak=Math.max(1,r,green,b)
      color.setXYZ(j,r/peak,green/peak,b/peak)
    }
    const mirrored=node.matrixWorld.determinant()<0
    const vertex=(i:number)=>offset+(g.index?g.index.getX(i):i)
    const groups=Array.isArray(node.material)?g.groups:[{start:0,count:g.index?.count??position.count,materialIndex:0}]
    for(const group of groups){
      const material=Array.isArray(node.material)?node.material[group.materialIndex??0]:node.material
      if(!material.visible)continue
      if(!material.name)material.name=bones[index].name+(material.isMeshBasicMaterial?' light':' paint')
      if(!batches.has(material))batches.set(material,[])
      const dst=batches.get(material)!
      for(let i=group.start;i<group.start+group.count;i+=3){
        dst.push(vertex(i),vertex(i+(mirrored?2:1)),vertex(i+(mirrored?1:2)))
      }
    }
    offset+=position.count
  })
  const geo=new T.BufferGeometry()
  for(const [key,attr] of Object.entries({position:pos,normal,color,skinIndex:joint,skinWeight:weight}))geo.setAttribute(key,attr)
  const triangles=Array.from(batches.values())
  const Index=count>=65535?Uint32Array:Uint16Array
  const indices=new Index(triangles.reduce((n,a)=>n+a.length,0))
  let start=0
  triangles.forEach((list,i)=>{
    indices.set(list,start)
    geo.addGroup(start,list.length,i)
    start+=list.length
  })
  geo.setIndex(new T.BufferAttribute(indices,1))
  const mesh=new T.SkinnedMesh(geo,Array.from(batches.keys()))
  mesh.name=bones[0].name+'_Skin'
  bones[0].updateMatrixWorld(true)
  mesh.bind(new T.Skeleton(bones))
  const scene=new T.Scene()
  scene.name='Dragon Isles'
  scene.add(bones[0],mesh)
  return {scene,bones,nodes}
}

function clip(actor:Actor,rig:ReturnType<typeof bind>,mode:Mode){
  const seconds=DURATION[mode],steps=Math.ceil(seconds*30)
  const times=Array.from({length:steps+1},(_,i)=>seconds*i/steps)
  const keys=rig.nodes.map(()=>({position:[] as number[],quaternion:[] as number[],scale:[] as number[]}))
  times.forEach((time,i)=>{
    actor.pose(mode,time,i/steps)
    rig.nodes.forEach((node,j)=>{
      for(const ch of channels)node[ch].toArray(keys[j][ch],i*(ch==='quaternion'?4:3))
    })
  })
  const tracks:T.KeyframeTrack[]=[]
  rig.bones.forEach((bone,j)=>{
    for(const ch of channels){
      const values=keys[j][ch],rest=bone[ch].toArray()
      if(values.every((v,i)=>Math.abs(v-rest[i%rest.length])<1e-7))continue
      const Track=ch==='quaternion'?T.QuaternionKeyframeTrack:T.VectorKeyframeTrack
      tracks.push(new Track(bone.name+'.'+ch,times,values))
    }
  })
  return new T.AnimationClip(mode[0].toUpperCase()+mode.slice(1),seconds,tracks).optimize()
}

// The catalogue owns each species' appearance and rarity. The caller
// supplies only the id, so the file always matches its entry in the den.
export async function download(id:string):Promise<Blob>{
  const look=getLook(id)
  const actor=makeDragon(id)
  actor.pose('idle',0,0)
  actor.root.name=look.name
  const rig=bind(actor.root)
  rig.scene.userData={species:look.id,tier:look.tier,mark:look.mark,bodyPlan:actor.family}
  const animations=(Object.keys(DURATION) as Mode[]).map(mode=>clip(actor,rig,mode))
  const bytes=await new GLTFExporter().parseAsync(rig.scene,{binary:true,animations})
  return new Blob([bytes as ArrayBuffer],{type:'model/gltf-binary'})
}
