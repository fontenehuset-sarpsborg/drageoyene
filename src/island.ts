import * as T from 'three'

type Plot = {t:number,l:number}|null
type Dragon = {color:string,accent:string,form:number,habitat:number}
const view={x:0,y:0,k:1}
let renderer:T.WebGLRenderer
const tau=Math.PI*2
const clamp=T.MathUtils.clamp
export function mount(root:HTMLElement, lots:Plot[], team:Dragon[], debris:Record<number,string>, failed:()=>void){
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
  const wood='#965538',gold='#ffb636',ivory='#fff2be',stone='#657089'
  function tree(x:number,z:number,h:number,y=0){
    part('disc',wood,x,y+h*.23,z,h*.15,h*.48,h*.15)
    const leaf=rand()>.5?['#15615b','#168566','#57bc58']:['#247647','#67ab34','#b0da40']
    leaf.forEach((c,i)=>part('cone',c,x,y+h*(.45+.175*i),z,h*(.73-.13*i),h*.59,h*(.73-.13*i)))
  }
  const anchors=lots.map((_,i)=>new T.Vector3((i%3-1)*3.9+(Math.floor(i/3)-1)*.45,0,(Math.floor(i/3)-1)*3.18))
  model(scene,()=>{
    for(let i=0;i<4;i++)part('disc',['#078bb5','#0aaaba','#20c7c2','#83e6d4'][i],0,-1.18+i*.04,0,35-i*5,.1,30-i*4.4,0,.16)
    part('hill','#ffe0a0',0,-.72,0,18.1,.86,14.6)
    part('disc','#92ca45',0,-.25,0,15,.5,12.8)
    for(let i=0;i<54;i++){
      let a=i*tau/54,x=Math.cos(a)*(6.8+rand()*.55),z=Math.sin(a)*(5.65+rand()*.4)
      part('ball','#ffe4ab',x,-.79,z,3.5,1,3.1)
      part('rock',i%2?'#ad915e':'#876f5f',x,-.52,z,2.2,.95,2)
      part('ball',i%3?'#8bc540':'#a2ce40',x,-.22,z,2.3,.55,2)
      if(z<-4.7||Math.abs(x)>5.85){
        tree(x,z,.75+rand()*1.5)
        part('rock',stone,x*1.11,-.25,z*1.12,1,.85,1)
      }
      if(i%3===0)part('rock','#72999e',x*1.29,-1,z*1.31,1.3*rand()+.4,rand()+.5,1)
    }
    for(let i=-3;i<=3;i++){
      const h=3.6-Math.abs(i)*.68+rand()*.6,x=i*1.24-1
      part('hill',i%2?'#63768e':'#889098',x,h/2-.51,-5.95,2.5,h,2.6)
      part('hill','#90be42',x,h-.48,-5.95,1.95,.28,2.03)
      tree(x,-5.96,.9,h-.35)
    }
    for(let i=0;i<6;i++)part('cube',i%2?'#98f4ff':'#3ad7fc',-1.55+.18*i,1.57,-4.93,.19,3.13,.32,0,0,-.12)
    part('disc','#53dfeb',-1,.06,-4.64,2.6,.1,1.1)
    for(let i=0;i<95;i++){
      const a=rand()*tau,r=Math.sqrt(rand())
      const x=r*Math.cos(a)*6.35,z=r*Math.sin(a)*5.55
      part('disc',i%2?'#a2d345':'#85c341',x,.004+i*.0001,z,.3+rand(),.01,.52)
      if(Math.abs(x)>5||Math.abs(z)>4.2) for(let j=0;j<4;j++)part('rock',j===0?ivory:j===1?gold:'#408539',x+rand()*.36,.11,z+rand()*.36,.16,.23,.16)
    }
    for(let i=0;i<31;i++){
      let z=i*.32-4.25
      part('disc','#e7bc72',1.86+.46*Math.sin(z),.032+i*.0009,z,1,.04,.72)
      part('disc','#ffdc92',i*.34-5,.064+i*.0009,1.56+.2*Math.sin(i*.4),.71,.04,.77)
    }
    for(let j=0;j<11;j++)part('cube',j%2?'#bc7640':'#d88d4f',1.68,.08,5.27+j*.32,1.44,.21,.29)
    for(let x of [1,2.36])for(let z of [5.9,7.1,8.43])part('disc',wood,x,-.33,z,.19,1.47,.19)
    anchors.forEach(({x,z},i)=>{
      const p=lots[i]
      if(!p){
        if(debris[i]==='Kratt')for(let j=-1;j<=1;j++)tree(x+.53*j,z+.12*j,1.7-.48*Math.abs(j))
        else if(debris[i])for(let j=-1;j<=1;j++)part('rock',stone,x+j*.48,.38,z,1.1,1.9-Math.abs(j),1.08)
        else for(let j=0;j<8;j++)part('rock','#d3e673',x+.98*Math.cos(j*tau/8),.045,z+.77*Math.sin(j*tau/8),.31,.12,.24)
        return
      }
      const {t,l}=p
      part('disc','#5c9f48',x+.12,.06,z,2.96,.09,2.7)
      part('hill',stone,x,.16,z,2.8,.29,2.52)
      if(!t){
        for(let j=0;j<16;j++){
          const a=j*tau/16
          part('ball',j%2?wood:'#dc8432',x+Math.cos(a),.41,z+.83*Math.sin(a),.42,.65,1,0,-a)
        }
        for(let j=-1;j<=1;j++)part('ball',[gold,ivory,'#77efe3'][j+1],x+j*.56,.87,z+Math.abs(j)*.21,.8,1.33,.84,-j*.26)
        return
      }
      const roof=['', '#da4931','#068eca','#379749','#855bcd','#953b32','#21668d'][t],h=.73+l*.23+(t===4||t===6?.57:0)
      part('disc',t===5?stone:'#ffdf9a',x,.28+h/2,z,1.74,h,1.74)
      for(let j=0;j<l;j++)part('cone',roof,x,.65+h+j*.26,z,2.45-j*.47,1.12,2.45-j*.47)
      part('disc',gold,x,h+.21,z,2.18,.16,2.18)
      part('cube',wood,x,.65,z+.84,.54,.78,.18)
      for(let j of [-1,1]){
        part('cube','#523849',x+j*.56,.91,z+.69,.32,.43,.19)
        part('cube',gold,x+j*.56,.91,z+.79,.18,.28,.07)
      }
      part('rock',gold,x,h+.95+l*.26,z,.38,.6,.38)
      if(t===5)part('cube',stone,x+.56,1.48,z,.47,2.1,.45)
      if(t===3)tree(x-.89,z,2.1)
    })
  })
  const boat=new T.Group()
  scene.add(boat)
  model(boat,()=>{
    part('hill',wood,0,0,0,1.2,.57,2.34)
    part('disc',wood,0,1,0,.09,2.1,.09)
    part('cone',ivory,.35,1.22,0,1,1.55,.19,.32)
    part('cone','#ee5a3b',-.28,1,0,.71,1.22,.18,-.32)
  })
  const waves=new T.Group()
  scene.add(waves)
  model(waves,()=>{
    for(let i=0;i<440;i++){
      const x=rand()*46-23,z=rand()*36-18
      if(x*x+z*z>58)part('ball',i%4?'#5adee3':'#dbfffb',x,-.93,z,.2+rand()*.84,.04,.08)
    }
  })
  const shade=new T.MeshBasicMaterial({color:0x214033,transparent:true,opacity:.27,depthWrite:false})
  const flyers=team.map(({color,accent,form},i)=>{
    const body=new T.Group(),wings=[new T.Group(),new T.Group()]
    const shadow=new T.Mesh(shapes.disc,shade)
    shadow.scale.set(1.58,.015,1.06)
    scene.add(body,shadow)
    model(body,()=>{
      part('ball',color,0,0,0,.91,.93,1.31)
      part('ball',accent,0,-.08,.29,.73,.77,.93)
      for(let j=0;j<8;j++)part('ball',j===7?accent:color,.012*j*j,-.12+.013*j*j,-.5-.164*j,.53-j*.05,.54-j*.05,.55-j*.04)
      part('ball',color,0,.54,.59,1.19,1.07,1.08)
      part('ball',accent,0,.39,1,.86,.49,.67)
      for(let d of [-1,1]){
        part('cone',ivory,.39*d,1.07,.34,.26,.61,.28,-d*.36,0,-.47)
        part('ball','#231c36',.35*d,.7,.985,.23,.33,.16)
        part('ball','#ffffff',.35*d,.77,1.055,.08,.1,.07)
        part('ball',wood,.18*d,.47,1.3,.075,.075,.07)
        for(let j of [-1,1])part('ball',color,.34*d,-.32,.32*j,.33,.46,.39)
      }
      for(let j=0;j<4;j++)part('cone',accent,0,.58-.09*j,-.19*j,.24,.43,.3)
    })
    wings.forEach((wing,j)=>{
      body.add(wing)
      wing.position.set(j?.29:-.29,.15,-.08)
      wing.scale.x=j?1:-1
      model(wing,()=>{
        for(let k=0;k<3;k++)part('ball',k===0?color:accent,.54-k*.1,.28,-.32*k,.95+.07*(form%3),.15,.53,.54,.16)
        part('cone',ivory,.98,.56,-.12,.14,.41,.15,-.85)
      })
    })
    return {body,wings,shadow}
  })
  const pins=Array.from(root.querySelectorAll<HTMLElement>('[data-action^="lot:"]'))
  let width=0,height=0,scale=1
  function position(){
    width=root.clientWidth; height=root.clientHeight
    if(!width||!height)return
    scale=Math.min(width/18,height/(width>height?14.6:15))*view.k
    const w=width/scale/2,h=height/scale/2
    view.x=clamp(view.x,-6,6);view.y=clamp(view.y,-4,4)
    cam.left=view.x-w;cam.right=view.x+w;cam.top=view.y+h;cam.bottom=view.y-h
    cam.updateProjectionMatrix();cam.updateMatrixWorld()
    pins.forEach((pin,i)=>{
      const v=anchors[i].clone();v.y=lots[i] ? 1.03 : .32
      v.project(cam)
      pin.style.left=(v.x+1)*50+'%';pin.style.top=(1-v.y)*50+'%'
    })
  }
  const resize=new ResizeObserver(()=>{
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.65))
    renderer.setSize(root.clientWidth,root.clientHeight,false);position()
  })
  resize.observe(root)
  const points=new Map<number,T.Vector2>()
  const ctrl=new AbortController(),opts={signal:ctrl.signal}
  const distance=()=>{const [a,b]=points.values();return b?a.distanceTo(b):1}
  function zoom(k:number){view.k=clamp(k,.9,2.75);position()}
  root.addEventListener('wheel',e=>{e.preventDefault();zoom(view.k*Math.exp(-e.deltaY*.001))},{...opts,passive:false})
  root.addEventListener('pointerdown',e=>{
    if((e.target as Element).closest('button'))return
    root.setPointerCapture(e.pointerId)
    points.set(e.pointerId,new T.Vector2(e.clientX,e.clientY))
  },opts)
  root.addEventListener('pointermove',e=>{
    const p=points.get(e.pointerId);if(!p)return
    const d=distance()
    if(points.size===1){view.x-=(e.clientX-p.x)/scale;view.y+=(e.clientY-p.y)/scale}
    p.set(e.clientX,e.clientY)
    if(points.size===2&&d)zoom(view.k*distance()/d)
    else position()
  },opts)
  for(const event of ['pointerup','pointercancel','lostpointercapture'])root.addEventListener(event,e=>points.delete((e as PointerEvent).pointerId),opts)
  root.querySelectorAll<HTMLElement>('[data-camera]').forEach(el=>el.onclick=()=>{
    const factor=Number(el.dataset.camera)
    if(!factor)Object.assign(view,{x:0,y:0,k:1})
    zoom(factor?view.k*factor:1)
  })
  canvas.addEventListener('webglcontextlost',failed,opts)
  let last=-100
  renderer.setAnimationLoop(ms=>{
    if(ms-last<31)return
    last=ms
    const t=ms/1000
    boat.position.set(3.55,-.82+.06*Math.cos(t*2),8.23)
    boat.rotation.z=.09*Math.sin(t)
    waves.position.x=.32*Math.sin(t)
    flyers.forEach(({body,wings,shadow},i)=>{
      const phase=t*1.9+i*2
      const site=lots.findIndex(p=>p?.t===team[i].habitat)
      const pos=site>=0?anchors[site]:null
      body.position.set((pos?pos.x+1.04:[-2.1,2.02,-1.92][i])+.24*Math.sin(phase*.55),1.04+.19*Math.sin(phase),pos?pos.z+.94:[2.4,-1.7,-1.52][i])
      shadow.position.set(body.position.x+.16,.104,body.position.z-.15)
      body.rotation.y=(i===1?-.85:.84)+.34*Math.sin(phase*.5)
      body.scale.setScalar(.89)
      wings.forEach(wing=>wing.rotation.z=.54*Math.sin(phase*2.2))
    })
    renderer.render(scene,cam)
  })
  return ()=>{
    ctrl.abort();resize.disconnect();renderer.setAnimationLoop(null)
    groups.forEach(m=>m.dispose());Object.values(shapes).forEach(g=>g.dispose());mat.dispose();shade.dispose()
    renderer.renderLists.dispose()
  }
}
