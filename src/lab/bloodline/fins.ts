import * as T from 'three'
import type {Look} from './spec'

const {PI,cos,sin,abs,max,min,sign}=Math
const clamp=(v:number)=>min(1,max(0,v))
const V=(x:number,y:number,z:number)=>new T.Vector3(x,y,z)
const C=(color:string)=>new T.Color(color)
type Row=[number,number,number,number,number]
type Shape='water'|'leaf'|'petal'|'stone'|'ice'
type Brush=(t:number,x:number,z:number)=>T.Color

// Rounded fins and mineral points use the same closed sections. The fifth
// channel controls depth separately, giving the fan volume in side view.
function sweep(name:string,rows:Row[],small:boolean,shape:Shape,paint:Brush,mat:T.Material){
 const hard=shape==='stone'||shape==='ice',leaf=shape==='leaf'
 const steps=(rows.length-1)*(hard?1:small?2:4)
 const sides=hard?6:small?12:20
 const path=new T.CatmullRomCurve3(rows.map(([x,y,z])=>V(x,y,z)))
 const radii=new T.CatmullRomCurve3(rows.map(([,,,r,h])=>V(r,h,0)),false,'catmullrom',.34)
 const pos:number[]=[],color:number[]=[],index:number[]=[]
 for(let i=0;i<=steps;i++){
   const t=i/steps,centre=path.getPoint(t),dir=path.getTangent(t)
   const right=V(dir.y,-dir.x,0).normalize()
   const deep=right.clone().cross(dir).normalize()
   const r=radii.getPoint(t)
   for(let j=0;j<sides;j++){
     const a=PI*2*j/sides+(hard?.36:0)
     const x=hard?cos(a):sign(cos(a))*abs(cos(a))**1.35
     const z=sign(sin(a))*Math.sqrt(max(0,1-x*x))
     const fold=leaf?1-.56*abs(x)+.15*clamp(1-abs(x)*8):1
     const p=centre.clone().addScaledVector(right,x*max(.002,r.x))
       .addScaledVector(deep,z*max(.002,r.y)*fold)
     pos.push(...p.toArray());color.push(...paint(t,x,z).toArray())
     const a0=i*sides+j,b0=i*sides+(j+1)%sides
     if(i<steps)index.push(a0,a0+sides,b0,b0,a0+sides,b0+sides)
     if(i===0)index.push((steps+1)*sides,a0,b0)
     if(i===steps)index.push((steps+1)*sides+1,b0,a0)
   }
 }
 for(const t of [0,1]){
   pos.push(...path.getPoint(t).toArray());color.push(...paint(t,0,0).toArray())
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(color,3))
 geo.setIndex(index);geo.computeVertexNormals()
 const part=new T.Mesh(geo,mat)
 part.name=name
 return part
}

function fan(shape:Shape,look:Look,small:boolean){
 const group=new T.Group();group.name='Fin cluster'
 const rock=shape==='stone',ice=shape==='ice',water=shape==='water'
 const mat=new T.MeshStandardMaterial({vertexColors:true,flatShading:rock||ice,
   roughness:rock?.69:ice?.26:.48,side:T.DoubleSide})
 const dark=C(look.shadow),light=C(look.light),main=C(look.main)
 const glow=C(look.glow),accent=C(look.accent),ivory=C('#fffcef')
 function blade(name:string,rows:Row[],brush:Brush){
   group.add(sweep(name,rows,small,shape,brush,mat))
 }

 if(rock||ice){
   const floor=dark.clone().lerp(main,.22)
   const crown=ice?C('#54f1ff').lerp(glow,.21):light.clone().lerp(accent,.25)
   const facet:Brush=(u,x,z)=>{
     const band=ice?clamp((u-.36)*1.85):.42*u+.18
     return floor.clone().lerp(main,clamp(u*3)).lerp(crown,band)
       .lerp(ice?ivory:accent,clamp((u-.69)*4)*.75)
       .multiplyScalar(ice?1.24+.53*abs(z)-.32*x:.78+.24*abs(z)+.14*x)
   }
   if(ice){
     blade('Glacier peak',[[-.10,.056,.07,.074,.074],[.039,.343,.09,.218,.224],
       [.116,.827,.012,.277,.298],[.163,1.48,-.075,.197,.216],[.26,2.06,-.135,.004,.005]],facet)
     for(const side of [-1,1]){
       const rise=side>0?.17:0
       blade('Frost shard '+side,[[.01,.232,.073,.078,.071],[.084+side*.16,.49,.113,.181,.19],
         [.12+side*.50,.987+rise,.128,.168,.19],[.12+side*.78,1.415+rise,.053,.003,.003]],facet)
     }
     blade('Frost heart',[[.035,.273,.13,.10,.10],[.091,.592,.31,.19,.166],
       [.103,.835,.381,.126,.12],[.119,1.17,.512,.004,.004]],facet)
   }else{
     blade('Stone maul',[[-.117,.043,.028,.052,.057],[.024,.228,.125,.212,.207],
       [.113,.525,.104,.416,.391],[.145,.956,.008,.660,.517],
       [.169,1.336,-.046,.496,.444],[.095,1.607,-.052,.245,.214]],facet)
     for(const side of [-1,1]){
       const extend=side>0?.14:0
       blade('Basalt tooth '+side,[[.124,.422,.041,.111,.094],[.122+side*.393,.635,.085,.275,.273],
         [.122+side*.543,.960+extend,.132,.358,.349],[.117+side*.53,1.285+extend,.108,.246,.225]],facet)
     }
   }
 }else if(water){
   const foam=C('#89ffff').lerp(glow,.26)
   const blue=main.clone().lerp(C('#05afdd'),.57)
   const paint:Brush=(t,x,z)=>dark.clone().lerp(blue,clamp((t-.03)*2.3))
     .lerp(foam,clamp(t*.44+.28*abs(z)+.18*x))
     .lerp(ivory,.67*clamp((abs(x)-.83)*6)*clamp(t*3)).multiplyScalar(1.16+.76*t)
   blade('Wave crest',[[-.11,.043,.04,.048,.051],[.084,.247,.111,.197,.214],
     [.39,.54,.113,.244,.201],[.55,.975,.068,.263,.20],
     [.52,1.417,-.065,.210,.135],[.66,1.745,-.136,.129,.087],
     [.913,1.963,-.171,.003,.003]],paint)
   blade('Wave trough',[[.029,.157,.09,.093,.077],[-.266,.39,.114,.161,.152],
     [-.536,.648,.076,.197,.17],[-.679,.938,-.018,.134,.107],
     [-.673,1.191,-.091,.004,.004]],paint)
   blade('Wave fold',[[.066,.176,.134,.065,.063],[.176,.502,.297,.166,.122],
     [.082,.867,.329,.204,.145],[-.148,1.23,.301,.16,.131],
     [-.225,1.613,.204,.003,.003]],paint)
 }else if(shape==='leaf'){
   const green=light.clone().lerp(accent,.30)
   const vein=green.clone().lerp(ivory,.46)
   const paint:Brush=(t,x)=>{
     const midrib=clamp(1-abs(x)*8)
     const ribs=clamp(1-abs(4*(t-.17*x*x)-Math.round(4*(t-.17*x*x)))*7)
     const pigment=dark.clone().lerp(main,clamp(.22+t*1.32)).lerp(green,clamp(.91*t+.24*x))
     return pigment.lerp(vein,(midrib*.78+ribs*.29*(1-midrib))*sin(PI*t)).multiplyScalar(1.18)
   }
   blade('Spring leaf',[[-.11,.051,.031,.063,.056],[.056,.26,.119,.183,.208],
     [.208,.694,.02,.35,.230],[.304,1.107,-.102,.417,.267],
     [.391,1.486,-.141,.266,.17],[.471,1.796,-.135,.104,.078],
     [.573,1.948,-.095,.003,.003]],paint)
   blade('Left leaf',[[.004,.195,.071,.068,.064],[-.22,.439,.114,.23,.156],
     [-.479,.735,.122,.258,.153],[-.643,1.05,.029,.131,.091],
     [-.765,1.322,-.041,.003,.003]],paint)
   blade('Low leaf',[[.031,.192,.135,.09,.089],[.29,.408,.308,.186,.132],
     [.602,.568,.355,.212,.14],[.891,.745,.305,.092,.073],
     [1.068,.896,.182,.003,.003]],paint)
 }else{
   const rose=main.clone().lerp(accent,.95)
   const petal=accent.clone().lerp(glow,.56)
   const paint:Brush=(t,x)=>dark.clone().lerp(rose,clamp(2*t))
     .lerp(petal,clamp(.67*t+.18*x)).lerp(ivory,clamp(5*(t-.78))*.83)
   blade('Heart bud',[[-.107,.044,.041,.062,.065],[.025,.238,.118,.171,.206],
     [.106,.621,.063,.33,.30],[.149,1.09,.012,.36,.346],[.193,1.515,-.038,.244,.274],
     [.17,1.798,-.075,.006,.006]],(t,x)=>paint(t,x,0).lerp(glow,clamp(t-.39)*.96))
   for(const side of [-1,1]){
     blade('High petal '+side,[[.026,.227,.088,.133,.123],[.1+side*.245,.595,.071,.285,.267],
       [.131+side*.44,.946,.026,.256,.291],[.141+side*.552,1.241,.02,.132,.132],
       [.101+side*.786,1.477,-.069,.005,.005]],paint)
     blade('Open petal '+side,[[.051,.277,.153,.036,.042],[.104+side*.17,.521,.299,.179,.161],
       [.11+side*.44,.619,.448,.184,.152],[.107+side*.728,.67,.461,.105,.089],
       [.128+side*.938,.738,.325,.004,.004]],paint)
   }
 }
 return group
}

export function fitFin(model:{fire:T.Object3D},look:Look,small:boolean){
 const holder=model.fire.parent!
 for(const child of [...holder.children])if(child!==model.fire)holder.remove(child)
 const shape=look.tip as Shape
 const tip=fan(shape,look,small)
 holder.add(tip)
 function pose(mode:string,_t:number,p:number){
   const a=p*2*PI,cast=mode==='strike'?sin(p*PI)**2:0
   const rigid=shape==='stone'||shape==='ice'
   holder.scale.set(1,1,1)
   tip.rotation.set(.031*sin(2*a),.043*sin(a),rigid?.055*sin(a)+cast*.094:.069*sin(a))
   if(!rigid)tip.children.forEach((blade,i)=>{
     const side=i%2?-1:1
     blade.rotation.z=(i?side:0)*(.072*sin(2*a+i*.63)-.106*cast)
     blade.rotation.x=.047*cos(a+i)
   })
 }
 pose('idle',0,0)
 return pose
}
