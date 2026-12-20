// Sculpt the expression directly on the cranium. Eyes follow the cheek surface
// and the dark mouth seam follows the same spline as both lips.
import * as T from 'three'
type V=[number,number,number]
type K=[number,number,number,number,number?]
const {cos,sin,PI,abs,max,min,pow,sqrt}=Math
const C=(hex:string)=>new T.Color('#'+hex)
const clamp=(v:number,a=0,b=1)=>min(b,max(a,v))
const mix=(a:number,b:number,t:number)=>a+(b-a)*t
const vec=(p:V)=>new T.Vector3(...p)
type Point=[T.Vector3,T.Color]
const angles=[1,-1]
function spline(rows:number[][],x:number){
 let i=0
 while(i<rows.length-2&&x>rows[i+1][0])i++
 const a=rows[max(0,i-1)],b=rows[i],c=rows[i+1],d=rows[min(rows.length-1,i+2)]
 const h=c[0]-b[0],t=clamp((x-b[0])/h),k=1-t
 return b.map((q,j)=>q*k*k*(1+2*t)+c[j]*t*t*(3-2*t)+h*t*k*(k*(c[j]-a[j])/(c[0]-a[0])-t*(d[j]-q)/(d[0]-b[0])))
}
function surface(g:T.Group,name:string,origin:V,glow=false,shine=false){
 const p:number[]=[],c:number[]=[],index:number[]=[]
 const base=vec(origin)
 function sheet(n:number,m:number,at:(u:number,v:number)=>Point,sign=1,loop=false){
   const offset=p.length/3,cols=loop?n:n+1
   for(let j=0;j<=m;j++)for(let i=0;i<cols;i++){
     const [v,t]=at(i/n,j/m)
     p.push(...v.sub(base).toArray());c.push(...t.toArray())
     if(j<m&&i<n){
       const a=offset+j*cols+i,b=offset+j*cols+(i+1)%cols
       if(sign>0)index.push(a,b,a+cols,b,b+cols,a+cols)
       else index.push(a,a+cols,b,b,a+cols,b+cols)
     }
   }
 }
 function sweep(rows:K[],start:string,end:string,n=14,steps=16,sign=1,band=false){
   const path=new T.CatmullRomCurve3(rows.map(([x,y,z])=>new T.Vector3(x,y,z*sign)),false,'catmullrom',.45)
   const sizes=new T.CatmullRomCurve3(rows.map(([,,,r,b])=>new T.Vector3(r,b??r,0)),false,'catmullrom',.45)
   const z=new T.Vector3(0,0,1),y=new T.Vector3()
   let axis:T.Vector3,pos:T.Vector3,rad:T.Vector3
   sheet(n,steps,(u,v)=>{
     if(!u){
       axis=path.getTangent(v)
       pos=path.getPoint(v);rad=sizes.getPoint(v)
       y.crossVectors(z,axis).normalize()
       z.crossVectors(axis,y).normalize()
     }
     const r=band?1-.018*pow(max(0,cos((v+.03)*PI*9)),12):1
     const pt=pos.clone().addScaledVector(y,max(.0005,rad.x)*cos(u*PI*2)*r).addScaledVector(z,max(.0005,rad.y)*sin(u*PI*2)*r)
     const pigment=C(start).lerp(C(end),v).multiplyScalar(r<.99?.88:1)
     return [pt,pigment]
   },1,true)
 }
 function finish(){
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
   geo.setAttribute('color',new T.Float32BufferAttribute(c,3))
   geo.setIndex(index)
   geo.computeVertexNormals()
   const mat=glow?new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}):new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:shine?.26:.64})
   const mesh=new T.Mesh(geo,mat);mesh.name=name
   g.add(mesh)
   return mesh
 }
 return {sweep,sheet,finish}
}

// x, crown height, lip, half width
const upper=[
 [1.17,4.016,4.009,.003],[1.27,4.30,3.75,.30],[1.53,4.52,3.49,.562],
 [1.81,4.64,3.47,.680],[2.06,4.67,3.57,.729],[2.29,4.60,3.624,.706],
 [2.49,4.46,3.548,.638],[2.66,4.20,3.493,.540],[2.765,3.978,3.47,.481],
 [2.92,3.935,3.445,.457],[3.085,3.864,3.441,.363],[3.168,3.78,3.493,.237],[3.205,3.635,3.635,.00001]
]
const lower=[
 [1.55,3.667,3.648,.01],[1.73,3.91,3.45,.543],[1.96,3.88,3.364,.694],
 [2.16,3.836,3.336,.712],[2.4,3.674,3.281,.643],[2.74,3.504,3.208,.495],
 [2.96,3.416,3.206,.354],[3.06,3.401,3.233,.227],[3.113,3.328,3.328,.00001]
]
const signed=(a:number,b:number)=>Math.sign(a)*pow(abs(a),b)
function widthAt(x:number,y:number){
 const [,hi,lo,w]=spline(upper,x)
 const q=clamp(2*(y-lo)/(hi-lo)-1,-1,1)
 return w*pow(max(0,1-pow(abs(q),2.4)),1/2.4)
}
export function head(neck:T.Group,small=false){
 const node=new T.Group();node.name='Head';neck.add(node)
 const origin:V=[1.69,3.55,0],jawAt:V=[1.91,3.685,0]
 const skin=surface(node,'Crown and muzzle',origin)
 const jaw=new T.Group();jaw.name='Jaw';node.add(jaw)
 jaw.position.copy(vec(jawAt).sub(vec(origin)))
 const chin=surface(jaw,'Chin',jawAt)
 const lip=surface(node,'Mouth and teeth',origin)
 const face=surface(node,'Crests and horns',origin)
 const R=(n:number)=>small?Math.ceil(n*.61):n
 function loft(s:ReturnType<typeof surface>,rows:number[][],a:string,b:string,upperJaw:boolean){
   s.sheet(R(36),R(52),(u,v)=>{
     const x=mix(rows[0][0],rows.at(-1)![0],(1-cos(v*PI))*.5)
     const [,hi,lo,w]=spline(rows,x),phi=2*PI*u
     const y=mix(lo,hi,.5+signed(sin(phi),2/2.4)*.5),z=w*signed(cos(phi),2/2.4)
     const shade=C(a).lerp(C(b),.5+.5*sin(phi))
     if(upperJaw){
       const socket=Math.exp(-(((x-2.48)*4.5)**2+((y-4.066)*5.6)**2))
       shade.multiplyScalar(1-.44*socket)
     }
     return [new T.Vector3(x,y,z),shade]
   },-1,true)
 }
 loft(skin,upper,'c73323','ef4a2b',true)
 loft(chin,lower,'ffcf8c','ffe2a8',false)
 // The inside of the mouth narrows at both corners.
 const interior=[[1.92,3.75,3.73,.32],[2.15,3.785,3.625,.585],[2.44,3.711,3.49,.482],[2.76,3.641,3.385,.353],[2.945,3.61,3.322,.255],[3.067,3.566,3.39,.104],[3.095,3.489,3.489,.00001]]
 loft(lip,interior,'8c3027','300f1c',false)
 for(const s of angles){
   const stroke=(o:ReturnType<typeof surface>,rows:K[],a:string,b:string,n=12,m=14,band=false)=>o.sweep(rows,a,b,R(n),R(m),s,band)
   // Warm ivory swept horns and a small basal ridge.
   stroke(face,[[1.898,4.27,.36,.264],[1.76,4.42,.51,.248],[1.55,4.51,.648,.195],[1.28,4.575,.793,.142],[1.068,4.759,.875,.096],[.977,4.967,.862,.024],[.976,4.995,.857,0]],'e5944b','fff2b9',19,42,true)
   // Three windswept cheek scales. Their roots disappear into the head.
   stroke(face,[[1.948,4.243,.343,.167],[1.69,4.203,.485,.252,.203],[1.384,4.231,.634,.166,.148],[1.031,4.109,.819,.02,.019],[1.00,4.101,.83,0]],'b8202b','f24a27')
   stroke(face,[[2.062,4.077,.483,.171],[1.829,4.047,.61,.199,.15],[1.56,4.112,.731,.137,.10],[1.388,4.20,.844,0]],'bf2424','ff6732')
   stroke(face,[[1.9,3.964,.399,.197],[1.66,3.907,.518,.203,.17],[1.41,3.766,.617,.133,.102],[1.267,3.544,.739,0]],'ae1724','e54425')
   stroke(face,[[1.737,3.904,.363,.193],[1.556,3.703,.459,.172,.153],[1.506,3.477,.513,.081,.110],[1.54,3.30,.548,0]],'9e1c26','e94422')
   stroke(face,[[2.18,4.301,.08,.084],[1.901,4.516,.171,.172,.164],[1.639,4.716,.247,.092,.095],[1.36,4.789,.285,0]],'b62224','a7202d')
   // The tapered orange brows sit over the dark eyelid instead of protruding eyes.
   stroke(face,[[2.695,4.042,.376,.006],[2.616,4.149,.465,.086,.082],[2.454,4.29,.568,.101,.117],[2.202,4.401,.623,.092,.073],[2.002,4.383,.662,.012]],'f47219','ffb135',16,20)
   stroke(face,[[2.51,4.267,.548,.047],[2.32,4.412,.551,.082],[2.064,4.544,.569,.001]],'f67218','fc9320')
   stroke(lip,[[2.647,3.666,.412,.046],[2.65,3.585,.423,.048],[2.68,3.486,.423,.002]],'ffdb8c','fff7cd',10,7)
   // Nostrils inset into the snout.
   skin.sheet(R(22),R(5),(u,v)=>{
     const x=3.041+.062*v*cos(2*u*PI),y=3.746-.048*v*cos(2*u*PI)+.032*v*sin(2*u*PI)
     return [new T.Vector3(x,y,s*(widthAt(x,y)+.008)),C('481621').lerp(C('9d3022'),v*v)]
   },s,true)
 }
 face.sweep([[2.44,4.283,0,.02],[2.31,4.421,0,.152,.21],[2.08,4.603,0,.149,.177],[1.929,4.739,0,.092],[1.756,4.854,0,0]],'ca3026','b8232c',R(14),R(14))
 skin.finish();chin.finish();face.finish();lip.finish()
 const inner=surface(jaw,'Tongue',jawAt)
 loft(inner,[[1.855,3.71,3.69,.01],[2.22,3.788,3.51,.518],[2.53,3.624,3.459,.487],[2.737,3.538,3.386,.390],[2.98,3.422,3.35,.251],[3.033,3.372,3.368,.001]],'631d1b','b7332d',false)
 inner.finish()
 const eyes:T.Group[]=[]
 for(const s of angles){
   const eye=new T.Group();eye.name=s>0?'Left eyelid':'Right eyelid'
   const pivot:V=[2.45,4.08,.58*s]
   eye.position.copy(vec(pivot).sub(vec(origin)))
   node.add(eye);eyes.push(eye)
   const paint=surface(eye,'Amber iris '+s,pivot,true)
   // Separate curved bands for lids, sclera, iris, pupil and glints. Cut the
   // iris against the almond before tessellating so it stays crisp up close.
   const bounds=(x:number)=>{
     const u=clamp((x-2.156)/.541),arc=pow(max(.00001,sin(PI*u)),.658)
     const line=4.213-.218*u
     return [line-.218*arc,line+.132*arc]
   }
   const at=(x:number,y:number,layer:number)=>{
     const [low,high]=bounds(x)
     const v=clamp((y-low)/(high-low))
     const bulge=.046*pow(max(0,sin(PI*(x-2.156)/.541)),.64)*sin(PI*v)
     return new T.Vector3(x,y,s*(widthAt(x,y)+.009+bulge+layer*.0046))
   }
   for(const inset of [0,1]){
     paint.sheet(R(30),R(8),(u,v)=>{
       const x=2.156+.541*mix(.078*inset,1-.041*inset,u)
       const [low,high]=bounds(x)
       const y=mix(low,high,mix(.044*inset,1-.134*inset,v))
       return [at(x,y,inset),inset?C('fff8cd').lerp(C('efb878'),v**3):C('3e1014')]
     },s)
   }
   function lens(cx:number,cy:number,rx:number,ry:number,layer:number,a:string,b:string){
     paint.sheet(R(layer>=5?13:25),R(layer>=5?4:10),(u,v)=>{
       const theta=(u-.5)*PI,x=cx+rx*sin(theta)
       const [l,h]=bounds(x),low=mix(l,h,.056),high=mix(l,h,.856)
       const r=ry*max(.001,cos(theta)),y=mix(clamp(cy-r,low,high),clamp(cy+r,low,high),v)
       return [at(x,y,layer),C(a).lerp(C(b),clamp(.5+.5*(y-cy)/ry))]
     },s)
   }
   lens(2.494,4.039,.16,.196,2,'7c2c0a','4d1607')
   lens(2.494,4.039,.144,.177,3,'ffc434','a33a07')
   lens(2.505,4.065,.087,.129,4,'461304','210d0a')
   lens(2.483,4.109,.024,.029,5,'fffbe3','ffffff')
   lens(2.557,3.976,.012,.013,5,'ffdd76','ffea98')
   paint.finish()
 }
 // Taper the bridge as it transitions into the muzzle.
 node.traverse(o=>{
   if(!(o instanceof T.Mesh))return
   const attr=o.geometry.attributes.position
   for(let i=0;i<attr.count;i++){
     const x=attr.getX(i),world=x+(o.parent===jaw?jawAt[0]:o.parent===node?origin[0]:2.45)
     attr.setX(i,x-.145*clamp((world-2.699)/.51))
   }
   o.geometry.computeVertexNormals()
 })
 const mouth=new T.Object3D()
 mouth.name='Breath socket'
 mouth.position.set(3.022-origin[0],3.403-origin[1],0)
 node.add(mouth)
 function pose(mode:string,t:number,p:number){
   const a=PI*2*p
   const breath=sin(a),flight=mode==='flight',walk=mode==='walk',strike=mode==='strike'
   const windup=strike?sin(PI*clamp(p/.46))**2:0
   const cast=strike?sin(PI*clamp((p-.24)/.73))**2:0
   node.rotation.set(0,-.206+.175*cast+(walk?.041*sin(a):flight?.017*sin(a):.028*breath),.027*breath+(walk?.051*sin(2*a):0)+(flight?.069*cos(a):0)+.18*windup-.07*cast,'YXZ')
   jaw.rotation.z=-.006*(1-cos(a))-.278*cast-.023*windup
   mouth.position.y=3.403-origin[1]-.095*cast
   const blink=mode==='idle'?pow(max(0,cos(a-4.72)),130):0
   for(const eye of eyes)eye.scale.y=1-.99*blink
 }
 return {pose,mouth}
}
