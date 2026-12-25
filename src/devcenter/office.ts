// The office: a small room where each working agent is a young dragon. Dragons
// come from the game's own factory. The furniture is made here from simple
// shapes, so nothing is downloaded and the colours match the portal.
import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {makeDragon} from '../lab/bloodline/dragon'
import {release} from '../lab/bloodline/growth'

export type Guest={id:string,dragon:string,who:'claude'|'gpt',at:string,busy:boolean}
export type Spot={id:string,x:number,y:number}
const {PI,sin,cos,max,min,hypot,atan2}=Math

const color={floor:'#7a5a3e',plank:'#86664a',wall:'#1b4064',trim:'#f9c56a',wood:'#9a6b43',dark:'#5d3d27',stone:'#7d93a8',iron:'#34495e',
  paper:'#f2e3bd',red:'#c65b43',blue:'#3d7fb5',green:'#4f9e72',purple:'#8a68b8',glow:'#78faff',fire:'#ff8a3d',cloth:'#255b83'}
// Where each station's sign stands, where its dragons stand (well apart) and
// what they face. The floor is twenty units each way.
type Place={sign:[number,number],spots:[number,number][],look:[number,number]}
const places:Record<string,Place>={
  research:{sign:[-7.4,-6.3],spots:[[-6.2,-6.2],[-7.8,-3.6],[-4.6,-7.8],[-4,-4.2]],look:[-9,-9]},
  plan:{sign:[0,-6.1],spots:[[-.4,-5.6],[2.8,-5],[-2,-7.8],[1,-3]],look:[0,-8]},
  code:{sign:[7.2,-6],spots:[[5.2,-6.4],[8.4,-3.2],[5.4,-3],[8.6,-.8]],look:[7.5,-9]},
  art:{sign:[-7.6,1.4],spots:[[-6,.2],[-6,-2.1],[-6,2.6],[-3.8,-.8]],look:[-9,0]},
  test:{sign:[6.5,2.6],spots:[[6.5,.4],[4.1,2.4],[8.6,2.6],[6.4,-1.9]],look:[9,3]},
  review:{sign:[-7.6,8.4],spots:[[-5.7,6.4],[-5.6,8.6],[-6.6,4.6],[-3.8,5.6]],look:[-9,7]},
  rest:{sign:[2.4,9.4],spots:[[.6,6.2],[3.6,7.2],[1.2,8.6],[6,5.8],[-1.6,7.6],[5.6,8.4],[2.4,4.6],[8.2,7],[-1.4,4.8],[4.4,4.4],[8.4,8.8],[8.2,4.6],[-3,8.8],[.4,2.8],[3,2.4],[-1.8,2.4]],look:[10,14]}
}
const shared=new Map<string,T.Material>()
const mat=(c:string,glow=false)=>{
  const key=c+glow
  let m=shared.get(key)
  if(!m)shared.set(key,m=glow?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:.85,flatShading:true}))
  return m
}

function room(){
  const g=new T.Group()
  let part=g
  const move=(x:number,z:number)=>{part=new T.Group();part.position.set(x,0,z);g.add(part)}
  const add=(geo:T.BufferGeometry,c:string,x:number,y:number,z:number,glow=false)=>{
    const m=new T.Mesh(geo,mat(c,glow));m.position.set(x,y,z);m.castShadow=!glow;m.receiveShadow=true;part.add(m);return m
  }
  const box=(w:number,h:number,d:number,c:string,x:number,y:number,z:number)=>add(new T.BoxGeometry(w,h,d),c,x,y,z)
  const drum=(r:number,h:number,c:string,x:number,y:number,z:number,sides=10,top=r)=>add(new T.CylinderGeometry(top,r,h,sides),c,x,y,z)
  const gem=(r:number,c:string,x:number,y:number,z:number,glow=false)=>add(new T.OctahedronGeometry(r),c,x,y,z,glow)
  const table=(x:number,z:number,w:number,d:number,h=.8)=>{
    box(w,.14,d,color.wood,x,h,z)
    for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])box(.16,h,.16,color.dark,x+a*(w/2-.16),h/2,z+b*(d/2-.16))
  }
  // Floor in planks, and two walls with a brass edge. The front stays open.
  box(20,.4,20,color.floor,0,-.2,0)
  for(let i=0;i<14;i++)box(20,.02,.62,color.plank,0,.01,-9.3+i*1.43)
  box(20,3.4,.3,color.wall,0,1.7,-10.15);box(.3,3.4,20,color.wall,-10.15,1.7,0)
  box(20.3,.16,.42,color.trim,0,3.45,-10.15);box(.42,.16,20.3,color.trim,-10.15,3.45,0)
  for(const x of [-4,3.4]){box(1.3,1.5,.06,color.trim,x,2.1,-9.98);box(1.1,1.3,.08,'#81c4e7',x,2.1,-9.96)}
  for(const z of [-3.4,3.6]){box(.06,1.5,1.3,color.trim,-9.98,2.1,z);box(.08,1.3,1.1,'#81c4e7',-9.96,2.1,z)}
  drum(2.6,.04,color.red,0,.04,-.4,32);drum(2.15,.05,color.cloth,0,.05,-.4,32)

  move(-4.3,-4.3)
  // Library: two shelves in the corner and a reading desk with a lamp.
  const books=[color.red,color.blue,color.green,color.purple,color.trim]
  for(const [sx,sz,turn] of [[-4,-5.45,0],[-5.45,-4,1]] as const){
    const w=turn?.5:2.2,d=turn?2.2:.5
    box(w,2.5,d,color.dark,sx,1.25,sz)
    for(let row=0;row<3;row++)for(let i=0;i<8;i++){
      const at=-.85+i*.24,h=.42+((i*7+row*3)%4)*.05
      box(turn?.34:.18,h,turn?.18:.34,books[(i+row*2)%5],sx+(turn?.14:at),.42+row*.72+h/2,sz+(turn?at:.14))
    }
  }
  table(-4,-4,1.3,.9);box(.5,.06,.38,color.paper,-4.15,.9,-3.95);drum(.04,.4,color.trim,-3.6,1.07,-4.2);gem(.14,'#ffe9a8',-3.6,1.33,-4.2,true)

  move(0,-4.3)
  // Planning: a wide table with a map and pins.
  table(0,-3.7,2.6,1.5);box(2.2,.03,1.15,color.paper,0,.89,-3.7)
  for(const [x,z,c] of [[-.7,-3.95,color.red],[.1,-3.5,color.blue],[.75,-3.9,color.green],[.4,-3.25,color.purple]] as const){drum(.02,.18,color.iron,x,.99,z,6);gem(.09,c,x,1.13,z)}
  drum(.11,.7,color.paper,.95,.96,-3.3,8).rotation.z=PI/2
  box(1.6,.9,.08,color.dark,0,2.1,-5.66);box(1.4,.72,.1,color.paper,0,2.1,-5.65)

  move(3.6,-4.3)
  // Forge: anvil, hearth and a glowing screen.
  box(1.5,1.2,.9,color.stone,4.5,.6,-4.9);box(.9,.55,.1,color.iron,4.5,.55,-4.42);gem(.26,color.fire,4.5,.5,-4.4,true);box(.7,1.5,.6,color.stone,4.5,1.9,-5.2)
  box(.4,.55,.4,color.dark,3.2,.28,-3.9);box(.9,.28,.4,color.iron,3.2,.7,-3.9);drum(.13,.34,color.iron,3.75,.72,-3.9,8,.02).rotation.z=-PI/2
  table(2.2,-4.8,1.2,.7);box(.95,.62,.08,color.iron,2.2,1.38,-4.95);box(.83,.5,.02,'#0b203c',2.2,1.38,-4.9)
  for(let i=0;i<4;i++)add(new T.BoxGeometry(.25+(i*3%4)*.11,.04,.02),color.glow,1.93+i*.04,1.54-i*.11,-4.88,true)

  move(-4.3,0)
  // Atelier: an easel, a turntable with a shape on it, and paint pots.
  drum(.72,.34,color.stone,-4,.17,0,16);drum(.6,.08,color.trim,-4,.38,0,16)
  const model=gem(.42,color.glow,-4,1.1,0);model.userData.spin=true
  const wire=new T.LineSegments(new T.EdgesGeometry(new T.OctahedronGeometry(.56)),new T.LineBasicMaterial({color:color.trim}));wire.position.set(-4,1.1,0);wire.userData.spin=true;g.add(wire)
  for(const dz of [-.45,.45])box(.08,1.9,.08,color.wood,-5,.95,-1.6+dz).rotation.x=-dz*.25
  box(.1,.95,1.15,color.paper,-4.92,1.35,-1.6);box(.02,.4,.5,color.blue,-4.86,1.42,-1.68);box(.02,.25,.3,color.red,-4.85,1.2,-1.35)
  for(let i=0;i<4;i++)drum(.13,.24,[color.red,color.blue,color.green,color.purple][i],-4.9,.12,1.1+i*.34,8)

  move(3.2,0)
  // Testing arena: a ring with posts and a straw dummy.
  drum(1.55,.1,color.stone,3.3,.05,.5,20);drum(1.3,.11,'#c9a56b',3.3,.06,.5,20)
  for(let i=0;i<8;i++){const a=i/8*PI*2+.4;drum(.07,.6,color.dark,3.3+cos(a)*1.45,.35,.5+sin(a)*1.45,6);gem(.1,color.trim,3.3+cos(a)*1.45,.72,.5+sin(a)*1.45)}
  drum(.07,1,color.dark,4.4,.55,1.2,6);drum(.26,.6,'#d8b26a',4.4,1.1,1.2,8,.18);gem(.22,'#d8b26a',4.4,1.6,1.2);box(.9,.09,.09,color.dark,4.4,1.25,1.2)

  move(-4.3,3.4)
  // Review: a high bench with scales and stamped papers.
  box(.9,1,1.9,color.dark,-4.2,.5,3.6);box(1.05,.14,2.05,color.wood,-4.2,1.07,3.6)
  drum(.05,.7,color.trim,-4.2,1.49,3.6,6);box(.08,.07,1,color.trim,-4.2,1.84,3.6)
  for(const dz of [-.48,.48]){drum(.012,.34,color.iron,-4.2,1.66,3.6+dz,4);drum(.2,.06,color.trim,-4.2,1.46,3.6+dz,10,.24)}
  box(.4,.1,.3,color.paper,-4,1.19,4.35);drum(.08,.14,color.red,-4,1.31,4.35,8)

  // The lounge: rugs, cushions, a sofa, a hammock, a tea table and a fire.
  move(0,0)
  drum(3.4,.05,color.purple,2.2,.05,6.6,32);drum(1.9,.05,color.green,7.3,.04,7.6,24);drum(1.6,.05,color.cloth,-1.8,.04,7,24)
  for(const [x,z,c] of [[2.2,7.4,color.red],[4.6,5.6,color.blue],[.2,5.2,color.green],[7.4,7.8,color.red],[-2.2,6.4,color.purple],[4.4,9,color.trim],[-.4,9.2,color.blue]] as const){const p=add(new T.SphereGeometry(.62,10,6),c,x,.22,z);p.scale.y=.4}
  box(3,.5,1.1,color.red,4,.25,3.1);box(3,.9,.35,color.red,4,.75,2.55);for(const dx of [-1.65,1.65])box(.35,.8,1.1,color.dark,4+dx,.4,3.1)
  for(const x of [-4.4,-1.8])drum(.1,1.5,color.dark,x,.75,9.3,8)
  const bed=add(new T.CylinderGeometry(.55,.55,2.3,12,1,true,PI*.6,PI*.8),color.trim,-3.1,1.25,9.3);bed.rotation.z=PI/2;bed.material=bed.material.clone();bed.material.side=T.DoubleSide
  drum(.55,.4,color.wood,2.6,.2,6.3,12);gem(.2,color.paper,2.6,.62,6.3);box(.24,.05,.05,color.paper,2.82,.66,6.3)
  drum(.7,.2,color.stone,9,.1,3.4,12);for(let i=0;i<3;i++)gem(.3-i*.06,i?color.trim:color.fire,9+(i-1)*.16,.4+i*.18,3.4,true)
  for(const [x,z] of [[9.2,-2.6],[-9.2,9.2],[9.2,9.3],[-9.2,-1.9],[3.4,-2.4],[-3.2,2.2]] as const){drum(.34,.5,color.red,x,.25,z,8,.42);for(let i=0;i<3;i++)gem(.4-i*.06,color.green,x+(i-1)*.16,.8+i*.28,z+(i%2)*.12)}
  return merge(g)
}
// One mesh per colour instead of hundreds of boxes.
function merge(g:T.Group){
  g.updateMatrixWorld(true)
  const by=new Map<T.Material,T.BufferGeometry[]>(),out=new T.Group(),loose:T.Object3D[]=[]
  g.traverse(o=>{
    if(o.userData.spin){loose.push(o);return}
    const m=o as T.Mesh
    if(!m.isMesh)return
    const geo=(m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone()).applyMatrix4(m.matrixWorld)
    geo.deleteAttribute('uv')
    const list=by.get(m.material as T.Material)
    list?list.push(geo):by.set(m.material as T.Material,[geo])
  })
  for(const o of loose){o.applyMatrix4(o.parent!.matrixWorld);out.add(o)}
  for(const [material,list] of by){
    const m=new T.Mesh(mergeGeometries(list)!,material)
    m.castShadow=!(material as T.MeshBasicMaterial).isMeshBasicMaterial;m.receiveShadow=true;out.add(m)
  }
  return out
}

export function createOffice(canvas:HTMLCanvasElement,onFrame:(spots:Spot[],stations:Spot[],zoom:number)=>void){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true})
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,100)
  const sun=new T.DirectionalLight('#fff0d8',2.1);sun.position.set(7,18,10);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
  Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16,far:60});sun.shadow.bias=-.0005
  scene.add(new T.HemisphereLight('#dff0ff','#5a4a6a',1.6),sun,room())
  renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
  const spin:T.Object3D[]=[];scene.traverse(o=>{if(o.userData.spin)spin.push(o)})
  const dir=new T.Vector3(1,.82,1).normalize(),middle=new T.Vector3(0,.9,0)
  const target=middle.clone()
  const aim=()=>{camera.position.copy(target).addScaledVector(dir,45);camera.lookAt(target);camera.updateMatrixWorld()}
  aim()
  let zoom=1,follow=''
  const right=new T.Vector3(1,0,-1).normalize(),ahead=new T.Vector3(-1,0,-1).normalize(),slope=dir.y
  // Moves the picture by this many pixels, like dragging a map.
  function pan(dx:number,dy:number){
    const unit=(camera.top-camera.bottom)/zoom/(h||1)
    target.addScaledVector(right,-dx*unit).addScaledVector(ahead,dy*unit/slope)
    target.x=max(-9,min(9,target.x));target.z=max(-9,min(9,target.z))
    aim();dirty=true
  }
  // Zooms while the spot under the finger or pointer stays where it is.
  function scale(k:number,x=w/2,y=h/2){
    const next=max(1,min(7,zoom*k)),f=next/zoom
    if(f===1)return
    zoom=next;camera.zoom=zoom;camera.updateProjectionMatrix()
    pan((x-w/2)*(1-f),(y-h/2)*(1-f))
    if(zoom===1){target.copy(middle);aim()}
  }
  const reset=()=>{follow='';zoom=1;camera.zoom=1;camera.updateProjectionMatrix();target.copy(middle);aim();dirty=true}
  const look=(id:string)=>{if(!actors.has(id))return;follow=id;zoom=4;camera.zoom=4;camera.updateProjectionMatrix();dirty=true}
  const still=matchMedia('(prefers-reduced-motion: reduce)')
  type Actor={guest:Guest,root:T.Group,rig:ReturnType<typeof makeDragon>,ring:T.Mesh,home:T.Vector3,target:T.Vector3,face:number,seed:number,height:number}
  const actors=new Map<string,Actor>()
  const ringGeo=new T.RingGeometry(.55,.75,24)
  let dirty=true,last=0,clock=0,w=0,h=0,dead=false,frame=0

  function build(guest:Guest,seed:number):Actor{
    // Stage 0 is the baby, the cutest and the lightest to draw.
    const rig=makeDragon(guest.dragon,true,0),root=new T.Group(),body=new T.Group()
    rig.pose('idle',0,0)
    rig.root.updateMatrixWorld(true)
    const bounds=new T.Box3().setFromObject(rig.root),size=bounds.getSize(new T.Vector3()),k=2.3/max(size.y,size.x*.8,size.z*.8,.1)
    body.scale.setScalar(k);body.position.y=-bounds.min.y*k;body.add(rig.root)
    rig.root.traverse(o=>{if((o as T.Mesh).isMesh)o.castShadow=false})
    const ring=new T.Mesh(ringGeo,mat(guest.who==='claude'?'#ffb23e':'#35e0c0',true));ring.rotation.x=-PI/2;ring.position.y=.12;ring.scale.setScalar(1.35)
    root.add(body,ring)
    // Newcomers walk in from the open front.
    root.position.set(1,0,11);scene.add(root)
    return {guest,root,rig,ring,home:new T.Vector3(),target:new T.Vector3(),face:0,seed,height:size.y*k}
  }
  function set(guests:Guest[]){
    for(const [id,a] of actors){
      const next=guests.find(g=>g.id===id)
      if(!next||next.dragon!==a.guest.dragon){scene.remove(a.root);release(a.rig.root);actors.delete(id)}
    }
    const crowd:Record<string,number>={}
    guests.forEach((guest,i)=>{
      let a=actors.get(guest.id)
      const fresh=!a
      if(!a)actors.set(guest.id,a=build(guest,i*1.7))
      a.guest=guest
      const place=places[guest.at]??places.rest,n=crowd[guest.at]=(crowd[guest.at]??0)+1
      // A full station sends the next one to stand just behind the first ones.
      const [sx,sz]=place.spots[(n-1)%place.spots.length],extra=Math.floor((n-1)/place.spots.length)*1.3
      a.home.set(sx+extra,0,sz+extra);a.target.copy(a.home)
      if(fresh&&still.matches)a.root.position.copy(a.target)
    })
    dirty=true
  }
  const p=new T.Vector3()
  const project=(id:string,x:number,y:number,z:number):Spot=>{p.set(x,y,z).project(camera);return {id,x:(p.x+1)/2*w,y:(1-p.y)/2*h}}
  function resize(){
    const width=canvas.clientWidth,height=canvas.clientHeight
    if(!width||!height||(width===w&&height===h))return
    w=width;h=height
    renderer.setPixelRatio(min(devicePixelRatio,2));renderer.setSize(w,h,false)
    const aspect=w/h,half=max(14.3/aspect,9.4)
    Object.assign(camera,{left:-half*aspect,right:half*aspect,top:half,bottom:-half});camera.updateProjectionMatrix()
    dirty=true
  }
  function draw(now:number){
    if(dead)return
    frame=requestAnimationFrame(draw)
    // Thirty pictures a second is plenty, and kinder to a phone.
    if(document.hidden||now-last<32)return
    const dt=min(.1,(now-last)/1000);last=now
    resize()
    const moving=!still.matches
    if(!w||(!moving&&!dirty))return
    if(moving)clock+=dt
    for(const a of actors.values()){
      // Off duty they take a little stroll now and then.
      if(a.guest.at==='rest'&&moving){
        const turn=Math.floor((clock+a.seed*3)/9)
        a.target.set(a.home.x+(turn%3?sin(turn*2.3+a.seed)*1.1:0),0,a.home.z+(turn%3?cos(turn*1.7+a.seed)*1.1:0))
      }
      const away=hypot(a.target.x-a.root.position.x,a.target.z-a.root.position.z)
      const place=places[a.guest.at]??places.rest,towards=atan2(place.look[0]-a.root.position.x,place.look[1]-a.root.position.z),to=atan2(dir.x,dir.z)
      // Turned partly to the viewer, so the face can be seen.
      let mode='idle',t=clock+a.seed,part=0,face=towards+atan2(sin(to-towards),cos(to-towards))*.45
      if(away>.06&&moving){
        const step=min(away,dt*(a.guest.at==='rest'&&away<3?1.1:4.5))
        a.root.position.x+=(a.target.x-a.root.position.x)/away*step;a.root.position.z+=(a.target.z-a.root.position.z)/away*step
        face=atan2(a.target.x-a.root.position.x,a.target.z-a.root.position.z);mode='walk';part=(clock*1.4)%1
      }else{
        a.root.position.copy(a.target)
        // A busy dragon does something every few seconds.
        const beat=(clock+a.seed)%4.5
        if(a.guest.busy&&moving&&beat<1){mode=a.guest.at==='test'?'strike':'greet';part=beat}
      }
      a.rig.pose(mode,t,part)
      a.root.rotation.y+=atan2(sin(face-a.root.rotation.y),cos(face-a.root.rotation.y))*(moving?min(1,dt*8):1)
    }
    for(const o of spin)o.rotation.y=clock*.7
    const chosen=follow&&actors.get(follow)
    if(chosen){target.lerp(p.set(chosen.root.position.x,.9,chosen.root.position.z),moving?min(1,dt*5):1);aim()}
    renderer.render(scene,camera);dirty=false
    onFrame([...actors.values()].map(a=>project(a.guest.id,a.root.position.x,a.height+.15,a.root.position.z)),
      Object.entries(places).map(([id,v])=>project(id,v.sign[0],.05,v.sign[1])),zoom)
  }
  frame=requestAnimationFrame(draw)
  function dispose(){
    dead=true;cancelAnimationFrame(frame)
    for(const a of actors.values())release(a.rig.root)
    actors.clear();renderer.dispose();renderer.forceContextLoss()
  }
  return {set,dispose,pan:(x:number,y:number)=>{follow='';pan(x,y)},scale,reset,look,zoom:()=>zoom,calls:()=>renderer.info.render.calls}
}
