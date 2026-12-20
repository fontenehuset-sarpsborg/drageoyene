// All eleven visit with their Dragon Book rig. Each packed mesh gets a
// palette of absolute joint matrices and takes one draw call per dragon.
import * as T from 'three'
import {makeDragon} from '../lab/bloodline/dragon'
import {DURATION} from '../../docs/lab/motion.mjs'
import {atlas} from '../../docs/world/poses.mjs'
import {outlinePass,spriteEdges} from '../lab/arena/outline'

export type Actor={
  id:string, x:number, y:number, w:number, dir:1|-1,
  pose:'idle'|'walk'|'flight'|'sleep'|'strike'|'play', p:number, tilt?:number, highlight?:string|null
}

const RAD=Math.PI/180,span=6.45,limit=32

function material(baking:boolean){
  return new T.ShaderMaterial({
    side:T.DoubleSide, vertexColors:true,
    uniforms:{sleeping:{value:false},joints:{value:new Float32Array(limit*16)},facing:{value:1},rim:{value:new T.Vector4()}},
    vertexShader:`
      uniform bool sleeping;
      uniform mat4 joints[${limit}];
      uniform float facing;
      attribute vec2 pivot;
      varying vec3 pigment;
      varying vec3 normalView;
      varying float gloss;
      void main(){
        mat4 joint=joints[int(pivot.x+.5)];
        gl_Position=projectionMatrix*modelViewMatrix*joint*vec4(position,1.);
        normalView=normalMatrix*mat3(joint)*normal;
        normalView.x*=facing;
        pigment=color;
        gloss=pivot.y*0.01-0.005;
        // Flattened pupils keep a dark lid line even at extreme zoom.
        if(pivot.y==1.0){
          gloss=-.005;
          if(sleeping)pigment=vec3(.031,.011,.015);
        }
      }
    `,
    fragmentShader:`
      ${baking?'':'layout(location=1) out vec4 silhouette; uniform vec4 rim;'}
      varying vec3 pigment;
      varying vec3 normalView;
      varying float gloss;
      void main(){
        vec3 n=normalize(normalView);
        if(n.z<0.)n=-n;
        vec3 sun=normalize(vec3(-.50,.83,.62));
        vec3 halfVec=normalize(sun+vec3(0.,0.,1.));
        float high=smoothstep(-.14,.93,dot(n,sun));
        float kick=max(0.,dot(n,vec3(.49,.57,-.66)));
        float edge=pow(1.-min(n.z,1.),4.)*smoothstep(-.45,.82,n.y-.39*n.x);
        vec3 sky=mix(vec3(.22,.24,.39),vec3(.59,.62,.70),.5+.5*n.y);
        vec3 light=sky+vec3(.72,.63,.5)*high+vec3(1.,.84,.65)*kick;
        float spec=gloss*pow(max(0.,dot(n,halfVec)),31.);
        vec3 lit=pigment*light+spec+vec3(.68,.60,.52)*edge;
        gl_FragColor=vec4(gloss<0.?pigment:lit,1.);
        gl_FragColor=sRGBTransferOETF(gl_FragColor);
        ${baking?'':'silhouette=rim;'}
      }
    `
  })
}


// Sleep uses the same skeleton, with the hips lowered and both shanks folded.
// Solve against a fixed contact point so the pads don't slide with breathing.
function motion(rig:ReturnType<typeof makeDragon>){
  const get=(name:string)=>rig.root.getObjectByName(name)!
  const head=get('Head'),tail=get('Tail swivel'),chest=get('Breast and neck'),neck=get('Neck')
  const wings=[get('Left wing'),get('Right wing')],eyes=[get('Left eyelid'),get('Right eyelid')]
  const legs=['Front L','Front R','Hind L','Hind R'].map((key,i)=>{
    const upper=get(key+' upper'),shank=get(key+' shank'),paw=get(key+' paw')
    const {x:ax,y:ay}=shank.position,{x:bx,y:by}=paw.position
    const A=Math.hypot(ax,ay),B=Math.hypot(bx,by)
    // The forelegs reach out ahead, the haunches tuck in.
    const dx=ax+bx+(i<2?.50:.22)
    return (drop:number)=>{
      upper.position.y=(i<2?2.048:1.89)
      const dy=ay+by+drop,d=Math.hypot(dx,dy)
      const a=Math.atan2(dy,dx)-Math.acos(Math.min(1,Math.max(-1,(A*A+d*d-B*B)/(2*A*d))))
      const b=Math.atan2(dy-A*Math.sin(a),dx-A*Math.cos(a))
      upper.rotation.z=a-Math.atan2(ay,ax)
      shank.rotation.z=b-Math.atan2(by,bx)-upper.rotation.z
      paw.rotation.z=-upper.rotation.z-shank.rotation.z
    }
  })
  return ({pose,p}:Actor)=>{
    const mode=pose==='play'?'strike':pose==='sleep'?'idle':pose
    rig.root.position.y=0
    rig.pose(mode,DURATION[mode]*p,p)
    const beat=Math.sin(Math.PI*2*p)
    if(pose==='flight'){
      // At the steeper island angle the arm hides a low upstroke.
      // Lift the wrist on recovery while keeping the downstroke intact.
      const sweep=.26*(Math.sin(2*Math.PI*p-.30)-1)
      wings[0].rotation.x-=sweep
      wings[1].rotation.x+=sweep
    }else if(pose==='sleep'){
      const drop=.77-.021*beat
      rig.root.position.y=-drop
      for(const fold of legs)fold(drop)
      chest.scale.y*=.81
      neck.position.y-=.31
      head.rotation.z=-.73+.032*beat
      head.rotation.y=-.34+.023*beat
      for(const eye of eyes)eye.scale.y=.19
      for(const wing of wings)wing.rotation.z+=.14
      tail.rotation.z+=.16
    }else if(pose==='play'){
      const up=Math.sin(Math.PI*p)**2
      head.rotation.z+=.42*up
      head.rotation.y-=.18*up
      wings.forEach((wing,i)=>{
        wing.rotation.x+=(i?1:-1)*.34*up*Math.sin(Math.PI*4*p)
      })
      tail.rotation.z-=.18*up
    }
  }
}


function pack(id:string){
  const rig=makeDragon(id,true),animate=motion(rig)
  const parts:T.Mesh[]=[]
  let vertices=0,indices=0
  rig.root.traverseVisible(obj=>{
    if(!(obj instanceof T.Mesh))return
    parts.push(obj)
    const g=obj.geometry, count=g.attributes.position.count
    vertices+=count
    indices+=g.index?.count??count
  })
  if(parts.length>limit)throw Error('Too many animated parts in '+id)
  const geo=new T.BufferGeometry()
  const pos=new T.BufferAttribute(new Float32Array(3*vertices),3)
  const normal=new T.BufferAttribute(new Float32Array(3*vertices),3)
  const color=new T.BufferAttribute(new Float32Array(3*vertices),3)
  const pivot=new T.BufferAttribute(new Uint8Array(2*vertices),2)
  const ix=new (vertices>=65536?Uint32Array:Uint16Array)(indices)
  const empty=new T.BufferGeometry()
  let offset=0,ptr=0
  parts.forEach((part,j)=>{
    const g=part.geometry,attrs=g.attributes
    const count=attrs.position.count
    pos.array.set(attrs.position.array,offset*3)
    normal.array.set(attrs.normal.array,offset*3)
    color.array.set(attrs.color.array,offset*3)
    const m=part.material as T.MeshStandardMaterial
    const shine=part.name.startsWith('Amber iris')?1:m.isMeshStandardMaterial?(m.roughness<.45?19:3):0
    for(let i=0;i<count;i++)pivot.setXY(offset+i,j,shine)
    for(let i=0;i<(g.index?.count??count);i++)ix[ptr++]=offset+(g.index?g.index.getX(i):i)
    offset+=count
    // Only the joint transform is still needed. Drop the duplicate
    // position, colour and normal buffers on each of the original pieces.
    part.geometry=empty
  })
  geo.setAttribute('position',pos)
  geo.setAttribute('normal',normal)
  geo.setAttribute('color',color)
  geo.setAttribute('pivot',pivot)
  geo.setIndex(new T.BufferAttribute(ix,1))
  return {geo,pose(player:Actor,joints:Float32Array){
    animate(player)
    rig.root.updateMatrixWorld(true)
    for(let i=0;i<parts.length;i++)parts[i].matrixWorld.toArray(joints,i*16)
  }}
}

export function createLive(canvas:HTMLCanvasElement,baking=false,adaptive=false){
  // The live pass already resolves depth and antialiasing off-screen.
  // Keep its final color frame on WebKit, even when low motion pauses RAF.
  const cfg={alpha:true,antialias:baking,depth:baking,powerPreference:'low-power' as const,preserveDrawingBuffer:true}
  const gl=canvas.getContext('webgl2',cfg)
  if(!gl)throw Error('WebGL2 unavailable')
  if(adaptive){
    const info=gl.getExtension('WEBGL_debug_renderer_info')
    if(info&&/swiftshader|llvmpipe|software rasterizer/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))){
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      throw Error('Use the baked poses on software graphics')
    }
  }
  const renderer=new T.WebGLRenderer({canvas,context:gl,...cfg})
  const camera=new T.OrthographicCamera(0,1,1,0,.1,30000)
  camera.position.z=16000
  const scene=new T.Scene()
  const outline=baking?null:outlinePass(renderer)
  const rigs=new Map<string,ReturnType<typeof pack>>()
  const actors:T.Mesh<T.BufferGeometry,T.ShaderMaterial>[]=[]
  const matrix=new T.Matrix4()
  const pitch=new T.Matrix4().makeRotationX(15*RAD)
  function render(w:number,h:number,ratio:number,players:Actor[]){
    const width=Math.round(w*ratio),height=Math.round(h*ratio)
    if(canvas.width!==width||canvas.height!==height)renderer.setSize(width,height,false)
    camera.top=h;camera.right=w;camera.updateProjectionMatrix()
    for(let i=players.length;i<actors.length;i++)actors[i].visible=false
    players.forEach((player,i)=>{
      const {id,dir,tilt=0,x,y}=player
      if(!rigs.has(id))rigs.set(id,pack(id))
      const rig=rigs.get(id)!
      let body=actors[i]
      if(!body){
        body=new T.Mesh(rig.geo,material(baking))
        body.frustumCulled=false
        body.matrixAutoUpdate=false
        scene.add(body);actors.push(body)
      }
      body.visible=true
      body.geometry=rig.geo
      // The depth bands resolve every wing and limb within its own layer.
      // The island passes the actors in far to near order.
      const uniforms=body.material.uniforms
      uniforms.facing.value=dir
      uniforms.sleeping.value=player.pose==='sleep'
      if(player.highlight){
        const c=parseInt(player.highlight.slice(1),16)
        uniforms.rim.value.set((c>>16)/255,((c>>8)&255)/255,(c&255)/255,1)
      }else uniforms.rim.value.set(0,0,0,0)
      rig.pose(player,uniforms.joints.value)
      const s=player.w/span
      body.matrix.makeRotationZ(-tilt)
        .multiply(matrix.makeScale(dir*s,s,s))
        .multiply(pitch)
        .multiply(matrix.makeRotationY(-27*RAD))
        .setPosition(x,h-y,i*1024)
      body.matrixWorldNeedsUpdate=true
    })
    if(outline)outline.render(scene,camera,width,height,ratio)
    else renderer.render(scene,camera)
  }
  function dispose(){
    outline?.dispose()
    for(const mesh of actors)mesh.material.dispose()
    for(const rig of rigs.values())rig.geo.dispose()
    actors.length=0;rigs.clear();scene.clear()
    renderer.dispose()
  }
  return {render,dispose}
}

async function createSprites(canvas:HTMLCanvasElement){
  const ctx=canvas.getContext('2d')
  if(!ctx)throw Error('Expected a fresh canvas for sprites')
  const {width,height,floor,size,ids,frames}=atlas
  const sheets:Record<string,HTMLImageElement>={}
  await Promise.all(Object.entries(frames).map(async([name,count])=>{
    const image=new Image()
    image.src='flock-'+name+'.webp'
    await image.decode()
    if(image.width!==width*Number(count)||image.height!==height*ids.length)
      throw Error('Mismatched world sprite cells in '+name)
    sheets[name]=image
  }))
  const edges=spriteEdges(width,height)
  function render(w:number,h:number,ratio:number,players:Actor[]){
    if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
      canvas.width=Math.round(w*ratio)
      canvas.height=Math.round(h*ratio)
    }
    ctx!.resetTransform()
    ctx!.clearRect(0,0,canvas.width,canvas.height)
    const sprites=players.map(({id,pose,p,w:span,tilt=0,dir,x,y,highlight})=>{
      const row=ids.indexOf(id)
      if(row===-1)throw Error('Unknown guest '+id)
      const col=Math.round((p-Math.floor(p))*frames[pose])%frames[pose],s=span/size
      const a=s*Math.cos(tilt),b=s*Math.sin(tilt)
      const at=()=>ctx!.setTransform(a*dir*ratio,b*dir*ratio,-b*ratio,a*ratio,x*ratio,y*ratio)
      if(highlight){
        const {image,pad}=edges.get(sheets[pose],pose,col,row,highlight,s)
        at()
        ctx!.drawImage(image,-width/2-pad,-floor-pad)
      }
      return {at,pose,row,col}
    })
    // Keep rims behind all bodies, just like the extra WebGL attachment.
    for(const {at,pose,row,col} of sprites){
      at()
      ctx!.drawImage(sheets[pose],col*width,row*height,width,height,-width/2,-floor,width,height)
    }
  }
  return {render,dispose(){edges.clear();for(const image of Object.values(sheets))image.removeAttribute('src')}}
}

export async function createFlock(canvas:HTMLCanvasElement,sprites:boolean,adaptive=false){
  return sprites?createSprites(canvas):createLive(canvas,false,adaptive)
}
