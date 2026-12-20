// Portrait lighting. A single renderer and shadow map live for the whole page.
// Preview art, model close-ups and the offline sheets use the same camera.
import * as T from 'three'
import {makeDragon} from './dragon'
import {DURATION} from '../../../docs/lab/motion.mjs'
import type {BodyPlan} from './anatomy'
export const facing=30
export const BOOK_WIDTH=6.93
// Extended wyvern forewings reach furthest edge-on, halfway through flight.
export function bookSpread(family:BodyPlan,mode:string){
 return mode==='flight'?(family==='wyvern'?1.44:1.22):mode==='strike'?1.135:1
}
const {min,max,sin,cos,abs,PI}=Math,R=PI/180

function halo(){
 const el=document.createElement('canvas')
 el.width=el.height=128
 const pen=el.getContext('2d')!,g=pen.createRadialGradient(64,64,0,64,64,64)
 g.addColorStop(0,'#fff');g.addColorStop(.2,'#ffffffcb')
 g.addColorStop(.6,'#ffffff46');g.addColorStop(1,'#ffffff00')
 pen.fillStyle=g;pen.fillRect(0,0,128,128)
 return new T.CanvasTexture(el)
}
export function createStage(canvas:HTMLCanvasElement,bake=false){
 const config={alpha:true,antialias:true,preserveDrawingBuffer:bake}
 const gl=canvas.getContext('webgl2',config)
 if(!gl)throw Error('WebGL2 unavailable')
 const renderer=new T.WebGLRenderer({canvas,context:gl,...config})
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-4,4,4,-4,.1,55)
 const sky=new T.HemisphereLight('#fff6f2','#dacfee',1.37)
 const key=new T.DirectionalLight('#fff0d8',2.32)
 const kick=new T.DirectionalLight('#ffefdf',3.5)
 key.castShadow=true
 key.shadow.mapSize.set(1024,1024)
 Object.assign(key.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.5,far:26})
 key.shadow.camera.updateProjectionMatrix()
 key.shadow.bias=-.0005;key.shadow.normalBias=.029;key.target.position.y=2.2
 const map=halo()
 const light=new T.PointLight(0xffffff,1.8,3.6)
 const bloom=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 bloom.scale.set(2.9,2.9,1);bloom.material.opacity=.29
 function ground(w:number,h:number){
   const mat=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,color:0x1e2b59})
   const obj=new T.Mesh(new T.PlaneGeometry(w,h),mat)
   obj.rotation.x=-PI/2;scene.add(obj)
   return obj
 }
 const shadow=ground(7.3,3.9)
 const contacts=Array.from({length:4},()=>ground(1.87,1.41))
 const fire=new T.PointLight(0xffffff,0,2.6)
 const sparks=new T.InstancedMesh(new T.OctahedronGeometry(1),
   new T.MeshBasicMaterial({depthWrite:false,transparent:true,opacity:.88}),13)
 sparks.frustumCulled=false
 const jet=new T.InstancedMesh(new T.SphereGeometry(1,12,8),new T.MeshBasicMaterial(),14)
 jet.frustumCulled=false
 scene.add(sky,key,key.target,kick,light,bloom,fire,jet,sparks)
 const feet:T.Object3D[]=[],v=new T.Vector3(),target=new T.Vector3(),dummy=new T.Object3D()
 let dragon:ReturnType<typeof makeDragon>,aspect=1
 function select(id:string,small=false,stage=2){
   if(dragon){
     scene.remove(dragon.root)
     const materials=new Set<T.Material>()
     dragon.root.traverse(o=>{
       if(o instanceof T.Mesh){o.geometry.dispose();materials.add(o.material)}
     })
     materials.forEach(m=>m.dispose())
   }
   dragon=makeDragon(id,small,stage)
   const s=dragon.look
   scene.add(dragon.root)
   light.color.set(s.accent);bloom.material.color.set(s.glow)
   fire.color.set(s.glow);sparks.material.color.set(s.glow)
   const cool=s.element==='dark'||s.element==='smoke'
   key.color.set(cool?0xe8f3ff:0xffefd9)
   kick.color.set(cool?0x9aeaff:0xffebca)
   feet.length=0
   dragon.root.traverseVisible(m=>{
     if(!(m instanceof T.Mesh))return
     if(m.name.endsWith('paw'))feet.push(m)
     if(m.material.isMeshStandardMaterial){
       m.castShadow=true;m.receiveShadow=true
       m.material.onBeforeCompile=shader=>{
         shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
           float edge = pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
           outgoingLight+=vec3(.92,.85,.80)*edge*smoothstep(-.5,.75,normal.y-.4*normal.x);
           #include <opaque_fragment>
         `)
       }
     }
   })
   contacts.forEach((contact,i)=>contact.visible=i<feet.length)
   for(let i=0;i<jet.count;i++){
     const c=new T.Color(i%2?s.accent:s.glow)
     jet.setColorAt(i,c.lerp(new T.Color(s.light),.18*i/jet.count))
   }
   jet.instanceColor!.needsUpdate=true
   return dragon
 }
 function resize(w:number,h:number,scale=1){
   aspect=w/h
   renderer.setPixelRatio(min(scale,2.6,Math.sqrt(2090000/(w*h))))
   renderer.setSize(w,h,false)
 }
 function draw(mode='idle',p=0,yaw=facing,tilt=7,zoom=1,focus=false,clock=0,greeting=2){
   const s=dragon.look,r=yaw*R
   const flight=mode==='flight',attack=mode==='strike'
   const age=dragon.stage
   if(age===2){
     dragon.pose(mode,DURATION[mode]*p,p)
     dragon.root.position.y=flight?.35+.18*cos(2*PI*p):0
   }else dragon.pose('idle',clock,(clock%3)/3,greeting)
   dragon.root.updateMatrixWorld(true)
   const heat=attack?max(0,sin(PI*(p-.36)/.51))**2:0
   dragon.fire.getWorldPosition(light.position);bloom.position.copy(light.position)
   light.intensity=s.tier===4?2.35+.33*sin(4*clock):1.48
   dragon.mouth.getWorldPosition(fire.position)
   fire.intensity=heat*1.23;jet.visible=heat>.005
   if(jet.visible){
     for(let i=0;i<jet.count;i++){
       const t=i/(jet.count-1)
       dummy.position.set(heat*t*1.27,heat*t*(.093*sin(12*t-21*p)-.091),0).applyMatrix4(dragon.mouth.matrixWorld)
       const size=heat*(.09+.145*sin(PI*t))*(1-.26*sin(16*t-36*p))
       dummy.scale.set(.16*heat,size,size);dummy.updateMatrix()
       jet.setMatrixAt(i,dummy.matrix)
     }
     jet.instanceMatrix.needsUpdate=true
   }
   sparks.visible=s.tier===4
   if(sparks.visible){
     for(let i=0;i<sparks.count;i++){
       const t=(i*.618+.23*clock)%1,a=i*2.399+.35*clock
       dummy.position.set(3.12*cos(a),.24+t*2.7,1.54*sin(a))
       dummy.scale.set(.03,.09,.03).multiplyScalar(sin(t*PI)**2)
       dummy.updateMatrix();sparks.setMatrixAt(i,dummy.matrix)
     }
     sparks.instanceMatrix.needsUpdate=true
   }
   shadow.material.opacity=flight?.20:.44
   feet.forEach((paw,i)=>{
     paw.getWorldPosition(v)
     contacts[i].position.set(v.x+.08,.004,v.z)
     contacts[i].material.opacity=max(0,.81-(v.y-.33)*2)
   })
   key.position.set(8*sin(r-.62),11,8*cos(r-.62))
   kick.position.set(-6*sin(r+.28),3,-6*cos(r+.28))
   const rise=s.tier>=4?.60:s.tier>=2?.23:0
   const spread=bookSpread(dragon.family,mode)
   const width=BOOK_WIDTH+.75*max(0,1-abs(sin(r))/.535)
   const height=max(6.11+rise, (5.12+rise)*cos(tilt*R)+6.65*sin(tilt*R)+.19)
   const portrait=max((s.tier===4?3.84:3.39)/aspect,2.78+rise, (2.1+rise)*cos(tilt*R)+3.07*sin(tilt*R)+.08)
   const full=age===2?max(width/aspect,height)*spread:
     max([5.49,5.87][age]+rise+max(0,sin(tilt*R)-.12)*3.3,([6.95,7.18][age]+.5*abs(cos(r)))/aspect)
   const h=(focus?portrait*[1.54,1.26,1][age]:full)*.5/zoom
   cam.left=-h*aspect;cam.right=h*aspect;cam.top=h;cam.bottom=-h
   cam.updateProjectionMatrix()
   if(age<2&&focus)target.set(.68,.48,0).applyMatrix4(dragon.root.getObjectByName('Head')!.matrixWorld)
   else if(age<2)target.set(-.04,[2.17,2.39][age]+rise*.5,0)
   else if(focus)target.set(2.02,4+rise*.48+dragon.root.position.y,.03)
   else target.set(attack?.28:0,(flight?2.94:2.50)+rise*.48,0)
   cam.position.setFromSphericalCoords(17,(90-tilt)*R,r).add(target);cam.lookAt(target)
   renderer.render(scene,cam)
 }
 return {select,resize,draw}
}
