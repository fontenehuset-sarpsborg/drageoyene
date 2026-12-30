// The Asset Inspector: one canvas with one or two models that share a camera,
// lights and clock. Two models in one canvas means one graphics context, which
// is what a phone can afford.
import * as T from 'three'
import {spritePlayer} from '../../docs/development-center/pipeline/sprite-player.mjs'
import {spriteEyes} from '../../docs/development-center/pipeline/sprite-eyes.mjs'
import {cruise} from '../../docs/development-center/pipeline/sprite-cruise.mjs'
import {drakePlayer} from '../../docs/development-center/pipeline/drake-player.mjs'
import {flightRoute,isAirClip} from '../../production/apps/playground/flight'
import {attachFace,portraitFrame} from '../../production/apps/playground/face'
import {attachLivingTail,tailDefaults,type TailOptions} from '../../production/apps/playground/livingTail'
import eyes from '../../production/data/eyelids.json'
import sockets from '../../production/data/tailSockets.json'
import {reachOf,corners} from './reach'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'
import {makeDragon} from '../lab/bloodline/dragon'
import {DURATION} from '../../docs/lab/motion.mjs'
import {buildings} from './models'
import {facts} from './facts'
import {dispose,type Opened} from './files'

export type Source=({type:'file'}&Opened)|{type:'dragon',id:string,stage:number,small?:boolean}|{type:'building',id:string,level?:number}
type Pane={reach:(clip:string|null)=>T.Vector3[],tail?:ReturnType<typeof attachLivingTail>,framing:ReturnType<typeof portraitFrame>,blink?:ReturnType<typeof attachFace>,root:T.Object3D,home:T.Group,box:T.Box3,size:T.Vector3,centre:T.Vector3,names:string[],length:(n:string)=>number,play:(n:string|null,t:number)=>void,own:boolean,helpers:T.Object3D[],bones:number,saved:Map<T.Mesh,T.Material|T.Material[]>,facts:ReturnType<typeof facts>,free:()=>void}
export const views:Record<string,[number,number]>={threequarter:[35,12],front:[0,0],back:[180,0],left:[-90,0],right:[90,0],top:[0,89.9],under:[0,-60]}
// "Fly", "Flight" and "flight_loop" are the same movement in two files.
const moves:[string,RegExp][]=[['strike',/strike|attack|bite|angrep/i],['flight',/fl(y|ight)|glide|hover/i],['walk',/walk|gå\b/i],['idle',/idle|rest|stand|hvile/i]]
const move=(n:string)=>moves.find(m=>m[1].test(n))?.[0]??n.toLowerCase()

const {PI,sin,cos,max,min,hypot}=Math,deg=PI/180
export const defaults={projection:'perspective',background:'sky',light:'studio',wireframe:false,textures:true,box:false,bones:false,ground:true,same:true}
export type Settings=typeof defaults
const backgrounds:Record<string,[string,string]>={sky:['#a8dcf7','#4f94cf'],dark:['#1b3450','#071a31'],light:['#ffffff','#dfe5ea'],grey:['#808080','#808080']}

export function createInspector(){
  const el=document.createElement('div');el.className='view inspector'
  const big=document.createElement('button');big.type='button';big.title='Snu fritt';const tools=document.createElement('div');tools.className='viewtools';tools.append(big)
  const canvas=document.createElement('canvas');canvas.tabIndex=0;canvas.setAttribute('role','img')
  const names=document.createElement('div');names.className='panes';names.setAttribute('aria-hidden','true')
  const note=document.createElement('p');note.className='viewnote';note.setAttribute('role','status')
  el.append(canvas,names,note,tools)
  const expand=(on:boolean)=>{el.classList.toggle('big',on);document.body.classList.toggle('viewing',on);big.textContent=on?'×':'⤢';big.setAttribute('aria-label',on?'Lukk stor visning':'Stor visning, snu fritt');dirty=true}
  big.onclick=()=>{if(!el.classList.contains('big')){history.pushState({view:true},'');expand(true)}else if(history.state?.view)history.back();else expand(false)}
  addEventListener('popstate',()=>{if(el.classList.contains('big'))expand(false)})
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true});renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.autoClear=false
  const eye=new T.PerspectiveCamera(26,1,.1,100),flat=new T.OrthographicCamera(-1,1,1,-1,.1,100)
  let room=new T.PMREMGenerator(renderer).fromScene(new RoomEnvironment(),.04).texture
  const clay=new T.MeshStandardMaterial({color:0xc9d2dc,roughness:.75,metalness:0,side:T.DoubleSide})
  let set:Settings={...defaults},panes:(Pane|null)[]=[],labels:string[]=[],yaw=35,pitch=12,zoom=1,pan=new T.Vector2(),clip:string|null=null,clock=0,speed=1,playing=true,dirty=true,seen=true,last=0,w=0,h=0,lost=false
  let spriteCommand:'seek'|'start'|null=null
  let syncPhase=false,portrait=false,airspace=false
  let tailView=false,tailTime=0,tailOptions={...tailDefaults}
  let cue:{event:'defeat'|'revive',elapsed:number,air:boolean}|undefined
  let atBoundary:((name:string)=>void)|undefined
  // The production timeline uses stable clip keys. Heuristics for imported
  // files would e.g. collapse "bite" and "bite-heavy" into a single move.
  const key=(n:string)=>syncPhase?n:move(n)
  const own=(p:Pane,n:string|null)=>n==null?null:p.names.includes(n)?n:p.names.find(x=>key(x)===key(n))??null
  // The reference may be the only flyer. A whole route must belong to one model.
  function flight(){
    if(syncPhase)for(const p of panes){
      const route=p&&flightRoute(p.names)
      if(route)return route
    }
  }
  const still=matchMedia('(prefers-reduced-motion: reduce)');playing=!still.matches
  let listen:(p:number,playing:boolean)=>void=()=>{}
  const scenes=[0,1].map(()=>{
    const s=new T.Scene(),sky=new T.HemisphereLight(0xfff8f4,0xb9b4dc,1),sun=new T.DirectionalLight(0xffefd6,1),rim=new T.DirectionalLight(0xffeccb,1),floor=new T.Mesh(new T.CircleGeometry(1,64).rotateX(-PI/2),new T.ShadowMaterial({opacity:.28})),grid=new T.GridHelper(20,20,0x35506b,0x35506b);(grid.material as T.Material).transparent=true;(grid.material as T.Material).opacity=.32
    sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0005;floor.receiveShadow=true
    s.add(sky,sun,sun.target,rim,floor,grid);return {s,sky,sun,rim,floor,grid}
  })
  function open(source:Source,rigHash?:string):Pane{
    let framing=portraitFrame()
    let blink:ReturnType<typeof attachFace>|undefined
    let measureClip:ReturnType<typeof reachOf>|undefined
    let root:T.Object3D,play:Pane['play']=()=>{},list:string[]=[],length=(_:string)=>1,own=false,free=()=>{}
    if(source.type==='file'){
      root=source.root;own=true;free=()=>dispose(root)
      // Taken before eyes, flame and movement are added, so it shows the plain body.
      measureClip=reachOf(root,rigHash&&syncPhase&&Object.hasOwn(sockets,rigHash)?sockets[rigHash as keyof typeof sockets]:undefined)
      // File panes own their freshly opened materials and dispose them on close.
      if(rigHash&&Object.hasOwn(eyes,rigHash)){
        const profile=eyes[rigHash as keyof typeof eyes]
        // Leave room for the lower jaw, measured from the painted eyes in the bind pose.
        framing=portraitFrame(profile)
        blink=attachFace(root,profile)
        free=()=>{blink?.dispose();dispose(root)}
      }
      const mixer=new T.AnimationMixer(root),byName=new Map<string,T.AnimationClip>()
      source.clips.forEach((c,i)=>{let n=c.name||'Animasjon '+(i+1);while(byName.has(n))n+=' ’';byName.set(n,c)})
      list=[...byName.keys()];length=n=>byName.get(n)?.duration||1
      measureClip.clips(byName)
      let now:T.AnimationAction|null=null,name:string|null=null
      play=(n,t)=>{const c=n!=null?byName.get(n):undefined;if((c?n:null)!==name){mixer.stopAllAction();now=c?mixer.clipAction(c):null;now?.play();name=c?n:null}if(now){const d=now.getClip().duration||1;now.time=t%d;mixer.update(0);blink?.pose(name||'',now.time/d)}else blink?.pose('',0)}
      // Bind the calibrated player only to verified, synchronized review panes.
      if(syncPhase&&rigHash){
        const custom=drakePlayer({AnimationMixer:T.AnimationMixer,PropertyBinding:T.PropertyBinding,Vector3:T.Vector3,
          Matrix4:T.Matrix4,Quaternion:T.Quaternion,Vector2:T.Vector2,Color:T.Color},root,source.clips,rigHash)
        const sprite=spritePlayer({AnimationMixer:T.AnimationMixer,Vector2:T.Vector2},root,source.clips,rigHash,{eyes:spriteEyes,cruise})
        if(sprite){
          play=(n,t)=>{
            if(!n)return sprite.play(null,0,false)
            if(spriteCommand==='seek')sprite.seek(n,t)
            else sprite.play(n,t,playing,spriteCommand==='start')
          }
          blink=sprite.blink
          framing=sprite.framing
          free=()=>{sprite.dispose();dispose(root)}
        }
        if(custom){
          play=(n,t)=>clip&&!list.includes(clip)?custom.rest():custom.play(n,t,playing)
          blink=custom.blink
          framing=custom.framing
          free=()=>{custom.dispose();dispose(root)}
        }
      }
    }else if(source.type==='dragon'){
      const rig=makeDragon(source.id,!!source.small,source.stage);root=rig.root;list=source.stage===2?Object.keys(DURATION):['idle'];length=n=>(DURATION as any)[n]||3
      play=(n,t)=>{const c=(n&&list.includes(n)?n:'idle') as keyof typeof DURATION,d=(DURATION as any)[c]||3;rig.pose(c,t%d,t%d/d)}
      play('idle',0);free=()=>dispose(root)
    }else{root=buildings[source.id].make(source.level??buildings[source.id].levels??1);free=()=>dispose(root)}
    const home=new T.Group();home.add(root);home.updateMatrixWorld(true)
    const box=new T.Box3();let bones=0
    root.traverseVisible(o=>{const m=o as T.Mesh;if(m.isMesh){box.expandByObject(m,true);m.frustumCulled=false;if(!(m.material as any).isMeshBasicMaterial){m.castShadow=true;m.receiveShadow=true}}if((o as any).isBone)bones++})
    if(box.isEmpty()||!Number.isFinite(box.min.x+box.max.x+box.min.y+box.max.y+box.min.z+box.max.z)){free();throw Error('Empty model')}
    const known=facts({root:home,clips:source.type==='file'?source.clips:[]},source.type==='file'?'Fil':'Spillet')
    if(source.type==='dragon')known.animations=list.map(n=>({name:n,seconds:length(n),channels:0}))
    const helpers:T.Object3D[]=[],frame=new T.Box3Helper(box,new T.Color('#ffd966'));frame.name='box';helpers.push(frame)
    const axes=new T.AxesHelper(max(...box.getSize(new T.Vector3()).toArray())*.35);axes.name='box';helpers.push(axes)
    // Inside the same group, so they grow with the model.
    home.add(...helpers)
    if(bones){const k=new T.SkeletonHelper(root);k.name='bones';(k.material as T.LineBasicMaterial).depthTest=false;helpers.push(k)}
    // Attach after collecting the GLB bounds and facts. Effects belong to
    // the calibrated Playground, never to ordinary file inspections.
    const tail=syncPhase&&rigHash&&source.type==='file'?attachLivingTail(root,rigHash):undefined
    return {reach:n=>measureClip?.points(n,box)??corners(box),tail,framing,blink,root,home,box,size:box.getSize(new T.Vector3()),centre:box.getCenter(new T.Vector3()),names:list,length,play,own,helpers,bones,saved:new Map(),facts:known,free}
  }
  function drop(i:number){const p=panes[i];if(!p)return;look(p,true);scenes[i].s.remove(p.home,...p.helpers);for(const x of p.helpers)(x as any).dispose?.();p.tail?.dispose();p.free();panes[i]=null}
  // Swap materials for the wire and clay views, and always hand the own ones back.
  function look(p:Pane,back=false){
    for(const [m,mat] of p.saved)m.material=mat
    p.saved.clear()
    p.root.traverse(o=>{const m=o as T.Mesh;if(!m.isMesh||o.parent===p.tail?.root)return;const list=[m.material].flat() as any[]
      // Compare the underlying skin alone. Remove the viewer's optional facial meshes.
      if(p.blink&&(m.name==='ClassicEyes'||m.name==='ClassicTeeth')){
        m.visible=back||set.textures
        if(!m.visible)return
      }
      if(!back&&!set.textures){p.saved.set(m,m.material);m.material=clay;return}
      for(const x of list)if('wireframe' in x)x.wireframe=!back&&set.wireframe})
    clay.wireframe=!back&&set.wireframe&&!set.textures
  }
  function dress(){
    const two=panes.filter(Boolean).length===2,biggest=max(...panes.map(p=>p?max(p.size.x,p.size.y,p.size.z):0))
    panes.forEach((p,i)=>{
      const S=scenes[i];if(!p)return
      look(p);for(const x of p.helpers)x.visible=x.name==='box'?set.box:set.bones
      const r=max(p.size.x,p.size.y,p.size.z),k=two&&set.same?biggest/r:1;p.home.scale.setScalar(k)
      const own=p.own,L={studio:[own?.35:1.7,own?1.5:2.4,own?.5:1.5,own?.75:0],game:[1.7,2.4,1.5,0],flat:[3,0,0,own?.4:0],side:[.15,4,.2,own?.12:0]}[set.light as 'studio']||[1,1,1,.5]
      ;[S.sky.intensity,S.sun.intensity,S.rim.intensity]=L as [number,number,number];S.s.environment=L[3]?room:null;S.s.environmentIntensity=L[3]
      S.floor.visible=S.grid.visible=set.ground
    })
    for(const n of names.children)(n as HTMLElement).className=set.background==='light'||set.background==='sky'?'ink':''
    dirty=true
  }
  // Both panes are framed by the larger model, so sizes can be compared.
  function measure(){
    const live=panes.filter(Boolean) as Pane[],box=new T.Vector3(),mid:T.Vector3[]=[]
    for(const p of panes){if(!p){mid.push(new T.Vector3());continue}const k=p.home.scale.x;box.max(p.size.clone().multiplyScalar(k));mid.push(p.centre.clone().multiplyScalar(k))}
    // Frame the entire path once. Keep the floor and both comparison
    // panes fixed while the dragon climbs above its resting bounds.
    if(airspace){const lift=box.y*.42;box.y+=lift;for(const m of mid)m.y+=lift*.5}
    return {size:box,mid,live}
  }
  // Until the owner touches the picture, the whole model fills it from the chosen
  // angle, through all of the chosen move. Worked out from the model itself, so a
  // new dragon needs no numbers. Two models share one frame, each around its own middle.
  let fitting:number|null=null
  function reached(mid:T.Vector3[]){
    return panes.flatMap((p,i)=>{
      if(!p)return []
      const k=p.home.scale.x,name=own(p,clip)??(syncPhase&&clip?own(p,'idle'):null),{x,y,z}=mid[i]
      return p.reach(name).map(v=>[v.x*k-x,v.y*k-y,v.z*k-z])
    })
  }
  function fit(body:number[][],ratio:number,r:number,d:number,a:number,b:number,half:number,margin:number){
    const right=[cos(a),0,-sin(a)],up=[-sin(b)*sin(a),cos(b),-sin(b)*cos(a)],near=[sin(a)*cos(b),sin(b),cos(a)*cos(b)]
    const points=body.map(c=>[right,up,near].map(axis=>c[0]*axis[0]+c[1]*axis[1]+c[2]*axis[2]))
    const v=half*(1-margin),u=v*ratio;let ox=0,oy=0,far=d
    for(let i=0;i<24;i++){
      far=max(...points.map(([x,y,z])=>z+max(Math.abs(x-ox)/u,Math.abs(y-oy)/v)))
      const xs=points.map(([x,,z])=>(x-ox)/(far-z)),ys=points.map(([,y,z])=>(y-oy)/(far-z))
      ox+=(max(...xs)+min(...xs))/2*far*.7;oy+=(max(...ys)+min(...ys))/2*far*.7
    }
    zoom=max(.3,min(12,d/far));pan.set(ox/r,oy/r)
  }
  function draw(){
    const {size,mid,live}=measure();if(!live.length||!w||!h)return
    const two=panes.length>1,down=two&&w<h*1.25,cell:[number,number]=two?down?[w,h/2]:[w/2,h]:[w,h],ratio=cell[0]/cell[1]
    const [a,b]=[yaw*deg,pitch*deg],wide=hypot(size.x,size.z),r=max(size.x,size.y,size.z)||1,half=Math.tan(eye.fov*PI/360)
    const tall=size.y*Math.abs(cos(b))+wide*Math.abs(sin(b)),reach=max(tall,wide/ratio)*.56,d=(reach/half+wide*.5)
    if(fitting!==null&&set.projection!=='ortho'&&!tailView&&!portrait)fit(reached(mid),ratio,r,d,a,b,half,fitting)
    renderer.setScissorTest(false);renderer.clear()
    const phase=syncPhase&&clip?clock/span()%1:null
    panes.forEach((p,i)=>{
      if(!p)return
      const S=scenes[i],centre=mid[i].clone(),right=new T.Vector3(cos(a),0,-sin(a)),up=new T.Vector3(-sin(b)*sin(a),cos(b),-sin(b)*cos(a))
      const selected=own(p,clip)
      if(syncPhase&&clip&&!selected)p.play(own(p,'idle'),0)
      else p.play(selected,selected&&phase!==null?phase*p.length(selected):clock)
      if(p.tail){
        const name=selected||'idle'
        p.tail.pose({clip:name,phase:selected?(phase??clock/p.length(name)%1):0,
          time:tailTime,reduced:still.matches,...cue},tailOptions)
        if(!set.textures)p.tail.root.visible=false
      }
      const ground=p.box.min.y*p.home.scale.x;S.floor.position.set(centre.x,ground,centre.z);S.floor.scale.setScalar(r*2);S.grid.position.set(0,ground+.0005*r,0)
      const step=10**Math.round(Math.log10(r/6));S.grid.scale.setScalar(step)
      // Follow the bone instead of keeping the original centre through a bite.
      let frame=reach,dist=d
      if(tailView&&p.tail){
        // Follow the real socket. Keep the same camera after the flame
        // vanishes, so the final spark and the bare skin remain visible.
        const scale=p.home.scale.x*p.tail.scale
        const height=max(1,tailOptions.size)
        p.tail.root.getWorldPosition(centre)
        centre.y+=.84*scale*height
        frame=max(1.77,1.88/ratio)*scale*height
        dist=frame/half+.35*scale
      }else if(portrait&&p.blink){
        p.home.updateMatrixWorld(true)
        const skin=p.root.getObjectByProperty('isSkinnedMesh',true) as T.SkinnedMesh
        const {bones,boneInverses}=skin.skeleton,index=bones.findIndex(x=>x.name==='head')
        if(index>=0){
          centre.set(p.framing.x,p.framing.y,0).applyMatrix4(skin.bindMatrix).applyMatrix4(boneInverses[index]).applyMatrix4(bones[index].matrixWorld)
          frame=max(1.02,1.26/ratio)*p.home.scale.x*p.framing.scale
          dist=frame/half+.25*p.framing.scale
        }
      }
      const look=centre.add(right.multiplyScalar(pan.x*r)).add(up.multiplyScalar(pan.y*r)),cam=set.projection==='ortho'?flat:eye
      const far=set.projection==='ortho'?d*2:dist/zoom;cam.position.set(sin(a)*cos(b),sin(b),cos(a)*cos(b)).multiplyScalar(far).add(look);cam.up.set(0,1,0);cam.lookAt(look);cam.near=max(r*.002,far-wide*2.5-r);cam.far=far+wide*3+r*3
      if(cam===eye)eye.aspect=ratio;else{const y=frame/zoom;flat.top=y;flat.bottom=-y;flat.left=-y*ratio;flat.right=y*ratio}
      cam.updateProjectionMatrix()
      const c=mid[i];S.sun.position.set(sin(a-.6)*1.4,2,cos(a-.6)*1.4).multiplyScalar(r).add(c);S.sun.target.position.copy(c);S.rim.position.set(-sin(a),.5,-cos(a)).multiplyScalar(r).add(c)
      Object.assign(S.sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:r*.1,far:r*6});S.sun.shadow.normalBias=r*.004;S.sun.shadow.camera.updateProjectionMatrix()
      const x=two&&!down&&i?w/2:0,y=two&&down&&!i?h/2:0
      renderer.setViewport(x,y,...cell);renderer.setScissor(x,y,...cell);renderer.setScissorTest(true);renderer.render(S.s,cam)
    })
    names.classList.toggle('down',down);renderer.setScissorTest(false)
  }
  let firstPaint:(()=>void)|undefined
  function frame(now:number){
    requestAnimationFrame(frame);const dt=min(.1,(now-last)/1000);last=now
    if(!el.isConnected||!seen||document.hidden||lost)return
    const cw=canvas.clientWidth,ch=canvas.clientHeight,moving=playing&&panes.some(p=>p&&p.names.length&&(clip||!p.own))
    if(cw!==w||ch!==h){w=cw;h=ch;if(!w||!h)return;renderer.setPixelRatio(min(devicePixelRatio,2,Math.sqrt(1600000/(w*h))));renderer.setSize(w,h,false);dirty=true}
    // A manual blink may run while the pose is paused. Paint the final open frame.
    for(const p of panes)if(p?.blink&&(moving||p.blink.active)){
      p.blink.update(dt*speed)
      dirty=true
    }
    // The explicit extinction preview also runs on a paused pose. Allow
    // the smoke to finish, then stop drawing until the next user action.
    if(cue&&cue.elapsed<(cue.event==='defeat'?3:1)){
      cue.elapsed+=dt*speed
      dirty=true
    }
    if(!moving&&!dirty)return
    if(moving){
      clock+=dt*speed;tailTime+=dt*speed
      if(clip&&atBoundary&&clock>=span()){
        const remainder=clock%span()
        atBoundary(clip)
        clock=remainder
      }
    }
    dirty=false;draw();spriteCommand=null
    if(firstPaint&&w>0&&h>0&&panes.some(Boolean)&&!renderer.getContext().isContextLost()){
      const ready=firstPaint;firstPaint=undefined;ready()
    }
    if(clip)listen(clock/span()%1,playing)
  }
  // In Playground the model under review sets the clock. Its reference
  // follows the same fraction of its own clip, even if the duration changed.
  const span=()=>{
    if(!clip)return 1
    const lengths=panes.map(p=>{const c=p&&own(p,clip);return p&&c?p.length(c):0})
    return syncPhase&&lengths[0]?lengths[0]:max(.001,...lengths)
  }
  requestAnimationFrame(frame)
  new IntersectionObserver(l=>{seen=l[l.length-1].isIntersecting;dirty=true}).observe(el)
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;note.textContent=gone})
  canvas.addEventListener('webglcontextrestored',()=>{lost=false;note.textContent='';room=new T.PMREMGenerator(renderer).fromScene(new RoomEnvironment(),.04).texture;dress()})
  const gone='3D-visningen stoppet fordi telefonen trengte minnet. Vent litt, eller last siden på nytt.'
  // One finger turns, two fingers zoom and move.
  const fingers=new Map<number,[number,number]>();let gap=0,mid:[number,number]|null=null
  const turn=(x:number,y:number)=>{yaw=(yaw+x)%360;pitch=max(-89.9,min(89.9,pitch+y));dirty=true},scale=(k:number)=>{fitting=null;zoom=max(.3,min(12,zoom*k));dirty=true},slide=(x:number,y:number)=>{fitting=null;const k=1.4/(zoom*max(200,min(w,h)));pan.x=max(-2,min(2,pan.x-x*k));pan.y=max(-2,min(2,pan.y+y*k));dirty=true}
  canvas.addEventListener('pointerdown',e=>{fingers.set(e.pointerId,[e.clientX,e.clientY]);canvas.setPointerCapture?.(e.pointerId);gap=0;mid=null})
  canvas.addEventListener('pointermove',e=>{
    const old=fingers.get(e.pointerId);if(!old)return
    fingers.set(e.pointerId,[e.clientX,e.clientY])
    if(fingers.size===1){if(e.shiftKey||e.buttons&6)slide(e.clientX-old[0],e.clientY-old[1]);else turn(-(e.clientX-old[0])*.5,(e.clientY-old[1])*.35)}
    else{const [p,q]=[...fingers.values()],next=hypot(p[0]-q[0],p[1]-q[1]),m:[number,number]=[(p[0]+q[0])/2,(p[1]+q[1])/2];if(gap)scale(next/gap);if(mid)slide(m[0]-mid[0],m[1]-mid[1]);gap=next;mid=m}
  })
  for(const n of ['pointerup','pointercancel'] as const)canvas.addEventListener(n,e=>{fingers.delete(e.pointerId);gap=0;mid=null})
  canvas.addEventListener('contextmenu',e=>e.preventDefault())
  canvas.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey||document.activeElement===canvas){e.preventDefault();scale(Math.exp(-e.deltaY*.002))}},{passive:false})
  canvas.addEventListener('keydown',e=>{const m=e.shiftKey,act:Record<string,()=>void>={ArrowLeft:()=>m?slide(20,0):turn(-12,0),ArrowRight:()=>m?slide(-20,0):turn(12,0),ArrowUp:()=>m?slide(0,20):turn(0,8),ArrowDown:()=>m?slide(0,-20):turn(0,-8),'+':()=>scale(1.2),'-':()=>scale(1/1.2),'0':()=>api.view('threequarter')};if(act[e.key]){e.preventDefault();act[e.key]()}})
  const api={el,
    // Each entry opens on its own, so one broken model leaves the other visible.
    show(list:({source:Source,name:string,rigHash?:string}|null)[],options:{syncPhase?:boolean}={}){
      firstPaint=undefined;spriteCommand=null;syncPhase=!!options.syncPhase;atBoundary=undefined
      tailTime=0;cue=undefined;tailOptions={...tailDefaults}
      panes.forEach((_,i)=>drop(i));panes=[];labels=[];clip=null;clock=0;note.textContent=lost?gone:'';const wrong:number[]=[]
      list.slice(0,2).forEach((x,i)=>{let p:Pane|null=null;if(x)try{p=open(x.source,x.rigHash)}catch(e){console.warn(e);wrong.push(i)}panes[i]=p;labels[i]=x?.name||'';if(p)scenes[i].s.add(p.home,...p.helpers.filter(x=>x.name==='bones'))})
      names.replaceChildren(...labels.map(t=>{const s=document.createElement('span');s.textContent=panes.length>1?t:'';return s}))
      canvas.setAttribute('aria-label',labels.filter(Boolean).join(' og ')+'. Dra for å snu, knip for å zoome.')
      if(!panes.some(Boolean))note.textContent='Modellen kan ikke vises.'
      airspace=!!flight()
      w=0;api.view('threequarter');dress();return wrong
    },
    get portrait(){return portrait},airborne:isAirClip,
    flight,
    get tailDefaults(){return {...tailDefaults}},
    get tailView(){return tailView},
    hasTail:()=>panes.some(p=>p?.tail),
    tailPanels:()=>panes.map(p=>!!p?.tail),
    tailCount:()=>panes.filter(p=>p?.tail).length,
    tail(x:Partial<TailOptions>){
      if(x.style)cue=undefined
      tailOptions={...tailOptions,...x}
      dirty=true
    },
    tailEvent(event:'defeat'|'revive'){
      if(tailOptions.style!=='fire'||!api.hasTail())return
      cue={event,elapsed:still.matches?3:0,air:isAirClip(clip)}
      dirty=true
    },
    onBoundary(fn:typeof atBoundary){atBoundary=fn},
    canBlink:()=>panes.some(p=>p?.blink),
    blink:()=>panes.forEach(p=>p?.blink?.trigger()),
    settings(x:Partial<Settings>){set={...set,...x};el.style.background='radial-gradient(circle at 50% 35%,'+(backgrounds[set.background]||backgrounds.sky).join(',')+')';dress();return set},
    get current(){return {...set}},
    canFocusFace:()=>panes.some(p=>p?.blink)&&panes.every(p=>!p||p.blink),
    view(name:string){
      if(name==='face'||name==='threequarter'||name==='tail'){
        portrait=name==='face'&&api.canFocusFace()
        tailView=name==='tail'&&api.hasTail()
      }
      ;[yaw,pitch]=tailView&&name==='tail'?[-22,7]:portrait&&name==='face'?[34,3]:airspace&&name==='threequarter'?(api.hasTail()?[24,10]:[42,19]):views[name]||views.threequarter;fitting=null;zoom=1;pan.set(0,0);dirty=true},zoom:scale,
    // Show the whole model from the angle in use, and keep doing so while it turns.
    fit(margin=.07){fitting=margin;dirty=true},
    clips(){const [a,b]=panes.map(p=>p?.names||[]);return [...a||[],...(b||[]).filter(n=>!(a||[]).some(m=>key(m)===key(n)))]},lacks:(n:string)=>labels.filter((_,i)=>panes[i]&&!own(panes[i]!,n)),hasBones:()=>panes.some(p=>p&&p.bones>0),seconds:()=>span(),
    clip(n:string|null){spriteCommand='start';clip=n;clock=0;dirty=true},play(on:boolean){playing=on;dirty=true;listen(clock/span()%1,playing)},seek(x:number){spriteCommand='seek';clock=min(.9999,x)*span();tailTime=clock;playing=false;dirty=true;listen(x,playing)},speed(x:number){speed=x},get playing(){return playing},follow(f:typeof listen){listen=f},
    facts:(i=0)=>panes[i]?.facts??null,
    size:(i=0)=>panes[i]?.size.toArray()??null,
    // A square picture of the first model, for lists.
    snapshot(){
      const p=panes[0];if(!p||lost)return null
      const c=document.createElement('canvas');c.width=c.height=240;const old={...set},keep=panes;panes=[p];set={...set,wireframe:false,textures:true,box:false,bones:false,ground:false,projection:'perspective'};dress()
      const [y,q,z,v,f]=[yaw,pitch,zoom,pan.clone(),fitting];[yaw,pitch]=views.threequarter;fitting=null;zoom=1.05;pan.set(0,0);const [W,H]=[w,h];w=h=480;renderer.setPixelRatio(1);renderer.setSize(480,480,false);draw()
      const g=c.getContext('2d')!,sky=g.createRadialGradient(120,90,10,120,110,170);sky.addColorStop(0,'#a8dcf7');sky.addColorStop(1,'#4f94cf');g.fillStyle=sky;g.fillRect(0,0,240,240);g.drawImage(canvas,0,0,240,240)
      yaw=y;pitch=q;zoom=z;pan.copy(v);fitting=f;panes=keep;set=old;w=W;h=H;w=0;dress();return c.toDataURL('image/webp',.8)
    },
    firstPaint(fn:()=>void){firstPaint=fn;dirty=true},
    camera(){return {yaw,pitch,zoom,x:pan.x,y:pan.y,...(fitting===null?{}:{fit:fitting})}},
    restoreCamera(c:{yaw:number,pitch:number,zoom:number,x:number,y:number,fit?:number}){yaw=c.yaw;pitch=c.pitch;zoom=c.zoom;pan.set(c.x,c.y);fitting=c.fit??null;dirty=true},
    close(){firstPaint=undefined;cue=undefined;expand(false);panes.forEach((_,i)=>drop(i));panes=[];listen=()=>{};dirty=true},stats:()=>({...renderer.info.memory,panes:panes.filter(Boolean).length})
  }
  expand(false);api.settings({})
  return api
}
