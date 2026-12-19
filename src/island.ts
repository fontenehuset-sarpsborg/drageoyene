import {rig,type Genes} from './armature'
export {animatePortrait} from './armature'
import * as T from 'three'

type Plot = {index:number,t:number,x:number,y:number}
type Dragon = {species?:string,genes?:Genes,level:number,look:number,id:string,color:string,accent:string,form:number,habitat:number}

let renderer:T.WebGLRenderer
const tau=Math.PI*2
const clamp=T.MathUtils.clamp
export function mount(root:HTMLElement, lots:Plot[], team:Dragon[], failed:()=>void,images:HTMLImageElement[],portraits:Record<string,number[]>,settled:HTMLCanvasElement|null){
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
        float glitter=sin(p.x*12.+sin(p.y*13.+time*.72)*2.8+time)+cos(p.y*24.+sin(p.x*7.)*2.+time*.8);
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
        sea+=vec3(.37,.44,.39)*smoothstep(1.88,2.,glitter)*(.42+.38*sin(p.x*2.-time+sin(p.y*4.)));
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
  const occupied=settled?new T.CanvasTexture(settled):map
  occupied.colorSpace=T.SRGBColorSpace
  const still=matchMedia('(prefers-reduced-motion: reduce)')
  const flyers=team.map(({id,habitat},i)=>{
    const home=lots.find(p=>p.index===habitat)
    const peers=team.filter(d=>d.habitat===habitat)
    const slot=peers.findIndex(d=>d.id===id)
    const count=peers.length
    const x=worldX(home?home.x+(slot-(count-1)/2)*36:[328,627,464][i])
    const z=worldZ(home?home.y+48:[604,459,425][i])
    const actor=rig(team[i].species??id,images[portraits[id][4]??0],portraits[id],team[i].look,team[i].genes)
    const body=actor.mesh
    body.quaternion.copy(cam.quaternion)
    const size=(home?(count===1 ? .92 : count===2 ? .69 : .50):1.38)+(home ? .012 : .028)*(team[i].level-1)
    body.scale.set(size,size,size)
    body.renderOrder=2
    scene.add(body)
    const shadow=new T.Mesh(shapes.disc,shade)
    scene.add(shadow)
    return {actor,body,shadow,x,z,size,span:home?(count===1?.33:count===2?.105:.035):.75,home,slot}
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
    cam.updateProjectionMatrix();dirty=true
  }
  canvas.addEventListener('webglcontextlost',failed,opts)
  let last=-100,dirty=true,wasEditing=false
  renderer.setAnimationLoop(ms=>{
    if(document.hidden||ms-last<31)return
    if(still.matches&&!dirty&&wasEditing===root.classList.contains("editing"))return
    dirty=false;wasEditing=root.classList.contains("editing")
    last=ms
    const editing=root.classList.contains('editing')
    const surface=editing?map:occupied
    if(floor.material.map!==surface)floor.material.map=surface
    const t=still.matches?0:ms/1000
    water.material.uniforms.time.value=t
    waves.position.x=.32*Math.sin(t)
    flyers.forEach(({actor,body,shadow,x,z,size,span,home,slot},i)=>{
      const visible=!editing&&x>cam.left-1.8&&x<cam.right+1.8&&-z*pitch>cam.bottom-1.6&&-z*pitch<cam.top+1.6
      body.visible=shadow.visible=visible
      if(!visible)return
      // Alternating rests and short patrols. Crowded homes share the front ledge.
      const phase=t*(.55+(i%4)*.045)+i*2.1
      const walk=clamp(Math.sin(phase)*1.34,-1,1)
      const traveling=Math.abs(walk)<1
      const lift=still.matches?0:Math.max(0,Math.sin(phase*.63+i)-.55)*size*(home ? .62 : 1.48)
      actor.pose(t+i,lift>.08?'flight':traveling?'walk':'idle')
      const facing=still.matches?(slot===0?1:-1):Math.cos(phase)<0?-1:1
      body.scale.x=facing*size
      const pace=traveling ? .035*Math.abs(Math.sin(t*5+i)):0
      body.position.set(x+span*walk,.5*size+lift+pace,z+span*.37*Math.cos(phase))
      shadow.scale.set(size*(.72-lift*.3),.015,size*.28)
      shadow.position.set(body.position.x+.03,.03,body.position.z)
    })
    renderer.render(scene,cam)
  })
  return {position,dispose(){
    ctrl.abort();renderer.setAnimationLoop(null)
    groups.forEach(m=>m.dispose());Object.values(shapes).forEach(g=>g.dispose());mat.dispose();shade.dispose()
    map.dispose()
    if(occupied!==map)occupied.dispose()
    flyers.forEach(f=>f.actor.dispose())
    floor.geometry.dispose();floor.material.dispose()
    water.geometry.dispose();water.material.dispose()
    renderer.renderLists.dispose()
  }
}}
