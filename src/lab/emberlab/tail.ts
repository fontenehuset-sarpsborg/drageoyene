import * as T from 'three'

const {sin,cos,PI,max,min,acos}=Math
const unit=(x:number)=>min(1,max(0,x))
const color=(hex:number)=>new T.Color(hex)


// Cubic, interpolating each cross section exactly, including the bends.
function curve(rows:number[][],s:number){
 const i=min(rows.length-2,Math.floor(s)),t=s-i
 return rows[i].map((b,j)=>{
   const a=rows[max(0,i-1)][j],c=rows[i+1][j],d=rows[min(rows.length-1,i+2)][j]
   return b+t*.5*((c-a)+t*((2*a-5*b+4*c-d)+t*(3*(b-c)+d-a)))
 })
}

function loft(name:string,rows:number,cols:number,material:T.Material,
  vertex:(v:number,j:number)=>[T.Vector3,T.Color]){
 const g=new T.BufferGeometry(),pos:number[]=[],rgb:number[]=[],index:number[]=[]
 for(let i=0;i<=rows;i++){
   for(let j=0;j<cols;j++){
     const [p,c]=vertex(i/rows,j)
     pos.push(p.x,p.y,p.z)
     rgb.push(c.r,c.g,c.b)
     if(i){
       const a=(i-1)*cols+j,b=(i-1)*cols+(j+1)%cols
       index.push(a,b,a+cols,b,b+cols,a+cols)
     }
   }
 }
 // Cap to the centroid. A fan from an edge creates slivers at the tapered tip.
 for(const start of [0,rows*cols]){
   const centre=pos.length/3
   const xyz=new T.Vector3(),tone=new T.Vector3()
   for(let j=0;j<cols;j++){
     xyz.add(new T.Vector3().fromArray(pos,(start+j)*3))
     tone.add(new T.Vector3().fromArray(rgb,(start+j)*3))
     const a=start+j,b=start+(j+1)%cols
     if(start)index.push(centre,a,b)
     else index.push(centre,b,a)
   }
   pos.push(...xyz.divideScalar(cols).toArray())
   rgb.push(...tone.divideScalar(cols).toArray())
 }
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 g.setIndex(index)
 g.computeVertexNormals()
 const mesh=new T.Mesh(g,material)
 mesh.name=name
 return mesh
}

const spine=[
 // X Y Z, section radii, half-angle of the cream ventral stripe
 [-.68,1.84,0,.69,.78,1.27],[-.99,1.80,0,.74,.838,1.25],[-1.25,1.698,0,.682,.754,1.205],
 [-1.73,1.40,0,.465,.566,1.152],[-2.13,1.304,.062,.397,.448,1.108],[-2.49,1.369,.152,.394,.413,1.02],
 [-2.79,1.592,.193,.354,.359,.962],[-2.973,1.938,.209,.302,.312,.86],
 [-3.029,2.253,.216,.231,.251,.648],[-2.99,2.459,.23,.184,.199,.455],
 [-2.886,2.635,.26,.145,.156,.268],[-2.689,2.819,.303,.115,.121,.102],
 [-2.467,2.953,.392,.072,.078,.042],[-2.347,3.135,.489,.005,.005,.042]
]

// Horizontal flame sections in hundredths of a unit. Each contains the shell,
// the amber fold and the hottest ribbon. Both faces share one continuous skin.
const wick=[
 // height, outer edges, amber edges, core edges, depth radius and offset
 [2,-12,-11,-11.9,-11.3,-11.7,-11.4,.5,-3],
 [10,-12,15,-3,11,0,5,10,-2],
 [19,-14,36,-6,24,3,14,18,-3],
 [31,-20,49,1,29,8,22,26,-1],
 [44,-45,45,-13,25,-1,23,32,-4],
 [59,-53,42,-29,17,-8,16,39,-8],
 [69,-54,62,-33,26,-13,17,43,-9],
 [83,-50,81,-32,59,-12,30,47,-9],
 [99,-37,93,-26,72,-3,60,47,-5],
 [111,-21,95,-16,73,24,62,43,1],
 [120,12,93,17,69,37,55,39,6],
 [128,26,90,29,62,44,53,35,9],
 [141,21,83,29,51,43,46,30,11],
 [153,5,71,15,35,29,31,25,12],
 [164,-2,53,5,18,11,13,20,13],
 [175,-1,26,3,8,5,6,12,12],
 [187,7,15,9,12,10,11,5,9],
 [197,20,21,20.2,20.7,20.4,20.5,.5,6]
]

export function tail(root:T.Group,small=false){
 const skin=new T.MeshStandardMaterial({vertexColors:true,roughness:.63,side:T.DoubleSide})
 const light=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,toneMapped:false})
 const pivot=new T.Group()
 pivot.name='Tail swivel'
 pivot.position.set(-1.21,1.68,0);root.add(pivot)
 const n=small?16:26,under=small?5:8
 const path=new T.CatmullRomCurve3(spine.map(a=>new T.Vector3(a[0],a[1],a[2])),false,'catmullrom',.5)
 const arc=loft('Tapered tail',small?24:44,n,skin,(v,j)=>{
   const t=path.getTangent(v),p=path.getPoint(v).sub(pivot.position)
   const y=new T.Vector3(-t.y*unit((v-.228)/.133),t.x,0).normalize()
   const z=t.clone().cross(y).normalize()
   const [,,,r,s,f]=curve(spine,v*(spine.length-1))
   const edge=max(.04,f),transition=small?.063:.029
   const belly=j<=under
   const a=belly?-edge+2*edge*j/under:
      edge+transition+(2*PI-2*(edge+transition))*(j-under-1)/(n-under-2)
   p.addScaledVector(y,cos(a)*r).addScaledVector(z,sin(a)*s)
   const c=belly?color(0xffce87).lerp(color(0xf29752),unit(v*.9)):
     color(0xdc4030).lerp(color(0xb02331),unit((v-.38)*2.8))
   if(!belly){
     c.lerp(color(0xfc502a),unit((v-.775)*5))
     c.multiplyScalar(1-.16*max(0,-cos(a))*unit(1-v*2))
   }
   if(belly&&v>.72)c.lerp(color(0xbd2628),unit((v-.72)*8))
   return [p,c]
 })
 pivot.add(arc)

 const base=new T.Group()
 base.name='Wick'
 base.position.set(-2.488,2.806,.272).sub(pivot.position)
 pivot.add(base)
 const flame=new T.Group()
 flame.name='Living ember'
 base.add(flame)
 const fire=new T.Object3D()
 fire.name='Ember centre';fire.position.y=.897;flame.add(fire)

 const half=small?15:26
 const parts=small?[0,3,4,6,7,8,9,10,11,12,15]:[0,5,6,9,10,13,16,17,20,21,26]
 const palette=[0xff8224,0xff5b10,0xffa31e,0xffd243,0xfff683,0xffffaa,
   0xffee64,0xffc937,0xffb625,0xff8b14,0xff5c16].map(color)
 const shell=loft('Flame',small?25:45,half*2,light,(v,j)=>{
   const [h,l,r,a,b,c,d,depth,offset]=curve(wick,v*(wick.length-1))
   const w=max(.3,r-l),theta=(x:number)=>acos(1-2*unit((x-l)/w))
   const side=j<=half?1:-1,k=j<=half?j:2*half-j
   const mid1=max(.18,min(PI-.7,theta(a))),mid2=min(PI-.18,max(mid1+.48,theta(b)))
   const inner1=min(mid2-.21,max(mid1+.104,theta(c))),inner2=max(inner1+.11,min(mid2-.10,theta(d)))
   const u=[0,mid1-.045,mid1,inner1-.04,inner1,(inner1+inner2)/2,inner2,inner2+.04,mid2,mid2+.04,PI]
   const m=parts.findIndex((p,q)=>q>0&&p>=k),mix=(k-parts[m-1])/(parts[m]-parts[m-1])
   const angle=u[m-1]+mix*(u[m]-u[m-1])
   const col=palette[m-1].clone().lerp(palette[m],mix)
   const glimmer=unit(1-min(angle,PI-angle)/.44)**2
   col.lerp(color(0xffc137),glimmer*unit((161-h)/50)*.66)
   col.lerp(color(0xf84814),unit((h-114)/50))
   col.lerp(color(0xffb02c),.41*unit((h-133)/30)*glimmer)
   const point=new T.Vector3((l+w*(1-cos(angle))*.5)/100,h/100,
     (offset+side*sin(angle)*max(.2,depth))/100)
   return [point,col]
 })
 flame.add(shell)
 // Two short tongues curl out of the skin. Their broad roots are buried
 // in the main flame so they can sway at different rates.
 function wisp(name:string,rows:number[][],x:number,y:number){
   const group=new T.Group()
   group.position.set(x,y,0);flame.add(group)
   const sides=small?9:14
   const path=new T.CatmullRomCurve3(rows.map(a=>new T.Vector3(a[0],a[1],a[2])),false,'catmullrom',.5)
   const plume=loft(name,small?10:16,sides,light,(v,j)=>{
     const t=path.getTangent(v),p=path.getPoint(v).multiplyScalar(.01).sub(group.position)
     const lateral=new T.Vector3(-t.y,t.x,0).normalize()
     const deep=t.clone().cross(lateral).normalize()
     const a=2*PI*j/sides,r=curve(rows,v*(rows.length-1))[3]/100
     p.addScaledVector(lateral,cos(a)*r).addScaledVector(deep,sin(a)*r*.84)
     const c=color(0xff6914).lerp(color(0xff9113),.5-.45*cos(a))
     return [p,c]
   })
   group.add(plume);return group
 }
 const left=wisp('Split flame',[[-11,84,-7,20],[-10,105,-8,17],[-19,116,-9,10],[-33,119,-10,6],[-42,114,-10,3],[-45,106,-10,.2]],-.05,.88)
 const right=wisp('Ember curl',[[17,32,2,16],[37,28,4,13],[48,35,5,7],[52,40,5,3],[50,48,4,.2]],.2,.32)

 function pose(mode:string,_t:number,p:number){
   const q=p*2*PI
   const walk=mode==='walk',air=mode==='flight',strike=mode==='strike'
   const rush=strike?sin(p*PI)**2:0
   const sway=(walk?.195:air?.118:.102)*sin(q)
   pivot.rotation.set(.056*sin(q),sway,-.05*sin(q)+(air?.112:0)+.094*rush)
   base.rotation.set(-.074*sin(q),.598+.147*sin(q*2),-.081*sin(q*2)+.06*rush)
   const flare=.058*sin(q*3)+.021*sin(q*5)
   flame.scale.set(1-flare*.65+rush*.12,1+flare+rush*.14,1+flare*.4)
   left.rotation.z=.126*sin(q*3)
   right.rotation.z=.111*sin(q*2)
 }
 pose('idle',0,0)
 return {pose,fire}
}
