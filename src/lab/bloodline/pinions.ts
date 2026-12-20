import * as T from 'three'
import type {Look} from './spec'

const {sin,PI,max,min,pow,abs}=Math
const smooth=(a:number,b:number,x:number)=>T.MathUtils.smoothstep(x,a,b)

// Distance back from the hem towards the wrist. The cuts on a dark wing
// have uneven lips. Electric wings have a single sharp step on each panel.
function cut(wing:Look['wing'],patch:number,u:number){
  if(patch===2)return 0
  const notch=(a:number,b:number,c:number)=>max(0,min((u-a)/(b-a),(c-u)/(c-b)))
  if(wing==='dark')return patch ? .159*notch(.32,.45,.54) :
    .25*notch(.18,.33,.43)+.108*notch(.46,.54,.64)
  if(wing==='volt')return (patch ? .233 : .289)*notch(0,.45,.53)
  if(wing==='smoke')return (.12-.018*patch)*pow(sin(2*PI*u),2)*(.6+u*.42)+.032*sin(PI*2*u)
  if(wing==='water')return .13*pow(sin(2*PI*u),2)*(1-.38*u)
  if(wing==='leaf')return .095*pow(sin(PI*u),3)*u
  if(wing==='ice')return (patch ? .13 : .18)*(notch(0,.26,.47)+notch(.47,.75,1))
  if(wing==='petal')return .088*pow(sin(PI*u),14)
  return 0
}

// Trailing-edge depth and color falloff for each wing. The same
// contours also work with the smaller number of rows on a battle rig.
const shapes:Record<Look['wing'],[number,number,number]>={
  fire:[0,.80,12], smoke:[.146,.42,12], dark:[.095,.24,12], volt:[.265,0,0],
  water:[.015,.65,7], leaf:[.443,.52,16], stone:[.375,.16,15],
  ice:[.39,.37,6], petal:[.642,.44,5]
}

// Rearward reach, tip lift and leading-edge bow in shoulder space.
// Keep the widest tail tips clear of the folded wing in the book pose.
const contours:Record<string,[number,number,number]>={
  moth:[.52,.68,.04],lace:[.11,.29,0],hook:[.19,.58,-.38],
  dawn:[.64,.73,.15],glass:[.54,.735,-.04],nettle:[.44,.41,0],
  amber:[.21,.17,.34],thimble:[.21,.17,.34],solstice:[.43,.51,.16]
}

// Work in the existing shoulder mesh. Pull the membrane along each
// finger, including the return skin on the underside. This keeps the
// outer wall closed and preserves the original animation and mesh budget.
export function fitWings(model:{root:T.Group},look:Look,small:boolean):void{
  if(look.id==='ember'&&look.wing==='fire')return
  const {wing,tier}=look,contour=contours[look.id]
  const ink=new T.Color(look.ink),glow=new T.Color(look.glow)
  const frame=new T.Color(look.shadow),base=new T.Color(look.membrane)
  const highlight=new T.Color(look.light),trim=new T.Color(look.accent)
  const n=small ? 11 : 20
  const panels=small ? [9,9,4] : [15,15,7]
  const [depth,wash,fade]=shapes[wing]
  const shade=new T.Color(),a=new T.Vector3(),b=new T.Vector3()
  for(const name of ['Right wing','Left wing']){
    const mesh=model.root.getObjectByName(name) as T.Mesh
    const geo=mesh.geometry
    const pos=geo.getAttribute('position'),rgb=geo.getAttribute('color')
    let start=0
    // Layout from emberlab/wings.ts: three double panels, then two spars.
    for(const [patch,m] of panels.entries()){
      for(const front of [true,false]){
        for(let j=0;j<=m;j++){
          const u=j/m,f=4*u*(1-u)
          const bite=max(0,cut(wing,patch,u))
          const open=(1-.8*pow(1-u,5))*(1-.77*pow(u,5))
          const lift=patch===2 ? 0 : depth-(patch===1&&wing==='petal' ? .104 : 0)
          // Iterate backwards. A contracted row only samples untouched rows.
          for(let i=n;i>=0;i--){
            const idx=start+i*(m+1)+j,t=i/n
            const row=i*(1-t*bite),lo=Math.floor(row),k=start+lo*(m+1)+j
            a.fromBufferAttribute(pos,k)
            if(lo<n)a.lerp(b.fromBufferAttribute(pos,k+m+1),row-lo)
            if(patch===0&&wing==='volt')a.x-=.338*bite*t*t
            if(patch===0&&wing==='ice')a.x-=.195*bite*t*t
            a.y-=f*lift*pow(row/n,3)
            if(patch<2){
              if(wing==='leaf'){
                a.y+=.14*sin(2*PI*u)*t*t*t
                a.z+=Math.sign(a.z)*.074*f*t*t
              }
              if(wing==='stone')a.y+=.11*t*t*(max(0,4*abs(u-.5)-1)-1)
              if(wing==='ice')a.y-=.119*t*t*max(0,1-4*abs(u-.47))
            }
            pos.setXYZ(idx,a.x,a.y,a.z)
            shade.copy(ink).lerp(base,(.26+.74*open)*(.34+.66*t))
            if(patch<2){
              if(wing==='volt'){
                shade.lerp(trim,.48*open*pow(t,1.5))
                shade.multiplyScalar(1+.56*open*t)
                shade.lerp(ink,smooth(.72,.795,t))
              }else{
                shade.lerp(trim,wash*open*pow(t,2.8))
                if(wing==='leaf'){
                  const vein=1-smooth(0,.111,abs(u-.56+.295*t))
                  shade.lerp(glow,vein*(.2+.43*t))
                }
                if(wing==='ice')shade.lerp(glow,.39*smooth(.42,.46,u))
                if(wing==='stone'){
                  shade.multiplyScalar(u<.48 ? .86 : 1.18)
                  shade.lerp(ink,.82*smooth(.68,.76,t))
                  shade.lerp(trim,.45*smooth(.80,.92,t))
                }
                shade.lerp(glow,pow(t,fade)*(wing==='stone' ? .26 : .97))
                shade.multiplyScalar(1+.36*open*t)
              }
              // Paint both sides of the membrane. The eye spot is centred
              // between two spars and follows the wing through its full arc.
              if(look.id==='moth'||look.id==='lace'){
                const radius=Math.hypot((u-.5)*1.64,(t-.62)*2.47)
                if(look.id==='moth'){
                  shade.lerp(ink,1-smooth(.49,.62,radius))
                  shade.lerp(glow,1-smooth(.32,.45,radius))
                  shade.lerp(ink,1-smooth(.21,.28,radius))
                }else{
                  const stitch=abs(t-.75+.104*sin(PI*u))
                  shade.lerp(glow,open*(1-smooth(.012,.082,stitch)))
                  shade.lerp(trim,1-smooth(.13,.31,radius))
                }
              }
              if(look.id==='solstice'||look.id==='dawn'){
                const sun=look.id==='solstice'
                const plume=smooth(.3,.84,t+.14*sin(3*PI*u))
                shade.lerp(sun?highlight:trim,plume*open)
                shade.lerp(sun?trim:glow,smooth(.77,.91,t))
                shade.lerp(glow,smooth(.92,.98,t))
              }
              if(!front)shade.multiplyScalar(.9)
            }else shade.multiplyScalar(.76)
            rgb.setXYZ(idx,shade.r,shade.g,shade.b)
          }
        }
        start+=(n+1)*(m+1)
      }
    }
    // The original spar pigment encodes the crease and sun-facing planes.
    for(let i=start;i<pos.count;i++){
      const level=smooth(.23,.84,rgb.getX(i))
      shade.copy(ink).lerp(frame,(.16+.76*level)*(wing==='volt' ? .074 : 1))
      shade.lerp(highlight,pow(level,3)*(wing==='volt' ? .04 : .36))
      if(tier>=3){
        const knuckle=smooth(.84,1.40,pos.getY(i))
        shade.lerp(glow,knuckle*knuckle*level*(tier===4 ? .88 : .53))
      }
      rgb.setXYZ(i,shade.r,shade.g,shade.b)
    }
    // Sweep the distal point while keeping the shoulder and elbow fixed.
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i),y=pos.getY(i)
      const end=smooth(1.16,2.9,-x)
      if(wing==='volt')pos.setXY(i,x-.055*end,y+.42*end-.18*sin(PI*end))
      if(wing==='dark')pos.setXY(i,x-.035*end,y+.102*end)
      if(wing==='smoke')pos.setXY(i,x+.046*end,y+.21*end+.13*sin(PI*end))
      if(wing==='water')pos.setXY(i,x-.105*end,y+.173*end-.038*sin(2*PI*end))
      if(wing==='leaf')pos.setXY(i,x+.026*end,y+.172*end+.155*sin(PI*end))
      if(wing==='petal')pos.setXY(i,x+.184*end,y+.505*end+.14*sin(PI*end))
      if(wing==='stone')pos.setXY(i,x+.211*end,y+.399*end+.132*min(end*2,2-end*2))
      if(wing==='ice')pos.setXY(i,x-.065*end,y+.39*end-.105*sin(PI*end))
      // Keep the leading spar stitched to the membrane. Bend both from
      // the same shoulder-space coordinate after the standard wing cut.
      if(contour){
        const xx=pos.getX(i),yy=pos.getY(i)
        const arch=smooth(.35,2.54,-xx)
        pos.setXY(i,xx+contour[0]*arch,yy+contour[1]*arch+contour[2]*sin(PI*arch))
      }
    }
    geo.computeVertexNormals()
    geo.computeBoundingSphere()
    pos.needsUpdate=rgb.needsUpdate=true
  }
}
