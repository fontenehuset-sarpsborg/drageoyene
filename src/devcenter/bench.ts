// A neutral turntable for parts, buildings and imported files. Dragons use the
// Dragon Book stage. Both take the same yaw, tilt and zoom.
import * as T from 'three'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'
import {makeDragon} from '../lab/bloodline/dragon'
import {release} from '../lab/bloodline/growth'
import {buildings,count,meshes,partObjects,type PartKind} from './models'

export type Item={type:'part',id:string,kind:PartKind,variant?:string,alone:boolean}|{type:'building',id:string,level:number}|{type:'file',object:T.Object3D}
const {PI,sin,cos,max,min,hypot}=Math

export function createBench(canvas:HTMLCanvasElement,keep=false){
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:keep})
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(26,1,.1,100)
  const sky=new T.HemisphereLight(0xfff8f4,0xb9b4dc,1.7),sun=new T.DirectionalLight(0xffefd6,2.4),rim=new T.DirectionalLight(0xffeccb,1.5)
  sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0005
  scene.add(sky,sun,sun.target,rim)
  for(const light of [sky,sun,rim])light.layers.enable(1)
  const room=new T.PMREMGenerator(renderer)
  let environment:T.Texture|null=null
  let root:T.Object3D|null=null,rig:ReturnType<typeof makeDragon>|null=null,moving:T.Object3D[]=[]
  const centre=new T.Vector3(),size=new T.Vector3()
  let aspect=1
  function clear(){
    if(root){scene.remove(root);release(root)}
    root=null;rig=null;moving=[]
  }
  function show(item:Item){
    clear()
    let visible:T.Mesh[]
    camera.layers.set(0);scene.environment=null
    // Imported materials get their light from the room, ours are painted for lamps.
    const own=item.type==='file'
    sky.intensity=own?.35:1.7;sun.intensity=own?1.5:2.4;rim.intensity=own?.5:1.5
    if(item.type==='part'){
      rig=makeDragon(item.id);root=rig.root
      visible=meshes(partObjects(rig,item.kind,item.variant),item.kind!=='mark')
      if(item.alone){for(const m of visible)m.layers.enable(1);camera.layers.set(1)}
    }else if(item.type==='building')root=buildings[item.id].make(item.level)
    else{
      root=item.object
      environment??=room.fromScene(new RoomEnvironment(),.04).texture
      scene.environment=environment;scene.environmentIntensity=.7
    }
    const all=meshes([root!])
    visible=item.type==='part'?visible!:all
    for(const m of all)if(!(m.material as any).isMeshBasicMaterial){m.castShadow=true;m.receiveShadow=true}
    root!.traverse(o=>{if(o.userData.rotor||o.userData.flame){o.userData.rest=o.scale.y;moving.push(o)}})
    scene.add(root!);root!.updateMatrixWorld(true)
    const box=new T.Box3()
    for(const m of item.type==='part'&&item.alone?visible:all)box.expandByObject(m,true)
    if(box.isEmpty())throw Error('Empty model')
    box.getCenter(centre);box.getSize(size)
    const r=max(size.x,size.y,size.z)
    Object.assign(sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:r*.1,far:r*6})
    sun.shadow.normalBias=r*.004;sun.shadow.camera.updateProjectionMatrix()
    return {...count(visible),size:size.toArray()}
  }
  function resize(w:number,h:number,scale:number){
    aspect=w/h
    renderer.setPixelRatio(min(scale,2,Math.sqrt(1800000/(w*h))));renderer.setSize(w,h,false)
  }
  function draw(yaw:number,tilt:number,zoom:number,clock:number){
    if(!root)return
    rig?.pose('idle',clock%3,(clock%3)/3)
    for(const o of moving){
      if(o.userData.rotor)(o.rotation as any)[o.userData.rotor]=clock*(o.userData.rotor==='y'?.71:.54)
      else o.scale.y=o.userData.rest*(1+.08*sin(clock*7+o.position.x))
    }
    const a=yaw*PI/180,b=tilt*PI/180,wide=hypot(size.x,size.z)
    const half=Math.tan(camera.fov*PI/360)
    const tall=size.y*cos(b)+wide*Math.abs(sin(b))
    const d=(max(tall,wide/aspect)*.53/half+wide*.18)/zoom
    camera.aspect=aspect;camera.near=max(d*.02,d-wide*2);camera.far=d+wide*3+size.y;camera.updateProjectionMatrix()
    camera.position.setFromSphericalCoords(d,PI/2-b,a).add(centre);camera.lookAt(centre)
    const r=max(size.x,size.y,size.z)
    sun.position.set(sin(a-.6)*1.4,2,cos(a-.6)*1.4).multiplyScalar(r).add(centre);sun.target.position.copy(centre)
    rim.position.set(-sin(a),.5,-cos(a)).multiplyScalar(r).add(centre)
    renderer.render(scene,camera)
  }
  return {show,resize,draw,clear}
}
