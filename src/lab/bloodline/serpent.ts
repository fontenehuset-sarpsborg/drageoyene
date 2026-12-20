// The coils, swaying neck and lifted tail are separate rigid lofts. Their
// roots overlap inside the coil so the same articulation also works in the
// packed arena skin and in glTF, without per-frame changes to the vertices.
import * as T from 'three'
import type {makeEmbertail} from '../emberlab/model'
import type {Look} from './spec'

type Section = [number,number,number,number,number?]
const v=(x:number,y:number,z:number)=>new T.Vector3(x,y,z)
const {PI,sin,cos,abs,min,max}=Math
const clamp=(x:number)=>max(0,min(x,1))
const mix=(a:T.Color,b:T.Color,t:number)=>a.clone().lerp(b,clamp(t))

function sweep(parent:T.Object3D,name:string,rows:Section[],material:T.Material,small:boolean,
  frame:'neck'|'coil'|'fin',paint:(s:number,a:number,k:number)=>T.Color,diamonds=0){
  const points=rows.map(([x,y,z])=>v(x,y,z))
  const path=new T.CatmullRomCurve3(points,false,'catmullrom',.5)
  const widths=new T.CatmullRomCurve3(rows.map(([,,,r,d])=>v(r,d??r,0)),false,'catmullrom',.5)
  const n=diamonds?diamonds*(small?8:16):(rows.length-1)*(small?3:6)
  const m=frame==='fin'?(small?10:16):30
  const xyz:number[]=[],rgb:number[]=[],ix:number[]=[]
  for(let i=0;i<=n;i++){
    const s=i/n,dir=path.getTangent(s),centre=path.getPoint(s),radius=widths.getPoint(s)
    const across=frame==='coil'?v(-dir.z,0,dir.x):v(0,0,1)
    const vertical=dir.clone().cross(across).normalize()
    across.crossVectors(dir,vertical).normalize()
    // The diamond boundaries and the ventral seam are actual edge loops.
    // Both detail levels preserve the same sharp points on the turning body.
    const phase=s*diamonds
    const width=.017+.298*clamp(1-abs(phase-Math.floor(phase)-.5)*2.667)
    const c=1.63,lo=c-width,hi=c+width
    const angles=[0,.38,.70,.94,.982,1.017,lo-.055,lo-.019,lo,c-.42*width,
      c+.42*width,hi,hi+.019,hi+.055,2.60,PI]
    for(let j=0;j<m;j++){
      const k=min(j,m-j)
      const angle=!diamonds?2*PI*j/m:(j>m/2?-1:1)*angles[k]
      const point=centre.clone().addScaledVector(vertical,max(.002,radius.x)*cos(angle))
        .addScaledVector(across,max(.002,radius.y)*sin(angle))
      xyz.push(...point.toArray());rgb.push(...paint(s,angle,k).toArray())
      if(i){
        const a=(i-1)*m+j,b=(i-1)*m+(j+1)%m
        ix.push(a,b,a+m,b,b+m,a+m)
      }
    }
  }
  for(const end of [0,1]){
    const base=end*n*m,mid=xyz.length/3
    xyz.push(...path.getPoint(end).toArray());rgb.push(...paint(end,0,0).toArray())
    for(let j=0;j<m;j++){
      const a=base+j,b=base+(j+1)%m
      if(end)ix.push(mid,a,b)
      else ix.push(mid,b,a)
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  geo.setIndex(ix);geo.computeVertexNormals()
  const part=new T.Mesh(geo,material)
  part.name=name;parent.add(part)
  return part
}

export function serpent(rig:ReturnType<typeof makeEmbertail>,look:Look,small:boolean,stage:number){
  const root=rig.root,get=(name:string)=>root.getObjectByName(name)!
  // Leave shared motion handles addressable for the nursery and island.
  for(const name of ['Breast and neck','Front L upper','Front R upper','Hind L upper',
    'Hind R upper','Right wing','Left wing','Tapered tail'])get(name).visible=false
  const neck=get('Neck'),tail=get('Tail swivel'),wick=get('Wick')
  const main=new T.Color(look.main),dark=new T.Color(look.shadow),pink=new T.Color(look.light)
  const cream=new T.Color(look.belly),gold=new T.Color(look.accent),lemon=new T.Color(look.glow)
  const copper=new T.Color(look.membrane),ink=new T.Color(look.ink)
  const satin=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.55})
  const silk=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.38})
  const pattern=(diamonds:number)=>(s:number,a:number,k:number)=>{
    if(k<4)return mix(cream,gold,.20*(1-cos(a)))
    if(k===4)return mix(dark,copper,.40)
    const coat=mix(main,pink,-.61*cos(a))
    const phase=s*diamonds
    const mark=clamp((.377-abs(phase-Math.floor(phase)-.5))*22)
      *clamp((s-.12)*40)*clamp((.88-s)*40)
    if(k===7||k===12)return coat.lerp(dark,mark*.64)
    if(k===8||k===11)return coat.lerp(gold,mark)
    if(k===9||k===10)return coat.lerp(lemon,mark)
    return coat
  }
  const coil=new T.Group()
  coil.name='Serpent spine';root.add(coil)
  const scale=[.79,.9,1][stage],height=[.84,.92,1][stage]
  coil.scale.set(scale,height,scale)
  sweep(coil,'Coiled body',[
    [.54,1.26,.22,.42],[.24,1.18,.15,.594],[-.55,1.02,.18,.63],[-1.29,.81,-.22,.61],
    [-1.22,.63,-1.06,.59],[-.35,.59,-1.47,.575],[.97,.58,-1.40,.56],[1.96,.55,-.73,.538],
    [2.19,.53,.15,.512],[1.59,.51,.99,.496],[.42,.48,1.30,.47],[-.9,.45,1.22,.43],
    [-1.74,.50,.94,.395],[-2.26,.76,.61,.362],[-2.40,.90,.48,.298]
  ],satin,small,'coil',pattern(11),11)
  const arch=new T.Group()
  arch.name='Sway';arch.position.set(.25,1.18,.15);coil.add(arch)
  // Shorter, thicker hatchling neck. Compensate for the coiled base scale
  // when placing the shared horned head so the skull keeps its proportion.
  const sy=[.53,.78,1][stage],bulk=[.9,.955,1][stage]
  const profile:Section[]=[
    [-.28,-.037,.01,.445],[0,0,0,.596],[.704,.256,.085,.54],[1.01,.73,.073,.464],
    [.61,1.26,-.051,.422],[.232,1.72,-.16,.4],[.50,2.16,-.25,.45],
    [1.01,2.36,-.25,.483],[1.64,2.465,-.085,.39]
  ]
  for(const row of profile){
    row[1]*=sy
    row[3]*=bulk
  }
  sweep(arch,'Serpentine neck',profile,satin,small,'neck',pattern(0),4)
  arch.add(neck)
  neck.scale.set(1/scale,1/height,1/scale)

  // Twin folded sails replace flight limbs. A gold ray runs along each
  // petal's swept edge, echoing the bright lozenges on the coil.
  const sails=[1,-1].map(sign=>{
    const hinge=new T.Group(),side=sign===1?'R':'L'
    arch.add(hinge);hinge.name='Mantle '+side
    hinge.position.set(.37,1.45*sy,sign*.27-.146)
    const growth=[.76,.855,1][stage]
    hinge.scale.set(growth,growth,sign*growth)
    for(let i=0;i<3;i++){
      const plume:Section[]=[
        [.15,.09,0,.06,.024],[-.25,.23-.26*i,.28,.21,.095],
        [-.61,.48-.48*i,.49,.26-.022*i,.094],[-1.07,.66-.60*i,.58,.216-.025*i,.07],
        [-1.30,.94-.65*i,.49,.127-.023*i,.046],[-1.56+i*.058,1.24-.76*i,.35,.004,.003]
      ]
      sweep(hinge,i===0?'Sail '+side:'Streamer '+side+i,plume,silk,small,'fin',(s,a)=>{
        const edge=cos(a)
        const panel=mix(dark,copper,.2+.83*s+.25*edge)
        panel.lerp(pink,.53*clamp(1-abs(edge)*4))
        panel.lerp(ink,.4*clamp((-edge-.58)*4))
        return panel.lerp(mix(gold,cream,s),clamp((edge-.64)*9+s*s*s))
      })
    }
    return hinge
  })
  coil.add(tail)
  sweep(tail,'Serpentine tail',[
    [.23,-.14,.184,.29],[0,0,0,.362],[-.366,.42,-.26,.308],[-.48,1.04,-.35,.245],
    [-.34,1.56,-.28,.19],[-.15,1.87,-.093,.12],[-.055,2.02,-.045,.022]
  ],satin,small,'neck',pattern(0),3)
  wick.position.set(-.095,1.83,-.09)
  wick.scale.set(.81,.86,.81)

  return (mode:string,_time:number,p:number)=>{
    const q=2*PI*p,air=mode==='flight',crawl=mode==='walk'
    const wave=sin(q),lift=sin(q-.6),cast=mode==='strike'?sin(PI*p)**2:0
    const sway=(air?.145:crawl?.19:.058)*wave
    coil.rotation.y=(crawl?.124:air?.082:0)*lift
    coil.rotation.z=air?.088*sin(q):0
    arch.rotation.set(.054*lift,sway,.026*wave+.09*cast*sin(q)-.032*cast)
    arch.scale.y=1+.018*wave+(air?.035*lift:0)
    neck.position.set(1.44,2.37*sy,-.13)
    tail.position.set(-2.26,.76,.61)
    tail.scale.set(1,stage===0?.78:stage===1?.9:1,1)
    tail.rotation.set(.05*lift,.18*sin(q+.41),.079*wave+.023*sin(2*q)-.08*cast)
    sails.forEach((hinge,i)=>{
      const s=i?-1:1
      hinge.rotation.set(s*(air?.42*wave:.052*lift),s*(.07+(air?.35:.08)*lift+.22*cast),-.07*wave-.14*cast)
    })
  }
}
