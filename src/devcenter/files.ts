// Preview the owner's own files in the browser. Nothing is fetched: a model
// that points at separate textures or buffers is shown without them.
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {STLLoader} from 'three/examples/jsm/loaders/STLLoader.js'
import {OBJLoader} from 'three/examples/jsm/loaders/OBJLoader.js'
import {PLYLoader} from 'three/examples/jsm/loaders/PLYLoader.js'
import {MTLLoader} from 'three/examples/jsm/loaders/MTLLoader.js'
import {DRACOLoader} from 'three/examples/jsm/loaders/DRACOLoader.js'
import {FBXLoader} from 'three/examples/jsm/loaders/FBXLoader.js'

import {fullSize} from './facts'

export type Opened={root:T.Object3D,clips:T.AnimationClip[],smaller?:boolean}
// A 4096 px picture takes 85 MB of graphics memory, and a phone has little.
// The screen never needs more than this. The stored file is not touched.
const widest=2048
async function lighten(o:Opened){
  const seen=new Set<T.Source>()
  const all:T.Texture[]=[];o.root.traverse(x=>{for(const m of [(x as T.Mesh).material].flat())if(m)for(const v of Object.values(m))if((v as any)?.isTexture)all.push(v as T.Texture)})
  for(const t of all){
    const source=t.source,i:any=source?.data;if(!i||seen.has(source))continue
    seen.add(source);const w=i.width,h=i.height,k=widest/Math.max(w,h);if(!(k<1))continue
    const W=Math.max(1,Math.round(w*k)),H=Math.max(1,Math.round(h*k));let small:any=null
    // One picture at a time, and the large copy is let go before the next.
    if(typeof ImageBitmap!=='undefined'&&i instanceof ImageBitmap)try{small=await createImageBitmap(i,{resizeWidth:W,resizeHeight:H,resizeQuality:'medium',premultiplyAlpha:'none',colorSpaceConversion:'none'})}catch{/* older browsers */}
    if(!small||small.width!==W){small?.close?.();small=document.createElement('canvas');small.width=W;small.height=H;const g=small.getContext('2d');if(!g)continue;g.drawImage(i,0,0,W,H)}
    fullSize.set(source,{width:w,height:h});source.data=small;source.needsUpdate=true;i.close?.();o.smaller=true
  }
  return o
}
// FBX describes a shiny surface from the nineties. Exporters fill it with grey, which
// lays a veil over the colours, and it does not catch the light of the studio.
// Give it the same matt surface as a GLB. The stored file is not touched.
export function painted(root:T.Object3D){
  const made=new Map<T.Material,T.Material>()
  const turn=(m:T.Material)=>{
    const p=m as any;if(!p.isMeshPhongMaterial&&!p.isMeshLambertMaterial)return m
    if(!made.has(m)){
      const n=new T.MeshStandardMaterial({name:m.name,color:p.map?0xffffff:p.color,map:p.map,normalMap:p.normalMap,aoMap:p.aoMap,alphaMap:p.alphaMap,emissiveMap:p.emissiveMap,vertexColors:m.vertexColors,transparent:m.transparent,opacity:m.opacity,alphaTest:m.alphaTest,side:m.side,roughness:.8,metalness:0})
      // White light without a picture is a default in the file, not a glow.
      if(p.emissiveMap)n.emissive.copy(p.emissive);if(p.normalScale)n.normalScale.copy(p.normalScale)
      made.set(m,n);m.dispose()
    }
    return made.get(m)!
  }
  root.traverse(o=>{const m=o as T.Mesh;if(m.isMesh)m.material=Array.isArray(m.material)?m.material.map(turn):turn(m.material)})
}
const plain=(url:string)=>{const n=url.split(/[?#]/)[0].split(/[\\/]/).pop()!;try{return decodeURIComponent(n).toLowerCase()}catch{return n.toLowerCase()}}
const nothing='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='
// "beside" holds the files that came with the model, by lower-case name.
export async function openModel(file:Blob,name:string,beside:Map<string,Blob>=new Map()):Promise<Opened>{
  const manager=new T.LoadingManager(),made:string[]=[]
  manager.setURLModifier(url=>{
    if(/^(data|blob):/.test(url)||url.startsWith(decoders))return url
    const b=beside.get(plain(url));if(!b)return nothing
    const u=URL.createObjectURL(b);made.push(u);return u
  })
  // OBJ and FBX hand over the shape before the pictures are there. Wait for them.
  const all=new Promise<void>(ok=>{manager.onLoad=()=>ok()});manager.itemStart('model')
  try{const o=await open(file,name,manager,beside);manager.itemEnd('model');if(/\.(obj|fbx)$/i.test(name))await Promise.race([all,new Promise(ok=>setTimeout(ok,20000))]);return await lighten(o)}finally{setTimeout(()=>made.forEach(u=>URL.revokeObjectURL(u)),30000)}
}
export const readModel=async(file:Blob,name:string)=>(await openModel(file,name)).root
const decoders=new URL('./draco/',import.meta.url).href
async function open(file:Blob,name:string,manager:T.LoadingManager,beside:Map<string,Blob>):Promise<Opened>{
  const bytes=await file.arrayBuffer(),ext=name.split('.').pop()!.toLowerCase()
  const text=()=>new TextDecoder().decode(bytes)
  const solid=(g:T.BufferGeometry)=>{
    // Many exporters write STL normals as zeros, which would render black.
    const n=g.attributes.normal
    let lit=!!n
    if(n)for(let i=0;i<n.count&&lit;i++)lit=Math.hypot(n.getX(i),n.getY(i),n.getZ(i))>.1
    if(!lit){g.deleteAttribute('normal');g.computeVertexNormals()}
    return new T.Mesh(g,new T.MeshStandardMaterial({color:g.attributes.color?0xffffff:0xc9d2dc,vertexColors:!!g.attributes.color,roughness:.7,side:T.DoubleSide}))
  }
  if(ext==='glb'||ext==='gltf'){
    // The decoder runs in a worker and is only fetched when a file needs it.
    const draco=new DRACOLoader(manager).setDecoderPath(decoders).setDecoderConfig({type:'js'})
    try{const g=await new GLTFLoader(manager).setDRACOLoader(draco).parseAsync(ext==='glb'?bytes:text(),'');let root:T.Object3D|undefined=g.scene??g.scenes[0]
      // A file may leave out the scene. Then every loose part belongs to it.
      if(!root){const nodes=(g.parser.json.nodes||[]) as {children?:number[]}[],inner=new Set(nodes.flatMap(n=>n.children||[]));root=new T.Group();for(let i=0;i<nodes.length;i++)if(!inner.has(i))root.add(await g.parser.getDependency('node',i))}
      return {root,clips:g.animations}}finally{draco.dispose()}
  }
  const still=(root:T.Object3D)=>({root,clips:[] as T.AnimationClip[]})
  if(ext==='stl'){const m=solid(new STLLoader().parse(bytes));m.rotation.x=-Math.PI/2;const g=new T.Group();g.add(m);return still(g)}
  if(ext==='ply')return still(solid(new PLYLoader().parse(bytes)))
  if(ext==='obj'){
    const loader=new OBJLoader(manager),mtl=[...beside].find(([n])=>n.endsWith('.mtl'))
    if(mtl){const m=new MTLLoader(manager).parse(await mtl[1].text(),'');m.preload();loader.setMaterials(m)}
    return still(loader.parse(text()))
  }
  if(ext==='fbx'){const g=new FBXLoader(manager).parse(bytes,'');painted(g);return {root:g,clips:g.animations}}
  throw Error('Unsupported format')
}
export {facts} from './facts'
export function dispose(root:T.Object3D){
  const done=new Set<any>(),drop=(x:any)=>{if(x&&!done.has(x)){done.add(x);x.dispose?.()}}
  root.traverse(o=>{const m=o as any;if(!m.geometry)return;drop(m.geometry);m.skeleton?.dispose?.()
    for(const x of [m.material].flat())if(x){for(const v of Object.values(x))if((v as any)?.isTexture){(v as any).source?.data?.close?.();drop(v)}drop(x)}})
}
