import * as T from 'three'
import {makeDragon} from '../lab/bloodline/dragon'
import {release} from '../lab/bloodline/growth'
const {min,max,PI}=Math

export function hatchling(id:string,stage:number){
  const rig=makeDragon(id,stage!==2,stage)
  return {root:rig.root,look:rig.look,stage,pose(t:number,age:number){
    return rig.pose('idle',t,(t%3)/3,age)
  }}
}

// The atlas renderer and live nursery share the same camera and lights.
export function nursery(canvas:HTMLCanvasElement,baking=false){
  const config={alpha:true,antialias:true,preserveDrawingBuffer:baking}
  const context=canvas.getContext('webgl2',config)
  if(!context)throw Error('WebGL2 unavailable')
  const engine=new T.WebGLRenderer({canvas,context,...config})
  const scene=new T.Scene(),cam=new T.OrthographicCamera(-3,3,3,-3,.1,40)
  const key=new T.DirectionalLight('#fff0de',2.29)
  const rim=new T.DirectionalLight('#aff3ff',3.61)
  key.position.set(-2.4,7,6);rim.position.set(4,5,-7)
  scene.add(key,rim,new T.HemisphereLight('#fffaf4','#dacaf9',1.61))
  const ground=new T.Mesh(new T.PlaneGeometry(5.6,3.2),new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{strength:{value:1}},
    vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 v;uniform float strength;void main(){float s=max(0.,1.-dot(v,v));gl_FragColor=vec4(.05,.07,.21,strength*s*s);}'
  }))
  ground.rotation.x=-PI/2
  scene.add(ground)
  let baby:ReturnType<typeof hatchling>|null=null
  function select(id:string,stage=0){
    if(baby){scene.remove(baby.root);release(baby.root)}
    baby=hatchling(id,stage)
    scene.add(baby.root)
  }
  function draw(w:number,h:number,t=0,age=2){
    if(!baby||w<1||h<1)return
    if(canvas.width!==w||canvas.height!==h)engine.setSize(w,h,false)
    const lift=baby.pose(t,age)
    ground.material.uniforms.strength.value=.46-.24*lift
    const yaw=30*PI/180,tilt=9*PI/180
    const crown=baby.look.tier===4?.46:baby.look.tier>=2?.16:0
    const height=max([5.49,5.87,6.53][baby.stage]+crown,[6.55,7,7.85][baby.stage]*h/w)
    cam.top=height/2;cam.bottom=-cam.top
    cam.right=cam.top*w/h;cam.left=-cam.right
    cam.updateProjectionMatrix()
    const target=new T.Vector3(-.04,[2.17,2.39,2.64][baby.stage]+crown*.5,0)
    cam.position.setFromSphericalCoords(16,PI/2-tilt,yaw).add(target)
    cam.lookAt(target)
    engine.render(scene,cam)
  }
  function dispose(){
    release(scene)
    engine.dispose()
    if(!context.isContextLost())engine.forceContextLoss()
    baby=null
  }
  return {select,draw,dispose}
}

export function mountBaby(id:string,container:HTMLElement,low:boolean,stage=0):()=>void{
  const canvas=document.createElement('canvas')
  canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none'
  canvas.setAttribute('aria-hidden','true')
  let live:ReturnType<typeof nursery>|undefined
  let obs:ResizeObserver|undefined,frame=0,closed=false,time=0,age=low?2:0,last=0
  function stop(){
    if(closed)return
    closed=true
    cancelAnimationFrame(frame);obs?.disconnect()
    document.removeEventListener('visibilitychange',resume)
    container.removeEventListener('click',greet)
    canvas.removeEventListener('webglcontextlost',stop)
    container.classList.remove('babyReady')
    canvas.remove()
    live?.dispose()
    live=undefined
  }
  function request(){
    if(!closed&&!frame&&!document.hidden)frame=requestAnimationFrame(paint)
  }
  function resume(){last=0;request()}
  function greet(){if(!low&&age>(stage===2?1.04:.91)){age=0;request()}}
  function paint(ms:number){
    frame=0
    if(!container.isConnected){stop();return}
    if(closed||document.hidden||!live)return
    const w=container.clientWidth,h=container.clientHeight
    if(!w||!h){last=0;return}
    const dt=last?min(.07,(ms-last)/1000):0
    if(!low&&last&&dt<.03){request();return}
    last=ms
    if(!low){time+=dt;age+=dt}
    const dpr=min(devicePixelRatio,2.5,900/max(w,h))
    try{
      live.draw(Math.round(w*dpr),Math.round(h*dpr),time,age)
      container.classList.add('babyReady')
      if(!low)request()
    }catch{stop()}
  }
  try{
    live=nursery(canvas)
    canvas.addEventListener('webglcontextlost',stop)
    live.select(id,stage)
    container.append(canvas)
    obs=new ResizeObserver(request)
    obs.observe(container)
    document.addEventListener('visibilitychange',resume)
    container.addEventListener('click',greet)
    request()
  }catch{stop()}
  return stop
}
