import {rig} from './armature'
export {animatePortrait} from './armature'
import * as T from 'three'

type Plot = {index:number,t:number,x:number,y:number}
type Dragon = {level:number,look:number,id:string,color:string,accent:string,form:number,habitat:number}

let renderer:T.WebGLRenderer
const tau=Math.PI*2
const clamp=T.MathUtils.clamp
export function mount(root:HTMLElement, lots:Plot[], team:Dragon[], failed:()=>void,images:HTMLImageElement[],portraits:Record<string,number[]>){
  renderer ??= new T.WebGLRenderer({antialias:true,powerPreference:'low-power'})
  const canvas=renderer.domElement
  root.prepend(canvas)
  const scene=new T.Scene(), cam=new T.OrthographicCamera(-10,10,6,-6,.1,100)
  cam.position.set(0,19,21)
  cam.lookAt(0,0,0)
  const sun=new T.DirectionalLight(0xffedd3,2.05)
  sun.position.set(-6,9,4)
  scene.add(new T.HemisphereLight(0xfffaff,0xb3c9ff,1.75),sun)
  scene.background=new T.Color('#047eaf')
  let seed=43
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  const shapes={
    ball:new T.IcosahedronGeometry(.5,1), rock:new T.DodecahedronGeometry(.5),
    cube:new T.BoxGeometry(), cone:new T.ConeGeometry(.5,1,8),
    disc:new T.CylinderGeometry(.5,.5,1,12), hill:new T.CylinderGeometry(.36,.5,1,10)
  }
  const mat=new T.MeshStandardMaterial({flatShading:true,roughness:1})
  const groups:T.InstancedMesh[]=[]
  // Batch by geometry and local coordinate frame so wings can move independently.
  function model(parent:T.Object3D,draw:()=>void){
    const lists=new Map<T.BufferGeometry,[T.Matrix4,T.Color][]>()
    const prev=batch
    batch=lists
    draw()
    batch=prev
    lists.forEach((list,geo)=>{
      const m=new T.InstancedMesh(geo,mat,list.length)
      list.forEach(([matrix,color],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,color)})
      parent.add(m); groups.push(m)
    })
  }
  let batch:Map<T.BufferGeometry,[T.Matrix4,T.Color][]>
  function part(kind:keyof typeof shapes,c:string,x:number,y:number,z:number,w:number,h:number,d:number,rz=0,ry=0,rx=0){
    const geo=shapes[kind], m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(w,h,d))
    if(!batch.has(geo))batch.set(geo,[])
    batch.get(geo)!.push([m,new T.Color(c)])
  }
  const pitch=Math.sin(Math.atan2(19,21))
  const worldX=(x:number)=>(x-768)/80,worldZ=(y:number)=>(y-512)/80/pitch
  const map=new T.Texture(images[2])
  map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true
  // A single opaque pass for deep water, the turquoise shelf and moving foam.
  const water=new T.Mesh(new T.PlaneGeometry(150,150),new T.ShaderMaterial({
    uniforms:{time:{value:0}},
    vertexShader:`
      varying vec2 p;
      void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }
    `,
    fragmentShader:`
      uniform float time;
      varying vec2 p;
      void main(){
        float ripple=.15*sin(p.x*2.5+time)+.1*cos(p.y*3.-time);
        float mainDist=length((p+vec2(3.8,0.))*vec2(1.35,1.05));
        float north=length((p-vec2(6.1,4.3))*vec2(2.25,2.05));
        float south=length((p-vec2(5.5,-4.1))*vec2(2.2,1.94));
        float r=min(mainDist,min(north,south))+ripple+.19*sin(p.x+p.y*1.6);
        vec3 sea=mix(vec3(.012,.62,.54),vec3(.001,.116,.33),smoothstep(7.,16.,r));
        sea=mix(sea,vec3(.48,.96,.8),1.-smoothstep(6.,7.65,r));
        float wave=sin(r*7.-time*1.9);
        sea+=vec3(.18,.19,.18)*smoothstep(.88,1.,wave)*(1.-smoothstep(7.,9.5,r));
        sea+=vec3(.003,.017,.021)*sin(p.y*2.+ripple+time*.52);
        gl_FragColor=vec4(sea,1.);
        #include <colorspace_fragment>
      }
    `
  }))
  water.rotation.x=-Math.PI/2
  water.position.y=-1.01
  scene.add(water)
  const floor=new T.Mesh(new T.PlaneGeometry(19.2,12.8/pitch),
    new T.MeshBasicMaterial({map,alphaTest:.25}))
  floor.rotation.x=-Math.PI/2
  floor.position.y=0
  scene.add(floor)
  const waves=new T.Group()
  scene.add(waves)
  model(waves,()=>{
    for(let i=0;i<440;i++){
      const x=rand()*46-23,z=rand()*36-18
      if(x*x+z*z>58)part('ball',i%4?'#5adee3':'#dbfffb',x,-.93,z,.2+rand()*.84,.04,.08)
    }
  })
  const shade=new T.MeshBasicMaterial({color:0x214033,transparent:true,opacity:.27,depthWrite:false})
  const flyers=team.map(({id,habitat},i)=>{
    const site=lots.findIndex(p=>p?.index===habitat)
    const pos=lots[site]
    const peers=team.filter(d=>d.habitat===habitat)
    const slot=peers.findIndex(d=>d.id===id)
    const x=worldX(pos?pos.x+(peers.length===1?(pos.x>700?-72:72):(slot-(peers.length-1)/2)*79):[338,610,426][i])
    const z=worldZ(pos?pos.y+(peers.length===1?82:99-15*(slot%2)):[620,484,431][i])
    const actor=rig(id,images[portraits[id][4]??0],portraits[id],team[i].look)
    const body=actor.mesh
    body.quaternion.copy(cam.quaternion)
    const size=(pos&&peers.length>1?1.02:1.44)+.06*(team[i].level-1)
    body.scale.set(x>-3?-size:size,size,size)
    scene.add(body)
    body.renderOrder=2
    const shadow=new T.Mesh(shapes.disc,shade)
    shadow.scale.set(1.02,.015,.68)
    scene.add(shadow)
    const sparks=Array.from({length:5},()=>{
      const spark=new T.Mesh(shapes.rock,new T.MeshBasicMaterial({color:team[i].accent}))
      scene.add(spark)
      return spark
    })
    return {actor,body,shadow,x,z,sparks}
  })
  const ctrl=new AbortController(),opts={signal:ctrl.signal}
  let oldW=0,oldH=0
  function position(x:number,y:number,k:number){
    const width=root.clientWidth,height=root.clientHeight
    if(width!==oldW||height!==oldH){
      renderer.setPixelRatio(Math.min(devicePixelRatio,1.65))
      renderer.setSize(width,height,false)
      oldW=width;oldH=height
    }
    const w=width/(160*k),h=height/(160*k)
    cam.left=worldX(x)-w;cam.right=worldX(x)+w
    cam.top=-worldZ(y)*pitch+h;cam.bottom=-worldZ(y)*pitch-h
    cam.updateProjectionMatrix()
  }
  canvas.addEventListener('webglcontextlost',failed,opts)
  let last=-100
  renderer.setAnimationLoop(ms=>{
    if(ms-last<31)return
    last=ms
    const t=ms/1000
    water.material.uniforms.time.value=t
    waves.position.x=.32*Math.sin(t)
    flyers.forEach(({actor,body,shadow,x,z,sparks},i)=>{
      const phase=t*(1.6+i%3*.23)+i*2
      actor.pose(t+i,'flight')
      body.position.set(x+.32*Math.sin(phase*.6),.76+.12*Math.sin(phase),z+.23*Math.cos(phase*.6))
      shadow.position.set(body.position.x+.1,.18,body.position.z-.1)
      sparks.forEach((spark,j)=>{
        const f=(t*.53+j/5)%1
        spark.position.set(body.position.x+Math.sin(j*5+phase*.4)*1.03,.35+f*1.85,body.position.z+.72)
        spark.scale.setScalar(.115*Math.sin(f*Math.PI))
      })
    })
    renderer.render(scene,cam)
  })
  return {position,dispose(){
    ctrl.abort();renderer.setAnimationLoop(null)
    groups.forEach(m=>m.dispose());Object.values(shapes).forEach(g=>g.dispose());mat.dispose();shade.dispose()
    map.dispose()
    flyers.forEach(f=>f.sparks.forEach(s=>s.material.dispose()))
    flyers.forEach(f=>f.actor.dispose())
    floor.geometry.dispose();floor.material.dispose()
    water.geometry.dispose();water.material.dispose()
    renderer.renderLists.dispose()
  }
}}
