import * as T from 'three'

type Plot = {t:number,l:number}|null
type Dragon = {id:string,color:string,accent:string,form:number,habitat:number}
const view={x:0,y:0,k:1}
let renderer:T.WebGLRenderer
const tau=Math.PI*2
const clamp=T.MathUtils.clamp
export function mount(root:HTMLElement, lots:Plot[], team:Dragon[], debris:Record<number,string>, failed:()=>void,images:HTMLImageElement[],portraits:Record<string,number[]>,buildings:number[][]){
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
  const textures=images.map(image=>{
    const tex=new T.Texture(image)
    tex.colorSpace=T.SRGBColorSpace
    tex.needsUpdate=true
    return tex
  })
  const sprites:T.Sprite[]=[]
  function cutout(sheet:number,rect:number[],size:number,x:number,y:number,z:number,flip=false){
    const [u,v,w,h]=rect
    const tex=textures[sheet].clone(),img=images[sheet]
    tex.repeat.set((flip?-w:w)/img.width,h/img.height)
    tex.offset.set((u+(flip?w:0))/img.width,1-(v+h)/img.height)
    const node=new T.Sprite(new T.SpriteMaterial({map:tex,alphaTest:.1,depthWrite:false}))
    node.position.set(x,y,z)
    node.scale.set(size,size*h/w,1)
    scene.add(node);sprites.push(node)
    return node
  }
  function tree(x:number,z:number,h:number,y=0){
    cutout(1,buildings[7],h,x,y+h*.43,z,rand()>.5)
  }
  const anchors=lots.map((_,i)=>new T.Vector3((i%3-1)*3.9+(Math.floor(i/3)-1)*.45,0,(Math.floor(i/3)-1)*3.18))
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
        float r=length(p*vec2(.88,1.05))+ripple+.19*sin(p.x+p.y*1.6);
        vec3 sea=mix(vec3(.012,.62,.54),vec3(.001,.116,.33),smoothstep(7.,16.,r));
        sea=mix(sea,vec3(.48,.96,.8),1.-smoothstep(7.,8.55,r));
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
  model(scene,()=>{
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
      if(i%5===0&&Math.abs(x)>3.6)cutout(1,buildings[8],1.05,x*1.14,-.33,z*1.14)
      if(i%3===0)part('rock','#72999e',x*1.29,-1,z*1.31,1.3*rand()+.4,rand()+.5,1)
    }
    for(let i=-3;i<=3;i++){
      const h=3.6-Math.abs(i)*.68+rand()*.6,x=i*1.24-1
      part('hill',i%2?'#63768e':'#889098',x,h/2-.51,-5.95,2.5,h,2.6)
      part('hill','#90be42',x,h-.48,-5.95,1.95,.28,2.03)
      if(i!==0){
        cutout(1,buildings[8],1.97,x,h*.46,-4.85,i<0)
        cutout(1,buildings[8],1.6,x,h-.33,-5.22,i>0)
      }
      tree(x,-5.96,1.16,h-.35)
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
      if(!p&&!debris[i]){
        for(let j=0;j<8;j++)part('rock','#d3e673',x+.98*Math.cos(j*tau/8),.045,z+.77*Math.sin(j*tau/8),.31,.12,.24)
        return
      }
      const idx=p?p.t:debris[i]==='Kratt'?7:8
      const size=p?(p.t?2.65+.18*(p.l-1):2.48):2
      part('ball','#59933a',x+.06,.12,z,size,.1,size*.73)
      cutout(1,buildings[idx],size,x,1.05,z+.15)
      if(p&&p.l>1)for(let j=0;j<p.l;j++)part('rock',gold,x+(j-(p.l-1)/2)*.36,.32,z+.98,.32,.39,.32)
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
  const flyers=team.map(({id,habitat},i)=>{
    const site=lots.findIndex(p=>p?.t===habitat)
    const pos=site>=0?anchors[site]:null
    const x=pos?pos.x+(pos.x>0?-1.32:1.32):[-2.22,2.17,-1.89][i]
    const z=pos?pos.z+1.24:[2.41,-1.69,-1.5][i]
    const body=cutout(0,portraits[id],2.45,x,1,z,x>0)
    body.renderOrder=2
    const shadow=new T.Mesh(shapes.disc,shade)
    shadow.scale.set(1.58,.015,1.06)
    scene.add(shadow)
    const sparks=Array.from({length:5},()=>{
      const spark=new T.Mesh(shapes.rock,new T.MeshBasicMaterial({color:team[i].accent}))
      scene.add(spark)
      return spark
    })
    return {body,shadow,x,z,sparks}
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
    water.material.uniforms.time.value=t
    waves.position.x=.32*Math.sin(t)
    flyers.forEach(({body,shadow,x,z,sparks},i)=>{
      const phase=t*(1.6+i*.23)+i*2
      body.position.set(x+.32*Math.sin(phase*.6),1.24+.18*Math.sin(phase),z+.23*Math.cos(phase*.6))
      shadow.position.set(body.position.x+.1,.18,body.position.z-.1)
      sparks.forEach((spark,j)=>{
        const f=(t*.53+j/5)%1
        spark.position.set(body.position.x+Math.sin(j*5+phase*.4)*1.03,.35+f*1.85,body.position.z+.72)
        spark.scale.setScalar(.115*Math.sin(f*Math.PI))
      })
    })
    renderer.render(scene,cam)
  })
  return ()=>{
    ctrl.abort();resize.disconnect();renderer.setAnimationLoop(null)
    groups.forEach(m=>m.dispose());Object.values(shapes).forEach(g=>g.dispose());mat.dispose();shade.dispose()
    sprites.forEach(node=>{node.material.map?.dispose();node.material.dispose()})
    textures.forEach(tex=>tex.dispose())
    flyers.forEach(f=>f.sparks.forEach(s=>s.material.dispose()))
    water.geometry.dispose();water.material.dispose()
    renderer.renderLists.dispose()
  }
}
