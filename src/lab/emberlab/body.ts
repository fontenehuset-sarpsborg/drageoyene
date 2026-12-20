// Embertail • sculpted torso and articulated limbs, in the model's rest space.
import * as T from 'three'

type P=[number,number,number]
type Row=number[]
type Sample=(x:number,y:number,z:number,c:T.Color)=>void
const {sin,cos,PI,min,max,abs,exp,hypot,atan2,acos}=Math
const tau=PI*2
const clamp=(v:number)=>max(0,min(1,v))
const ease=(v:number)=>{v=clamp(v);return v*v*(3-2*v)}
const red=new T.Color(0xdc4030),light=new T.Color(0xf25933),wine=new T.Color(0xae2730)
const cream=new T.Color(0xffce87),ochre=new T.Color(0xde873e),claw=new T.Color(0xffe4ac)

function sample(rows:Row[],u:number){
  const i=min(rows.length-2,Math.floor(u)),t=u-i
  const a=rows[max(0,i-1)],b=rows[i],c=rows[i+1],d=rows[min(rows.length-1,i+2)]
  return b.map((v,j)=>{
    const p=(c[j]-a[j])*.42,q=(d[j]-v)*.42,h=c[j]-v
    return v+t*(p+t*(3*h-2*p-q+t*(p+q-2*h)))
  })
}
function surface(){
  const xyz:number[]=[],rgb:number[]=[],ix:number[]=[]
  const add:Sample=(x,y,z,c)=>{xyz.push(x,y,z);rgb.push(c.r,c.g,c.b)}
  function sweep(n:number,steps:number[],shape:(u:number,a:number,add:Sample)=>void,rev=false){
    const start=xyz.length/3
    steps.forEach((u,i)=>{
      const row=start+i*n
      for(let j=0;j<n;j++){
        shape(u,j*tau/n,add)
        if(!i)continue
        const l=row+j,r=row+(j+1)%n
        if(rev)ix.push(l-n,l,r,r,r-n,l-n)
        else ix.push(l-n,r-n,r,r,l,l-n)
      }
    })
    const end=xyz.length/3-n
    for(let j=1;j<n-1;j++){
      if(rev)ix.push(start,start+j,start+j+1,end,end+j+1,end+j)
      else ix.push(start,start+j+1,start+j,end,end+j,end+j+1)
    }
  }
  function mesh(name:string,parent:T.Object3D,base:P,material:T.MeshStandardMaterial){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
    g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
    g.setIndex(ix)
    g.translate(-base[0],-base[1],-base[2])
    g.computeVertexNormals()
    const m=new T.Mesh(g,material)
    m.name=name;m.position.set(...base);parent.add(m)
    return m
  }
  return {sweep,mesh}
}
function steps(rows:Row[],sub:number){
  return Array.from({length:(rows.length-1)*sub+1},(_,j)=>j/sub)
}

function trunk(root:T.Group,small:boolean,mat:T.MeshStandardMaterial){
  // Each section runs from spine to sternum. The last radius gives the
  // lateral depth, the last angle bounds the contrasting ventral plates.
  const rings=[
    [-1.72,1.74,-1.72,1.70,.024,1.20],
    [-1.53,2.16,-1.55,1.27,.49,1.20],
    [-1.17,2.45,-1.25,1.10,.73,1.23],
    [-.74,2.61,-.81,1.03,.88,1.26],
    [-.27,2.58,-.36,1.07,.85,1.23],
    [.16,2.50,.29,1.02,.80,1.22],
    [.54,2.48,.87,.95,.84,1.21],
    [.87,2.50,1.48,1.01,.93,1.16],
    [1.05,2.62,2.05,1.26,.91,1.04],
    [1.09,2.79,2.45,1.71,.80,.95],
    [1.08,3.01,2.48,2.30,.68,.89],
    [1.04,3.32,2.20,2.84,.565,.84],
    [1.09,3.63,2.13,3.29,.505,.84],
    [1.24,3.86,2.19,3.67,.47,.84],
    [1.43,4.02,2.10,3.93,.35,.81],
    [1.79,4.12,1.84,4.12,.025,.79]
  ]
  const n=small?24:40
  // Keep the color seam crisp even on the low resolution rig.
  const cut=small?5:8
  const rows=steps(rings,small?2:3)
  const folds=[5.20,6.62,7.96,9.13,10.18,11.11,12.01,12.84]
  for(const s of folds)rows.push(s-.038,s,s+.075)
  rows.sort((a,b)=>a-b)
  const piece=surface()
  piece.sweep(n,rows,(s,a,add)=>{
    const j=Math.round(a/tau*n),k=min(j,n-j)
    const edge=sample(rings,s)[5]
    const ivory=k<=cut
    const angle=(j>n/2?-1:1)*(ivory?k*edge/cut:edge+.018+(PI-edge-.018)*(k-cut-1)/(n/2-cut-1))
    const facing=cos(angle),side=sin(angle)
    const bend=ease((s-3)/4)*ease((14-s)/2)*max(0,facing)
    const [x0,y0,x1,y1,w]=sample(rings,s-.33*bend)
    let relief=1
    const c=red.clone().lerp(wine,.18+.2*max(0,1-facing)*.3)
    if(ivory){
      const gap=folds.reduce((d,b)=>min(d,abs(s-b)),1)
      const shade=ease(1-gap/.106)*(.22+.09*abs(side))
      relief-=shade*.046
      c.copy(cream).lerp(ochre,shade+.10*side*side)
    }else{
      c.lerp(light,.17+.23*max(0,facing))
      c.multiplyScalar(1-.14*exp(-((s-5)**2)/9)*abs(side))
    }
    const p=.5+.5*facing*relief
    add(x0+(x1-x0)*p,y0+(y1-y0)*p,w*side*relief,c)
  },true)
  return piece.mesh('Breast and neck',root,[0,1.94,0],mat)
}

// Cross sections of the thigh, upper arm and shank are deliberately asymmetric.
// The width bulges just below a joint, then tapers into the next.
function leg(root:T.Group,front:boolean,sign:number,small:boolean,mat:T.MeshStandardMaterial){
  const near=sign>0
  const sx=front?1.703:-.415,sy=front?2.048:1.89,sz=(front?.754:.675)*sign
  const ex=front?(near?1.264:1.613):(near?-1.12:-.79)
  const ey=front?1.10:.936,ez=(front?.969:.874)*sign
  const fx=front?(near?1.494:1.91):(near?-1.245:-.78)
  const fy=.327,fz=(front?1.014:.963)*sign
  const r=front?1:.92
  const prefix=(front?'Front':'Hind')+(near?' R ':' L ')
  const order=small?1:2
  function sculpt(rows:Row[],kind:'arm'|'shin'){
    const g=surface()
    g.sweep(small?12:18,steps(rows,order),(s,a,add)=>{
      const [x,y,z,rx,rz,tip=0]=sample(rows,s)
      const xx=cos(a),zz=sin(a),u=s/(rows.length-1)
      const c=red.clone().lerp(light,.08+.12*cos((u-.37)*PI))
      const shade=kind==='arm'?.08+.12*max(0,-zz*sign)+.35*ease((u-.62)/.38):.08+.30*ease(1-u*4)+.07*ease((u-.74)*4)
      c.lerp(wine,shade)
      add(x+xx*max(.003,rx),y+tip*xx,z+zz*max(.003,rz),c)
    })
    return g
  }
  const arm=sculpt(front?[
    [sx-.075,sy+.432,sz,.014,.014,0],
    [sx-.051,sy+.382,sz,.21,.19,0],
    [sx-.024,sy+.29,sz,.389,.349,0],
    [sx-.008,sy+.11,sz,.485,.44,.024],
    [sx,sy-.11,sz+sign*.034,.527,.466,.044],
    [sx+(ex-sx)*.247,sy-.341,sz+sign*.081,.495,.420,.068],
    [sx+(ex-sx)*.743,ey+.316,ez-sign*.062,.397,.370,.071],
    [ex+.016,ey+.095,ez,.404,.381,.038],
    [ex,ey-.061,ez,.346,.353,0],
    [ex,ey-.22,ez,.228,.244,0],
    [ex,ey-.299,ez,.015,.015,0]
  ]:[
    [sx,sy+.507,sz,.013,.016,0],
    [sx,sy+.448,sz,.29,.263,.035],
    [sx,sy+.295,sz,.525,.407,.094],
    [sx,sy+.061,sz,.64,.494,.15],
    [sx-.069,sy-.226,sz+sign*.083,.648,.528,.175],
    [sx+(ex-sx)*.389,sy-.52,sz+sign*.144,.619,.508,.158],
    [sx+(ex-sx)*.594,ey+.213,ez+sign*.048,.516,.452,.156],
    [ex+.181,ey+.042,ez+sign*.027,.408,.388,.104],
    [ex+.108,ey-.128,ez+sign*.011,.283,.284,.053],
    [ex,ey-.216,ez,.013,.014,0]
  ],'arm').mesh(prefix+'upper',root,[sx,sy,sz],mat)
  const hx=fx-(front?.115:.089)
  const lower=sculpt([
    [ex,ey+.32,ez,.015,.013,0],
    [ex,ey+.264,ez,.20*r,.20*r,0],
    [ex,ey+.156,ez,.343*r,.333*r,0],
    [ex,ey-.005,ez,.391*r,.391*r,0],
    [ex+(hx-ex)*.265,ey-.148,ez+(fz-ez)*.32,.411*r,.407*r,0],
    [ex+(hx-ex)*.706,fy+.263,ez+(fz-ez)*.712,.407*r,.395*r,0],
    [hx,fy+.091,fz,.394*r,.409*r,0],
    [hx,fy-.044,fz,.371*r,.372*r,0],
    [hx,fy-.162,fz,.305*r,.322*r,0],
    [hx,fy-.216,fz,.012,.012,0]
  ],'shin').mesh(prefix+'shank',arm,[ex,ey,ez],mat)
  lower.position.sub(arm.position)
  const foot=surface()
  const pad=[
    [-.052,.603,.015,.017],[-.049,.573,.241,.294],[-.011,.508,.418,.432],
    [.019,.407,.501,.508],[.051,.274,.558,.596],[.074,.151,.584,.631],
    [.074,.061,.556,.612],[.066,.013,.506,.553],[.064,.007,.13,.133]
  ]
  foot.sweep(small?24:44,steps(pad,order),(u,a,add)=>{
    const [x,y,rx,rz]=sample(pad,u)
    const sd=sin(a),fd=cos(a)
    const split=exp(-(((abs(sd)-.351)/.111)**2))*ease(fd*2)*ease((u-1)*.71)*ease((7.9-u)/2.4)
    const c=red.clone().lerp(wine,.11+split*.84+.39*ease((u-5)/2))
    c.lerp(light,.09*(1-split))
    add(fx+(x+rx*fd-.129*split)*r,y*r*(1-.235*split),fz+rz*sd*r,c)
  })
  // Claws sweep forward and curve down. Flatten the contact patch of each tip.
  const nail=[
    [.004,.323,.010,.012],[.010,.294,.089,.086],[.022,.236,.148,.122],
    [.056,.163,.173,.139],[.112,.091,.165,.121],[.181,.034,.126,.076],
    [.237,.008,.076,.039],[.251,.005,.009,.007]
  ]
  for(const toe of [-1,0,1])foot.sweep(small?8:12,steps(nail,order),(u,a,add)=>{
    const [x,y,rx,rz]=sample(nail,u)
    const k=toe?1.075:1.211
    const v=(x+rx*cos(a))*k
    const c=claw.clone().lerp(ochre,.06+.38*ease(-cos(a))+.17*ease((u-4)/2))
    add(fx+r*((toe?.348:.484)+v),y*r*k-.00052,fz+r*(toe*(.377+.206*v)+rz*sin(a)*k),c)
  })
  const paw=foot.mesh(prefix+'paw',lower,[fx,fy,fz],mat)
  paw.position.sub(new T.Vector3(ex,ey,ez))
  paw.rotation.order='ZYX'
  paw.rotation.y=-(front?.311:.384)*sign
  // Blend normals at the cuff and hock across the curved overlap of the
  // solid sections. No second skin or per-frame vertex updates are needed.
  const axis=new T.Vector3(0,1,0)
  for(const part of [arm,lower,paw]){
    const {normal,position,color}=part.geometry.attributes
    const v=new T.Vector3(),n=new T.Vector3(),d=new T.Vector3(),tint=new T.Color()
    const origin=part===arm?[sx,sy,sz]:part===lower?[ex,ey,ez]:[fx,fy,fz]
    for(let i=0;i<position.count;i++){
      v.fromBufferAttribute(position,i)
      if(part===paw)v.applyAxisAngle(axis,paw.rotation.y)
      const dx=v.x+origin[0],dy=v.y+origin[1],dz=v.z+origin[2]
      n.fromBufferAttribute(normal,i)
      tint.fromBufferAttribute(color,i)
      const hock=ease(1-max(0,abs(dy-ey)-.11)/.28)
      const cuff=ease(1-max(0,abs(dy-fy-.054)-.068)/.195)
      if(hock>0){
        d.set(dx-ex,front?-.061:-(dx-ex)*.32,dz-ez).normalize()
        n.lerp(d,hock*.983).normalize()
        tint.lerp(red,hock*.930)
      }
      if(cuff>0&&color.getY(i)<.4){
        const m=cuff*ease((.496-(dx-fx))/.29)
        d.set(dx-hx,.065+max(0,dx-hx-.14)*.55,dz-fz).normalize()
        if(part===paw)d.applyAxisAngle(axis,-paw.rotation.y)
        n.lerp(d,m*.99).normalize()
        tint.lerp(red,m*.934)
      }
      normal.setXYZ(i,n.x,n.y,n.z);color.setXYZ(i,tint.r,tint.g,tint.b)
    }
  }
  // Two link inverse kinematics. Keep the pad level during ground contact.
  const upperLength=hypot(ex-sx,ey-sy),lowerLength=hypot(fx-ex,fy-ey)
  const neutralArm=atan2(ey-sy,ex-sx),neutralShank=atan2(fy-ey,fx-ex)
  function pose(mode:string,t:number,p:number){
    const a=(p+(near?0:.5)+(front?0:.5))*tau
    const beat=sin(a)
    let stride=0,lift=0,roll=0,chest=0
    if(mode==='walk'){
      stride=-.307*cos(a)
      lift=.241*max(0,beat)**1.6
      roll=-.23*max(0,beat)**2*cos(a)
      chest=.027*sin(a*2)
    }else if(mode==='flight'){
      stride=front?-.34:-.46
      lift=(front?.55:.49)+.068*sin(a)
      roll=-.53+.092*beat
    }else if(mode==='strike'){
      chest=-.109*sin(PI*p)**2
      if(front&&near){
        lift=.23*sin(PI*p)**4
        stride=.204*sin(PI*p)**4
      }
    }else chest=(front?.021:.009)*sin(t*tau/3)
    const dx=fx+stride-sx
    const reach=upperLength+lowerLength-.006
    arm.position.y=min(sy+chest,fy+lift+Math.sqrt(max(.01,reach*reach-dx*dx)))
    const dy=fy+lift-arm.position.y
    const dist=hypot(dx,dy)
    const wa=atan2(dy,dx)-acos(max(-1,min(1,
      (upperLength**2+dist**2-lowerLength**2)/(2*upperLength*dist))))
    const wb=atan2(dy-upperLength*sin(wa),dx-upperLength*cos(wa))
    arm.rotation.z=wa-neutralArm
    lower.rotation.z=wb-neutralShank-arm.rotation.z
    paw.rotation.z=roll-(wb-neutralShank)
  }
  return pose
}

export function body(root:T.Group,small:boolean){
  const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.61,side:T.DoubleSide})
  const torso=trunk(root,small,mat)
  const legs=[-1,1].flatMap(side=>[leg(root,true,side,small,mat),leg(root,false,side,small,mat)])
  const anchor=new T.Object3D()
  anchor.name="Neck joint";anchor.position.set(1.69,3.55-1.94,0);torso.add(anchor)
  return {anchor,pose(mode:string,t:number,p:number){
    const breath=sin(t*tau/3)
    const hit=mode==='strike'?sin(PI*p)**2:0
    const wave=mode==='idle'?breath:0
    torso.scale.set(1+.003*wave,1+.010*wave-.013*hit,1+.016*wave)
    torso.position.y=1.94-.057*hit+(mode==='walk'?.027*sin(p*tau*2):0)
    for(const apply of legs)apply(mode,t,p)
  }}
}

