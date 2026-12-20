// Embertail • articulated, vertex-painted model. Y up, +X forward, +Z near.
import * as T from 'three'

type V = [number,number,number]
type Ring = [number,number,number,number,number?]
type Paint = string | ((u:number,side:number,p:T.Vector3)=>T.Color)
type MeshData = {p:number[],c:number[],ix:number[]}
type Mode = 'idle'|'walk'|'strike'|'flight'
const pi=Math.PI, tau=pi*2, {cos,sin,max,min}=Math
const color=(s:string)=>new T.Color('#'+s)
const blend=(a:string,b:string,u:number)=>color(a).lerp(color(b),Math.max(0,Math.min(1,u)))
const ramp=(...stops:string[]):Paint=>u=>{
 const i=Math.min(stops.length-2,Math.floor(u*(stops.length-1)))
 return blend(stops[i],stops[i+1],u*(stops.length-1)-i)
}
const curve=(nodes:V[])=>new T.CatmullRomCurve3(nodes.map(p=>new T.Vector3(...p)),false,'catmullrom',.5)
const joint=(parent:T.Group,name:string,[x,y,z]:V=[0,0,0])=>{
 const g=new T.Group();g.name=name;g.position.set(x,y,z);parent.add(g);return g
}

export function makeEmber(small=false){
 const root=new T.Group()
 root.name='Embertail'
 const enamel=new T.MeshStandardMaterial({vertexColors:true,roughness:.51})
 const gloss=new T.MeshStandardMaterial({vertexColors:true,roughness:.17})
 const light=new T.MeshBasicMaterial({vertexColors:true})
 const parts=new Map<T.Group,Map<T.Material,MeshData>>()
 function data(g:T.Group,m:T.Material){
   if(!parts.has(g))parts.set(g,new Map())
   const list=parts.get(g)!
   if(!list.has(m))list.set(m,{p:[],c:[],ix:[]})
   return list.get(m)!
 }
 function vert(d:MeshData,p:T.Vector3,c:T.Color){
   d.p.push(p.x,p.y,p.z);d.c.push(c.r,c.g,c.b)
 }
 // Parallel-transport rings around a sculpted centerline. Each ring's fourth
 // coordinate is its side-profile radius, the fifth its transverse radius.
 function sweep(g:T.Group,rows:Ring[],paint:Paint,n=10,steps=2,m:T.Material=enamel){
   if(small){
     // Retain the actual sculpt controls, thin out only the in-between rings.
     n=n>15?8:n>=12?6:4
     steps=1
   }
   const d=data(g,m),base=d.p.length/3
   const path=curve(rows.map(r=>[r[0],r[1],r[2]]))
   const size=curve(rows.map(r=>[r[3],r[4]??r[3],0]))
   let axis=new T.Vector3(0,0,1)
   const count=steps*(rows.length-1)
   for(let i=0;i<=count;i++){
     const u=i/count,p=path.getPoint(u),t=path.getTangent(u),r=size.getPoint(u)
     let vertical=axis.clone().cross(t)
     if(vertical.lengthSq()<.00001)vertical=new T.Vector3(0,1,0).cross(t)
     vertical.normalize()
     axis=t.clone().cross(vertical).normalize()
     for(let j=0;j<n;j++){
       const a=tau*j/n,b=p.clone().addScaledVector(vertical,max(.001,r.x)*cos(a)).addScaledVector(axis,max(.001,r.y)*sin(a))
       const c=typeof paint==='string'?color(paint):paint(u,cos(a),b)
       const down=Math.max(0,-vertical.y*cos(a)-axis.y*sin(a))
       if(m===enamel)c.multiply(new T.Color(1-.38*down,1-.61*down,1-.08*down))
       vert(d,b,c)
       if(i){
         const b=base+(i-1)*n+j,l=base+(i-1)*n+(j+1)%n
         d.ix.push(b,l,b+n,b+n,l,l+n)
       }
     }
   }
 }
 function oval(g:T.Group,pos:V,r:V,paint:Paint,tilt=0,n=10,m:T.Material=enamel,yaw=0){
   if(small)n=n>=16?8:n>=13?6:4
   const d=data(g,m),base=d.p.length/3,lat=Math.ceil(.62*n)
   const rot=new T.Euler(0,yaw,tilt,'YXZ'),p=new T.Vector3(...pos)
   for(let i=0;i<=lat;i++)for(let j=0;j<n;j++){
     const b=pi*(i/lat-.5),a=tau*j/n
     const v=new T.Vector3(r[0]*cos(b)*cos(a),r[1]*sin(b),r[2]*cos(b)*sin(a)).applyEuler(rot).add(p)
     vert(d,v,typeof paint==='string'?color(paint):paint(i/lat,sin(b),v))
     if(i){
       const a=base+(i-1)*n+j,l=base+(i-1)*n+(j+1)%n
       if(i>1)d.ix.push(a,a+n,l)
       if(i<lat)d.ix.push(a+n,l+n,l)
     }
   }
 }
 const hide=ramp('771e2b','ba290b','f85608','ff9c24')
 const plate=ramp('b75318','ffc049','ffed99')
 const maroon=ramp('601120','c42117','9a1022','51142b')
 const horn=ramp('994326','fabe6b','fff2ba','ffdc9c','9c5240')
 const claw=ramp('a3442a','ffc977','fff9cd','df9153')
 const blaze=ramp('cb261c','ff7414','ffce39','ff7820')
 const sides=[-1,1]
 const body=joint(root,'Chest')
 const neck=joint(body,'Neck',[.76,1.21,0])
 const skull=joint(neck,'Head',[.69,1.12,.13])
 const jaw=joint(skull,'Jaw',[.18,-.16,0])
 const mouth=joint(skull,'Breath',[.89,-.31,0])
 const eyes=joint(skull,'Eyes')
 // Heavy shoulder, tucked waist, flame-coloured overlapping belly scutes.
 sweep(body,[[-1.1,.92,0,0],[-.79,.96,0,.35,.39],[-.34,1,0,.48,.48],[.12,1.02,0,.49,.55],[.62,1.07,0,.62,.59],[.95,1.19,0,.61,.54],[1.22,1.28,0,.44,.37],[1.35,1.41,0,0]],
  (u,s)=>blend(s<-.69?'d96a1f':'a6190d',s<-.69?'ffe18b':'ff7409',.42+s*.55),20,3)
 sweep(neck,[[-.34,-.18,0,.39,.48],[.06,-.05,0,.58,.54],[.35,.26,.03,.47,.4],[.45,.57,.06,.37,.34],[.47,.85,.1,.34,.31],[.64,1.07,.13,.3,.27],[.83,1.16,.15,.01]],
   (u,s)=>blend('92161a','ff930e',.58-s*.47).multiplyScalar(1-.3*u),16,3)
 for(const [x,y,w,angle] of [[.03,.582,.29,.0],[.31,.541,.37,.04],[.56,.511,.42,.14],[.785,.561,.43,.32]]){
   oval(body,[x,y,0],[.24,.117,w+.034],plate,angle,12)
 }
 sweep(neck,[[-.113,-.641,0,.03,.142],[.293,-.544,0,.101,.299],[.594,-.238,.016,.11,.287],[.752,.188,.035,.084,.251],[.811,.549,.068,.085,.207],[.854,.878,.106,.075,.191],[.929,1.001,.136,0]],
   (u,s)=>blend('9e2913','ffaf36',.47-.41*s),16)
 for(const [x,y,w,angle] of [[.29,-.552,.354,.59],[.543,-.363,.364,.818],[.679,-.108,.334,1.02],[.758,.127,.305,1.26],[.81,.338,.29,1.39],[.821,.515,.259,1.45],[.842,.667,.246,1.5],[.865,.819,.224,1.43],[.899,.952,.222,1.4]]){
   oval(neck,[x-.01,y,Math.max(y*.12,0)],[.169,.164,w+.066],plate,angle,12)
 }
 for(const [x,y,k] of [[.12,.65,.5],[.1,.4,.42],[.03,.16,.34]]){
   sweep(neck,[[x+.16,y-.09,.04,.048],[x,y,.046,.163,.122],[x-k*.46,y+.21,.02,.115,.095],[x-k,y+.19,0,0]],maroon)
 }
 // A row of layered cheek and chest scales frames the throat.
 for(const sign of sides){
   for(let i=0;i<5;i++){
     const phase=i/4
     const x=.201+.26*phase,y=.093+i*.152,z=(.466-.107*phase)*sign
     sweep(neck,[[x+.097,y+.121,z*.88,0],[x+.039,y+.061,z,.103,.036],[x-.111,y-.024,z*.92,.08,.027],[x-.177,y-.107,z*.82,0]],ramp('ffc633','f77c0b','df3d10','a3190d'),9)
   }
   for(let i=0;i<4;i++){
     const phase=i/3
     const x=.46+.13*phase,y=.236+i*.16,z=(.414-.116*phase)*sign
     sweep(neck,[[x+.072,y+.131,z*.84,0],[x+.039,y+.061,z,.098,.043],[x-.092,y-.03,z,.067,.035],[x-.141,y-.09,z*.967,0]],ramp('ffe154','ffa112','ec5309','bf300b'),9)
   }
 }
 // Carved forehead, bridge and a separate hinged lower mandible.
 oval(skull,[.053,0,0],[.49,.387,.428],hide,-.11,20)
 sweep(skull,[[.11,.072,0,.24,.345],[.31,.012,0,.223,.34],[.53,-.06,0,.144,.29],[.704,-.061,0,.153,.254],[.824,-.072,0,.095,.157],[.874,-.1,0,0]],
   (u,s)=>blend('ab260f','ff8613',s*.52+.49),16,3)
 oval(skull,[.488,-.178,0],[.335,.062,.268],'52102a',-.05,14)
 sweep(jaw,[[-.222,-.01,0,0],[-.031,-.064,0,.171,.308],[.202,-.12,0,.102,.276],[.442,-.122,0,.087,.239],[.567,-.077,0,.086,.166],[.603,-.027,0,0]],(u,s)=>blend('cf5f12','ffdc70',.65+s*.35),14)
 oval(jaw,[.286,-.054,0],[.286,.042,.24],'64112a',0,14)
 oval(jaw,[.343,-.033,0],[.173,.039,.204],ramp('fd3149','ff8291'),-.034)
 for(const s of sides){
   const z=(n:number)=>s*n
   // Eyeliner, teal iris, ink pupil and two bright reflections per eye.
   const a=s*.66
   oval(eyes,[.244,.048,z(.348)],[.212,.181,.077],'461025',-.22,14,enamel,a)
   oval(eyes,[.258,.041,z(.354)],[.181,.154,.08],'fff3cd',-.22,14,enamel,a)
   oval(eyes,[.312,.048,z(.353)],[.133,.149,.076],ramp('70ffff','00c6c7','017787','112343'),-.14,16,gloss,a)
   oval(eyes,[.343,.059,z(.384)],[.086,.11,.062],'081324',-.15,14,gloss,a)
   oval(eyes,[.344,.103,z(.452)],[.039,.038,.029],'ffffff',0,9,light)
   oval(eyes,[.413,.031,z(.407)],[.014,.013,.012],'fffdeb',0,7,light)
   sweep(skull,[[-.36,.233,z(.42),0],[.027,.246,z(.387),.086],[.228,.199,z(.393),.066],[.418,.089,z(.308),.04],[.49,.041,z(.263),0]],ramp('bc1c16','fe6314','ff9c22','ef450d'),10)
   oval(skull,[.678,.066,z(.122)],[.082,.029,.068],'ffa51b',-.14,10)
   oval(skull,[.693,.079,z(.128)],[.056,.022,.045],'5a1420',-.17,10)
   oval(skull,[.738,-.013,z(.202)],[.039,.024,.025],'8a2014',-.64,9)
   sweep(skull,[[.318,-.112,z(.29),0],[.034,-.128,z(.365),.103],[-.188,-.08,z(.458),.118],[-.47,.028,z(.504),0]],ramp('ffb62a','ff7512','e3420e','a91c13'),10)
   sweep(skull,[[.147,-.191,z(.246),.049],[-.142,-.212,z(.324),.086],[-.42,-.174,z(.396),0]],blaze,9)
   oval(skull,[-.005,.023,z(.298)],[.248,.239,.156],hide,.1,14)
   sweep(skull,[[.016,.222,z(.22),.08],[-.214,.344,z(.28),.161],[-.445,.419,z(.328),.137],[-.707,.423,z(.39),.093],[-.843,.556,z(.444),.061],[-.873,.755,z(.481),0]],horn,13,3)
   sweep(skull,[[.01,.209,z(.141),.061],[-.172,.246,z(.246),.146],[-.396,.275,z(.34),.102],[-.676,.257,z(.382),0]],maroon)
   sweep(skull,[[.257,.183,z(.102),.048],[.084,.324,z(.187),.099],[-.2,.482,z(.218),0]],maroon)
   for(const x of [.34,.48,.64]){
     const w=.32-x*.139,h=x===.64 ? .126 : .07
     sweep(skull,[[x,-.147,z(w),.049],[x+.019,-.174,z(w),.044],[x+.014,-.177-h,z(w-.022),0]],claw,8)
   }
   for(const x of [.31,.473])sweep(jaw,[[x,-.096,z(.197),.039],[x+.022,.008,z(.206),0]],'fff1c4',8)
 }
 for(const [x,y,l] of [[.364,.189,.153],[.208,.276,.274],[.032,.343,.362],[-.16,.293,.411]]){
   sweep(skull,[[x+.071,y-.146,0,.064],[x,y,0,.111],[x-.098,y+l*.57,0,.084],[x-l,y+l*.79,0,0]],maroon)
 }
 // Webs span the curved fingers, receding in a crescent at the trailing edge.
 const wings=sides.map(s=>{
   const wing=joint(body,s>0?'WingNear':'WingFar',[.514,1.43,s*.31])
   const wrist:V=[-.484,1.135,s*.48]
   const fold:V=[-.525,.438,s*.276]
   sweep(wing,[[0,0,0,.174],[...fold,.119],[...wrist,.089],[-.549,1.331,s*.519,.062],[-.839,1.47,s*.59,0]],ramp('aa2b09','eb5810','e14a11','ffa033','83131a'),12)
   const tips:V[]=[[-1.99,.912,s*.795],[-1.888,.326,s*.98],[-1.214,.022,s*1.043],[-.667,.089,s*.769],[-.113,-.02,s*.246]]
   const ribs=tips.map((tip,i)=>{
     const bend:V=[wrist[0]*.5+tip[0]*.5-.132,wrist[1]*.5+tip[1]*.5+[.197,.155,.078,.032,-.093][i],s*(.24+Math.abs(tip[2])*.5+.051)]
     const tip2:V=[tip[0]+.014,tip[1]+.019,tip[2]]
     sweep(wing,[[...wrist,.092],[...bend,i===0 ? .076 : .043],[...tip2,.022],[...tip,0]],ramp('93261a','f36a0f','d8370e','871622'),9,4)
     return curve([wrist,bend,tip2])
   })
   const web=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.83})
   const d=data(wing,web),length=small?5:12,width=small?4:10,stride=width+1
   for(let i=0;i<4;i++){
     const base=d.p.length/3
     for(let a=0;a<=length;a++)for(let b=0;b<=width;b++){
       const u=a/length,v=b/width,bend=sin(pi*v),p=ribs[i].getPoint(u).lerp(ribs[i+1].getPoint(u),v)
       p.y+=bend*u**4*[.229,.276,.22,.161][i]
       p.x+=bend*u**4*[.109,.088,.046,-.03][i]
       p.z+=s*(.085*sin(pi*u)-.008)*bend
       const c=blend('ce3414','ff9c19',min(1,u*2.1))
       c.lerp(color('ffec6a'),u*.56+bend*.42).lerp(color('b22e09'),.45*(1-bend)**3)
       vert(d,p,c)
       if(a&&b){
         const q=base+a*stride+b
         if(a>1)d.ix.push(q-stride-1,q-1,q)
         d.ix.push(q-stride-1,q,q-stride)
       }
     }
   }
   return wing
 })
 const legs:{upper:T.Group,lower:T.Group,x:number,y:number,z:number,v:number,s:number}[]=[]
 for(const rear of [true,false])for(const s of sides){
   const x=(rear ? -.624 : .892)-.105*s,y=rear ? .986 : 1.132,z=s*(rear ? .352 : .411)
   const name=(rear?'Hind':'Front')+(s>0?'Near':'Far')
   const upper=joint(body,name+'Arm',[x,y,z])
   const lower=joint(root,name+'Foot')
   const v=rear?1:-1,ku=rear ? .442 : .505
   oval(upper,[0,0,0],[.383,.382,.335],hide,.07*v,13)
   sweep(upper,[[0,.239,0,.102],[.018,0,s*.035,.346,.305],[.135*v,-ku*.69,s*.129,.313,.286],[.164*v,-ku,s*.139,.253],[.146*v,-ku-.152,s*.147,.166],[.14*v,-ku-.204,s*.155,.001]],(u)=>blend('aa2117','ff8814',1-u*.794),12)
   sweep(lower,[[.186*v,y-ku+.12,0,.001],[.137*v,y-ku,.001,.209],[.085*v,.351,s*.065,.236],[-.024*v,.204,s*.076,.246],[0,.091,s*.071,.13]],ramp('822136','c4310e','ee5611','c4350c','ff7613'),14)
   oval(lower,[.024,.149,s*.093],[.351,.148,.321],hide,0,12)
   for(let i=-1;i<=1;i++){
     const dx=.244-.082*Math.abs(i),dz=.211*i+s*.079
     oval(lower,[dx,.154,dz],[.178,.142,.137],hide,-.138,9)
     sweep(lower,[[dx+.099,.131,dz,.07],[dx+.14,.142,dz,.108],[dx+.262,.112,dz+.035*i,.077],[dx+.347,.018,dz+.063*i,0]],claw,8)
   }
   oval(upper,[.146*v,-ku,s*.145],[.241,.2,.216],ramp('a82414','ce3810','f77312'),0,11)
   for(let j=0;j<3;j++){
     const fx=.065-.126*j
     sweep(upper,[[fx+.083,.099,s*.283,.054],[fx,.133,s*.316,.08,.051],[fx-.097,.057,s*.353,0]],blaze,7)
   }
   for(let row=0;row<2;row++)for(let j=0;j<3;j++){
     const x0=.154*v+.139*(j-1)-.048*row*v
     const y0=-ku+.272-.142*row
     const z0=(.38+.012*row-.026*Math.abs(j-1))*s
     sweep(upper,[[x0-.035*v,y0+.105,z0*.915,.027,.024],[x0,y0,z0,.093,.048],[x0+.047*v,y0-.115,z0*.99,0]],ramp('ffa623','f7680e','b9380c'),8)
   }
   for(let row=0;row<2;row++){
     const y0=.282+row*.11
     sweep(lower,[[.175-.065*v,y0+.092,.254*s,.024,.016],[.072*v,y0+.029,.283*s,.094,.041],[-.086+.068*v,y0-.04,.253*s,0]],ramp('ff9626','eb490d','a71f0e'),8)
   }
   legs.push({upper,lower,x,y,z,v,s})
 }
 const tail=joint(body,'Tail',[-.43,.95,0])
 sweep(tail,[[.235,.003,0,.16],[0,0,0,.414],[-.416,-.134,0,.322],[-.907,-.33,0,.244],[-1.276,-.333,.036,.207],[-1.535,-.211,.088,.165],[-1.673,.054,.124,.128],[-1.675,.321,.143,.105],[-1.491,.623,.152,.04]],
   (u,s)=>blend(s>.52?'ffba34':'d43e0f',s>.52?'fedb6a':'ff7f0c',u),14,3)
 for(const [x,y,k] of [[-.409,.184,.34],[-.79,-.006,.294],[-1.102,-.12,.216],[-1.386,-.125,.174],[-1.579,.013,.126]]){
   sweep(tail,[[x+.161,y-.087,.031,.033],[x,y-.022,.041,.122],[x-.109,y+k*.518,.044,.082],[x-k,y+k*.438,.047,0]],maroon,9)
 }
 for(const sign of sides)for(let i=0;i<5;i++){
   const u=i*.25,x=-.508-.941*u,y=-.062-.581*u+.427*u*u,z=(.302-.151*u)*sign+.057*u
   sweep(tail,[[x+.095,y+.06,z*.89,0],[x,y+.055,z,.104,.058],[x-.171,y-.02,z*.947,0]],ramp('ff7415','ee5312','b32610'),9)
 }
 const flame=joint(tail,'Ember',[-1.648,.301,.143])
 sweep(flame,[[.031,.016,0,0],[.026,.197,0,.212],[.037,.412,0,.192],[-.05,.681,0,.11],[.187,.784,0,.074],[.32,.98,0,0]],ramp('d13223','ff5b02','fb8308','ff3300'),9,3,light)
 for(const s of sides){
   const z=s*.233
   sweep(flame,[[-.026,.005,.11*z,.047],[.101,.211,.107*z,.16],[.224,.28,.22*z,.087],[.369,.553,.166*z,0]],ramp('f74a02','ff8704','ff3513'),9,3,light)
   sweep(flame,[[-.021,.112,.1*z,.111],[-.206,.238,.087*z,.148],[-.349,.461,.185*z,.056],[-.389,.658,.26*z,0]],ramp('ff9e06','ff5301','e71d21'),9,3,light)
   sweep(flame,[[-.039,-.022,.35*z,0],[-.096,.255,.28*z,.165,.106],[-.229,.487,.28*z,.108,.076],[-.18,.764,.22*z,.076],[.066,.945,.19*z,.083],[.037,1.136,0,0]],ramp('a61a10','ff6907','ffbe17','ff6208','ff7905'),9,3,light)
   sweep(flame,[[-.097,-.013,.49*z,.011],[.018,.267,.89*z,.146,.064],[.056,.451,.93*z,.13,.046],[-.07,.619,.61*z,.066],[-.101,.817,.36*z,0]],ramp('ffd300','ffff76','ffe32a','ff7404'),9,3,light)
   sweep(flame,[[-.037,.014,.67*z,0],[.038,.261,1.18*z,.066,.031],[.003,.481,1.14*z,.016],[-.08,.618,.99*z,0]],ramp('fffda1','ffffff','fff684','ffca22'),8,2,light)
 }
 for(const [group,list] of parts)for(const [material,d] of list){
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(d.p,3))
   geo.setAttribute('color',new T.Float32BufferAttribute(d.c,3))
   geo.setIndex(d.ix);geo.computeVertexNormals()
   if(material===enamel){
     const n=geo.getAttribute('normal'),c=geo.getAttribute('color')
     for(let i=0;i<n.count;i++){
       const dark=.44*Math.max(0,.25-n.getY(i))
       const warm=Math.max(0,n.getY(i))**2*.164
       c.setXYZ(i,min(1,c.getX(i)*(1-dark+warm)),min(1,c.getY(i)*(1-1.36*dark+warm)),min(1,c.getZ(i)*(1-.44*dark)+.022*dark))
     }
   }
   const mesh=new T.Mesh(geo,material)
   mesh.name=group.name+'Surface'+group.children.length
   mesh.castShadow=mesh.receiveShadow=material!==light
   group.add(mesh)
 }
 parts.clear()
 function pose(mode:Mode,t:number,progress:number){
   const a=tau*progress,breath=sin(2.1*t)
   const air=mode==='flight'?1:0,walk=mode==='walk'?1:0
   const attack=mode==='strike'?max(0,sin(pi*min(1,max(0,(progress-.19)/.84))))**.68:0
   const ready=mode==='strike'?sin(pi*min(1,progress/.387)):0
   const beat=air*sin(a)
   const lift=.027*breath-walk*.043*cos(2*a)-ready*.065
   body.position.set(.121*attack,lift,0)
   neck.rotation.z=.023*breath+ready*.16-.34*attack
   skull.rotation.set(-.09,-.58+.53*attack+.044*sin(t*1.89),-.052+attack*.4+ready*.071,'YXZ')
   jaw.rotation.z=-.082-.045*breath-attack*.694
   eyes.scale.y=1-.93*max(0,cos(t*1.388+2.1))**148
   tail.rotation.y=.15*sin(t*2.61)+walk*.122*sin(a)
   tail.rotation.z=.052*breath-attack*.086
   flame.scale.set(1+.1*sin(t*6.59),1+.077*sin(t*9.93),1)
   flame.rotation.z=.105*sin(t*5.13)
   wings.forEach((g,i)=>{
     const s=sides[i]
     g.rotation.set(s*(.038*sin(t*2.1-.45)+air*(.39+.709*sin(a))+.198*attack),s*.057,-.113-.058*breath+.055*walk*sin(a)+.108*attack)
   })
   for(const {upper,lower,x,y,z,v,s} of legs){
     const phase=a+(s>0?pi:0)+(v>0?.64*pi:0)
     const dx=.223*walk*sin(phase)+.133*attack*(v<0?1:0)-air*.178
     const rise=.165*max(0,walk*cos(phase))+air*(.227+.042*beat)
     upper.rotation.z=dx*1.273
     lower.position.set(x+dx,rise,z+.139*s)
     lower.rotation.z=.094*max(0,walk*cos(phase))-air*.264
     lower.scale.y=1+(lift-rise)*.96
   }
 }
 pose('idle',0,0)
 return {root,pose,mouth}
}
