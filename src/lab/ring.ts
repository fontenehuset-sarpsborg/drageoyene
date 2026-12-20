// A floating compass court. The origin is the centre of the fighting surface.
// All dimensions, weathering and planting are deterministic for offline baking.
import * as T from 'three'

type Vec = T.Vector3
type Paint = number | T.Color
type Profile = [y: number, radius: number, color: Paint, dx?: number, dz?: number]
const {sin, cos, PI} = Math
const tau = PI * 2
const point = (x:number, y:number, z:number) => new T.Vector3(x,y,z)
const arc = (a:number, r:number, y:number) => point(sin(a)*r,y,cos(a)*r)

export function makeRing() {
  const court = new T.Group()
  court.name = 'Compass court'
  const xyz:number[] = [], rgb:number[] = []
  const palette = new Map<number,T.Color>()
  function tone(c:Paint) {
    if (typeof c !== 'number') return c
    if (!palette.has(c)) palette.set(c,new T.Color(c))
    return palette.get(c)!
  }
  let seed = 561057
  const rand = () => (seed = seed*16807%2147483647)/2147483647
  const range = (a:number,b:number) => a+(b-a)*rand()
  const mix = (a:Paint,b:Paint,f:number) => tone(a).clone().lerp(tone(b),f)
  function vertex(v:Vec,c:Paint) {
    const tint = tone(c)
    xyz.push(v.x,v.y,v.z)
    rgb.push(tint.r,tint.g,tint.b)
  }
  function tri(a:Vec,b:Vec,c:Vec,A:Paint,B=A,C=A) {
    vertex(a,A)
    vertex(b,B)
    vertex(c,C)
  }
  function quad(a:Vec,b:Vec,c:Vec,d:Vec,A:Paint,B=A,C=A,D=A) {
    tri(a,b,c,A,B,C)
    tri(a,c,d,A,C,D)
  }
  function mesh(name:string, roughness=.91) {
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
    geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
    geo.computeVertexNormals()
    const m = new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness}))
    m.castShadow = m.receiveShadow = true
    m.name=name
    court.add(m)
    xyz.length=rgb.length=0
  }
  function sweep(center:Vec,profile:Profile[],n=112,rough=0,phase=0) {
    const sample = (a:number) => {
      const d = 1+rough*(.44*sin(a*5+phase)+.25*sin(a*11)+.31*cos(a*23-phase))
      return profile.map(([y,r,,dx=0,dz=0]) => arc(a,r*d,y).add(center).add(point(dx,0,dz)))
    }
    let prev = sample(phase)
    for(let i=1;i<=n;i++) {
      const next = sample(phase+tau*i/n)
      for(let k=1;k<profile.length;k++) {
        const j = k-1, [,u,c0] = profile[j], [,v,c1] = profile[k]
        if(u) tri(prev[j],next[j],next[k],c0,c0,c1)
        if(v) tri(prev[j],next[k],prev[k],c0,c1,c1)
      }
      prev=next
    }
  }
  const origin=point(0,0,0)
  // Inverted sandstone shelves. Large vertical facets split the silhouette,
  // while the lower faces pick up the blue-violet reflection of the sky.
  sweep(origin,[[-4.33,0,0x4c6180],[-3.73,.94,0x685877],[-2.58,2.08,0x714956],
    [-1.22,3.46,0x94624f],[-.31,3.63,0xbc814d],[-.24,0,0x734539]],41,.046)
  function boulder(a:number,r:number,y:number,w:number,h:number,color:Paint,angle:number) {
    const tilt=range(-.6,.6), shade=mix(color,0x402e52,.65)
    const shift=(f:number) => [w*f*(tilt*cos(a)-sin(a)),w*f*(-tilt*sin(a)-cos(a))] as [number,number]
    sweep(arc(a,r,y), [
      [-h,0,0x4d5c83,...shift(1.18)],
      [-h*.84,w*.52,0x645776,...shift(.86)],
      [-h*.65,w*.90,shade,...shift(.48)],
      [-h*.32,w*1.03,mix(color,shade,.23),...shift(.11)],
      [-h*.12,w*.95,color],
      [-h*.028,w*.73,mix(color,0xffc57d,.43)],
      [0,0,mix(color,0xffda91,.68)]
    ],6,.19,angle)
  }
  for (let i=0;i<16;i++) {
    const a=i*tau/16
    boulder(a,2.09,range(-1.65,-1.42),.72,range(1.48,1.99),0xad6952,a+.48)
  }
  const rock=[0xce865b,0xaf775b,0xad634a,0xd79c68,0xbc754c,0xdd9962]
  for(let i=0;i<29;i++){
    const a=i*tau/29
    boulder(a,3.13,-.44,range(.59,.78),range(1.35,2.12),rock[i%6],a+range(-.2,.2))
    boulder(a+.09,3.49,range(-.65,-.37),range(.28,.46),range(.58,1.22),rock[(i+2)%6],a+.16)
  }
  mesh('Wind-cut sandstone')

  sweep(origin,[[-.88,3.47,0x4a383c],[-.55,3.78,0x884729],[-.44,3.88,0x47362c],[-.35,3.94,0x226832],
    [-.25,3.95,0x66bf2f],[-.16,3.84,0xbbde37],[-.135,3.66,0x95cc31],[-.134,3.49,0x417528],
    [-.138,3.31,0x0e4332],[-.14,0,0x11433a]],120,.034)
  mesh('Sunlit meadow')
  // The disk rises just above the grass. Its outer face has a band of enamel.
  sweep(origin,[[-.30,3.37,0x35313a],[-.15,3.44,0x724022],[-.12,3.44,0xa75b28],[-.10,3.41,0xfebf3e],
    [-.082,3.39,0xffdf83],[-.068,3.33,0x764625],[-.049,3.328,0x1e4946],[-.032,3.30,0x157877],
    [-.034,2.88,0x08505e],[-.036,2.81,0x4c3631],[-.016,2.775,0xd6954f],[-.013,2.742,0xf9d886],
    [-.016,2.69,0x86512e],[-.022,2.64,0x66453a],[-.024,0,0x8b5943]])
  const gilding:Profile[]=[[-.109,3.408,0xc77525],[-.07,3.411,0xec9025],[-.013,3.356,0xffd04d],
    [.003,3.329,0xfff39b],[.003,3.278,0xffc431],[-.019,3.25,0xbb5a0b],[-.048,3.248,0x5e2c25]]
  sweep(origin,gilding)
  sweep(origin,[[-.042,2.929,0x563338],[-.006,2.907,0xf49b19],[.009,2.879,0xfff79c],[.004,2.827,0xffcc3d],
    [-.016,2.802,0xb06a26],[-.022,2.802,0x562b2d]])
  mesh('Brass rails',.4)

  // Curved paving stones and hand-cut bevels separated by recessed grout.
  function tiles(inner:number,outer:number,count:number,offset:number,base:number,high:number,amount:number,y=0) {
    const n=Math.ceil(120/count),bevel=.019
    for (let i=0;i<count;i++) {
      const a0=(i+offset)*tau/count,a1=(i+1+offset)*tau/count
      const c=mix(base,high,range(.12,.93))
      const under=mix(c,0x613634,.45)
      function pos(j:number,k:number) {
        const t=j/n,b=(k===1||k===2)
        const r=(k<2?outer:inner)+(b?(k<2?-bevel:bevel):0)
        const a=a0+t*(a1-a0)+(1-2*t)*((b ? .018 : 0)+amount)/r
        return arc(a,r,b?y:y-.034)
      }
      const paints=[under,mix(c,0xfff0bc,.10),c,under]
      for(let j=0;j<n;j++)for(let k=0;k<3;k++) {
        quad(pos(j,k),pos(j+1,k),pos(j+1,k+1),pos(j,k+1),
          paints[k],paints[k],paints[k+1],paints[k+1])
      }
      for(const j of [0,n]){
        quad(pos(j,0),pos(j,1),pos(j,2),pos(j,3),under,c,c,under)
      }
    }
  }
  tiles(2.91,3.265,24,0,0x045a69,0x059d94,.013,-.015)
  tiles(1.88,2.685,16,0,0xc89066,0xe4b87f,.009)
  tiles(.94,1.85,12,.5,0xd79e72,0xf0c391,.008)
  sweep(origin,[[-.029,.936,0x7d4733],[0,.9,0xf2cb8c],[0,0,0xd8a46e]])
  mesh('Honey limestone and marine enamel')
  // Compass rose relief and eight gilded markers.
  function lozenge(a:number,r:number,h:number,reach:number,width:number,palette:number[],raised=.035) {
    const tip=arc(a,r+reach,h),back=arc(a,r-reach,h),high=arc(a,r,h+raised)
    const left=arc(a,r,h).add(arc(a-PI/2,width,0))
    const right=arc(a,r,h).add(arc(a+PI/2,width,0))
    tri(tip,right,high,palette[0],palette[1],palette[1])
    tri(right,back,high,palette[1],palette[0],palette[0])
    tri(back,left,high,palette[2],palette[2],palette[3])
    tri(left,tip,high,palette[3],palette[2],palette[3])
  }
  for(let i=0;i<8;i++){
    const a=tau*i/8
    const needle=[0xb3753d,0xb3793b,0xffdaa0,0xffeaac]
    lozenge(a,i%2 ? .74 : 1.185,.004,i%2 ? .718 : 1.148,i%2 ? .169 : .201,needle,.008)
  }
  for(const r of [.67,1.869,2.556]){
    sweep(origin,[[.002,r+.042,0xac6435],[.004,r+.015,0xf8cc6c],
      [.004,r-.022,0xffdc86],[.002,r-.042,0xb17a48]])
  }
  const gold=[0xe58b1d,0xffc43c,0xffe073,0xfffaaf],gem=[0x0c6580,0x049591,0x46e8d4,0xb9fffa]
  for(let i=0;i<48;i++){
    const a=tau*i/48
    if(i%6===0) {
      lozenge(a,3.087,.004,.337,.312,gold,.068)
      lozenge(a,3.087,.054,.19,.178,gem,.075)
    }else if(i%2)lozenge(a,3.09,-.008,.088,.152,gold)
    else lozenge(a,3.09,-.008,.12,.042,gold)
  }
  sweep(origin,[[.012,.394,0xc48642],[.023,.359,0xffeb92],[.024,.313,0xffc353],[.023,.276,0xb76627],
    [.031,.252,0xe67c25],[.065,.174,0xffc046],[.079,0,0xffed96]],24)
  mesh('Compass insignia',.5)
  // A folded leaf catches one highlight on its midrib. The steep drop of the
  // hanging ivy uses the same blade, with its tip bent below the crown.
  function leaf(at:Vec,a:number,length:number,lift:number,w:number,arching:number,base:number,tip:number) {
    const tipPoint = at.clone().add(arc(a,length,lift))
    const rib = at.clone().add(arc(a,length*.49,lift*.47 + arching))
    const left = rib.clone().add(arc(a-PI/2,w,-w*.54))
    const right = rib.clone().add(arc(a+PI/2,w,-w*.54))
    const high=mix(base,tip,.72),edge=mix(base,tip,.41)
    tri(at,left,rib,base,edge,high)
    tri(left,tipPoint,rib,edge,tip,high)
    tri(tipPoint,right,rib,tip,edge,high)
    tri(right,at,rib,edge,base,high)
  }
  function blossom(at:Vec,size:number,rose:boolean) {
    const low=rose?0xd4264f:0xf69a2e, petal=rose?0xff5289:0xffeead
    for(let i=0;i<5;i++) {
      const a=tau*i/5
      const p=at.clone().add(arc(a,size*.71,0))
      sweep(p,[[-size*.55,0,low],[0,size*.59,petal],[size*.36,0,rose?0xffdbcb:0xfffdd7]],5,0,a)
    }
    sweep(at,[[0,size*.52,0xec6b32],[size*.33,size*.41,0xffc014],[size*.49,0,0xffeb6c]],6)
  }
  const spill=.63
  for(let i=0;i<74;i++) {
    const a=tau*(i+range(-.25,.25))/74
    if(Math.abs(a-spill)<.087)continue
    const clump=sin(a*5+.62)+.73*cos(a*11-.4)
    if(clump<-.58&&!((i%3)===0))continue
    const size=clump<0 ? .65 : 1
    const limit=cos(a)<-.77 ? .195 : .368
    const center=arc(a,range(3.56,3.74),-.17)
    const bright=rand()>.47
    for(let j=0;j<6;j++){
      const b=a+tau*j/6+range(-.3,.3)
      leaf(center,b,size*range(.19,.372),size*range(.082,limit),size*range(.07,.136),.067,
        bright?0x0d7541:0x09533f,bright?0xb4e327:0x55c83c)
    }
    if(size===1&&rand()>.35) {
      const stem=center.clone().add(point(-.013,.206,.036))
      blossom(stem,.112,i%3===0)
      if(i%2===0)blossom(stem.clone().add(arc(a+PI/2,.174,-.052)),.077,true)
    }
  }
  for(const [a,len] of [[-1.39,.76],[-1.12,.92],[-1.03,1.52],[-.78,.66],[-.55,1.43],
    [-.43,1.04],[-.27,.66],[.04,1.59],[.105,.95],[.254,.73],[.426,1.14],[.824,1.07],[.937,1.48],[1.2,.94],[1.409,.66]]){
    const foot=arc(a,3.69,-.132)
    const reach=arc(a,4.03,-.314)
    const end=arc(a,4.074,-.18-len)
    const mid=foot.clone().lerp(reach,.54)
    mid.y=-.095
    const curve=new T.CatmullRomCurve3([foot,mid,reach,reach.clone().lerp(end,.5).add(arc(a+PI/2,.079,0)),end])
    let prev=foot,prevW=arc(a+PI/2,.046,0)
    const steps=Math.ceil(14*len)
    for(let j=1;j<=steps;j++){
      const t=j/steps,next=curve.getPoint(t)
      const w=arc(a+PI/2,.039-t*.029,0)
      quad(prev.clone().sub(prevW),next.clone().sub(w),next.clone().add(w),prev.clone().add(prevW),0x294828)
      const angle=a+(j%2?1:-1)*range(.78,1.3),s=range(.16,.268)*(1-t*.42)
      leaf(next,angle,s,-s*range(.62,1.35),s*.61,.069,0x08613b,(j%3===0)?0xbce632:0x62b336)
      prev=next
      prevW=w
    }
  }
  mesh('Windflowers and hanging ivy')

  // Strands of white froth follow the lip of a small spring, falling into
  // spray. Keep the two banks clear to read even on a small phone display.
  const water=[0x109fca,0x2ce7f4,0xa9feff,0xfaffff,0x1bc5ec]
  for(let j=-4;j<=4;j++) {
    const a=spill+.015*j
    const base=arc(a,3.49,-.114)
    const d=range(.6,1.0)
    const rim=arc(a,3.94,-.062),bend=arc(a,4.086,-.18)
    const heel=arc(a,4.211,-1.36*d)
    const end=arc(a,4.224,-1.684*d)
    const course=new T.CatmullRomCurve3([base,rim,bend,heel,end])
    const c=water[(j+5)%water.length]
    let prev=base,w=arc(a+PI/2,.053,0)
    for(let k=1;k<=20;k++) {
      const t=k/20,q=course.getPoint(t)
      const edge=arc(a+PI/2,.054*(1-t**5),0)
      const shade=t<.25?mix(c,0xf9ffff,.54):t>.88?mix(c,0xacfff8,.48):tone(c)
      quad(prev.clone().sub(w),q.clone().sub(edge),q.clone().add(edge),prev.clone().add(w),shade)
      prev=q
      w=edge
    }
  }
  for(let i=0;i<55;i++) {
    const a=spill+range(-.081,.082)
    const mist=i<23,y=mist?range(-.13,.03):range(-1.72,-.32)
    const p=arc(a,mist?range(3.65,4.11):range(4.18,4.3),y)
    const r=mist?range(.018,.073):range(.014,.043)
    sweep(p,[[-r,0,0x189edc],[0,r,0xa1fbff],[r*(mist?1:2),0,0xfcffff]],6)
  }
  mesh('Sky spring',.2)
  return court
}
