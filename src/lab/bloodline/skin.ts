import * as T from 'three'
import type {Look} from './spec'
const {min,max,sin,abs,PI}=Math
const sat=(x:number)=>max(0,min(1,x))
const color=(hex:string)=>new T.Color(hex)
type Vertex={p:T.Vector3,n:T.Vector3,c:T.Color,d:number}
// Interpolate the outward-facing haunch only. Its broad muscle uses very
// few vertices in the base mesh, too few for the curve of a young moon.
function refine(mesh:T.Mesh,side:number,levels:number){
 const geo=mesh.geometry
 for(let level=0;level<levels;level++){
   const {position,normal,color}=geo.attributes
   const xyz=Array.from(position.array),nn=Array.from(normal.array),rgb=Array.from(color.array)
   const idx=geo.index!.array,face:number[]=[],shared=new Map<number,number>()
   function middle(a:number,b:number){
     const key=min(a,b)*position.count+max(a,b)
     if(shared.has(key))return shared.get(key)!
     const id=xyz.length/3
     const n=new T.Vector3()
     for(let k=0;k<3;k++){
       xyz.push((xyz[a*3+k]+xyz[b*3+k])*.5)
       n.setComponent(k,(nn[a*3+k]+nn[b*3+k])*.5)
       rgb.push((rgb[a*3+k]+rgb[b*3+k])*.5)
     }
     nn.push(...n.normalize().toArray())
     shared.set(key,id);return id
   }
   for(let i=0;i<idx.length;i+=3){
     const a=idx[i],b=idx[i+1],c=idx[i+2]
     if([a,b,c].some(n=>side*xyz[3*n+2]>.21&&abs(xyz[3*n]+.186)<.52&&abs(xyz[3*n+1]+.198)<.44)){
       const d=middle(a,b),e=middle(b,c),f=middle(c,a)
       face.push(a,d,f,d,b,e,f,e,c,d,e,f)
     }else face.push(a,b,c)
   }
   geo.setIndex(face)
   for(const [key,buf] of [['position',xyz],['normal',nn],['color',rgb]] as const)
     geo.setAttribute(key,new T.Float32BufferAttribute(buf,3))
 }
}


// Cut a narrow new color seam through the painted surface. Duplicate only
// intersected edges so hard bands survive both the low-poly rig and GLB.
function dye(mesh:T.Mesh,distance:(i:number,p:T.Vector3)=>number,paint:T.Color){
 const geo=mesh.geometry,attrs=geo.attributes,idx=geo.index!.array
 const xyz:number[]=[],nn:number[]=[],rgb:number[]=[],tri:number[]=[]
 const nodes:Vertex[]=[]
 const append=({p,n,c}:Vertex,inside:boolean)=>{
   xyz.push(...p.toArray());nn.push(...n.toArray());rgb.push(...(inside?paint:c).toArray())
   return rgb.length/3-1
 }
 for(let i=0;i<attrs.position.count;i++){
   const p=new T.Vector3().fromBufferAttribute(attrs.position,i)
   const v={p,n:new T.Vector3().fromBufferAttribute(attrs.normal,i),c:new T.Color().fromBufferAttribute(attrs.color,i),d:distance(i,p)}
   nodes.push(v);append(v,v.d>=0)
 }
 const edge=new Map<number,[number,number]>()
 function split(i:number,j:number){
   const key=min(i,j)*nodes.length+max(i,j)
   if(!edge.has(key)){
     const a=nodes[i],b=nodes[j],t=a.d/(a.d-b.d)
     const v={p:a.p.clone().lerp(b.p,t),n:a.n.clone().lerp(b.n,t).normalize(),c:a.c.clone().lerp(b.c,t),d:0}
     edge.set(key,[append(v,false),append(v,true)])
   }
   return edge.get(key)!
 }
 for(let i=0;i<idx.length;i+=3){
   const faces:number[][]=[[],[]]
   for(let j=0;j<3;j++){
     const a=idx[i+j],b=idx[i+(j+1)%3],side=+(nodes[a].d>=0)
     faces[side].push(a)
     if(side!==+(nodes[b].d>=0)){
       const x=split(a,b)
       faces[0].push(x[0]);faces[1].push(x[1])
     }
   }
   for(const f of faces)for(let k=2;k<f.length;k++)tri.push(f[0],f[k-1],f[k])
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geo.setAttribute('normal',new T.Float32BufferAttribute(nn,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geo.setIndex(tri)
}

// Biological surface first. Mouth, fangs and eye glints retain their own
// materials. The same mapping applies to adult, mobile and export meshes.
export function paintBody(model:any,s:Look,small:boolean){
 const {root}=model
 const main=color(s.main),lo=color(s.shadow),hi=color(s.light)
 const ivory=color(s.belly),horn=color(s.horn),brow=color(s.accent),glow=color(s.glow),ink=color(s.ink)
 const yellow=s.id==='voltclaw',electric=s.secondary==='volt'||yellow
 const dark=s.element==='dark',smoke=s.element==='smoke'
 const natural=new T.Color()
 const coat=(r:number)=>r<.72?lo.clone().lerp(main,sat((r-.36)/.36)):main.clone().lerp(hi,sat((r-.72)/.29))
 const marking=yellow?ink:s.id==='duskfire'?color('#ff7345'):dark?color('#60d2ff'):electric?brow:lo
 if(s.id!=='ember')root.traverse((mesh:T.Object3D)=>{
   if(!(mesh instanceof T.Mesh))return
   const name=mesh.name,geo=mesh.geometry,attr=geo.attributes.color
   if(/wing|flame|mouth|tongue|wisp|ember curl/i.test(name))return
   const crests=name==='Crests and horns',eyes=name.startsWith('Amber iris')
   const paw=name.endsWith('paw'),tail=name==='Tapered tail'
   for(let i=0;i<attr.count;i++){
     natural.fromBufferAttribute(attr,i)
     const {r,g,b}=natural
     let fresh:T.Color
     if(eyes){
       if(r>.96&&b>.43)continue
       if(r>.75&&g>.35&&b>.13)fresh=color('#eaf7ff')
       else if(g<.04&&r<.20)fresh=color('#0d1025')
       else if(r<.27)fresh=ink
       else fresh=(yellow?color('#eb6107'):brow).clone().lerp(yellow?color('#ffe781'):glow,sat(g*1.5))
     }else if(name==='Chin')fresh=ivory.clone().lerp(color('#fff3e1'),.14)
     else if(crests&&b>.057){
       fresh=horn.clone().lerp(yellow?ink:lo,.65*sat(1.16-g*1.35))
     }else if(crests&&g>.145){
       fresh=(yellow?ink:brow).clone().lerp(yellow?lo:glow,sat(g*1.8-.25)*.37)
     }else if(name==='Crown and muzzle'&&r<.32)fresh=ink
     else if(paw&&g>.21)fresh=(yellow?ink:horn).clone().multiplyScalar(.72+.36*g)
     else if(!crests&&(g>.205||tail&&i%(small?16:26)<=(small?5:8))){
       fresh=ivory.clone().multiplyScalar(.52+.76*min(1,g/.68))
       if(tail&&g<.24)fresh.lerp(lo,sat(1-g*3.2))
     }else{
       fresh=coat(r)
       if(crests)fresh.lerp(ink,.11)
       if(tail)fresh.lerp(lo,.42*sat((i/attr.count-.52)*2.6))
       if(name.endsWith('shank')||paw){
         const f=paw?1:sat(.6-geo.attributes.position.getY(i)*1.3)
         if(yellow)fresh.lerp(ink,f*f)
         else if(dark||smoke)fresh.lerp(lo,.56*f)
       }
     }
     attr.setXYZ(i,fresh.r,fresh.g,fresh.b)
   }
   if(tail){
     const cols=small?16:26,under=small?5:8,rows=small?24:44
     dye(mesh,(i,p)=>{
       const row=Math.floor(i/cols)/rows,j=i%cols
       const a=abs(2*(j-under-1)/(cols-under-2)-1)
       if(j<=under||row>.825||row<.218)return -.06
       const u=row-.081*a*a
       if(electric)return max(...[.262,.421,.581,.731].map((x,k)=>.059-.008*k-.031*a-abs(u-x)))
       if(dark||s.id==='duskfire')return max(...[.383,.558].map(x=>.024-.023*a-abs(u-x)))
       return .055-.033*a-abs(row-.625+.069*sin(a*PI*1.6))
     },marking)
   }
   if(name==='Breast and neck'&&(electric||dark||s.id==='duskfire')){
     dye(mesh,(_,p)=>{
       const x=p.x,y=p.y+1.94,z=abs(p.z)
       const bars=max(...[-.98,-.42,.12,.64].map(k=>.17-abs(x-k-.31*z)-.13*z))
       if(y<1.5)return -.2
       const back=min(bars,y-1.88,1.06-x)
       const neck=min(1.73-x, .147-abs(y-3.29+.42*(x-1.10)), .162-.20*(x-1.1))
       return max(back,neck)
     },marking)
   }
 })
 if(s.tier>=1){
   const stem=root.getObjectByName('Tapered tail')
   dye(stem,(_,p)=>min(-p.x-1.04,.117-abs(p.y-.303+.32*(p.x+1.75))),glow)
 }
 // Marks follow the moving haunch, separate from permanent species stripes.
 // A pure common Embertail must remain identical to the approved 3D sculpt.
 if(s.id==='ember'&&s.tier===0&&s.mark==='fire')return
 const stamp={fire:'#ffae46',dark:'#67ddff',volt:'#ffe13b',smoke:'#ded3ed'}[s.mark]
 const tint=(yellow||s.id==='sunburst')&&s.mark==='volt'?ink:color(stamp).lerp(s.tier>=2?glow:main,s.tier>=2?.18:.14)
 root.traverse((m:T.Object3D)=>{
   if(!(m instanceof T.Mesh)||!m.name.includes('Hind')||!m.name.endsWith('upper'))return
   const side=m.name.includes(' R ')?1:-1
   refine(m,side,2)
   dye(m,(_,p)=>{
     const x=p.x+.186,y=p.y+.198
     const u=x-.46*y
     const outer=p.z*side-.198
     const stripe=(dx:number,w:number,h:number)=>min(w-abs(u-dx)-.21*abs(y),h-abs(y))
     let f=stripe(0,.144,.34)
     if(s.mark==='fire')f=max(stripe(-.04,.136,.32),stripe(.21,.081,.19))
     if(s.mark==='dark')f=min(.297-Math.hypot(x,y),Math.hypot(x-.136,y-.115)-.236)
     if(s.mark==='smoke')f=min(.315-abs(x),.119-abs(y+.105*sin(9*x)))
     if(s.mark==='volt')f=max(stripe(-.165,.122,.36),stripe(.19,.104,.28))
     return min(f,outer)
   },tint)
 })
}
