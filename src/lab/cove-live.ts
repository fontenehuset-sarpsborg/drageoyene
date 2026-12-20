// Orthographic 3D scene. The comparison renderer uses stills of this very rig.
import * as T from 'three'
import {makeIsle} from './isle'
import {makeDen} from './den'
import {makeBrood} from './brood'
import {makeVillage} from './village'
import {makePerch} from './perch'
import {treasure} from './treasures'
import {shadow,shelf} from './live'
import {houses,treasures,tile,cp,sp} from '../../docs/lab/cove/world.mjs'

type Kind='building'|'dragon'|'ground'|'perch'
const maxJoints=48
const shader=(rig=false,bright=.015,side:T.Side=T.DoubleSide)=>new T.ShaderMaterial({
 side,vertexColors:true,defines:rig?{RIGGED:1}:{},
 uniforms:{joints:{value:new Float32Array(maxJoints*16)},bright:{value:bright}},
 vertexShader:`
 #ifdef RIGGED
  attribute vec2 bone;
  uniform mat4 joints[48];
 #endif
 uniform float bright;
 varying vec3 pigment;
 varying float elevation;
 void main(){
  mat4 m=modelMatrix;
  float spec=bright;
  #ifdef RIGGED
    m*=joints[int(bone.x+.5)];
    spec=bone.y;
  #endif
  vec3 p=(m*vec4(position,1.)).xyz;
  vec3 n=normalize(mat3(m)*normal);
  vec3 sun=vec3(-.486,.767,.419);
  vec3 eye=vec3(0.,.52992,.84805);
  vec3 sky=mix(vec3(.235,.267,.47),vec3(.63,.64,.645),.5+.5*n.y);
  float key=smoothstep(-.16,.89,dot(n,sun));
  float rim=max(dot(n,vec3(.455,.44,-.772)),0.);
  float gloss=pow(max(0.,dot(n,normalize(sun+eye))),26.);
  vec3 light=sky+vec3(.69,.541,.361)*key+vec3(.46,.351,.26)*rim;
  vec3 rgb=spec<0.?color:color*light+spec*gloss;
  pigment=1.055*pow(max(vec3(.0001),rgb),vec3(.416667))-.055;
  elevation=p.y;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,
 fragmentShader:`varying vec3 pigment; varying float elevation;
 void main(){if(elevation<-.72)discard;gl_FragColor=vec4(pigment,1.);}`
})

// A rigid bone index per vertex lets us draw every articulated creature in
// one call. Share each species' geometry across the whole flock, but give
// each actor its own palette of animated joint matrices.
function batch(index:number,small:boolean){
 const actor=makeBrood(index,small)
 const head=actor.root.getObjectByName('Head'),neck=actor.root.getObjectByName('Neck')
 const parts:T.Mesh[]=[]
 actor.root.traverse(m=>{if((m as T.Mesh).isMesh)parts.push(m as T.Mesh)})
 if(parts.length>maxJoints)throw Error('Bone limit exceeded: '+parts.length)
 const positions:number[]=[],normals:number[]=[],colors:number[]=[],bones:number[]=[],ix:number[]=[]
 for(const [j,mesh] of parts.entries()){
   const geo=mesh.geometry,m=mesh.material as T.MeshStandardMaterial
   const {position,normal,color}=geo.attributes,start=positions.length/3
   const spec=(m as any).isMeshBasicMaterial?-1:m.roughness<.3?.32:.024
   for(let i=0;i<position.count;i++){
     positions.push(position.getX(i),position.getY(i),position.getZ(i))
     normals.push(normal.getX(i),normal.getY(i),normal.getZ(i))
     colors.push(color.getX(i),color.getY(i),color.getZ(i))
     bones.push(j,spec)
   }
   for(let i=0;i<(geo.index?.count??position.count);i++)ix.push(start+(geo.index?geo.index.getX(i):i))
 }
 const geo=new T.BufferGeometry()
 for(const [key,list] of Object.entries({position:positions,normal:normals,color:colors,bone:bones}))
   geo.setAttribute(key,new T.Float32BufferAttribute(list,key==='bone'?2:3))
 geo.setIndex(ix)
 return {geo,pose(m:T.ShaderMaterial,mode:any,t:number,phase:number,aim=0){
   actor.pose(mode,t,phase)
   if(head&&neck&&aim){
     head.rotation.z+=.68*aim
     neck.rotation.z+=.32*aim
   }
   actor.root.updateMatrixWorld(true)
   for(let i=0;i<parts.length;i++)parts[i].matrixWorld.toArray(m.uniforms.joints.value,i*16)
   return actor.mouth.getWorldPosition(new T.Vector3())
 }}
}
export function createScene(canvas:HTMLCanvasElement,baking=false){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power',preserveDrawingBuffer:baking})
 const camera=new T.OrthographicCamera(-7,7,4,-4,.1,80)
 camera.position.set(0,30*sp,30*cp);camera.lookAt(0,0,0)
 const scene=new T.Scene()
 const paint=new Map<T.Material,T.Material>()
 const resources=new Set<T.Material|T.BufferGeometry|T.Texture>()
 function prepare(root:T.Group){
   root.traverse(o=>{
     const mesh=o as T.Mesh
     if(!mesh.isMesh)return
     const material=mesh.material as T.MeshStandardMaterial
     if(!(material as any).isMeshBasicMaterial){
       if(!paint.has(material))paint.set(material,shader(false,material.roughness<.36?.17:.009,material.side))
       mesh.material=paint.get(material)!
     }
     resources.add(mesh.geometry);resources.add(mesh.material as T.Material)
   })
   return root
 }
 const ground=new T.Group(), meadow=prepare(makeIsle(true)),surf=shelf()
 meadow.scale.set(1,1,1.30);surf.scale.set(.965,1.19,1)
 ground.add(meadow,surf);scene.add(ground)
 const template=shadow()
 function pool(parent:T.Group|T.Scene,x:number,z:number,w:number,h:number){
   const p=template.clone()
   p.scale.set(w,h,1);p.position.set(x,.025,z);parent.add(p)
   return p
 }
 const props:T.Group[]=[]
 for(const item of treasures){
   const m=prepare(treasure(item.id==='egg'))
   m.userData.base=m.rotation.y;props.push(m)
   m.position.set(item.x,.02,item.z);m.scale.setScalar(item.s)
   pool(ground,item.x,item.z,1.59,1.34)
   ground.add(m)
 }
 const buildings=new Map<number,T.Group>(),rotors:T.Object3D[]=[]
 function town(i:number,tier:number){
   const key=i*10+tier
   if(!buildings.has(key)){
     const model=prepare(i===1?makeDen(tier):makeVillage(i===0?'mill':'tower',tier))
     model.traverse(o=>{
       if(o.userData.rotor||o.userData.flame){
         o.userData.baseY=o.scale.y;rotors.push(o)
       }
     })
     buildings.set(key,model)
     scene.add(model)
   }
   return buildings.get(key)!
 }
 const perch=prepare(makePerch());scene.add(perch)
 houses.forEach(({x,z,s})=>pool(ground,x,z,s*4.8,s*4.85))
 const rigs=new Map<number,ReturnType<typeof batch>>()
 const people:{mesh:T.Mesh<T.BufferGeometry,T.ShaderMaterial>,shadow:ReturnType<typeof shadow>}[]=[]
 const halo=new T.Mesh(new T.RingGeometry(1.47,1.64,64),new T.MeshBasicMaterial({color:0xffec7c,side:T.DoubleSide,transparent:true,depthWrite:false}))
 halo.renderOrder=4;halo.rotation.x=-Math.PI/2;scene.add(halo)
 function show(i:number,species:number,mode:string,t:number,p:number,small=false){
   const key=species+(small?4:0)
   if(!rigs.has(key))rigs.set(key,batch(species,small))
   const rig=rigs.get(key)!
   if(!people[i]){
     const mesh=new T.Mesh(rig.geo,shader(true))
     mesh.frustumCulled=false
     scene.add(mesh)
     people[i]={mesh,shadow:pool(scene,0,0,1,1)}
   }
   const a=people[i]
   a.mesh.visible=true;a.mesh.geometry=rig.geo
   const mouth=rig.pose(a.mesh.material,mode,t,p)
   return {...a,mouth}
 }
 function frame(w:number,h:number,scale:number,cx:number,cy:number){
   if(baking||canvas.width!==w||canvas.height!==h)renderer.setSize(w,h,false)
   Object.assign(camera,{left:cx-w/scale/2,right:cx+w/scale/2,top:cy+h/scale/2,bottom:cy-h/scale/2})
   camera.updateProjectionMatrix()
   for(const m of buildings.values())m.visible=false
   for(const {mesh,shadow} of people)mesh.visible=shadow.visible=false
   halo.visible=false
 }
 function draw(view:any){
   const {w,h,scale,cx,cy,actors,tier,time,spin,detail}=view
   frame(w,h,scale,cx,cy)
   const {dock,mix}=view
   ground.visible=detail!==-1&&!mix
   perch.visible=!!dock&&!mix
   if(dock){
     perch.position.set(dock.x,0,dock.z)
     perch.scale.set(dock.s,1,dock.s)
   }
   props.forEach((m,i)=>{m.rotation.y=m.userData.base+(detail===i+houses.length?spin:0)})
   surf.material.uniforms.t.value=time
   if(ground.visible)for(const [i,{x,z,s}] of houses.entries()){
     const m=town(i,tier)
     m.visible=true;m.position.set(x,.018,z);m.scale.setScalar(s)
     m.userData.base??=m.rotation.y
     m.rotation.y=m.userData.base+(detail===i?spin:0)
   }
   for(const o of rotors){
     if(o.userData.rotor)o.rotation[o.userData.rotor as 'y'|'z']=time*(o.userData.rotor==='y'?.71:.54)
     else o.scale.y=o.userData.baseY*(1+.079*Math.sin(time*7+o.position.x))
   }
   let breath
   for(const [i,d] of actors.entries()){
     const {x,y,z,s,p,t,mode,species,dir,selected}=d
     if(mix&&!selected)continue
     const small=!baking&&s<.8&&s*scale<51
     const {mesh,shadow,mouth}=show(mix?0:i,species,mode,t,p,small)
     mesh.position.set(x,y+.023,z);mesh.rotation.y=selected&&detail===-1?spin:0
     mesh.scale.set(dir*s,s,s)
     shadow.visible=true;shadow.position.set(x,.028,z)
     shadow.scale.set(s*4.72-y*.72,s*2.41-y*.49,1)
     if(selected){
       halo.visible=!dock;halo.position.set(x,.055,z);halo.scale.set(s*1.06,s*.68,1)
       mesh.updateMatrix()
       breath=mouth.applyMatrix4(mesh.matrix)
     }
   }
   renderer.render(scene,camera)
   return breath&&[breath.x,breath.y*cp-breath.z*sp]
 }
 function bake(kind:Kind,i:number,tier:number,mode:string,t:number,p:number){
   const [width,_,cy]=tile[kind]
   frame(canvas.width,canvas.height,canvas.width/width,0,cy)
   ground.visible=kind==='ground'
   perch.visible=kind==='perch'
   let jaw
   if(kind==="building"){
     const m=town(i,tier)
     m.visible=true;m.scale.setScalar(1);m.position.set(0,0,0)
   }else if(kind==='dragon'){
     const {mesh,mouth}=show(0,i,mode,t,p)
     jaw=[mouth.x,mouth.y*cp-mouth.z*sp]
     mesh.scale.setScalar(1);mesh.position.set(0,0,0);mesh.rotation.y=0
   }
   renderer.render(scene,camera)
   return jaw
 }
 function dispose(){
   for(const o of resources)o.dispose()
   for(const b of rigs.values())b.geo.dispose()
   for(const p of people)p.mesh.material.dispose()
   template.material.map?.dispose();template.material.dispose();template.geometry.dispose()
   surf.geometry.dispose();surf.material.dispose();halo.geometry.dispose();halo.material.dispose()
   renderer.dispose()
 }
 return {bake,draw,stats:()=>({...renderer.info.render}),dispose}
}

// Reuse the same skinning and lighting for the optional combat scene.
export {shader, batch}
