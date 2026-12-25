import * as T from 'three'
import type {Opened} from './files'

// The size a picture had in the file, when the screen shows a smaller copy.
export const fullSize=new WeakMap<object,{width:number,height:number}>()
// The same facts as pipeline/gltf.mjs, counted from an opened model. Used for
// the formats that only a 3D engine can read.
export function facts({root,clips}:Opened,format:string){
  const geometries=new Set<T.BufferGeometry>(),materials=new Set<T.Material>(),pictures=new Map<any,any>(),bones=new Set<T.Bone>()
  let triangles=0,vertices=0,drawCalls=0,skeletons=0,bare=0;const names:string[]=[]
  root.updateMatrixWorld(true)
  root.traverse(o=>{
    const m=o as T.Mesh
    if(!m.isMesh)return
    const g=m.geometry,list=Array.isArray(m.material)?m.material:[m.material]
    if(!geometries.has(g)){geometries.add(g);vertices+=g.attributes.position?.count||0}
    triangles+=Math.floor((g.index?.count??g.attributes.position?.count??0)/3)*((o as T.InstancedMesh).isInstancedMesh?(o as T.InstancedMesh).count:1);drawCalls+=Array.isArray(m.material)?Math.max(1,g.groups.length):1
    if(!g.attributes.normal)bare++
    if(names.length<40&&o.name)names.push(o.name.slice(0,60))
    for(const x of list)if(x){materials.add(x);for(const v of Object.values(x))if((v as any)?.isTexture){const t=v as T.Texture;if(!pictures.has(t.source)){const i:any=fullSize.get(t.source)||t.source?.data;pictures.set(t.source,{name:t.name||'Tekstur',format:null,width:i?.width>1?i.width:null,height:i?.height>1?i.height:null,bytes:null})}}}
    if((o as T.SkinnedMesh).isSkinnedMesh){skeletons++;for(const b of (o as T.SkinnedMesh).skeleton.bones)bones.add(b)}
  })
  const box=new T.Box3().setFromObject(root,true),size=box.getSize(new T.Vector3()),r=(x:number)=>Math.round(x*1e5)/1e5,textures=[...pictures.values()]
  const problems=geometries.size?[]:[{id:'empty',text:'Filen inneholder ingen modell.'}]
  if([...box.min.toArray(),...box.max.toArray()].some(x=>!Number.isFinite(x))&&geometries.size)problems.push({id:'nan',text:'Modellen har ugyldige koordinater.'})
  const lost=textures.filter(t=>!t.width).length;if(lost)problems.push({id:'texture',text:lost+(lost===1?' tekstur mangler':' teksturer mangler')+'. Legg bildene ved når du importerer.'})
  return {format,generator:null,vertices,triangles,meshes:geometries.size,instances:drawCalls,drawCalls,materials:materials.size,withoutMaterial:0,degenerate:0,withoutUV:0,withoutNormals:bare,morphTargets:0,textures,unusedTextures:0,skeletons,bones:bones.size,skinnedParts:skeletons,
    animations:clips.map(c=>({name:c.name||'Animasjon',seconds:r(c.duration),channels:c.tracks.length})),box:problems.length&&!geometries.size?null:{min:box.min.toArray().map(r),max:box.max.toArray().map(r),size:size.toArray().map(r),exact:true},names,compressed:false,extensions:[],unreadable:[],convert:true,upright:format==='OBJ'||format==='STL'||format==='PLY'?false:undefined,problems}
}
