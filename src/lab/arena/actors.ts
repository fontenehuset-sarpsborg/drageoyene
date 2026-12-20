// One draw call per living fighter, sharing the Dragon Book's actual joints.
// Input positions and projected breath sockets are relative to the CSS canvas.
import * as T from 'three'
import {makeDragon} from '../bloodline/dragon'
import {DURATION} from '../../../docs/lab/motion.mjs'
import {atlas} from '../../../docs/lab/arena/poses.mjs'
import {outlinePass,spriteEdges} from './outline'

type Actor={
  id:string, x:number, y:number, w:number, dir:1|-1,
  pose:'idle'|'strike', p:number, tilt?:number, yaw?:number, highlight?:string|null
}

// Shared by Adventure and Sky League. Solstice uses 35 visible parts.
export const ACTOR_PART_LIMIT=36
const RAD=Math.PI/180,span=6.93,limit=ACTOR_PART_LIMIT

function material(baking:boolean){
  return new T.ShaderMaterial({
    side:T.DoubleSide, vertexColors:true,
    uniforms:{joints:{value:new Float32Array(limit*16)},facing:{value:1},rim:{value:new T.Vector4()}},
    vertexShader:`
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

export function pack(id:string){
  const rig=makeDragon(id,true)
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
  let offset=0,ptr=0
  parts.forEach((part,j)=>{
    const g=part.geometry,attrs=g.attributes
    const count=attrs.position.count
    pos.array.set(attrs.position.array,offset*3)
    normal.array.set(attrs.normal.array,offset*3)
    color.array.set(attrs.color.array,offset*3)
    const m=part.material as T.MeshStandardMaterial
    const shine=m.isMeshStandardMaterial?(m.roughness<.45?19:3):0
    for(let i=0;i<count;i++)pivot.setXY(offset+i,j,shine)
    for(let i=0;i<(g.index?.count??count);i++)ix[ptr++]=offset+(g.index?g.index.getX(i):i)
    offset+=count
  })
  geo.setAttribute('position',pos)
  geo.setAttribute('normal',normal)
  geo.setAttribute('color',color)
  geo.setAttribute('pivot',pivot)
  geo.setIndex(new T.BufferAttribute(ix,1))
  return {geo,pose(player:Actor,joints:Float32Array,point:T.Vector3){
    rig.pose(player.pose,DURATION[player.pose]*player.p,player.p)
    rig.root.updateMatrixWorld(true)
    for(let i=0;i<parts.length;i++)parts[i].matrixWorld.toArray(joints,i*16)
    return point.setFromMatrixPosition(rig.mouth.matrixWorld)
  }}
}

export function createActors(canvas:HTMLCanvasElement,baking=false){
  // The live pass already resolves depth and antialiasing off-screen.
  // Keep its final color frame on WebKit, even when low motion pauses RAF.
  const cfg={alpha:true,antialias:baking,depth:baking,powerPreference:'low-power' as const,preserveDrawingBuffer:true}
  const gl=canvas.getContext('webgl2',cfg)
  if(!gl)throw Error('WebGL2 unavailable')
  const renderer=new T.WebGLRenderer({canvas,context:gl,...cfg})
  const camera=new T.OrthographicCamera(0,1,1,0,.1,30000)
  camera.position.z=16000
  const scene=new T.Scene()
  const outline=baking?null:outlinePass(renderer)
  const rigs=new Map<string,ReturnType<typeof pack>>()
  const actors:T.Mesh<T.BufferGeometry,T.ShaderMaterial>[]=[]
  const point=new T.Vector3(),matrix=new T.Matrix4()
  const pitch=new T.Matrix4().makeRotationX(7*RAD)
  function render(w:number,h:number,ratio:number,players:Actor[]){
    const width=Math.round(w*ratio),height=Math.round(h*ratio)
    if(canvas.width!==width||canvas.height!==height)renderer.setSize(width,height,false)
    camera.top=h;camera.right=w;camera.updateProjectionMatrix()
    for(let i=players.length;i<actors.length;i++)actors[i].visible=false
    const sockets=players.map((player,i)=>{
      const {id,dir,tilt=0,yaw=0,x,y}=player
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
      // A fresh matrix palette per slot allows mirrored matchups to animate
      // independently, even when both sides use the exact same species.
      const uniforms=body.material.uniforms
      uniforms.facing.value=dir
      if(player.highlight){
        const c=parseInt(player.highlight.slice(1),16)
        uniforms.rim.value.set((c>>16)/255,((c>>8)&255)/255,(c&255)/255,1)
      }else uniforms.rim.value.set(0,0,0,0)
      const mouth=rig.pose(player,uniforms.joints.value,point)
      const s=player.w/span
      body.matrix.makeRotationZ(-tilt)
        .multiply(matrix.makeScale(dir*s,s,s))
        .multiply(pitch)
        .multiply(matrix.makeRotationY(-(30+yaw)*RAD))
        .setPosition(x,h-y,i*1024)
      body.matrixWorldNeedsUpdate=true
      mouth.applyMatrix4(body.matrix)
      return {x:mouth.x,y:h-mouth.y}
    })
    if(outline)outline.render(scene,camera,width,height,ratio)
    else renderer.render(scene,camera)
    return sockets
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

// A sprite is a held pose in the same projection. The socket comes from the
// exact displayed cell, including the windup of a strike and any banking.
export async function createSprites(canvas:HTMLCanvasElement){
  const ctx=canvas.getContext('2d')
  if(!ctx)throw Error('Expected a fresh canvas for sprites')
  const {width,height,floor,size,ids,anchors}=atlas
  async function load(name:'idle'|'strike'){
    const image=new Image()
    image.src='crew-'+name+'.webp'
    await image.decode()
    if(image.width!==width*anchors[name].length||image.height!==height*ids.length)
      throw Error('Mismatched sprite cells in '+name)
    return image
  }
  const [idle,strike]=await Promise.all([load('idle'),load('strike')])
  const sheets={idle,strike}
  const edges=spriteEdges(width,height)
  function render(w:number,h:number,ratio:number,players:Actor[]){
    if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){
      canvas.width=Math.round(w*ratio)
      canvas.height=Math.round(h*ratio)
    }
    ctx!.resetTransform()
    ctx!.clearRect(0,0,canvas.width,canvas.height)
    const frames=players.map(({id,pose,p,w:span,tilt=0,dir,x,y,highlight})=>{
      const row=ids.indexOf(id),cells=anchors[pose]
      if(row===-1)throw Error('Unbaked fighter '+id)
      const col=Math.round(p*cells.length)%cells.length
      const [dx,dy]=cells[col],s=span/size
      const a=s*Math.cos(tilt),b=s*Math.sin(tilt)
      function transform(){ctx!.setTransform(a*dir*ratio,b*dir*ratio,-b*ratio,a*ratio,x*ratio,y*ratio)}
      if(highlight){
        const {image,pad}=edges.get(sheets[pose],pose,col,row,highlight,s)
        transform()
        ctx!.drawImage(image,-width/2-pad,-floor-pad)
      }
      return {transform,pose,col,row,mouth:{x:x+a*dir*dx-b*dy,y:y+b*dir*dx+a*dy}}
    })
    return frames.map(({transform,pose,col,row,mouth})=>{
      transform()
      ctx!.drawImage(sheets[pose],col*width,row*height,width,height,-width/2,-floor,width,height)
      return mouth
    })
  }
  return {render,dispose(){edges.clear();idle.removeAttribute('src');strike.removeAttribute('src')}}
}
