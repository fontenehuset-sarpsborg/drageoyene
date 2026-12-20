// Sungrain Mill and Pearl Observatory. The architecture, props and rotors
// are solid geometry. Two vertex-painted batches per building let the
// sails and orbit rotate independently of the island camera.
import * as T from 'three'

const { PI, sin, cos } = Math
const tau = PI * 2
type Point = T.Vector3
type Ring = [height:number, radius:number, color:number]
const v = (x:number,y:number,z:number)=>new T.Vector3(x,y,z)
const up=v(0,1,0), right=v(1,0,0)
const bark=0x542036, chestnut=0x993f25, honey=0xdc782c, straw=0xffcc50
const ivory=0xfff5be, cream=0xffdc93, plum=0x472445, wine=0x961d2b
const brass=0xad5518, gold=0xffb722, gleam=0xffed87
const night=0x141d4c, cobalt=0x24499c, teal=0x009399, lagoon=0x0bd8c7
const sky=0x81ffef, ice=0xf4ffff, mint=0x6cc969, jade=0x107159

// A single flat-shaded batch keeps both vertex work and draw calls predictable.
class Paint {
 xyz:number[]=[]
 rgb:number[]=[]
 colors=new Map<number,T.Color>()
 push(p:Point,tone:number){
   let c=this.colors.get(tone)
   if(!c){ c=new T.Color(tone);this.colors.set(tone,c) }
   this.xyz.push(p.x,p.y,p.z)
   this.rgb.push(c.r,c.g,c.b)
 }
 strip(a:Point,b:Point,c:Point,d:Point,lo:number,hi=lo){
   if(!a.equals(b)){ this.push(a,lo);this.push(b,lo);this.push(c,hi) }
   if(!c.equals(d)){ this.push(a,lo);this.push(c,hi);this.push(d,hi) }
 }
 // Each profile runs from the base to the tip. The center line also lets us
 // turn stock profiles into curved sails' spars, tapered beams and gems.
 sweep(origin:Point,axis:Point,rings:Ring[],n=10,offset=PI/n,depth=1){
   const y=axis.clone().normalize(),u=v(0,0,0).crossVectors(Math.abs(y.y)>.98?right:up,y).normalize()
   const w=v(0,0,0).crossVectors(y,u)
   const row=(a:number)=>rings.map(([h,r])=>origin.clone().addScaledVector(y,h).addScaledVector(u,cos(a)*r*depth).addScaledVector(w,sin(a)*r))
   let side=row(offset)
   for(let i=1;i<=n;i++){
     const next=row(i*tau/n+offset)
     for(let j=1;j<rings.length;j++)this.strip(side[j-1],next[j-1],next[j],side[j],rings[j-1][2],rings[j][2])
     side=next
   }
 }
 tower(x:number,z:number,rings:Ring[],n=12,depth=1){this.sweep(v(x,0,z),up,rings,n,PI/n,depth)}
 rod(a:Point,b:Point,r:number,c:number,n=6,r2=r,c2=c){
   const h=a.distanceTo(b)
   this.sweep(a,b.clone().sub(a),[[0,0,c],[0,r,c],[h,r2,c2],[h,0,c2]],n)
 }
 band(y:number,r:number,h:number,c:number,top=c,n=12){
   this.tower(0,0,[[y,r*.8,plum],[y+h*.26,r, c],[y+h*.79,r,top],[y+h,r*.79,top]],n)
 }
 bead(p:Point,r:number,c:number,h=r,n=7){
   this.tower(p.x,p.z,[[p.y-h,0,c],[p.y-h*.48,r*.82,c],[p.y+.13*h,r,c],[p.y+.7*h,r*.7,c],[p.y+h,0,c]],n)
 }
 mesh(name:string){
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(this.xyz,3))
   g.setAttribute('color',new T.Float32BufferAttribute(this.rgb,3))
   g.computeVertexNormals()
   const mesh=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.72,metalness:.04}))
   mesh.name=name
   mesh.castShadow=mesh.receiveShadow=true
   return mesh
 }
}

function terrace(p:Paint,mill:boolean,tier:number){
 const dark=mill?0x783737:0x343166, base=mill?0xe7a062:0x6879bd, top=mill?0xffcb82:0xb7e8f1
 p.tower(0,0,[[-.06,1.43,plum],[.035,1.59,dark],[.14,1.64,base],[.205,1.56,top],[.205,0,base]],20)
 for(let i=0;i<20;i++){
   const angle=tau*i/20
   if(i===0||i===19||i===1)continue
   const x=sin(angle)*1.54,z=cos(angle)*1.54,h=.18+.038*cos(6*angle)
   p.tower(x,z,[[.01,.18,dark],[h-.06,.229,base],[h,.206,i%2?base:top],[h,.0,top]],6)
 }
 for(let i=0;i<3;i++){
    const y=.14+i*.105,z=1.64-.227*i,r=.655-.042*i
    p.tower(0,z,[[0,r,dark],[y-.04,r,base],[y,r*.939,top],[y,0,top]],8,.4)
 }
 p.tower(0,0,[[.16,1.11,plum],[.32,1.06,dark],[.39,1.03,base],[.39,0,top]],12)
 for(const s of [-1,1]){
   for(let j=0;j<8;j++){
     const angle=.53+.29*j
     const x=sin(angle)*1.32*s,z=cos(angle)*1.32
     for(let l=0;l<4;l++){
       const a=l*1.99+j
       p.rod(v(x,.16,z),v(x+cos(a)*.19,.37+.19*Math.abs(cos(l*19+j*7)),z+sin(a)*.22),
         .093,jade,5,0,l%2?mint:0xc2e432)
     }
     if(mill){
       if(j>4 && tier===1)continue
       if(j%3){
         for(let l=-1;l<2;l++){
           const a=v(x,.26,z),b=v(x+l*.12,.60+.10*cos(l*1.58+j*7),z+l*.08)
           p.rod(a,b,.032,honey,4,.025,straw)
           p.sweep(b,b.clone().sub(a),[[-.12,0,honey],[-.09,.062,honey],[.018,.077,straw],[.145,0,gleam]],5)
         }
       }else{
         const y=.369
         p.bead(v(x,y,z),.2,0xf05d0b,.172)
         p.rod(v(x,y+.14,z),v(x-.037,y+.24,z),.039,jade,5,.025)
       }
     }else{
       p.bead(v(x,.4,z),.099,j%2?0xff7eb1:0xdb65e8)
     }
   }
 }
}

// A deep arched door recessed into contrasting stone or timber trim.
function entry(p:Paint,mill:boolean,tier:number){
 const z=1.015, floor=.36, spring=.76, r=.323
 const arch=(a:number,r:number,d:number)=>v(r*cos(a),spring+r*sin(a),z+d)
 const edge=mill ? bark : night
 const trim=mill&&tier<3 ? honey : gold
 for(let i=0;i<12;i++){
   const a=i*PI/12,b=(i+1)*PI/12
   p.strip(v(0,spring,z),arch(a,r,0),arch(b,r,0),v(0,spring,z),mill?teal:0xc37efe,mill?night:0x31105b)
   p.strip(arch(a,r,.047),arch(a,.443,.047),arch(b,.443,.047),arch(b,r,.047),edge,edge)
   p.strip(arch(a,.365,.054),arch(a,.409,.054),arch(b,.409,.054),arch(b,.365,.054),trim,trim)
   p.strip(arch(a,.443,.047),arch(a,.443,-.41),arch(b,.443,-.41),arch(b,.443,.047),edge)
 }
 for(let j=0;j<6;j++){
   const x=-r+j*r/3
   p.strip(v(x,floor,z),v(x+r/3,floor,z),v(x+r/3,spring,z),v(x,spring,z),mill?0x083f56:0x5122a9,mill?(j%2?lagoon:0x28abb1):0x261450)
 }
 p.rod(v(0,floor,z),v(0,spring+.33,z),.019,night,5)
 for(const s of [-1,1]){
   p.strip(v(.443*s,.342,z+.04),v(.443*s,.342,z-.285),v(.443*s,spring,z-.285),v(.443*s,spring,z+.04),edge)
   p.rod(v(s*.388,.32,z-.008),v(s*.388,spring+.012,z-.008),.091,edge)
   p.rod(v(s*.385,.35,z+.062),v(s*.385,spring+.012,z+.062),.025,trim)
   if(mill)p.bead(v(s*.08,.61,z+.03),.047,gold)
   else {
     p.rod(v(s*.196,.485,z+.033),v(s*.288,.617,z+.033),.023,gold)
     p.rod(v(s*.286,.618,z+.033),v(s*.286,.80,z+.033),.023,gold)
   }
 }
 p.bead(v(0,spring+.378,z+.075),.097,gold,.134,5)
 if(!mill){
   const tip=(a:number,r:number)=>v(sin(a)*r,.732+cos(a)*r*1.34,z+.041)
   for(let i=0;i<8;i++){
     const a=i*PI/4,b=a+PI/4
     p.strip(tip(b,i%2?.216:.07),tip(a,i%2?.07:.216),v(0,.732,z+.091),v(0,.732,z+.091),gold,ivory)
   }
   p.bead(v(0,.732,z+.077),.061,ice)
 }
}

function millBody(p:Paint,rotor:Paint,tier:number){
 const eave=1.91+.14*tier
 p.tower(0,0,[[.32,.987,chestnut],[.43,.968,0xed924b],[.87,.92,ivory],[eave-.33,.794,cream],[eave,.785,0x98402a]],10)
 for(let i=0;i<10;i++){
   const a=(i+.5)*tau/10
   const at=(angle:number,h:number,r:number)=>v(r*sin(angle),h,r*cos(angle))
   const A=at(a,.365,.978), B=at(a,eave,.805)
   p.rod(A,B,.086,bark,5,.088,chestnut)
   const b=a+PI/10
   if(i!==9){
     const w=(x:number,y:number,z:number)=>v(x*cos(b)+z*sin(b),y,z*cos(b)-x*sin(b))
     p.strip(w(-.16,.81,.891),w(.16,.81,.891),w(.16,1.34,.891),w(-.16,1.34,.891),0xfebb30,ivory)
     for(const d of [-.18,0,.18])p.rod(w(d,.77,.89),w(d,1.34,.89),d?.047:.02,chestnut,4)
     for(const h of [.78,1.34])p.rod(w(-.206,h,.89),w(.206,h,.89),.051,bark,4)
   }
   if(tier>1)for(const s of [-1,1])p.rod(at(b,1.525,.84),at(b+s*PI/10,eave-.08,.833),.046,chestnut,5)
 }
 p.band(.384,1.013,.124,chestnut,honey,10)
 p.band(1.388,.963,.178,bark,honey,10)
 p.band(eave-.152,1.07,.19,bark,chestnut,10)
 // Tile courses overlap, and each curved tip casts a dark painted lip.
 const roof=(cx:number,cz:number,y:number,k:number,rows:number)=>{
   const colors=[0xe83c20,0xf85a1e,0xce2624,0xfa6424,0xe63815]
   p.tower(cx,cz,[[y-.12*k,.68*k,bark],[y-.025*k,1.147*k,wine],[y+.68*k,.621*k,wine],[y+1.115*k,0,chestnut]],14)
   const rad=(f:number)=>1.19-.59*f-.52*f*f
   for(let j=0;j<rows;j++){
     const n=18-j*2
     for(let i=0;i<n;i++){
       const offset=i+j*.5
       const corners=(u:number)=>{
         const a=tau*(offset+u)/n
         const point=(t:number,bump:number,h:number)=>v(cx+k*(rad(t)+bump)*sin(a),y+k*(1.09*t+h),cz+k*(rad(t)+bump)*cos(a))
         const f=j/rows,q=(j+1)/rows,b=sin(PI*u)
         return [point(f,.015,-.06-.024*b),point(f,.03+.025*b,.016-.021*b),point(q,.016*b,0)]
       }
       let left=corners(0)
       for(const u of [.5,1]){
         const b=corners(u),c=colors[(i+3*j)%colors.length]
         p.strip(left[0],b[0],b[1],left[1],wine,c)
         p.strip(left[1],b[1],b[2],left[2],c,0xb42b25)
         left=b
       }
     }
   }
   p.tower(cx,cz,[[y+1.022*k,.20*k,brass],[y+1.1*k,.15*k,gold],[y+1.29*k,0,gleam]],9)
 }
 roof(0,0,eave,1,4)
 if(tier>1){
   // Lean-to grain store with an illuminated round attic vent.
   const x=-1.085
   p.tower(x,-.05,[[.19,.548,bark],[.29,.526,chestnut],[.44,.496,cream],[1.063,.465,ivory],[1.22,.47,chestnut]],8)
   p.rod(v(x,.711,.328),v(x,.711,.439),.229,bark,9)
   p.rod(v(x,.711,.439),v(x,.711,.46),.163,straw,9)
   p.rod(v(x,.521,.468),v(x,.899,.468),.03,bark)
   p.rod(v(x-.18,.711,.468),v(x+.18,.711,.468),.03,bark)
   for(let i=0;i<8;i++){
     const a=(i+.5)*PI/4
     p.rod(v(x+.512*sin(a),.245,-.05+.512*cos(a)),v(x+.474*sin(a),1.165,-.05+.474*cos(a)),.04,chestnut,5)
   }
   roof(x,-.05,1.207,.58,3)
 }
 if(tier===3){
   // Raised chimney and blue pennant distinguish the final upgrade from afar.
   p.tower(.88,-.38,[[.32,.246,bark],[1.641,.273,0xba4626],[2.85,.21,0xe68143],[2.91,.28,chestnut],[3.024,.28,cream],[3.024,.173,cream],[2.94,.146,plum],[2.94,0,plum]],8)
   for(const h of [.568,1.41,2.158])p.tower(.88,-.38,[[h-.027,.21,bark],[h,.286,chestnut],[h+.068,.286,honey],[h+.085,.21,honey]],8)
   p.rod(v(0,eave+1.11,0),v(0,eave+1.69,0),.037,bark)
   p.strip(v(0,eave+1.288,0),v(.31,eave+1.226,.046),v(.31,eave+1.54,.046),v(0,eave+1.6,0),teal,lagoon)
   p.strip(v(.31,eave+1.226,.046),v(.72,eave+1.505,-.05),v(.72,eave+1.505,-.05),v(.31,eave+1.54,.046),teal,sky)
   p.bead(v(0,eave+1.69,0),.071,gold)
 }
 const y=2.477+tier*.097
 p.rod(v(0,y,.46),v(0,y,1.298),.157,bark,10,.18)
 for(let i=0;i<4;i++){
   const a=i*PI*.5+.64
   const pt=(x:number,y:number,z=0)=>v(x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),z)
   const h=1.288+tier*.083, width=.385+tier*.028
   rotor.rod(pt(0,0),pt(h,0),.071,bark,7,.037,chestnut)
   const edge=(s:number,u:number)=>pt(.36+s*(h-.4),width*(.54+.46*s)*u,.045+.088*sin(PI*u)-.069*u)
   const stops=[0,.265,.55,.784,.858,.94,1]
   for(let j=1;j<stops.length;j++){
     const l=stops[j-1],r=stops[j]
     const tint=(j===4||j===6)&&tier>1?tier===3?teal:wine:ivory
     for(let k=0;k<4;k++){
       const u=k/4,b=(k+1)/4
       rotor.strip(edge(l,u),edge(r,u),edge(r,b),edge(l,b),tint,tint===ivory?0xffdf82:tint)
     }
     rotor.rod(edge(l,1),edge(r,1),.020,chestnut,4)
     if(j<4)rotor.rod(edge(l,0),edge(l,1),.014,honey,4)
   }
   rotor.rod(edge(.998,0),edge(.998,1),.026,bark,4)
   rotor.bead(pt(h,0),.061,gold)
 }
 const z=v(0,0,1)
 rotor.sweep(v(0,0,0),z,[[-.12,.219,plum],[.085,.248,chestnut],[.1,.237,gold],[.156,.196,gleam],[.158,.139,brass],[.163,.117,teal],[.228,.063,lagoon],[.232,0,sky]],12)
 const frame=new T.Group()
 frame.position.set(0,y,1.226)
 frame.rotation.x=-.061
 const blades=rotor.mesh('Linen sails')
 blades.userData.rotor='z'
 frame.add(blades)
 return frame
}

function observatory(p:Paint,rotor:Paint,tier:number){
 const point=(a:number,y:number,r:number)=>v(sin(a)*r,y,cos(a)*r)
 p.tower(0,0,[[.373,1.02,night],[.57,.981,cobalt],[1.195,.878,teal],[1.458,.975,night]],8)
 p.band(.405,1.078,.111,brass,gold,8)
 for(let i=0;i<8;i++){
   const a=(i+.5)*PI/4
   p.rod(point(a,.41,1.002),point(a,1.482,1.005),.115,night,7,.123,cobalt)
   p.rod(point(a,.44,1.102),point(a,1.44,1.107),.041,brass,5,.044,gleam)
   if(i===7)continue
   const b=a+PI/8
   p.sweep(point(b,.923,.854),point(b,0,1),[[0,.249,night],[.054,.284,gold],[.08,.229,gleam],[.09,0,ice]],8)
   for(const u of [b-.118,b+.118])p.rod(point(u,.701,.933),point(u,1.162,.933),.023,night,4)
 }
 // Convex ribbing arches up at the eight eave corners.
 function canopy(y:number,r:number,h:number){
   for(let f=0;f<8;f++){
     const theta=(f-.5)*PI/4
     const section=(t:number)=>{
       const a=theta+t*PI/4,u=2*Math.abs(t-.5),lift=.185*u**3
       const k=r/(1+.093*(1-u*u))
       const P=(rho:number,z:number,d:number)=>point(a,y+z*h+d*r*lift,rho*k)
       return [P(.588,-.108,.09),P(.989,-.106,1),P(1,0,1),P(.897,.113,.58),P(.661,.474,.18),P(.50,1,.04),P(0,1,0)]
     }
     for(let i=0;i<6;i++){
       const a=section(i/6),b=section((i+1)/6)
       const tones=[night,brass,gold,lagoon,i%2?0x19a8ce:0x00c0bb,cobalt,night]
       for(let j=1;j<a.length;j++)p.strip(a[j-1],b[j-1],b[j],a[j],tones[j-1],tones[j])
     }
     const edge=section(0)
     for(let j=3;j<=5;j++)p.rod(edge[j-1],edge[j],r*.032,gold,6)
     const q=edge[2]
     p.bead(q,r*.058,gold,r*.086)
     if(tier>=2&&r>1.1){
       p.rod(q,point(theta,q.y-.172,r),.023,brass,5)
       p.bead(point(theta,q.y-.226,r),.082,gleam,.145,6)
     }
   }
 }
 canopy(1.366,1.57,.537)
 const top=tier===3?2.677:2.018
 if(tier===3){
   p.tower(0,0,[[1.86,.69,night],[1.97,.676,teal],[2.14,.649,sky],[2.32,.664,cobalt]],8)
   for(let i=0;i<8;i++){
     const a=(i+.5)*PI/4
     p.rod(point(a,1.886,.666),point(a,2.336,.673),.102,night)
     p.rod(point(a,1.886,.742),point(a,2.336,.762),.038,gold)
   }
   canopy(2.269,1.108,.409)
 }
 p.band(top-.145,.798,.142,brass,gold,8)
 p.tower(0,0,[[top-.04,.53,cobalt],[top+.079,.414,night],[top+.186,.537,teal],[top+.211,.54,gleam],[top+.275,.53,gold],[top+.275,0,sky]],10)
 for(let j=0;j<8;j++){
   const a=j*PI/4
   const tip=point(a,top+.465,.553)
   p.sweep(point(a,top+.16,.388),v(sin(a)*.525,1,cos(a)*.525),[[0,.138,brass],[.08,.156,gold],[.36,0,gleam]],4)
   p.bead(tip,.034,gleam)
 }
 // A bicolour cut beryl, with broad facets and a tiny side flash.
 const radius=tier===1?.309:.417
 const dh=tier===1?.499:.619
 for(let i=0;i<7;i++){
   const facet=(j:number)=>{
     const a=(j+.152)*tau/7
     return [v(0,-dh,0),point(a,-dh*.136,radius),point(a,dh*.635,radius*.707),v(0,dh,0)]
   }
   const l=facet(i),r=facet(i+1)
   const hues=[0x29eafd,0x2467f4,0x6f48fa,0x52e7ef,0x1aacfe,0x862ae6,0x17bcde]
   const a=hues[i]
   rotor.strip(l[0],r[0],r[1],l[1],0x4416b1,a)
   rotor.strip(l[1],r[1],r[2],l[2],a,i%2?sky:ice)
   rotor.strip(l[2],r[2],r[3],l[3],i%2?0x47f4f5:0xaefff6,ice)
   if(i===6){
     const pos=point((i+.652)*tau/7,dh*.233,radius*.797)
     rotor.bead(pos,.037,ice,.103,5)
     rotor.rod(pos.clone().add(point((i+.652)*tau/7+PI/2,0,-.082)),pos.clone().add(point((i+.652)*tau/7+PI/2,0,.082)),.014,ice,4)
   }
 }
 if(tier>1){
   // Rings clear the crystal at every angle. Satellite pearls follow their
   // planes as the whole armillary rotates on a single vertical axis.
   for(const side of tier===3?[-1,1]:[1]){
     const r=side===1?.819:.704
     const around=(a:number)=>v(r*cos(a),side*r*sin(a)*.764,r*sin(a)*.645)
     for(let i=0;i<36;i++)rotor.rod(around(tau*i/36),around(tau*(i+1)/36),.034,gold,6,.034,gleam)
     for(const a of [.64,PI+.64]){
       rotor.bead(around(a),.114,gold,.114,8)
       rotor.bead(around(a).multiplyScalar(1.06),.088,ice,.088,8)
     }
   }
   for(const s of [-1,1]){
     // Paired cupolas lift the second silhouette out from the eaves.
     const x=s*1.257,z=.479
     p.tower(x,z,[[.194,.28,night],[.272,.295,cobalt],[.628,.221,teal],[.664,.296,gold],[.714,.255,gleam],[.723,.184,lagoon],[.92,.147,sky],[1.135,0,ice]],6)
   }
 }
 const spindle=rotor.mesh('Armillary and beryl')
 spindle.position.y=top+.301+dh
 spindle.userData.rotor='y'
 return spindle
}

export function makeVillage(kind:'mill'|'tower',level:number):T.Group{
 const root=new T.Group()
 const tier=Math.max(1,Math.min(3,Math.round(level)))
 const mill=kind==='mill'
 root.name=(mill?'Sungrain Mill ':'Pearl Observatory ')+tier
 const p=new Paint(),rotor=new Paint()
 terrace(p,mill,tier)
 const moving=mill?millBody(p,rotor,tier):observatory(p,rotor,tier)
 entry(p,mill,tier)
 root.add(p.mesh(mill?'Granary and kitchen garden':'Astronomers’ hall'),moving)
 root.rotation.y=mill ? .215 : -.189
 return root
}
