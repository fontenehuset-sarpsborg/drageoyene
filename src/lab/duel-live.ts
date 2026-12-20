// The combat camera is orthographic. One world unit maps to a CSS pixel.
// Ground contacts go along Z, so banking the actors never tilts the islands.
import * as T from 'three'
import {shader, batch} from './cove-live'
import {cp,sp} from '../../docs/lab/cove/world.mjs'
export function actors(canvas:HTMLCanvasElement){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'})
 const scene=new T.Scene(),camera=new T.OrthographicCamera(0,1,1,0,.1,30000)
 camera.position.set(0,12000*sp,12000*cp)
 camera.lookAt(0,0,0)
 const rigs=new Map<number,ReturnType<typeof batch>>()
 const meshes:T.Mesh<T.BufferGeometry,T.ShaderMaterial>[]=[]
 function addActor(geo:T.BufferGeometry){
   const m=new T.Mesh(geo,shader(true))
   scene.add(m)
   m.frustumCulled=false
   meshes.push(m)
   return m
 }
 // Keep the supporting plane and the mouth joint in the same projection.
 const jaw=new T.Vector3()
 function render(w:number,h:number,ratio:number,players:any[]){
   if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
     renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false)
   }
   camera.top=h;camera.right=w;camera.updateProjectionMatrix()
   for(let i=players.length;i<meshes.length;i++)meshes[i].visible=false
   const mouths=players.map(({id,x,y,lift,tilt,yaw,dir,t,pose,p,scale,aim},i)=>{
     if(!rigs.has(id))rigs.set(id,batch(id,false))
     const rig=rigs.get(id)!,m=meshes[i]??addActor(rig.geo)
     m.visible=true
     m.geometry=rig.geo
     // Lift the rig slightly above its local clip plane.
     m.position.set(x,lift/cp+scale*.37,(y+scale*.37*cp-h)/sp)
     m.rotation.set(0,dir*yaw,dir*tilt,'YXZ')
     m.scale.set(dir*scale,scale,scale)
     m.updateMatrix()
     jaw.copy(rig.pose(m.material,pose,t,p,aim)).applyMatrix4(m.matrix)
     return {x:jaw.x,y:h-jaw.y*cp+jaw.z*sp}
   })
   renderer.render(scene,camera)
   return mouths
 }
 function dispose(){
   for(const mesh of meshes)mesh.material.dispose()
   for(const rig of rigs.values())rig.geo.dispose()
   renderer.dispose()
 }
 return {render,dispose}
}
