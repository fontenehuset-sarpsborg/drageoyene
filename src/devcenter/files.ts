// Preview the owner's own files in the browser. Nothing is fetched: a model
// that points at separate textures or buffers is shown without them.
import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {STLLoader} from 'three/examples/jsm/loaders/STLLoader.js'
import {OBJLoader} from 'three/examples/jsm/loaders/OBJLoader.js'
import {PLYLoader} from 'three/examples/jsm/loaders/PLYLoader.js'
import {FBXLoader} from 'three/examples/jsm/loaders/FBXLoader.js'

const nothing='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='
export async function readModel(file:Blob,name:string):Promise<T.Object3D>{
  const manager=new T.LoadingManager()
  manager.setURLModifier(url=>/^(data|blob):/.test(url)?url:nothing)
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
  if(ext==='glb'||ext==='gltf')return (await new GLTFLoader(manager).parseAsync(ext==='glb'?bytes:text(),'')).scene
  if(ext==='stl'){const m=solid(new STLLoader().parse(bytes));m.rotation.x=-Math.PI/2;const g=new T.Group();g.add(m);return g}
  if(ext==='ply')return solid(new PLYLoader().parse(bytes))
  if(ext==='obj')return new OBJLoader(manager).parse(text())
  if(ext==='fbx')return new FBXLoader(manager).parse(bytes,'')
  throw Error('Unsupported format')
}
