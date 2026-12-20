// The lab is loaded only from its separate preview route.
import * as T from 'three'
import {makeIsle} from './isle'
import {makeDen} from './den'
import {makeEmber} from './ember'
import {site,travel,projected} from '../../docs/lab/motion.mjs'

export function createLive(canvas:HTMLCanvasElement,baking=false){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:baking,powerPreference:'low-power'})
 const scene=new T.Scene(), camera=new T.OrthographicCamera(-7,7,4,-4,.1,65)
 const isle=makeIsle(),pet=makeEmber(),ride=new T.Group()
 const dens=new Map<number,T.Group>()
 const hemi=new T.HemisphereLight(0xfff7ed,0xa8bcf8,1.72)
 const sun=new T.DirectionalLight(0xffedce,2.05)
 const edge=new T.DirectionalLight(0xffdfaf,1.15)
 sun.position.set(-5,9,6)
 edge.position.set(4,4,-7)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:24})
 sun.shadow.mapSize.set(baking?1536:1024,baking?1536:1024)
 sun.shadow.bias=-.00045
 sun.shadow.normalBias=.026
 renderer.shadowMap.enabled=baking
 renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.shadowMap.autoUpdate=false
 renderer.clippingPlanes=[new T.Plane(new T.Vector3(0,1,0),.72)]
 const painted=new Map<T.Material,T.ShaderMaterial>()
 function lit(group:T.Group,cast=true){
   if(!baking)group.traverse(o=>{
    const mesh=o as T.Mesh
    if(!mesh.isMesh)return
    const m=mesh.material as T.MeshStandardMaterial
    if((m as any).isMeshBasicMaterial)return
    if(!painted.has(m))painted.set(m,paintedLight(m))
    mesh.material=painted.get(m)!
   })
   group.traverse(m=>{if((m as T.Mesh).isMesh){m.castShadow=cast&&!(m as any).material.isMeshBasicMaterial;m.receiveShadow=true}})
 }
 lit(isle);lit(pet.root,false)
 ride.add(pet.root)
 const sea=baking?shore():shelf()
 scene.add(hemi,sun,edge,isle,ride,sea)
 const carpet=shadow()
 const buildingShadow=shadow()
 buildingShadow.scale.set(4.8,4.25,1)
 buildingShadow.position.set(site.x,.047,site.z)
 scene.add(carpet,buildingShadow)
 let current=0,torches:T.Object3D[]=[]
 function tier(n:number){
   if(n===current)return
   if(current)scene.remove(dens.get(current)!)
   if(!dens.has(n)){
     const d=makeDen(n)
     d.position.set(site.x,0,site.z)
     lit(d);dens.set(n,d)
   }
   const den=dens.get(n)!
   current=n;scene.add(den)
   torches=[]
   den.traverse(m=>{if(m.userData.flame){m.userData.baseY??=m.scale.y;torches.push(m)}})
   renderer.shadowMap.needsUpdate=true
 }
 let rw=0,rh=0
 const v=new T.Vector3()
 function draw({w,h,scale,cx,cy,yaw,mode,time,phase,level,focus='',spin=0,layer='both'}:any){
   if(w!==rw||h!==rh){renderer.setSize(w,h,false);rw=w;rh=h}
   tier(level)
   const width=w/scale,height=h/scale
   Object.assign(camera,{left:cx-width/2,right:cx+width/2,top:cy+height/2,bottom:cy-height/2})
   camera.position.set(22*Math.sin(yaw),10,22*Math.cos(yaw))
   camera.lookAt(0,0,0);camera.updateProjectionMatrix()
   const {x,z,y,turn}=travel(mode,time,phase)
   const solo=layer==='pet'
   ride.position.set(solo?0:x,solo?0:y,solo?0:z)
   ride.rotation.y=solo?0:turn+(focus==='dragon'?spin:0)
   const den=dens.get(level)!
   den.userData.facing??=den.rotation.y
   den.rotation.y=den.userData.facing+(focus==='den'?spin:0)
   isle.visible=sea.visible=buildingShadow.visible=!solo&&layer!=='den'
   dens.get(level)!.visible=!solo
   ride.visible=layer!=='isle'&&layer!=='den'
   carpet.visible=!solo&&ride.visible
   carpet.position.set(x,.05,z)
   carpet.scale.set(3.9-y*.7,2.12-y*.45,1)
   carpet.rotation.z=ride.rotation.y
   carpet.material.opacity=.67-y*.34
   pet.pose(mode,time,phase)
   torches.forEach((m,i)=>{m.scale.y=m.userData.baseY*(1+.07*Math.sin(time*6+i*2))})
   sea.material.uniforms.t.value=time
   if(baking)renderer.shadowMap.needsUpdate=true
   renderer.render(scene,camera)
   pet.mouth.getWorldPosition(v)
   return projected(v.x,v.y,v.z,yaw)
 }
 return {draw,stats:()=>({...renderer.info.render}),renderer}
}
export function shadow(){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=96
 const c=canvas.getContext('2d')!,g=c.createRadialGradient(48,48,0,48,48,48)
 g.addColorStop(0,'#18203c');g.addColorStop(.45,'#152536c0');g.addColorStop(1,'#16253900')
 c.fillStyle=g;c.fillRect(0,0,96,96)
 const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace
 const p=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:texture,transparent:true,opacity:.8,depthWrite:false}))
 p.rotation.x=-Math.PI/2
 return p
}
// The same shelf, water rim and translucent shallows appear in both renderers.
function shore(){
 const mesh=new T.Mesh(new T.PlaneGeometry(16.5,12.8),new T.ShaderMaterial({
  uniforms:{t:{value:0}},transparent:true,depthWrite:false,
  vertexShader:`varying vec2 st;
    void main(){st=position.xy/vec2(5.91,4.21);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 st;uniform float t;
    void main(){
     float a=atan(st.y,st.x),d=length(st)+.017*sin(a*9.)+.009*cos(a*15.);
     float wave=.006*sin(a*32.+t)+.008*cos(a*17.-t*.84);
     float mist=(1.-smoothstep(.94,1.27,d))*.67;
     float edge=1.-smoothstep(.965,1.088,d+wave);
     float line=(1.-smoothstep(.002,.009,abs(d-1.075+wave+.013*sin(t*1.64))))*max(0.,sin(a*7.+t));
     float foam=clamp(edge+.9*line,0.,1.);
     vec3 c=mix(vec3(.008,.32,.36),vec3(.64,1.,.96),foam);
     gl_FragColor=vec4(c,max(mist,foam*.93));
     #include <colorspace_fragment>
    }`
 }))
 mesh.rotation.x=-Math.PI/2;mesh.position.y=-.715
 return mesh
}

// Mobile lighting. Evaluate the palette and three lights once per vertex.
// Static exports use the studio lights with shadow maps instead.
function paintedLight(original:T.MeshStandardMaterial){
 return new T.ShaderMaterial({
  side:original.side,vertexColors:true,
  uniforms:{shine:{value:original.roughness<.3 ? .35 : original.roughness ? .036 : .009}},
  vertexShader:`varying vec3 paint;
   varying float altitude;
   uniform float shine;
   void main(){
    vec3 n=normalize((vec4(normalMatrix*normal,0.)*viewMatrix).xyz);
    vec3 light=vec3(-.419,.754,.503), back=vec3(.444,.444,-.778);
    vec3 sky=mix(vec3(.208,.27,.50),vec3(.55,.51,.48),.5+.5*n.y);
    vec3 lambert=sky+vec3(.65,.55,.4)*max(dot(n,light),0.)+
                 vec3(.37,.275,.17)*max(dot(n,back),0.);
    vec3 eye=normalize(vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z));
    float glint=pow(max(0.,dot(n,normalize(light+eye))),24.)*shine;
    vec3 value=lambert*color+glint;
    paint=1.055*pow(max(value,vec3(.00001)),vec3(.416667))-.055;
    altitude=(modelMatrix*vec4(position,1.)).y;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`varying vec3 paint;
   varying float altitude;
   void main(){if(altitude<-.72)discard;gl_FragColor=vec4(paint,1.0);}`
 })
}
// Only shade the narrow ring outside the beach.
export function shelf(){
 const geo=new T.PlaneGeometry(1,1,144,7)
 return new T.Mesh(geo,new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
  uniforms:{t:{value:0}},
  vertexShader:`varying vec4 paint;
   uniform float t;
   void main(){
    float a=uv.x*6.2831853,j=floor(uv.y*7.+.5);
    float curl=.016*sin(a*9.)+.009*cos(a*15.)+.006*sin(a*32.+t)+.008*cos(a*17.-t*.84);
    float r=j<.5?.70:j<1.5?.97:j<2.5?1.02:j<3.5?1.05:j<4.5?1.069:j<5.5?1.083:j<6.5?1.10:1.26;
    r-=curl+.009*sin(t*1.6);
    float foam=(1.-smoothstep(.975,1.07,r))*.85+.80*max(sin(7.*a+t),0.)*(1.-smoothstep(0.,1.2,abs(j-5.)));
    paint=vec4(mix(vec3(.01,.41,.59),vec3(.94,1.,.98),foam),max(.58*(1.-smoothstep(1.02,1.22,r)),foam));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(5.91*r*cos(a),-.715,-4.21*r*sin(a),1.);
   }`,
  fragmentShader:`varying vec4 paint;
   void main(){gl_FragColor=paint;}`
 }))
}
