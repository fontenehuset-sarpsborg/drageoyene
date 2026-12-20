// Lighting and camera shared by the free orbit and the software fallback.
import * as T from 'three'
import {makeEmbertail} from './model'
import {DURATION} from '../../../docs/lab/motion.mjs'

const {sin,cos,PI,max,min}=Math
const radians=PI/180
export const startAngle=30
export const frameCount=24
export const atlasColumns=6
export const modes=Object.keys(DURATION)
export const held:Record<string,number>={idle:0,walk:.19,flight:.90,strike:.62}
export const tile=392

function falloff(hot:boolean){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128
 const ctx=canvas.getContext('2d')!
 const g=ctx.createRadialGradient(64,64,0,64,64,64)
 g.addColorStop(0,'#fff')
 g.addColorStop(.22,hot?'#ffffff9a':'#ffffffdf')
 g.addColorStop(.58,hot?'#ffffff34':'#ffffff66')
 g.addColorStop(1,'#ffffff00')
 ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
 return new T.CanvasTexture(canvas)
}
export function studio(canvas:HTMLCanvasElement,forAtlas=false){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:forAtlas})
 if(!gl)throw Error('No WebGL2')
 const r=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true,preserveDrawingBuffer:forAtlas})
 r.setClearColor(0,0)
 r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
 const world=new T.Scene()
 const cam=new T.OrthographicCamera(-4,4,4,-4,.1,55)
 const model=makeEmbertail()
 world.add(model.root)
 const ambient=new T.HemisphereLight(0xfff6ec,0xffc7df,1.06)
 const sun=new T.DirectionalLight(0xfff2dc,2.44)
 sun.castShadow=true
 sun.shadow.mapSize.set(1024,1024)
 Object.assign(sun.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.5,far:26})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.bias=-.0005;sun.shadow.normalBias=.027
 sun.target.position.y=2.2
 const rim=new T.DirectionalLight(0xffedca,3.35)
 const warm=new T.PointLight(0xff6e19,1.8,3.6)
 model.fire.add(warm)
 world.add(ambient,sun,sun.target,rim)
 const feet:T.Object3D[]=[]
 // A grazing highlight separates the red silhouette from the blue horizon.
 model.root.traverse(m=>{
   if(!(m instanceof T.Mesh))return
   if(m.name.endsWith('paw'))feet.push(m)
   if(!m.material.isMeshStandardMaterial)return
   m.castShadow=true;m.receiveShadow=true
   m.material.onBeforeCompile=(s:T.WebGLProgramParametersWithUniforms)=>{
     s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
       float edge = pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.0);
       outgoingLight += vec3(1.0,.69,.44) * edge * smoothstep(-.62,.72,normal.y-.55*normal.x);
       #include <opaque_fragment>
     `)
   }
 })
 const soft=falloff(false),light=falloff(true)
 function shadow(w:number,h:number,strength:number){
   const mat=new T.MeshBasicMaterial({transparent:true,map:soft,opacity:strength,color:0x28386c,depthWrite:false})
   const mesh=new T.Mesh(new T.PlaneGeometry(w,h),mat)
   mesh.rotateX(-PI/2);world.add(mesh)
   return mesh
 }
 const mass=shadow(6.8,3.45,.36)
 const contacts=feet.map(()=>shadow(1.82,1.38,.73))
 const socket=new T.Group()
 model.mouth.add(socket)
 const ember=new T.PointLight(0xff8b16,0,3)
 socket.add(ember)
 const glint=new T.Sprite(new T.SpriteMaterial({map:light,transparent:true,depthWrite:false,color:0xffb22c,blending:T.AdditiveBlending}))
 model.fire.add(glint);glint.scale.set(2.8,2.8,1);glint.material.opacity=.26
 // Each tongue of flame is a closed, curved volume in mouth-local space.
 // Illuminate the heart and keep the edges orange at every camera angle.
 const plume=[0,1,-1].map(side=>{
   const geo=new T.SphereGeometry(1,14,24)
   const xyz=geo.attributes.position
   const unit=xyz.clone()
   const mat=new T.ShaderMaterial({
     vertexShader:`
       varying vec3 n;
       varying float u;
       void main(){
         n = normalMatrix*normal;
         u = uv.y;
         gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);
       }`,
     fragmentShader:`
       varying vec3 n;
       varying float u;
       void main(){
         float glow = smoothstep(.12,1.,abs(normalize(n).z))*(1.-pow(u,4.));
         vec3 heat = mix(vec3(1.,.082,.009), vec3(1.,.96,.18), glow);
         gl_FragColor = vec4(heat, 1.);
         #include <colorspace_fragment>
       }`
   })
   const jet=new T.Mesh(geo,mat)
   jet.frustumCulled=false
   socket.add(jet)
   return (p:number,heat:number)=>{
     const reach=(side===0?1.48:side>0?1.14:.99)+.086*sin(48*p+side)
     for(let i=0;i<xyz.count;i++){
       const t=unit.getY(i)*.5+.5
       const thickness=(side?.095:.221)*(.56+.51*sin(t*PI))*(1-.26*sin(13*t-45*p+side))
       const y=.052*sin(9*t-24*p)*t + side*.31*t*t - .111*t
       xyz.setXYZ(i,heat*(reach*t-.127),heat*(y+unit.getZ(i)*thickness),heat*(unit.getX(i)*thickness+.07*side*t))
     }
     xyz.needsUpdate=true
     geo.computeVertexNormals()
   }
 })
 const target=new T.Vector3()
 const temp=new T.Vector3()
 let ratio=1
 function resize(w:number,h:number,dpr:number){
   ratio=w/h
   r.setPixelRatio(min(dpr,2.5,Math.sqrt(2150000/(w*h))))
   r.setSize(w,h,false)
 }
 function draw(mode:string,p:number,yaw:number,tilt:number,zoom:number,focus:boolean){
   const angle=yaw*radians
   model.pose(mode,p*DURATION[mode],p)
   const flying=mode==='flight'
   model.root.position.y=flying?.35+.19*cos(2*PI*p):0
   model.root.updateMatrixWorld(true)
   const heat=mode==='strike'?Math.pow(max(0,sin((p-.36)*PI/.51)),2):0
   socket.visible=heat>.005
   ember.position.set(.21,0,0);ember.intensity=heat*1.25
   if(socket.visible)for(const lick of plume)lick(p,heat)
   const opacity=min(1,tilt*.25)
   mass.material.opacity=(flying?.19:.38)*opacity
   feet.forEach((paw,i)=>{
     paw.getWorldPosition(temp)
     const disc=contacts[i]
     disc.position.set(temp.x+.08,.004,temp.z)
     disc.material.opacity=max(0,.68-(temp.y-.33)*2)*opacity
   })
   // Turn the light rig around the model too. Keep a consistent warm key
   // at camera left and a bright rim on the far wing.
   sun.position.set(8*sin(angle-.62),11,8*cos(angle-.62))
   rim.position.set(-6*sin(angle+.28),3,-6*cos(angle+.28))
   const spread=flying?1.20:mode==='strike'?1.13:1
   const extra=Math.max(0,1-Math.abs(Math.sin(angle))/.53)*.66
   const upright=flying?6.07+.022*Math.abs(tilt-7):max(6.07,5.12*cos(tilt*radians)+6.65*Math.abs(sin(tilt*radians))+.16)
   const extent=focus?max(3.38/ratio,2.71,2.1*cos(tilt*radians)+3.07*Math.abs(sin(tilt*radians))+.08):max((6.98+extra)/ratio,upright)*spread
   const h=extent*.5/zoom
   cam.left=-h*ratio;cam.right=h*ratio;cam.top=h;cam.bottom=-h
   cam.updateProjectionMatrix()
   if(focus)target.set(2.04,4+model.root.position.y,.05)
   else target.set(mode==='strike'?.28:0,flying?2.94:2.5,0)
   cam.position.setFromSphericalCoords(17,(90-tilt)*radians,angle).add(target)
   cam.lookAt(target)
   r.render(world,cam)
 }
 return {draw,resize}
}
