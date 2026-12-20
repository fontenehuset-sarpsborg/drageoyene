// Sunlit Isles • adult variants of the same articulated portrait rig.
// Coordinates are in Embertail units. Bones and jaw anchors stay live in 3D.
import * as T from 'three'
import {makeEmber} from './ember'

type V = [number,number,number]
type Ring = [...V,number,number?]
type Mode = 'idle'|'walk'|'flight'|'strike'
type Paint = string|((u:number,height:number)=>T.Color)
type Surface = {xyz:number[],rgb:number[],faces:number[]}
const {sin,cos,PI,min,max,abs}=Math, tau=PI*2
const point=([x,y,z]:V)=>new T.Vector3(x,y,z)
const col=(s:string)=>new T.Color('#'+s)
const grad=(...c:string[])=>{
 const colors=c.map(col)
 return (t:number)=>{
   const u=Math.min(1,Math.max(0,t))*(c.length-1),i=min(c.length-2,Math.floor(u))
   return colors[i].clone().lerp(colors[i+1],u-i)
 }
}
const curve=(rows:V[])=>new T.CatmullRomCurve3(rows.map(point),false,'catmullrom',.38)
function pivot(parent:T.Group,name:string,pos:V=[0,0,0]){
 const p=new T.Group()
 p.name=name;p.position.copy(point(pos));parent.add(p)
 return p
}

// Batch sculpted cross sections by joint, keeping a single surface per joint.
// Transport the section around a bend, so an elliptical fin can twist in 3D.
function workshop(small:boolean){
 const surfaces=new Map<T.Group,Surface>()
 function part(g:T.Group){
   if(!surfaces.has(g))surfaces.set(g,{xyz:[],rgb:[],faces:[]})
   return surfaces.get(g)!
 }
 function ring(g:T.Group,rows:Ring[],paint:Paint,n=8,steps=2){
   if(small){
     // The islands use fewer radial cuts and sample each authored ring once.
     n=n>=12?8:n>=8?5:4
     steps=1
   }
   const d=part(g),base=d.xyz.length/3
   const path=curve(rows.map(([x,y,z])=>[x,y,z]))
   const widths=curve(rows.map((r)=>[r[3],r[4]??r[3],0]))
   const side=new T.Vector3(0,0,1),up=new T.Vector3()
   const count=steps*(rows.length-1)
   const solid=typeof paint==='string'?col(paint):null
   for(let i=0;i<=count;i++){
     const u=i/count,t=path.getTangent(u),p=path.getPoint(u),r=widths.getPoint(u)
     up.crossVectors(side,t)
     if(up.lengthSq()<.00001)up.set(0,1,0).cross(t)
     up.normalize();side.crossVectors(t,up).normalize()
     for(let j=0;j<n;j++){
       const a=tau*j/n,v=cos(a),w=sin(a),h=v*up.y+w*side.y
       const b=p.clone().addScaledVector(up,max(.001,r.x)*v).addScaledVector(side,max(.001,r.y)*w)
       const c=solid??(paint as (u:number,h:number)=>T.Color)(u,h)
       d.xyz.push(b.x,b.y,b.z);d.rgb.push(c.r,c.g,c.b)
       if(i){
         const k=base+(i-1)*n+j,l=base+(i-1)*n+(j+1)%n
         d.faces.push(k,l,k+n,k+n,l,l+n)
       }
     }
   }
 }
 function egg(g:T.Group,pos:V,r:V,paint:Paint,tilt=0,yaw=0,n=9){
   if(small)n=n>=14?8:n>=9?6:4
   const d=part(g),base=d.xyz.length/3,lat=Math.ceil(.60*n)
   const rot=new T.Euler(0,yaw,tilt,'YXZ'),p=point(pos)
   for(let i=0;i<=lat;i++){
     const b=PI*(i/lat-.5),c=typeof paint==='string'?col(paint):paint(i/lat,sin(b))
     for(let j=0;j<n;j++){
       const a=tau*j/n,v=new T.Vector3(r[0]*cos(b)*cos(a),r[1]*sin(b),r[2]*cos(b)*sin(a)).applyEuler(rot).add(p)
       d.xyz.push(v.x,v.y,v.z);d.rgb.push(c.r,c.g,c.b)
       if(i){
         const k=base+(i-1)*n+j,l=base+(i-1)*n+(j+1)%n
         if(i>1)d.faces.push(k,k+n,l)
         if(i<lat)d.faces.push(k+n,l+n,l)
       }
     }
   }
 }
 function web(g:T.Group,first:T.CatmullRomCurve3,second:T.CatmullRomCurve3,palette:(u:number)=>T.Color,scallop:number){
   const d=part(g),length=small?4:8,width=small?4:6,stride=width+1
   // Taper the trailing edge in towards the wrist between the finger bones.
   for(const side of [-1,1]){
     const base=d.xyz.length/3
     for(let j=0;j<=length;j++)for(let k=0;k<=width;k++){
       const u=j/length,v=k/width,bend=sin(PI*v)
       const stage=u-u**3*bend*scallop
       const p=first.getPoint(stage).lerp(second.getPoint(stage),v)
       p.z+=side*(.004+.043*bend*sin(PI*u))
       const c=palette(u*(.89+.11*bend)).multiplyScalar(.81+.33*bend)
       d.xyz.push(p.x,p.y,p.z);d.rgb.push(c.r,c.g,c.b)
       if(j&&k){
         const q=base+j*stride+k
         if(side===1)d.faces.push(q-stride-1,q-1,q,q-stride-1,q,q-stride)
         else d.faces.push(q-stride-1,q,q-1,q-stride-1,q-stride,q)
       }
     }
   }
 }
 function lightning(g:T.Group){
   const d=part(g)
   const edge:V[]=[[.17,.073,0],[-.687,-.27,0],[-.55,.057,0],[-1.52,-.234,0],[-.142,.513,0],[-.313,.158,0],[.089,.221,0]]
   const inset:V[]=[[.105,.117,0],[-.556,-.123,0],[-.416,.159,0],[-1.2,-.112,0],[-.262,.396,0],[-.43,.099,0],[.087,.159,0]]
   const face=T.ShapeUtils.triangulateShape(inset.map(([x,y])=>new T.Vector2(x,y)),[])
   for(const dir of [-1,1]){
     const base=d.xyz.length/3,N=edge.length
     for(const [i,palette] of ['f68b00','ffbe16','fff776'].entries()){
       const pts=i===2?inset:edge,c=col(palette)
       for(const [x,y] of pts){
         d.xyz.push(x,y,dir*[.001,.056,.11][i]-.18*x)
         d.rgb.push(c.r,c.g,c.b)
       }
       if(!i)continue
       for(let j=0;j<N;j++){
         const k=base+(i-1)*N+j,l=base+(i-1)*N+(j+1)%N
         if(dir<0)d.faces.push(k,l,k+N,k+N,l,l+N)
         else d.faces.push(k,k+N,l,k+N,l+N,l)
       }
     }
     for(const f of face)d.faces.push(...(dir===1?f:[...f].reverse()).map(i=>base+2*N+i))
   }
 }
 function finish(){
   const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.46}),iris=new T.MeshStandardMaterial({vertexColors:true,roughness:.19})
   for(const [bone,d] of surfaces){
     const geo=new T.BufferGeometry()
     geo.setAttribute('position',new T.Float32BufferAttribute(d.xyz,3))
     geo.setAttribute('color',new T.Float32BufferAttribute(d.rgb,3))
     geo.setIndex(d.faces)
     geo.computeVertexNormals()
     const n=geo.attributes.normal,c=geo.attributes.color
     for(let i=0;i<n.count;i++){
       const dark=max(0,.2-n.getY(i))*.37,warm=max(0,n.getY(i))*.10
       c.setXYZ(i,c.getX(i)*(1-dark+warm),c.getY(i)*(1-1.27*dark+warm),c.getZ(i)*(1-.43*dark)+.018*dark)
     }
     const mesh=new T.Mesh(geo,bone.name==='Eyes'?iris:material)
     mesh.name=bone.name+'Surface'
     mesh.castShadow=mesh.receiveShadow=true
     bone.add(mesh)
   }
   surfaces.clear()
 }
 return {ring,egg,web,lightning,finish}
}

const gold=grad('963b19','ffae18','fff09b','ffbf32')
const cream=grad('b86c4c','ffdc94','ffffdf')
const pearl=grad('8542aa','ffc6f6','ffffff')
const leaf=grad('165441','58bc17','ccf339','ffee59')
const moss=grad('173936','176639','73af10','caec39')
const rock=grad('49373d','8c6459','c59b68','ffe2a1')
const fern=grad('2b451d','858916','e7e441','ad6e16')
const wave=grad('313cbb','079ee1','47eff2','eeffec')
const flame=grad('c24382','ffab0d','fff569','fff7ce')
const water=grad('27247b','1641b5','0e97ec','41e9ee')
const storm=grad('2d124c','601480','983de7','e189fd')
const deep=grad('15654d','6dbe21','d8f842')
const pale=grad('713063','ffb6ce','fff2f0')
const signs=[-1,1]
export function makeBrood(index:number,small=false):ReturnType<typeof makeEmber>{
 if(index===0)return makeEmber(small)
 const reed=index===1,tank=index===2,sky=index===3
 if(!reed&&!tank&&!sky)throw new RangeError('Unknown species')
 const {egg,ring,web,lightning,finish}=workshop(small),root=new T.Group()
 root.name=reed?'Reedwing':tank?'Mossback':'Galespark'
 const skin=reed?water:tank?deep:storm
 const throat=reed?cream:tank?cream:pale
 const skinY=(_:number,h:number)=>skin(.55+.44*h)
 const base=tank?.88:reed?.99:1.05
 const body=pivot(root,'Chest'),neck=pivot(body,'Neck',[.65,base,0])
 const tail=pivot(body,'Tail',[-.65,base,0])
 const head=pivot(neck,'Head',tank?[.8,.78,.13]:reed?[.75,1.09,.15]:[.95,.74,.12])
 const jaw=pivot(head,'Jaw',[.16,-.14,0]),mouth=pivot(head,'Breath',[.76,-.25,0])
 const eyes=pivot(head,'Eyes')
 if(tank){
   egg(body,[0,1,0],[1.34,.86,.96],rock,.04,0,16)
   egg(body,[-.18,1.43,0],[1.25,.89,1.03],moss,.08,0,16)
   // Staggered basalt plates. Each has a golden bevel and its own moss cap.
   for(const x of [-.96,-.22,.59]){
     const y=1.42-.39*x*x,z=.88-.34*x*x
     for(const s of signs){
       egg(body,[x,y,s*z],[.529,.43,.312],rock,-x*.36,s*x*.35,9)
       egg(body,[x-.043,y+.20,s*z],[.544,.28,.338],moss,-x*.41,s*x*.35)
       ring(body,[[x+.38,y+.25,s*z,0],[x+.22,y+.11,s*(z+.24),.17,.07],[x-.16,y-.04,s*(z+.36),.11,.06],[x-.29,y-.19,s*(z+.41),0]],leaf)
     }
   }
   for(const [x,z] of [[-.78,-.17],[-.14,.35],[.45,-.35],[-.26,-.61],[.51,.45],[-.82,.51]]){
     const y=2.19-.31*x*x-.44*z*z
     egg(body,[x,y,z],[.52,.26,.49],moss,-x*.54,0,9)
   }
   for(const [x,y,z,k] of [[-.49,2.34,.36,.163],[.26,2.32,-.46,.15],[-.99,1.73,.83,.13],[.28,2.09,.75,.132],[-.15,1.91,1.03,.132]]){
     for(let j=0;j<5;j++){
       const a=tau*j/5
       egg(body,[x+k*cos(a),y+k*.48*sin(a),z-k*.75*sin(a)],[k*.71,k*.52,k*.71],'ffffe9',0,0,6)
     }
     egg(body,[x,y+.047,z+.051],[k*.69,k*.63,k*.69],'ffb100',0,0,7)
   }
   for(const s of signs)ring(body,[[-.45,2.22,.04,.038],[-.42,2.5,.18*s,.093,.16],[-.48,2.64,.34*s,.108,.185],[-.73,2.76,.59*s,0]],leaf)
 }else{
   ring(body,[[-1.28,.89,0,0],[-1.04,.94,0,.29,.31],[-.72,.95,0,.40,.42],[-.26,.94,0,.31,.39],[.34,1,0,.44,.48],[.68,1.03,0,.50,.45],[1.06,1.12,0,.19],[1.14,1.21,0,0]],skinY,14)
   ring(body,[[-1.12,.82,0,.01],[-.68,.65,0,.156,.29],[-.17,.72,0,.152,.3],[.35,.68,0,.16,.35],[.69,.74,0,.19,.3],[.91,.79,0,.08]],throat,12)
 }
 const tall=tank?.74:reed?1.13:.80
 ring(neck,[[-.33,-.066,0,.36],[.012,.064,0,tank?.62:.48,tank?.57:.48],[.374,.26,.057,tank?.54:.38],[.47,tall*.62,.094,tank?.42:.28],[.64,tall*.92,.13,tank?.36:.27],[head.position.x,tall,.121,.29],[head.position.x+.12,tall+.08,.12,0]],skinY,14)
 for(let i=0;i<6;i++){
   const u=i/5
   egg(neck,[.469+.41*u,tall*(-.27+u*1.08),.12*u],[.245,.203,(tank?.455:.376)-u*.105],throat,.36+u,0,9)
 }
 for(const s of signs){
   for(let i=0;i<3;i++){
     const x=.33+i*.096,y=.13+i*tall*.212,z=(tank?.58:.48)-i*.057
     ring(neck,[[x+.19,y+.08,z*s*.78,.02],[x,y,z*s,.124,.064],[x-.22,y+.057,z*s,.114,.063],[x-.44,y+.12,z*s*.87,0]],tank?leaf:reed?wave:flame)
   }
 }
 // A short upturned muzzle, a separate hinged jaw and a deep curved smile.
 const size=tank?1.13:reed?1.08:1
 head.scale.set(size,1.12*size,1.08*size)
 egg(head,[0,.01,0],[.535,.395,.467],skin,-.12,0,16)
 ring(head,[[.073,.017,0,.29,.4],[.35,.051,0,.208,.34],[.53,-.013,0,.164,.29],[.659,-.035,0,.148,.26],[.737,-.042,0,.08,.14],[.77,-.07,0,0]],skinY,14)
 egg(head,[.411,-.141,0],[.35,.06,.293],'3d1437',-.098,0,12)
 ring(jaw,[[-.31,-.034,0,0],[-.082,-.074,0,.166,.346],[.21,-.109,0,.12,.32],[.419,-.106,0,.115,.24],[.567,-.055,0,.063,.177],[.6,-.023,0,0]],throat,12)
 egg(jaw,[.31,-.031,0],[.236,.047,.216],'e03e65',0,0,9)
 for(const s of signs){
   const a=s*.64,z=(n:number)=>s*n,tilt=sky?-.28:tank?-.17:.05
   const iris=tank?grad('ffdf30','ff7b00','54152f'):sky?grad('8effff','0098ed','430571'):grad('80ffff','058cfe','311977')
   egg(eyes,[.247,.068,z(.345)],[.242,.208,.085],'271534',tilt,a,14)
   egg(eyes,[.26,.068,z(.36)],[.211,.179,.083],'fff8dc',tilt,a,14)
   egg(eyes,[.301,.073,z(.37)],[.16,.176,.084],iris,tilt,a,14)
   egg(eyes,[.329,.084,z(.39)],[.106,.132,.072],'131535',tilt,a,12)
   egg(eyes,[.322,.151,z(.46)],[.051,.048,.033],'ffffff',0,a,9)
   egg(eyes,[.392,.053,z(.432)],[.021,.021,.017],'fcffec',0,a,7)
   ring(head,[[-.343,.251,z(.48),0],[-.04,.277,z(.427),.091],[.186,.262,z(.381),.069],[.398,sky?.144:.192,z(.306),.054],[.51,.089,z(.271),0]],tank?leaf:reed?wave:gold)
   egg(head,[.625,.087,z(.134)],[.056,.025,.045],sky?'442066':tank?'54412a':'203079',-.13)
   for(let i=0;i<3;i++){
     const x=.015-.103*i,y=-.079-.06*i
     ring(head,[[x+.145,y+.026,z(.33),.02],[x-.014,y,z(.435),.132,.07],[x-.246,y+.071*i,z(.478),.107,.061],[x-.49,y+.12*i,z(.537),0]],reed?wave:tank?leaf:gold)
   }
   if(tank){
     const wood=grad('512a1e','9a4e1d','f3b769','914916')
     ring(head,[[.12,.16,z(.208),.08],[-.16,.289,z(.356),.174],[-.399,.377,z(.482),.143],[-.697,.356,z(.506),.121],[-.859,.604,z(.583),.103],[-.891,.948,z(.651),0]],wood,10)
     ring(head,[[-.554,.37,z(.477),.09],[-.49,.612,z(.53),.071],[-.551,.725,z(.542),0]],wood)
     ring(head,[[.26,.209,z(.15),.017],[.024,.389,z(.145),.117,.164],[-.188,.464,z(.207),.115,.159],[-.404,.635,z(.264),0]],leaf)
   }else if(sky){
     for(let j=0;j<3;j++){
       const x=-.08-.067*j,y=.34-.147*j,h=.71-.21*j
       ring(head,[[.194,.194,z(.18),.08],[x,y,z(.278+.059*j),.148],[x-.365,y+.114,z(.35+.061*j),.108],[x-.59,y+.19,z(.384+.045*j),.079],[x-.817,h+.272,z(.452+.085*j),0]],flame,9)
     }
   }else{
     for(let i=0;i<4;i++){
       const y=.256-.139*i
       ring(head,[[.072,.179,z(.272),.05],[-.252,y,z(.431),.147,.088],[-.49-.08*i,y*1.36,z(.546),.128,.076],[-.731-.083*i,y*2.1,z(.617),0]],i===1?pearl:wave,9)
     }
     ring(head,[[.25,.197,z(.212),0],[.038,.342,z(.237),.04],[-.276,.476,z(.303),.058],[-.496,.498,z(.37),.033],[-.595,.723,z(.398),0]],gold)
     egg(head,[-.327,.539,z(.29)],[.105,.107,.108],pearl)
   }
 }
 if(reed){
   egg(head,[.022,.419,0],[.141,.155,.148],pearl)
   egg(neck,[.797,.12,0],[.15,.183,.169],gold,-.48)
   egg(neck,[.844,.157,.055],[.162,.162,.152],pearl)
   for(const s of signs){
     ring(neck,[[.801,.113,0,.058],[.577,.048,s*.312,.059],[.422,.093,s*.443,.044],[.256,.026,s*.454,.037],[.188,.133,s*.448,.026],[.236,.151,s*.451,0]],gold,7)
     ring(head,[[.297,.317,0,.02],[.11,.372,s*.128,.043],[-.134,.39,s*.215,.059],[-.219,.462,s*.257,.06],[-.328,.556,s*.259,.014]],gold,7)
     ring(body,[[.63,1.153,s*.424,.027],[.476,.982,s*.495,.041],[.134,.897,s*.441,.031],[-.25,.842,s*.397,.025],[-.647,.9,s*.421,.019],[-.77,.939,s*.43,0]],gold,7)
     for(let i=0;i<4;i++){
       const k=.064-.009*i
       egg(tail,[-.27-.179*i,.036+i*.076,.052+.1*i*.33+s*(.343-.061*i)],[k,k,k],pearl,0,0,6)
     }
   }
 }
 if(sky)for(const s of signs){
   ring(body,[[.588,1.174,s*.409,.037],[.386,1.036,s*.486,.064],[.012,.954,s*.431,.056],[.127,1.103,s*.455,.054],[-.391,.952,s*.39,0]],gold,7,1)
   ring(head,[[.346,-.082,s*.28,.034],[.127,-.084,s*.43,.056],[-.119,-.058,s*.48,.043],[-.337,.052,s*.529,0]],gold,7)
 }
 if(sky)ring(head,[[.278,.274,0,0],[.029,.393,0,.109],[-.223,.537,0,.127],[-.607,.832,0,0]],gold)
 const wings=signs.map(s=>{
   const wing=pivot(body,s>0?'WingNear':'WingFar',tank?[.27,1.47,s*.91]:[.357,1.32,s*.236])
   const wrist:V=tank?[-.033,.23,s*.21]:reed?[-.345,.91,s*.471]:[-.454,.74,s*.47]
   ring(wing,[[0,0,0,.163],[-.259,wrist[1]*.45,s*.273,.101],[...wrist,.085],[wrist[0]-.281,wrist[1]+.18,wrist[2],0]],tank?fern:reed?wave:gold)
   const tips:V[]=tank?[[-1.05,.375,s*.48],[-.905,-.107,s*.54],[-.526,-.231,s*.423],[-.149,-.127,s*.319]]:reed?
     [[-1.551,1.22,s*.722],[-1.852,.94,s*.831],[-1.696,.49,s*1.11],[-1.13,.141,s*1.03],[-.165,.014,s*.377]]:
     [[-2.197,1.147,s*.663],[-1.455,.695,s*.912],[-1.986,.439,s*1.069],[-1.211,.28,s*1.031],[-1.445,-.026,s*.913],[-.193,.087,s*.421]]
   const rays=tips.map((p,i)=>{
     const bend:V=[(wrist[0]+p[0])*.5-.045,(wrist[1]+p[1])*.5+(tank?.065:sky?.142:.234),s*(abs(wrist[2]+p[2])*.5+.083)]
     ring(wing,[[...wrist,.082],[...bend,i?.043:.068],[...p,.009]],tank?leaf:gold,7,3)
     return curve([wrist,bend,p])
   })
   const webbing=tank?grad('276547','83b016','ecff55'):sky?grad('33155a','6321b7','af53f4','ffadeb'):grad('252683','027ac5','46ebfa','ffedf2','ff8dc5')
   for(let i=1;i<rays.length;i++)web(wing,rays[i-1],rays[i],webbing,sky?.12:tank?.10:.22)
   if(!tank)egg(wing,wrist,[.141,.142,.119],reed?pearl:flame)
   return wing
 })
 let tip:T.Group
 if(sky){
   ring(tail,[[.34,0,0,.04],[0,-.006,.027,.308],[-.366,.027,.031,.189],[-.6,-.02,.018,.135],[-.76,.084,.11,.061]],skinY,11)
   tip=pivot(tail,'Spark',[-.65,.038,.048])
   lightning(tip)
 }else if(reed){
   ring(tail,[[.35,.01,0,.216],[0,0,0,.394],[-.42,.098,.023,.332],[-.83,.217,.104,.229],[-1.22,.104,.17,.13],[-1.47,.06,.159,.196],[-1.712,.146,.114,.064]],skinY,12,3)
   for(const s of signs){
     ring(tail,[[.257,.296,.17*s,.035],[-.196,.317,.17*s,.121,.07],[-.553,.576,.148*s,.141,.087],[-.935,.54,.136*s,.087,.067],[-1.332,.36,.179,.027],[-1.43,.393,.184,0]],wave)
     ring(tail,[[.194,-.124,s*.365,.036],[-.351,-.194,s*.251+.115,.104],[-.673,-.148,s*.218+.12,.085],[-.728,-.31,s*.21+.148,0]],wave)
   }
   tip=pivot(tail,'Fan',[-1.43,.105,.16])
   for(let i=0;i<5;i++){
     const a=-1.07+i*.536,x=-.956*cos(a),y=.96*sin(a)+.142,z=.48*sin(a)
     ring(tip,[[.21,0,0,.041],[-.164+x*.07,.086+y*.23,z*.22,.188,.133],[x*.65,.18+y*.68,z*.66,.205,.122],[x,y,z,.039,.033],[x-.115,y+.076,z*1.071,0]],grad('1541be','0094e4','53f4ec','ffffc4','ff94c1'),9,3)
     ring(tip,[[.139,.023,.138,.055],[-.126,.123+y*.21,z*.22+.122,.033],[x*.65,.18+y*.68,z*.66+.12,.027],[x,y,z+.033,.012]],gold,6,2)
   }
 }else{
   ring(tail,[[.23,.048,0,.24],[0,0,.048,.481],[-.589,-.24,.163,.35],[-1.026,-.368,.26,.256],[-1.417,-.22,.366,.176],[-1.695,.152,.468,.078],[-1.631,.38,.472,0]],rock,12)
   for(let i=0;i<4;i++){
     const u=i/4,x=-.47-1.14*u,y=.063-.72*u+.72*u*u,z=.15+.26*u
     egg(tail,[x,y,z],[.257,.175,.348-.19*u],moss,u-.4,0,8)
   }
   tip=pivot(tail,'Shoot',[-1.505,-.053,.428])
   for(const s of signs)ring(tip,[[.051,-.04,0,.053],[.011,.224,s*.098,.064,.184],[-.08,.343,s*.176,.109,.172],[-.131,.518,s*.221,0]],leaf)
 }
 const legs:{upper:T.Group,lower:T.Group,x:number,z:number,rear:boolean,s:number}[]=[]
 for(const rear of [true,false])for(const s of signs){
   const x=(rear?-.733:.79)-.171*s,z=s*(tank?.71:.377),y=base-(rear?.079:0)
   const name=(rear?'Hind':'Front')+(s>0?'Near':'Far')
   const upper=pivot(body,name+'Arm',[x,y,z]),lower=pivot(root,name+'Foot')
   const width=tank?.378:sky?.202:.133
   if(reed){
     ring(upper,[[.028,.132,0,.053],[.019,-.113,s*.016,.215,.18],[-.171,-.315,s*.157,.209,.144],[-.258,-.539,s*.27,.154,.091],[-.392,-.602,s*.377,0]],wave)
     for(let j=0;j<3;j++)ring(lower,[[.109,.558,0,.064],[.092-j*.105,.361,s*.078,.127,.09],[.071-j*.108,.246,s*.171,.125,.077],[.232-j*.211,.101,s*.26,0]],grad('1844aa','16b1f3','5cebe5','fff1ed','ffaff5'))
   }else{
     const v=rear?1:-1
     egg(upper,[0,0,0],[width*1.161,width*1.12,width],tank?rock:storm,.074*v,0,10)
     ring(upper,[[0,.168,0,.046],[0,0,.077*s,width],[.111*v,-.278,.115*s,width*.901],[.138*v,-.446,.13*s,.725*width],[.118*v,-.521,.131*s,0]],tank?rock:storm,9)
     ring(lower,[[.118*v,y-.35,0,.065],[.109*v,y-.475,0,width*.805],[0,.31,.068*s,width*.899],[.017,.164,.068*s,width*.844],[.036,.093,.076*s,.04]],tank?rock:storm)
     egg(lower,[.067,.148,s*.071],[width*1.052,.152,width],tank?rock:storm,0,0,10)
     for(let j=-1;j<=1;j++){
       const dx=width*(1.06-.21*abs(j)),dz=width*j*.671+s*.06
       egg(lower,[dx,.123,dz],[width*.599,.139,width*.415],tank?cream:flame,-.273,0,7)
     }
     if(tank){
       for(let j=0;j<3;j++){
         const dx=.208-.193*j
         egg(upper,[dx,-.015,s*.377],[.126,.208,.113],rock,.209,0,7)
       }
     }else{
       egg(lower,[0,.292,.063*s],[.195,.06,.203],gold,.02)
       ring(upper,[[.168,.04,.199*s,.027],[-.026,-.03,.241*s,.073],[-.23,.049,.263*s,.084],[-.379,.093,.282*s,0]],gold)
     }
   }
   legs.push({upper,lower,x,z,rear,s})
 }
 finish()
 function pose(mode:Mode,t:number,progress:number){
   const a=tau*progress,air=mode==='flight'?1:0,walk=mode==='walk'?1:0
   const hit=mode==='strike'?max(0,sin(PI*min(1,max(0,(progress-.19)/.84))))**.68:0
   const ready=mode==='strike'?sin(PI*min(1,progress/.387)):0
   const breath=sin((reed?2.25:tank?1.62:2.57)*t),beat=air*sin(a)
   const lift=reed?.169+.086*breath+.089*walk*cos(a):.031*breath-walk*.038*cos(a*2)-ready*.084
   body.position.set(hit*(tank?.15:.19),lift,0)
   neck.rotation.z=.04*breath+ready*.19-hit*(tank?.143:.289)
   head.rotation.set(-.14,-.591+.533*hit+.077*sin(t*1.79),.049+.226*hit+.115*ready,'YXZ')
   jaw.rotation.z=-.041-.028*breath-hit*.719
   eyes.scale.y=1-.94*max(0,cos(t*1.45+2.05))**171
   tail.rotation.y=(tank?.092:.193)*sin(2.41*t)+walk*.161*sin(a)
   tail.rotation.z=(reed?.125:.056)*breath-hit*.129
   tip.rotation.y=.126*sin(t*2.631+1.11)
   tip.rotation.z=(reed?.145:tank?.07:.094)*cos(t*3.076)
   wings.forEach((g,i)=>{
     const s=signs[i]
     g.rotation.set(s*(.053*sin(t*2.11-.37)+air*(.357+.769*sin(a))+.21*hit),s*.093,-.061-.062*breath+.043*walk*sin(a)+.12*hit)
     if(tank)g.scale.set(1+air*.345,1+air*.7,1+air*.24)
   })
   for(const {upper,lower,x,z,rear,s} of legs){
     const phase=a+(s>0?PI:0)+(rear?.595*PI:0)
     const dx=(tank?.16:.216)*walk*sin(phase)+.149*hit*(rear?0:1)-air*.129
     const rise=.147*max(0,walk*cos(phase))+air*(.191+.052*beat)
     upper.rotation.z=dx*1.27
     lower.position.set(x+dx,rise,z+.133*s)
     lower.rotation.z=.077*max(0,walk*cos(phase))-air*.243
     lower.scale.y=1+(lift-rise)*.96
     if(reed){
       upper.rotation.x=-s*(.134*breath+.174*walk*cos(phase)+.266*air)
       upper.rotation.z=.133*breath+.199*walk*sin(phase)
       lower.position.set(x-.236+.087*breath+.082*walk*sin(phase),lift-.037,z+s*(.288+.143*breath+.143*air))
       lower.scale.y=1
       lower.rotation.z=upper.rotation.z*.871
     }
   }
 }
 pose('idle',0,0)
 return {root,pose,mouth}
}
