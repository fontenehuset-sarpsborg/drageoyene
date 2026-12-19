import {identity} from '../docs/identity.mjs'
import {signatures} from '../docs/spells.mjs'
import * as T from 'three'
import {traits,coat,anatomy} from '../docs/traits.mjs'

type Specialization='fang'|'scale'|'wing'
export type Genes=
  | {species:string,tier:number,ink:string,hue:number,mutations:string[],specialization?:Specialization}
  | {specialization:Specialization,tier?:never,ink?:never}

// Curved relief, normalized pivots from the species sheet, four influences per vertex.
export function rig(id:string,atlas:HTMLImageElement,rect:number[],style:number,genes?:Genes){
 const [base,,,,baseInk,,,,,,,frequency]=traits[id]
 const [rise,waves,sweep,fan]=signatures[id]
 const {hx,hy,wx,wy,tx,ty,age,span,slim}=anatomy(id,rect)
 // Shells breathe as a single mass. The light hunters lead with the head
 // and follow through with the tail. Actual wings keep a broad downstroke.
 const role=identity(id).role
 const plated=role==='Tank'||id==='flint'
 const flex=plated?.12:['ribbon','comet','candle','skytide'].includes(id)?.38:1
 const reach=plated?.48:role==='Assassin'?1.36:1
 const tier=genes?.tier??base,ink=genes?.ink||baseInk
 const map=new T.CanvasTexture(coat(id,atlas,rect,style,genes))
 map.colorSpace=T.SRGBColorSpace
 const aspect=rect[3]/rect[2]
 const geo=new T.PlaneGeometry(1,aspect,38,36)
 const bones:T.Bone[]=[]
 const joint=(name:string,u:number,v:number,parent=-1)=>{
   const b=new T.Bone()
   b.name=name;b.position.set(u-.5,(.5-v)*aspect,0)
   if(parent>=0){
     b.position.sub(bones[parent].getWorldPosition(new T.Vector3()))
     bones[parent].add(b)
   }
   bones.push(b);return b
 }
 const root=joint('spine',.53,.58),neck=joint('neck',hx-.08,hy+.115,0),head=joint('head',hx,hy,1)
 const wing=joint('wing',wx,wy,0),tip=joint('wingTip',wx-.17*span,wy-.17*span,3)
 const tail=joint('tail',.45,slim?ty:.69,0),end=joint('tailTip',tx,ty,5)
 const hind=joint('hindLeg',.52,.75,0),fore=joint('foreLeg',.67,.63,0)
 const weights:number[]=[],indices:number[]=[],pos=geo.attributes.position
 for(let i=0;i<pos.count;i++){
   const u=pos.getX(i)+.5,v=.5-pos.getY(i)/aspect
   const smooth=(x:number)=>T.MathUtils.smoothstep(x,0,1)
   const left=smooth((wx+.16-u)/.17),top=smooth((wy+.12-v)/.18)
   // Swept tails share height with the far wing. Keep the bolt and
   // streamers on the tail chain throughout the full downstroke.
   const t=slim?smooth((.55-u)/.16):smooth((.51-u)/.2)*smooth((v-Math.min(.48,ty-.13))/.19)
   const w=left*top*(1-t)
   const h=smooth((u-hx+.17)/.16)*smooth((hy+.18-v)/.16)
   const l=smooth((v-.66)/.18)*smooth((u-.39)/.1)
   const a=smooth((wx-.02-u)/.22),b=smooth((tx+.07-u)/.22)
   const f=smooth((u-.54)/.12),n=smooth((u-.46)/.16)*smooth((.69-v)/.19)*(1-h)*(1-w)
   const list=[Math.max(0,1-w-t-h-l-n),n,h,w*(1-a),w*a,t*(1-b),t*b,l*(1-f),l*f]
    .map((value,index)=>({value,index})).sort((a,b)=>b.value-a.value).slice(0,4)
   const sum=list.reduce((s,p)=>s+p.value,0)
   for(const p of list){weights.push(p.value/sum);indices.push(p.index)}
   pos.setZ(i,.065*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)-w*.04)
 }
 geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(indices,4))
 geo.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4))
 const mesh=new T.SkinnedMesh(geo,new T.MeshBasicMaterial({map,transparent:true,alphaTest:.09,depthWrite:false,side:T.DoubleSide}))
 mesh.add(root);mesh.bind(new T.Skeleton(bones));mesh.frustumCulled=false
 const parts:T.Mesh[]=[]
 if(tier>=2){
   const gems=tier===4?7:tier===3?5:3
   for(let j=0;j<gems;j++){
     const gem=new T.Mesh(id==='opal'?new T.SphereGeometry(.017,10,8):id==='thicket'?new T.TetrahedronGeometry(.028):id==='skytide'?new T.TorusGeometry(.016,.006,5,10):new T.OctahedronGeometry(.021),new T.MeshBasicMaterial({color:j%2?ink:'#ffe18f',depthTest:false,transparent:true}))
     gem.renderOrder=6
     head.add(gem);parts.push(gem)
   }
 }
 function pose(t:number,mode='idle'){
   const beat=t*frequency*[1.23,1,.82][age],force=(mode==='flight'?1.42:1)*[.75,1,1.12][age],cast=mode==='strike'||mode==='skill'?Math.pow(Math.max(0,Math.sin(t*4)),4):0
   // Spread at the shoulder and tip. Keep legs planted during a reveal.
   const flare=mode==='reveal'?Math.sin(t*3)*.08:0
   wing.scale.setScalar(1+([-.09,0,.045][age]+flare)*flex)
   tip.scale.setScalar(1+[-.14,0,.04][age]*flex)
   head.scale.setScalar([1.04,1,.985][age])
   wing.rotation.set(.42*Math.sin(beat)*force*flex,.24*Math.cos(beat)*flex,(.14*Math.sin(beat)*force-.12*cast)*flex)
   tip.rotation.z=.17*Math.sin(beat-.85)*force*flex
   neck.rotation.z=.047*Math.cos(t*2)-.18*cast
   head.rotation.z=.056*Math.sin(t*2.5)+.12*cast
   tail.rotation.z=.12*Math.sin(beat*.64)*reach;end.rotation.z=.22*Math.sin(beat*.64-1)*reach
   hind.rotation.z=.09*Math.cos(beat);fore.rotation.z=-.14*Math.cos(beat)+.21*cast
   if(mode==='walk'){
     const step=Math.sin(t*5)*.34
     hind.rotation.z=step;fore.rotation.z=-step
     head.rotation.z+=.04*Math.sin(t*10)
   }
   const surge=mode==='skill'?cast:0
   root.position.x=.03+(.045*cast+.06*surge)*reach
   root.position.y=-.08+rise*.43*surge
   root.rotation.z=(rise-.11)*surge
   tip.rotation.z+=fan*.06*surge
   head.rotation.z-=(rise+.08)*surge
   neck.rotation.z+=sweep*.009*surge
   end.rotation.z+=.36*Math.sin(t*waves*5)*surge
   parts.forEach((p,j)=>{
     const a=j/(parts.length-1)-.5
     p.position.set(.02+a*.31*span,(slim?.095:.14)*aspect+.048*Math.cos(a*3)+.012*Math.sin(beat+j),.09)
     if(tier===2){
       const phase=t*1.8+j*2.094
       p.position.x=.02+.155*span*Math.cos(phase)
       p.position.y+=.04*Math.sin(phase)
     }
     p.scale.setScalar(span);p.scale.y*=tier===4?2.4-2*Math.abs(a):id==='aurora'?1.9:1.1
     p.rotation.z=tier===2?t*2:-a
     p.rotation.y=t+j
   })
 }
 return {mesh,pose,dispose(){mesh.skeleton.dispose();geo.dispose();mesh.material.dispose();map.dispose();parts.forEach(p=>{p.geometry.dispose();(p.material as T.Material).dispose()})}}
}

// One shared offscreen WebGL context for both fighters and the inspection window.
let preview:T.WebGLRenderer
export function animatePortrait(canvas:HTMLCanvasElement,id:string,image:HTMLImageElement,rect:number[],style:number,genes?:Genes){
 preview??=new T.WebGLRenderer({alpha:true,antialias:true})
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-.62,.62,.62,-.62,.01,5)
 cam.position.z=2
 const actor=rig(id,image,rect,style,genes)
 scene.add(actor.mesh)
 const ctx=canvas.getContext('2d')!
 const reserve=!!canvas.closest('.combatant:not(.lead)')
 const size=canvas.closest('.specimen,.evolution')?420:280
 canvas.width=canvas.height=size
 let last=-100
 function frame(ms:number){
   if(!canvas.isConnected||canvas.dataset.dragon!==id){actor.dispose();return}
   if(ms-last>=(reserve&&!canvas.dataset.hit?95:48)&&!document.hidden){
     const mode=canvas.dataset.pose||'idle'
     const t=ms/1000
     actor.pose(canvas.dataset.hit?Math.min(.39,(ms-Number(canvas.dataset.hit))/870):t,mode)
     if(preview.domElement.width!==size)preview.setSize(size,size,false)
     preview.render(scene,cam)
     ctx.clearRect(0,0,size,size);ctx.drawImage(preview.domElement,0,0)
     last=ms
   }
   requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
