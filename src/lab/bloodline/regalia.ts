// Rarity grows out of the existing skeleton. All hardware on the head is
// one batch. Each shoulder scale follows its own upper arm, including in flight.
import * as T from 'three'
import type {Look,Element} from './spec'

type V=T.Vector3
type C=T.Color
type Point=[number,number,number]
type Section=[number,number,number,number,number?]
type Vertex=[V,C]
const {sin,cos,PI,abs,max,min,pow}=Math
const clamp=(v:number)=>min(1,max(0,v))
const blend=(a:C,b:C,t:number)=>a.clone().lerp(b,clamp(t))
const tint=(a:C,k:number)=>a.clone().multiplyScalar(k)
const v=(x:number,y:number,z:number)=>new T.Vector3(x,y,z)
const curve=(rows:V[])=>new T.CatmullRomCurve3(rows,false,'catmullrom',.45)
// Same sockets, different outlines. The central tip echoes a flame, a curl
// of smoke, a crescent or a bolt. The lateral tines answer it in silhouette.
const crownShape:Record<Element,{crest:Section[],guard:Section[]}>={
 fire:{
  crest:[[2.038,4.977,0,.253,.187],[1.745,5.286,0,.148,.099],[1.663,5.644,0,.002]],
  guard:[[1.689,4.925,.729,.152,.094],[1.379,5.107,.869,.085,.056],[1.153,5.361,.96,.002]]
 },
 smoke:{
  crest:[[2.017,4.954,0,.248,.179],[1.918,5.305,0,.156,.107],[2.057,5.628,0,.002]],
  guard:[[1.661,4.866,.647,.155,.106],[1.366,5.096,.68,.094,.062],[1.29,5.387,.675,.002]]
 },
 dark:{
  crest:[[1.977,4.935,0,.203,.189],[1.814,5.176,0,.138,.109],[1.875,5.439,0,.002]],
  guard:[[1.739,4.924,.81,.173,.117],[1.607,5.254,.922,.102,.075],[1.66,5.594,.812,.002]]
 },
 volt:{
  crest:[[2.026,4.923,0,.219,.182],[1.69,5.193,0,.138,.101],[1.207,5.605,0,.002]],
  guard:[[1.667,4.96,.667,.138,.087],[1.303,5.111,.787,.081,.059],[.796,5.271,.931,.002]]
 }
}
const followJoint=(_mode:string,_t:number,_p:number)=>{}

function batch(parent:T.Object3D,offset:Point,surface:T.Material){
 const xyz:number[]=[],rgb:number[]=[],ix:number[]=[]
 // Closed cross-sections are stitched without duplicate seam vertices.
 function loft(side:number,n:number,last:number,at:(row:number,a:number)=>Vertex,cap?:'start'|'end'){
   const start=xyz.length/3
   for(let i=0;i<=last;i++)for(let j=0;j<n;j++){
     const [p,c]=at(i,j*2*PI/n)
     xyz.push(p.x-offset[0],p.y-offset[1],side*p.z-offset[2])
     rgb.push(c.r,c.g,c.b)
     if(!i)continue
     const l=start+i*n+j,r=start+i*n+(j+1)%n
     if(side>0)ix.push(l-n,r-n,r,r,l,l-n)
     else ix.push(l-n,l,r,r,r-n,l-n)
   }
   // Close exposed tips. The larger attachment faces lie beneath the skin.
   if(cap){
     const base=start+(cap==='end'?n*last:0)
     for(let i=1;i<n-1;i++){
       if((cap==='end')===(side>0))ix.push(base,base+i,base+i+1)
       else ix.push(base,base+i+1,base+i)
     }
   }
 }
 function finish(name:string){
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
   g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
   g.setIndex(ix);g.computeVertexNormals()
   const mesh=new T.Mesh(g,surface)
   mesh.name=name
   parent.add(mesh)
 }
 return {loft,finish}
}

export function fitRegalia(model:any,look:Look,small:boolean){
 const tier=look.tier
 if(tier===0)return followJoint
 const root:T.Group=model.root
 const head=root.getObjectByName('Head')!
 const finish=new T.MeshStandardMaterial({vertexColors:true,roughness:.38,metalness:.10,side:T.DoubleSide})
 const crown=batch(head,[1.69,3.55,0],finish)
 const royal=tier===4
 const moon=!royal&&(look.element==='smoke'||look.element==='dark')
 const color=(hex:string)=>new T.Color(hex)
 const gold=color(moon?'#94c6de':royal?'#ffba35':'#e48e47')
 const rim=color(moon?'#efffff':royal?'#fff1a1':'#ffe5a7')
 const bronze=color(moon?'#324868':royal?'#9f4110':'#7d341b')
 const ink=color(look.ink),flank=color(look.shadow),light=color(look.glow)
 const enamel=blend(flank,ink,look.element==='volt'?.95:.35).multiplyScalar(.57)
 const ringSteps=small?10:16
 // A band fits the taper of each natural horn. Bury both lips in the horn.
 const band=[
   [-.154,.192,bronze],[-.133,.255,bronze],[-.109,.263,rim],[-.086,.253,gold],
   [.096,.219,gold],[.118,.222,rim],[.143,.199,bronze],[.155,.154,bronze]
 ] as const
 const axis=v(-.843,.279,.46).normalize()
 const up=v(0,0,1).cross(axis).normalize()
 const across=axis.clone().cross(up)
 for(const side of [-1,1])crown.loft(side,ringSteps,band.length-1,(i,a)=>{
   const [s,r,pigment]=band[i]
   const c=tier===1&&(i===3||i===4)?(color(look.horn).g<.1?light:enamel):pigment
   return [v(1.543,4.51,.651).addScaledVector(axis,s)
     .addScaledVector(up,r*cos(a)).addScaledVector(across,r*sin(a)),tint(c,.81-.19*cos(a))]
 })
 // Sweep a tapered scale through the crest. Cross-sections can flatten to
 // a raised blade whilst the frame keeps the highlights on the same edge.
 function quill(side:number,rows:Section[],pigment:(u:number,a:number)=>C){
   const spine=curve(rows.map(([x,y,z])=>v(x,y,z)))
   const radii=curve(rows.map(([,,,r,w])=>v(r,w??r,0)))
   const n=small?8:14,m=(rows.length-1)*(small?2:4)
   const cross=v(0,0,1),rise=v(0,0,0)
   let radius:V,p:V
   crown.loft(side,n,m,(i,a)=>{
     const u=i/m
     if(!a){
       const tangent=spine.getTangent(u)
       rise.crossVectors(cross,tangent).normalize()
       cross.crossVectors(tangent,rise).normalize()
       p=spine.getPoint(u);radius=radii.getPoint(u)
     }
     return [p.clone().addScaledVector(rise,max(.001,radius.x)*cos(a))
       .addScaledVector(cross,max(.001,radius.y)*sin(a)),pigment(u,a)]
   },'end')
 }
 if(tier>=2){
   const tip=color(look.horn)
   const from=blend(flank,color(look.main),.47)
   const jewel=blend(color(look.accent),light,.26)
   const crest:Section[]=royal?
     [[2.335,4.397,0,.17,.26],[2.248,4.621,0,.256,.272],...crownShape[look.element].crest]:
     [[2.284,4.366,0,.192,.212],[2.139,4.611,0,.215,.205],[1.936,4.914,0,.185,.167],
      [1.634,5.087,0,.119,.088],[1.455,5.335,0,.002,.002]]
   quill(1,crest,(u,a)=>{
     const outside=cos(a)
     const core=royal?blend(gold,rim,u*.8):blend(from,jewel,u*1.3)
     return blend(core,royal?bronze:tip,royal?clamp(outside*.6+.04):u*u)
   })
 }
 if(royal){
   // Curving guards emerge above the eyebrows, clear of the eye socket.
   for(const side of [-1,1])quill(side,[
    [2.421,4.372,.058,.105,.155],[2.289,4.523,.312,.176,.147],
    [2.035,4.686,.521,.163,.132],...crownShape[look.element].guard
   ],(u,a)=>blend(blend(gold,rim,u),bronze,.58*max(0,cos(a))))
   // A single stone sits in a deep, bevelled seat at the front of the crest.
   const normal=v(.787,.617,0).normalize(),rise=v(-normal.y,normal.x,0)
   const key=color(look.element==='fire'?'#e52b24':look.element==='volt'?'#176bde':look.element==='dark'?'#10b3ee':'#9b69e0')
   const facet=[
     [1,.0,bronze],[1,.058,gold],[.93,.084,rim],[.76,.083,gold],[.71,.071,bronze],
     [.66,.081,tint(key,.39)],[.37,.147,key],[.006,.164,blend(key,light,.28)]
   ] as const
   crown.loft(1,8,facet.length-1,(i,a)=>{
     const [scale,h,c]=facet[i]
     const r=scale*(.88+.12*cos(4*a))
     const p=v(2.456,4.548,0).addScaledVector(normal,h+.115*max(0,cos(a))*scale+.017).addScaledVector(rise,.306*r*cos(a))
     p.z+=.249*r*sin(a)
     return [p,i<5?c:blend(c,rim,max(0,cos(a-.53))**6*.50)]
   },'end')
 }
 crown.finish('Horn bands and crest')
 if(tier>=3)for(const side of [-1,1]){
   const arm=root.getObjectByName(side>0?'Front R upper':'Front L upper')!
   const scale=batch(arm,[0,0,0],finish)
   // Shell in shoulder space. Only the outer scale wraps over the deltoid.
   // The pointed rim follows the muscle and returns under the skin.
   const lip=blend(gold,bronze,.27)
   const rows=[
     [.002,1,lip],[.14,1,gold],[.24,1,rim],[.29,1,lip],
     [.32,.978,enamel],[.52,.982,blend(enamel,flank,look.element==='volt'?.034:.16)],[.73,1,enamel],
     [.765,.99,ink],[.787,1.025,bronze],[.82,1.034,rim],
     [.91,1.04,gold],[.936,1.035,rim],[.978,.99,bronze],[1,.83,bronze]
   ] as const
   scale.loft(side,small?16:28,rows.length-1,(i,a)=>{
     const [u,d,col]=rows[i],c=cos(a),s=sin(a)
     const end=1.46+.692*pow(max(0,1-abs(c)),1.3)*max(0,s)-.82*max(0,-s)
     const t=u*end
     const x=.602*c*sin(t)*d
     const y=.561*cos(t)*d
     const z=.533*s*sin(t)*d
     return [v(x-.038-.061*max(0,-cos(t)),y+.033+x*.075,z+.044-.051*cos(t)),tint(col,.90+.15*cos(t)+.10*c)]
   },'start')
   if(royal){
     // The lower lamella follows the taper of the arm before the elbow.
     // Its upper seam tucks under the first scale. Sweep the tip back
     // by the same amount as the upper arm on this side of the stance.
     const seam=[
       [0,.72,enamel],[.18,.97,enamel],[.31,1,bronze],[.4,1.015,gold],
       [.7,1.02,gold],[.82,1.023,rim],[.91,1,bronze],[1,.79,enamel]
     ] as const
     scale.loft(side,small?20:32,seam.length-1,(i,a)=>{
       const [u,d,col]=seam[i],c=cos(a),s=sin(a)
       const tip=pow(max(0,1-abs(c)),1.26)*max(s,0)
       const y=.114+.062*c-(.279+.442*tip)*u
       const k=clamp((-y-.07)*2)
       const inset=clamp(1.26+min(0,s)*.58)
       const radial=d*inset
       const x=(.549-.074*k*k)*c*radial-(side>0?.276:.059)*k
       const z=(.497-.106*k*k)*s*radial+.027+.094*k
       return [v(x,y,z),tint(col,.75+.21*s+.13*c)]
     })
   }
   scale.finish('Shoulder scale '+(side>0?'R':'L'))
 }
 return followJoint
}
