import * as T from 'three'
import type {Look} from './spec'

const {PI,sin,cos,max,min,pow}=Math
const clamp=(x:number)=>min(1,max(0,x))
type V=T.Vector3
type Section=[V,V,V]
type Paint=(u:number,x:number,z:number)=>T.Color
const point=(x:number,y:number,z:number)=>new T.Vector3(x,y,z)

// A closed volume, with shared seams and pigment on both faces. Geometry and
// paint stay fixed during playback so every variant can use the same skeleton.
function sculpt(name:string,count:number,sides:number,mat:T.Material,
                section:(i:number)=>Section,paint:Paint){
 const xyz:number[]=[],colors:number[]=[],tri:number[]=[]
 for(let i=0;i<=count;i++){
   const [centre,wide,deep]=section(i)
   for(let j=0;j<sides;j++){
     const x=cos(2*PI*j/sides),z=sin(2*PI*j/sides)
     const p=centre.clone().addScaledVector(wide,x).addScaledVector(deep,z)
     xyz.push(...p.toArray())
     colors.push(...paint(i/count,x,z).toArray())
     if(i<count){
       const a=i*sides+j,b=i*sides+(j+1)%sides
       tri.push(a,a+sides,b,b,a+sides,b+sides)
     }
   }
   if(i===0||i===count){
     // Put both cap centres after all cross sections in the vertex list.
     const hub=(count+1)*sides+(i?1:0)
     for(let j=0;j<sides;j++){
       const a=i*sides+j,b=i*sides+(j+1)%sides
       if(i)tri.push(hub,b,a)
       else tri.push(hub,a,b)
     }
   }
 }
 for(const i of [0,count]){
   xyz.push(...section(i)[0].toArray())
   colors.push(...paint(i/count,0,0).toArray())
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.setIndex(tri);geo.computeVertexNormals()
 const mesh=new T.Mesh(geo,mat)
 mesh.name=name
 return mesh
}

const light=()=>new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,toneMapped:false})

// A rounded, tapering brush stroke following a 3D centreline.
function curl(name:string,rows:number[][],small:boolean,material:T.Material,paint:Paint,billows=false){
 const path=new T.CatmullRomCurve3(rows.map(([x,y,z])=>point(x,y,z)))
 const radii=new T.CatmullRomCurve3(rows.map(([,,,r,d])=>point(r,d,0)),false,'catmullrom',.35)
 const count=(rows.length-1)*(small?2:4)
 return sculpt(name,count,small?12:24,material,i=>{
   const t=i/count,dir=path.getTangent(t),r=radii.getPoint(t)
   const right=point(dir.y,-dir.x,0).normalize()
   const depth=right.clone().cross(dir).normalize()
   // Smooth one-sided billows preserve the spiral opening on a smoke tip.
   const outside=billows?.033*clamp((t-.10)*7)*clamp((.76-t)*7)*(1-cos(54*t-1)):0
   r.x+=outside;r.y+=outside*.63
   return [path.getPoint(t).addScaledVector(right,outside),right.multiplyScalar(max(.002,r.x)),depth.multiplyScalar(max(.002,r.y))]
 },paint)
}

function ghost(look:Look,small:boolean){
 const edge=new T.Color(0x214397).lerp(new T.Color(look.shadow),.2)
 const pool=new T.Color(0x38deff).lerp(new T.Color(look.glow),.52)
 if(look.element==='smoke'){
   edge.lerp(new T.Color(look.shadow),.85)
   pool.lerp(new T.Color(look.accent),.78)
 }
 const white=new T.Color(0xf4ffff)
 const material=light()
 const paint:Paint=(u,x)=>{
   const light=clamp(1-Math.abs(x+.11*sin(8*u))**1.8)
   return edge.clone().lerp(pool,clamp(light*1.85))
     .lerp(white,clamp((light-.64)*4)*sin(PI*u))
     .lerp(pool,.45*clamp((u-.69)*4))
 }
 const main=curl('Ghost light',[
   [-.10,.02,.025,.025,.022],[.035,.21,.105,.21,.21],
   [.26,.44,.08,.31,.30],[.40,.72,.02,.308,.377],
   [.37,.97,-.09,.25,.31],[.168,1.21,-.136,.199,.233],
   [.065,1.472,-.079,.141,.173],[.14,1.726,.048,.092,.113],
   [.31,1.881,.099,.047,.05],[.51,1.969,.10,.003,.003]
 ],small,material,paint)
 const strand=curl('Ghost ribbon',[
   [0,.23,.088,.096,.09],[-.235,.404,.035,.157,.159],
   [-.410,.677,-.035,.129,.12],[-.394,.892,-.079,.099,.131],
   [-.294,1.085,-.082,.065,.077],[-.248,1.305,-.087,.04,.048],
   [-.359,1.536,-.126,.003,.003]
 ],small,material,paint)
 const lick=curl('Ghost curl',[
   [.26,.582,.014,.109,.091],[.534,.738,.044,.138,.153],
   [.753,.937,.085,.075,.090],[.822,1.128,.112,.044,.051],
   [.808,1.274,.117,.003,.003]
 ],small,material,paint)
 main.add(strand,lick)
 return main
}

function vapour(look:Look,small:boolean){
 const shade=new T.Color(0x46395f).lerp(new T.Color(look.shadow),.52)
 const high=new T.Color(0xdfdff5).lerp(new T.Color(look.glow),.23)
 const middle=new T.Color(0x968baa).lerp(new T.Color(look.light),.38)
 const ember=new T.Color(look.accent)
 return curl('Billowing smoke',[
   [-.11,.024,.01,.04,.032],[.019,.20,.136,.204,.227],
   [.279,.405,.13,.183,.203],[.478,.718,.07,.209,.25],
   [.576,1.119,-.06,.254,.286],[.417,1.457,-.154,.257,.31],
   [.09,1.593,-.168,.243,.308],[-.228,1.536,-.108,.207,.245],
   [-.443,1.337,.018,.147,.214],[-.464,1.038,.17,.125,.179],
   [-.298,.839,.213,.114,.132],[-.064,.86,.191,.083,.092],
   [.043,1.04,.135,.051,.057],[.004,1.169,.086,.029,.037],
   [-.117,1.242,.068,.003,.003]
 ],small,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.84}),
 (u,x)=>shade.clone().lerp(middle,clamp(.15+u+.36*x))
   .lerp(high,clamp(1.49*x-.45)*clamp(5*u)).lerp(ember,.85*clamp(1-u*3.6)),true)
}

// The sharp return of a thunderbolt is a pair of slanted sections. Preserve
// their corners at both detail levels and carry depth through the entire bolt.
function bolt(look:Look,small:boolean){
 const rows=[
   // left and right endpoints, z offset and depth radius
   [-.145,.041,-.089,.023,.043,.031],
   [-.213,.342,.245,.188,.106,.197],
   [-.057,.715,.882,1.245,-.035,.251],
   [-.59,.648,.213,1.145,.03,.244],
   [.025,1.305,.464,1.515,.149,.196],
   [.692,2.016,.7,2.019,.092,.003]
 ]
 const edge=new T.Color(0xe47000).lerp(new T.Color(look.ink),.33)
 const gold=new T.Color(0xffba00).lerp(new T.Color(look.accent),.17)
 if(look.element==='dark'){
   edge.lerp(new T.Color(look.shadow),.86)
   gold.lerp(new T.Color(look.accent),.94)
 }
 const white=new T.Color(0xfffbd4)
 const core=new T.Color(0xfffdac).lerp(new T.Color(look.glow),.21)
 return sculpt('Thunderbolt',rows.length-1,small?16:32,light(),i=>{
   const [l,y,r,h,z,d]=rows[i]
   return [point((l+r)*.5,(y+h)*.5,z),point((r-l)*.5,(h-y)*.5,0),point(0,0,d)]
 },(u,_x,z)=>edge.clone().lerp(gold,clamp(z*z*2.7))
   .lerp(core,clamp((z*z-.55)*5)).lerp(white,.42*clamp(u*3-2)))
}

export function fitTip(model:{fire:T.Object3D},look:Look,small:boolean){
 if(look.tip==='fire')return ()=>{}
 const holder=model.fire.parent!
 for(const child of [...holder.children])if(child!==model.fire)holder.remove(child)
 const tip=look.tip==='dark'?ghost(look,small):look.tip==='volt'?bolt(look,small):vapour(look,small)
 holder.add(tip)
 function pose(mode:string,_t:number,p:number){
   const a=2*PI*p,rush=mode==='strike'?sin(PI*p)**2:0
   // Keep the original pivot's tail motion and replace the fire flicker.
   const bolt=look.tip==='volt',ghost=look.tip==='dark'
   const pulse=bolt?.042*pow(sin(3*a),8):ghost?.043*sin(2*a):.048*sin(a)
   holder.scale.set(1-pulse*.56+rush*.07,1+pulse+rush*.092,1+pulse)
   tip.rotation.set(.043*cos(a),.068*sin(a),bolt?.019*sin(a*4):.060*sin(a))
   if(ghost){tip.children[0].rotation.z=.095*sin(2*a);tip.children[1].rotation.z=.052*sin(3*a)}
 }
 pose('idle',0,0)
 return pose
}
