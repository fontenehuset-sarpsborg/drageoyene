// Ember Den • hand-built to match the three Havly habitat illustrations.
import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'

const {PI,sin,cos}=Math
const V=(x:number,y:number,z:number)=>new T.Vector3(x,y,z)
const col=(hex:number)=>new T.Color(hex)
const ash=0x483952, basalt=0x615571, granite=0x827189, stone=0xb09787
const gold=0xffb72d, sun=0xffe183, brass=0xbc6113, cream=0xffe1a8, silver=0xc6c5db
const coal=0x240f22, red=0xb2132c, ruby=0xff3440
const orange=0xff580b, yellow=0xffb512, whiteHot=0xffffa7

export function makeDen(tier:number):T.Group {
 const root=new T.Group()
 root.name='Ember Den '+tier
 const royal=tier===3, tall=tier>1
 const trim=tier===2?silver:gold
 const lift=royal ? .714 : tall ? .459 : 0
 const solid=new T.MeshStandardMaterial({vertexColors:true,roughness:.76,metalness:.04,side:T.DoubleSide})
 const lava=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 solid.name='Carved basalt, bone and hammered brass'
 lava.name='Molten veins'
 const batches:T.BufferGeometry[][]=[[],[]]
 let seed=124
 function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
 function add(g:T.BufferGeometry,c:number,lit=false){
   if(g.index)g=g.toNonIndexed()
   if(!g.attributes.normal)g.computeVertexNormals()
   if(!g.attributes.color){
    const {position}=g.attributes,a=[]
    const color=col(c)
    for(let i=0;i<position.count;i++)a.push(color.r,color.g,color.b)
    g.setAttribute('color',new T.Float32BufferAttribute(a,3))
   }
   g.deleteAttribute('uv')
   batches[lit?1:0].push(g)
 }
 function panel(left:T.Vector3[],right:T.Vector3[],colors:T.Color[],lit=false){
   const a:number[]=[],b:number[]=[]
   function tri(x:T.Vector3,y:T.Vector3,z:T.Vector3,c:T.Color,d:T.Color,e:T.Color){
     a.push(x.x,x.y,x.z,y.x,y.y,y.z,z.x,z.y,z.z)
     b.push(c.r,c.g,c.b,d.r,d.g,d.b,e.r,e.g,e.b)
   }
   for(let i=1;i<left.length;i++){
     const j=i-1
     if(left[i].distanceToSquared(right[i])>1e-10)tri(left[j],left[i],right[i],colors[j],colors[i],colors[i])
     if(left[j].distanceToSquared(right[j])>1e-10)tri(left[j],right[i],right[j],colors[j],colors[i],colors[j])
   }
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(a,3))
   g.setAttribute('color',new T.Float32BufferAttribute(b,3))
   add(g,0,lit)
 }
 // Sections run around Y. Offsets between rings shape the bevels and rock faces.
 function lathe(rings:number[][],sides=10,lit=false,offset=0){
   const edge=(a:number)=>rings.map(([x,y,z,r,rz])=>V(x+sin(a)*r,y,z+cos(a)*rz))
   for(let i=0;i<sides;i++){
    const a=offset+2*PI*i/sides,b=a+2*PI/sides
    const tone=lit?1:.92+.08*cos(a*3)
    panel(edge(b),edge(a),rings.map(s=>col(s[5]).multiplyScalar(tone)),lit)
   }
 }
 function cylinder(x:number,y:number,z:number,r:number,h:number,c:number,rt=r,n=12,lit=false){
   const g=new T.CylinderGeometry(rt,r,h,n).translate(x,y+h/2,z)
   add(g,c,lit)
 }
 function band(x:number,y:number,z:number,r:number,h:number,c:number,n=12){
   lathe([[x,y,z,r*.86,r*.86,brass],[x,y+h*.21,z,r,r,c],[x,y+h*.8,z,r,r,c],[x,y+h,z,r*.83,r*.83,c===silver?0xffffff:sun]],n)
 }
 function rock(x:number,y:number,z:number,r:number,h:number,rz:number,c:number,dx=0,dz=0,lit=0){
   const side=rand()*.13+.84
   lathe([[x,y,z,r*.74,rz*.74,coal],[x,y+h*.14,z,r,rz,ash],[x+dx,y+h*.81,z+dz,r*side,rz*side,c],
     [x+dx,y+h,z+dz,r*.68,rz*.68,lit||c],[x+dx,y+h*1.045,z+dz,0,0,lit||(c===ash?basalt:c===basalt?granite:c)]],5+Math.floor(rand()*3),false,rand())
 }
 function jewel(x:number,y:number,z:number,w:number,h:number,d:number,c:number,lit=false){
   add(new T.OctahedronGeometry(1).scale(w,h,d).translate(x,y,z),c,lit)
 }
 function rim(points:number[][],r:number,c:number,lit=false){
   const path=new T.CatmullRomCurve3(points.map(([x,y,z])=>V(x,y,z)))
   add(new T.TubeGeometry(path,Math.max(4,points.length*2),r,6,false),c,lit)
 }
 function plate(path:number[][],z:number,thick:number,c:number,b=.01,lit=false){
   const shape=new T.Shape(path.map(([x,y])=>new T.Vector2(x,y)))
   const g=new T.ExtrudeGeometry(shape,{depth:thick,bevelSegments:1,bevelSize:b,bevelThickness:b,bevelEnabled:b>0})
   g.translate(0,0,z)
   add(g,c,lit)
 }
 function flame(x:number,y:number,z:number,h:number){
   const f=new T.Group()
   f.name='Flame'
   f.userData.flame=true
   f.position.set(x,y,z)
   const start=batches[1].length
   for(const s of [-1,1,0]){
    const o=s*.17,a=s ? .69 : 1
    const p=(r:number,l:number,dx:number,c:number)=>[(o+dx)*h,l*a*h,0,r*h,r*h,c]
    lathe([p(.10,0,0,whiteHot),p(.17,.26,.02,yellow),p(.11,.52,-.026,yellow),p(.061,.77,.065,orange),p(0,1,-.02+s*.13,0xef2d00)],7,true)
   }
   lathe([[0,0,0,.18*h,.21*h,whiteHot],[0,.20*h,0,.19*h,.20*h,whiteHot],[0,.46*h,.15*h,0,0,yellow]],8,true)
   const bits=batches[1].splice(start)
   const fire=new T.Mesh(mergeGeometries(bits),lava)
   fire.name='Hearthlight'
   f.add(fire)
   root.add(f)
 }
 // Raised island rim. Missing blocks form spillways down the sides.
 cylinder(0,-.05,0,1.53,.22,ash,1.72,22)
 cylinder(0,.16,0,1.69,.074,orange,1.61,22,true)
 for(let i=0;i<24;i++){
   if([3,4,20,21].includes(i))continue
   const a=2*PI*i/24
   rock(sin(a)*1.55,-.01,cos(a)*1.55,.31,.22+.11*rand(),.29,i<4||i>20?stone:granite)
 }
 // Molten path from the summit through ledges, with a yellow-hot core.
 const heat:T.Vector3[]=[]
 function flow(path:number[][],width:number,side=false){
   const center=path.map(([x,y,z])=>V(x,y,z))
   const hot=[0xf13806,0xfb4707,0xff800b,0xffb50a,0xffec7a]
   const pt=(k:number)=>path.map(([x,y,z,w],i)=>{
    const d=center[Math.min(i+1,path.length-1)].clone().sub(center[Math.max(0,i-1)]).normalize()
    const a=2*PI*k/12
    const v=(side?V(0,d.z,-d.y):V(d.y,-d.x,0)).normalize()
    const front=v.clone().cross(d)
    return center[i].clone().addScaledVector(v,w*width*sin(a)).addScaledVector(front,cos(a)*width*1.5)
   })
   for(let k=0;k<12;k++){
    const ix=4-Math.min(4,Math.min(k,11-k,Math.abs(5-k),Math.abs(6-k))*2)
    panel(pt(k),pt(k+1),path.map((_,j)=>col(j===path.length-1?yellow:hot[ix])),true)
   }
   for(let j=0;j<center.length-1;j++)for(let k=0;k<3;k++){
     heat.push(center[j].clone().lerp(center[j+1],k/3))
   }
 }
 const summit=2.18+lift*1.28
 rock(0,.15,-.36,1.31,1.57+lift,1.15,ash)
 for(let i=0;i<11;i++){
   const a=(.3+i*.14)*PI
   const x=sin(a),z=cos(a)
   rock(x*1.17,.12,z*1.11-.06,.49,.85+rand()*.74+lift,.47,basalt,-x*.19,-z*.12)
 }
 for(const s of [-1,1]){
   rock(s*.82,.23,-.29,.64,1.46+lift,.93,basalt,-s*.19)
   rock(s*.42,.62,-.48,.56,1.42+lift,.69,ash,-s*.14)
   rock(s*1.03,.2,.48,.48,1.35+lift,.51,basalt,-s*.18)
   rock(s*1.34,.16,.43,.29,.95+lift*.35,.39,granite,-s*.07)
   rock(s*1.21,.17,.96,.33,.49,.4,basalt)
   rock(s*.68,.15,1.03,.31,.60+lift*.58,.36,basalt,s*.04)
   const fall=[[.94,1.12+lift,.39,.59],[.94,1.345+lift,.674,.73],[1.015,1.29+lift,.811,.85],
    [1.057,.807,.891,1],[1.108,.656,.967,.89],[1.151,.608,1.157,1.19],[1.16,.509,1.238,1],[1.16,.16,1.285,.86],
    [1.15,.105,1.32,1.06],[1.137,.076,1.38,1.18],[1.125,.046,1.406,.75]]
   flow(fall.map(([x,y,z,w])=>[s*x,y,z,w]),.127)
   rock(s*.94,.36,.68,.27,1.04+lift,.19,ash)
   const sill=1.272+lift
   // The mouths of the falls are dark, chipped stone spouts.
   for(const d of [-1,1]){
     rock(s*(1.018+.174*d),sill-.332,.844,.081,.375,.096,basalt)
   }
   rock(1.006*s,sill-.02,.799,.249,.149,.134,ash)
   rock(1.30*s,.154,.951,.161,.482,.17,ash)
   rock(.893*s,.172,1.028,.145,.513,.215,basalt)
   cylinder(s*1.13,.031,1.296,.177,.079,yellow,.141,8,true)
   rock(s*1.11,.069,1.07,.25,.39,.23,ash)
   for(const k of [-1,1]){
     rock(s*(1.149+k*.14),.03,1.28,.108,.19,.113,basalt)
     rock(s*(1.043+k*.21),.23,.77,.16,.66+lift*.97,.16,granite)
   }
   for(const k of [0,1,2]){
    const x=1.33+rand()*.29
    rock(x*s,.11,.53+rand()*.27,.19,.43+k*.13,.20,ash)
   }
 }
 rock(.004,1.05,-.49,.723,summit-1.05,.69,basalt,.05,-.048)
 rock(-.41,.91,-.245,.412,.865+lift,.45,granite,.088,-.026)
 cylinder(.054,summit,-.53,.47,.062,orange,.42,13,true)
 cylinder(.06,summit+.061,-.55,.32,.01,yellow,.31,12,true)
 for(const [x,z,r] of [[.12,-.49,.115],[-.067,-.50,.046],[.202,-.639,.039]]){
   add(new T.SphereGeometry(r,9,4).scale(1,.41,1).translate(x,summit+.075,z),0xffea55,true)
 }
 for(let i=0;i<11;i++){
   const a=i*PI*2/11
   if(i===0||i===6)continue
   rock(.05+.459*sin(a),summit-.19,-.53+.443*cos(a),.19,.24+.155*rand(),.203,i%2?ash:basalt)
 }
 flow([[.045,summit+.055,-.17,.68],[.04,summit+.05,-.051,.95],[.01,summit-.12,.017,.65],
    [-.055,1.88+lift,.117,.61],[-.08,1.72+lift,.176,.38],[-.095,1.56+lift,.245,.02]],.109)
 flow([[-.04,summit+.053,-.768,.52],[-.084,summit+.025,-.957,.96],[-.129,summit-.106,-1.069,.97],
    [-.12,1.59+lift,-1.176,.67],[-.2,1.38+lift,-1.28,1],[-.29,1.255+lift,-1.459,.73],
    [-.38,1.06+lift,-1.55,.75],[-.38,.64,-1.606,1.12],[-.47,.25,-1.596,1.19],[-.54,.16,-1.576,.68]],.114)
 rock(-.174,.31,-1.23,.377,.98+lift,.41,ash)
 rock(-.37,.17,-1.378,.281,.78,.253,basalt)
 for(const s of [-1,1]){
   rock(s*1.31,.175,-.17,.35,.78+lift*.41,.382,ash)
   flow([[s*1.085,1.28+lift,-.13,.26],[s*1.275,1.18+lift*.72,-.18,.78],
     [s*1.384,.94+lift*.42,-.245,1],[s*1.49,.885+lift*.35,-.21,1.05],
     [s*1.535,.76+lift*.31,-.20,.89],[s*1.554,.32,-.26,.74],[s*1.562,.15,-.28,1.42]],.084,true)
   for(let i=0;i<4;i++){
     const a=(.127*i+.216)*PI
     const x=sin(a),z=-cos(a)
     rock(s*x*1.23,.19,z*1.33-.087,.38,.57+rand()*.22,.38,basalt,-s*x*.10,-z*.06)
   }
 }
 // Vault. Alternating stones surround the hearth, which is recessed behind the arch.
 const floor=.38+lift*.44, spring=floor+.43+lift*.42
 for(let i=0;i<4;i++){
   const z=1.67-i*.20,y=.16+i*(floor-.16)/3
   const r=.44+rand()*.05
   lathe([[0,.1,z,r,.23,ash],[0,y+.04,z,r,.23,granite],[0,y+.092,z,.9*r,.196,stone],[0,y+.094,z,0,0,stone]],8)
 }
 const arc=(a:number,r:number)=>[r*cos(a),spring+r*sin(a)]
 const lip=royal?1.18:1.12
 for(let j=0;j<7;j++){
   const a=j*PI/7+.034,b=(j+1)*PI/7-.034,outer=.80+.05*rand()
   plate([arc(a,.514),arc(b,.514),arc(b,outer),arc(a,outer)],.57,lip-.55,j%2?basalt:ash,.027)
   if(tall)plate([arc(a,.54),arc(b,.54),arc(b,.60),arc(a,.60)],lip+.018,.03,trim)
 }
 for(const s of [-1,1]){
   for(const j of [0,1]){
    const x=s*.66,y=floor+(spring-floor)*.5*j
    rock(x,y-.065,1,.22,(spring-floor)*.5+.10,.22,ash)
   }
   if(tall)cylinder(.566*s,floor,1.17,.052,spring-floor,trim)
 }
 const hollow=[[.54,floor],...Array.from({length:15},(_,i)=>arc(i*PI/14,.54)),[-.54,floor]]
 plate(hollow,.965,.008,coal)
 const furnace=[.016,.161,.29,.485,.712,.85,.981]
 for(const s of [-1,1]){
   const face=furnace.map(p=>V(0,floor+p*(spring+.537-floor),1.026))
   const edge=face.map(v=>V(s*Math.min(.542,Math.sqrt(Math.max(0,.549**2-Math.max(0,v.y-spring)**2))),v.y,1.015))
   panel(face,edge,[whiteHot,yellow,orange,0xa23612,0x661724,0x461722,coal].map(col),true)
 }
 for(const s of [-1,1]){
   // Prismatic inclusions in the stone catch the reflected heat at the jamb.
   for(let i=0;i<4;i++){
     const xx=s*(.315+i*.06), y=floor+.12+i*.086
     plate([[xx,y-.033],[xx+s*.016,y+.154],[xx+s*.036,y+.218],[xx+s*.045,y+.084]],1.035,.002,0xfb5a0a,0,true)
   }
   const edge=[[s*.54,floor+.07,1.13],[s*.54,spring,1.13],[s*.47,spring+.235,1.13],[s*.25,spring+.46,1.13],[0,spring+.54,1.13]]
   panel(edge.map(([x,y,z])=>V(x,y,z)),edge.map(([x,y])=>V(x,y,.887)),[orange,0xa43e16,0x692511,coal,coal].map(col))
 }
 flame(0,floor+.092,1.076,.66+lift*.44)
 // Ivory horns curve out of a pair of heavy, chased metal cuffs.
 const crown=1.53+lift*1.39
 for(const s of [-1,1]){
   const horn=[[.64,-.15,.29],[.77,.02,.27],[.915,.24,.235],[.92,.41,.19],[.87,.58,.145],[.76,.70,.106],[.59,.75,.055],[.40,.74,0]]
   const h=(a:number)=>horn.map(([x,y,r],j)=>{
    const [u,v]=horn[Math.max(j-1,0)],[p,q]=horn[Math.min(j+1,horn.length-1)]
    const d=Math.atan2(p-u,q-v)
    return V(s*(x+sin(a)*r*cos(d)),crown+y-sin(a)*r*sin(d),.30+cos(a)*r)
   })
   for(let k=0;k<14;k++){
    const shade=.755+.245*cos(k*PI/7)
    panel(h(k*PI/7),h((k+1)*PI/7),horn.map((_,i)=>col(i===0?0xbe7244:i<4?cream:0xfff4ce).multiplyScalar(shade)))
   }
   cylinder(.805*s,crown-.095,.30,.314,.23,tier===2?0x655c70:brass,.315)
   for(const d of [-.1,.105])band(.805*s,crown+d,.30,.345,.054,trim)
   for(let j=-2;j<=2;j++){
    const a=j*.56
    jewel(s*.805+sin(a)*.314,crown+.025,.3+cos(a)*.314,.068,.086,.054,trim)
   }
 }
 function banner(x:number,y:number,z:number,k:number){
   const p=(s:number)=>[[-.25,0],[.25,0],[.25,-.69],[0,-.52],[-.25,-.69]].map(([u,v])=>[x+u*k*s,y+v*k*s])
   plate(p(1),z,.022,gold)
   plate(p(.91),z+.029,.017,red)
   rim([[x-.34*k,y+.04,z],[x,y+.02,z],[x+.34*k,y+.04,z]],.047*k,brass)
   for(let i=0;i<3;i++){
    const a=i*PI*2/3
    const pts=[[0,.182],[.074,.045],[.044,-.035],[-.044,-.035],[-.074,.045],[0,.182]]
    rim(pts.map(([u,v])=>[x+k*(u*cos(a)+v*sin(a)),y-.255*k+k*(v*cos(a)-u*sin(a)),z+.079]),.019*k,sun)
   }
 }
 for(const s of [-1,1]){
   // Paired brass studs and knot mount secure the horns to the summit ledge.
   for(const j of [-1,1])jewel(s*.817+j*.188,crown-.118,.611,.05,.075,.041,trim)
   const q=(cx:number,yy:number,cz:number,w:number)=>new T.DodecahedronGeometry(w,0).scale(1,.63,.97).translate(cx,yy,cz)
   for(let j=0;j<7;j++){
      const a=(.14+j*.127)*PI
      const r=1.665+rand()*.042
      add(q(sin(a)*s*r,.16,-cos(a)*r,.087+rand()*.057),j%3?granite:ash)
   }
 }
 if(!royal){
   rock(0,spring+.49,.67,.49,.48,.54,ash)
   banner(0,spring+.918,1.17,.844)
 }
 else {
   // Golden crest and a basalt dragon mask over the portal.
   const y=spring+.957
   rock(0,y-.24,.54,.77,.82,.73,ash,0,.04)
   rock(0,y-.19,1.12,.42,.36,.30,basalt)
   for(const s of [-1,1]){
    rock(.41*s,y-.09,.88,.32,.42,.35,basalt)
    const eye=[[.14,.09],[.57,.28],[.43,.074],[.27,.03]]
    plate([[s*.085,y+.036],[s*.16,y-.055],[s*.492,y-.001],[s*.596,y+.239],[s*.351,y+.314]],1.03,.237,ash,.023)
    plate(eye.map(([u,v])=>[s*u,y+v]),1.273,.032,orange,.01,true)
    jewel(s*.344,y+.12,1.314,.057,.065,.03,whiteHot,true)
    plate([[.1,.15],[.54,.36],[.63,.52],[.26,.42]].map(([u,v])=>[s*u,y+v]),1.07,.22,basalt,.02)
    jewel(.18*s,y+.034,1.376,.091,.063,.081,ash)
    jewel(.18*s,y+.034,1.425,.061,.039,.038,coal)
    for(let k=0;k<3;k++)cylinder(s*(.08+.146*k),y-.28-k*.056,1.26,.008,.146+k*.074,cream,.069,7)
    rock(s*.858,y-.69,.847,.285,.694,.36,ash)
    banner(s*.83,y-.027,1.195,.81)
   }
   const crownShape=[[-.44,.41],[-.61,.91],[-.31,.73],[0,1.20],[.31,.73],[.61,.91],[.44,.41],[0,.53]]
   plate(crownShape.map(([x,v])=>[x,y+v]),.59,.422,brass,.042)
   plate(crownShape.map(([x,v])=>[x*.955,y+v]),.539,.513,gold,.019)
   for(const z of [.525,1.075]){
     for(const s of [-1,1]){
       rim([[.46*s,y+.438,z],[.46*s,y+.593,z],[.61*s,y+.91,z]],.026,sun)
       plate([[.275*s,y+.684],[.23*s,y+.62],[.34*s,y+.486],[.437*s,y+.688]],z,.016,brass,.004)
       jewel(.342*s,y+.628,z+.023,.056,.074,.045,0xf24a22)
       jewel(.566*s,y+.904,z,.068,.093,.068,sun)
     }
   }
   rim([[-.46,y+.4,1.08],[0,y+.535,1.085],[.46,y+.4,1.08]],.046,sun)
   for(const s of [-1,1]){
     rim([[s*.28,y+.718,1.082],[s*.145,y+.95,1.082],[0,y+1.205,1.082]],.022,sun)
     plate([[s*.508,y+.152],[s*.893,y+.376],[s*1.263,y+.599],[s*1.207,y+.345],[s*.936,y+.115],[s*.59,y+.005]],.566,.112,gold,.025)
     plate([[s*.656,y+.124],[s*1.173,y+.492],[s*1.129,y+.342],[s*.868,y+.112]],.699,.026,brass,.013)
     plate([[s*.867,y+.212],[s*1.266,y+.624],[s*1.176,y+.266],[s*.839,y+.091]],.361,.082,gold,.005)
   }
   jewel(0,y+.84,1.09,.21,.316,.106,sun)
   jewel(0,y+.84,1.09,.175,.295,.106,brass)
   jewel(0,y+.84,1.125,.14,.24,.118,ruby)
   jewel(-.027,y+.916,1.22,.044,.057,.015,0xffddad,true)
 }
 for(const s of [-1,1]){
   // Tier two adds lanterns. The final tier replaces the caps with cauldrons.
   if(tall){
    const x=s*.805,z=1.37
    cylinder(x,.065,z,.237,.51,basalt,.214,9)
    band(x,.23,z,.274,.095,trim)
    band(x,.49,z,.267,.076,trim)
    if(royal){
      cylinder(x,.565,z,.152,.19,brass,.273)
      band(x,.69,z,.285,.079,gold)
      flame(x,.76,z,.43)
    }else{
      cylinder(x,.57,z,.14,.282,yellow,.151,8,true)
      for(let j=0;j<5;j++)cylinder(x+.151*sin(j*PI*.4),.555,z+.151*cos(j*PI*.4),.021,.34,brass,.021,5)
      band(x,.837,z,.232,.057,brass,8)
      cylinder(x,.867,z,.235,.161,silver,.054,8)
      jewel(x,1.05,z,.055,.10,.055,gold)
    }
   }
   for(const [bx,z,y] of [[tall?1.43:.70,tall ? .786 : 1.42,.33],[1.47,-.76,.33],[.751,-1.31,.336],[1.485,.41,.36],[1.02,-1.05,.356]]){
   const x=s*bx
   for(let j=0;j<5;j++){
    const a=j*1.56
    const sprig=new T.OctahedronGeometry(1).scale(.073,.21,.048).rotateZ(-.58).rotateY(a)
    add(sprig.translate(x+.087*cos(a),y,z-.087*sin(a)),j%2?0x609132:0xacc843)
   }
   }
 }
 for(const [n,list] of batches.entries()){
   const m=new T.Mesh(mergeGeometries(list),n?lava:solid)
   m.name=n?'Lava cascade':'Emberstone'
   m.castShadow=!n
   m.receiveShadow=!n
   if(!n){
     // Bake a little bounced light into the rock faces, avoiding runtime point lights.
     const {position,color}=m.geometry.attributes
     const v=new T.Vector3()
     for(let j=0;j<position.count;j++){
       v.fromBufferAttribute(position,j)
       let d=1
       for(const p of heat)d=Math.min(d,p.distanceToSquared(v))
       const furnace=Math.max(0,1-((v.y-floor-.1)**2+(v.z-1.22)**2+v.x*v.x)*1.75)
       const warm=.45*Math.max(0,1-d*5.9)**2+.36*furnace*furnace
       const ao=.56+.44*Math.min(1,(v.y+.08)/.51)
       color.setXYZ(j,Math.min(1,ao*color.getX(j)+warm),Math.min(1,ao*color.getY(j)+.251*warm),ao*color.getZ(j))
     }
   }
   root.add(m)
 }
 root.rotation.y=-.264
 root.scale.set(.978,1,.951)
 return root
}
