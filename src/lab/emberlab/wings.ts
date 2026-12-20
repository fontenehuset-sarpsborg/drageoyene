import * as T from 'three'

type Point=[number,number,number]
type Bone=(t:number)=>T.Vector3
const {PI,sin,cos,pow}=Math
const v=(a:Point)=>new T.Vector3(...a)
const span=(a:Point,b:Point,c:Point,d:Point):Bone=>{
  const path=new T.CubicBezierCurve3(v(a),v(b),v(c),v(d))
  return t=>path.getPoint(t)
}

// Each wing is built in one shoulder space. The fingers are shared curves:
// the skin follows their arcs, including the turn at the elbow.
const shoulder:Point=[1.08,2.24,.68], wrist:Point=[.65,3.58,1.02]
const leading=span(wrist,[-.13,3.62,1.19],[-1.55,2.90,1.44],[-1.71,1.925,1.32])
const middle=span(wrist,[.13,3.20,1.26],[-.38,2.39,1.39],[-.47,1.76,1.27])
const inner=span(wrist,[.46,3.14,1.02],[.34,2.40,1.04],[.69,2.00,.92])
const forearm=new T.CatmullRomCurve3([
  v(wrist),v([.527,3.25,1.025]),v([.535,2.89,1.00]),
  v([.622,2.73,.96]),v([1.075,2.45,.795]),v([1.236,2.085,.476])
],false,'catmullrom',.4)
const arm:Bone=t=>forearm.getPoint(t)
const colors={
  red:new T.Color('#bd2e33'),sun:new T.Color('#f45d36'),rim:new T.Color('#851e2e'),
  rose:new T.Color('#db482b'),accent:new T.Color('#f57436'),glow:new T.Color('#ffb23e'),
  haze:new T.Color('#ffcc66'),gold:new T.Color('#ffdf86')
}

function sculpt(small:boolean){
  const pos:number[]=[],col:number[]=[],ix:number[]=[]
  const point=(p:T.Vector3,c:T.Color)=>{
    const n=pos.length/3
    pos.push(p.x-shoulder[0],p.y-shoulder[1],p.z-shoulder[2])
    col.push(c.r,c.g,c.b)
    return n
  }
  function quad(a:number,b:number,c:number,d:number){
    ix.push(a,b,c,a,c,d)
  }

  // Contiguous curved spars. Parallel transport prevents a kink where the
  // leading finger turns sharply over the knuckle into the upper arm.
  function spar(points:T.Vector3[],radii:number[],count:number,smallFinger=false){
    const axis=new T.Vector3(0,0,1)
    let base=0
    for(let i=0;i<points.length;i++){
      const tangent=(points[i+1]||points[i]).clone().sub(points[i-1]||points[i]).normalize()
      const cross=new T.Vector3().crossVectors(axis,tangent).normalize()
      axis.crossVectors(tangent,cross).normalize()
      const r=radii[i],start=pos.length/3
      for(let j=0;j<count;j++){
        const a=2*PI*j/count,normal=cross.clone().multiplyScalar(cos(a)).addScaledVector(axis,sin(a))
        const p=points[i].clone().addScaledVector(normal,r)
        const top=Math.max(0,normal.y*.78+normal.z*.62)
        const c=colors.red.clone().lerp(colors.rim,smallFinger?.04:Math.max(0,.33-normal.y*.46))
        c.lerp(colors.sun,pow(top,2)*.49)
        if(smallFinger)c.lerp(colors.accent,.58*pow(i/(points.length-1),1.25))
        point(p,c)
        if(i){
          const next=(j+1)%count
          quad(base+j,base+next,start+next,start+j)
        }
      }
      if(!i||i===points.length-1){
        const end=point(points[i],colors.red)
        for(let j=0;j<count;j++){
          const a=start+j,b=start+(j+1)%count
          if(i)ix.push(end,a,b)
          else ix.push(end,b,a)
        }
      }
      base=start
    }
  }

  // Two scallops and a much smaller return into the chest. A shallow
  // double skin catches the rim light in both folded and open poses.
  function panel(left:Bone,right:Bone,height:number,billow:number,patch:number){
    const n=small?11:20,m=patch===2?(small?4:7):(small?9:15)
    const faces:number[][][]=[]
    for(const side of [1,-1]){
      const rows:number[][]=[]
      for(let i=0;i<=n;i++){
        const row:number[]=[],t=.052+.948*(i/n)
        const a=left(t),b=right(t)
        for(let j=0;j<=m;j++){
          const u=j/m,f=4*u*(1-u),h=height*f*t*t*t
          const p=a.clone().lerp(b,u)
          p.y+=h
          p.z+=billow*f*t*(1.36-t)+side*(.006+.016*f*sin(PI*t))
          // Hand-painted warmth across the panels. The darkest gradients
          // follow the shadows cast by the knuckle and the three fingers.
          const hot=patch===0?1:patch===1?.93:.56
          const occlusion=(1-pow(1-u,6)*.78)*(1-pow(u,7)*.56)
          const open=hot*occlusion
          const pigment=colors.rim.clone().lerp(colors.rose,.23+.76*open)
          pigment.lerp(colors.glow,Math.min(1,open*pow(t,1.12)*1.4))
          pigment.lerp(colors.haze,Math.min(1,hot*pow(t,4))*.92)
          pigment.lerp(colors.gold,hot*pow(t,19)*.9)
          pigment.multiplyScalar(1+.82*hot*pow(t,1.42)+.30*f*t)
          if(side<0)pigment.multiplyScalar(.91)
          row.push(point(p,pigment))
          if(i&&j){
            const prev=rows[i-1]
            if(side===1)quad(prev[j-1],row[j-1],row[j],prev[j])
            else quad(prev[j-1],prev[j],row[j],row[j-1])
          }
        }
        rows.push(row)
      }
      faces.push(rows)
    }
    const [a,b]=faces
    for(let j=0;j<m;j++){
      quad(a[n][j+1],a[n][j],b[n][j],b[n][j+1])
      quad(a[0][j],a[0][j+1],b[0][j+1],b[0][j])
    }
    for(let i=0;i<n;i++){
      quad(a[i+1][0],a[i][0],b[i][0],b[i+1][0])
      quad(a[i][m],a[i+1][m],b[i+1][m],b[i][m])
    }
  }
  panel(leading,middle,.403,.26,0)
  panel(middle,inner,.297,.228,1)
  panel(inner,arm,.052,.144,2)

  // Fillet the wrist with a single, smoothly rounded bend.
  const count=small?12:21
  const pts:T.Vector3[]=[],sizes:number[]=[]
  for(let i=count;i>=1;i--){
    const u=i/count,t=.88*u+.12
    pts.push(arm(t))
    sizes.push(.139+.066*t*t)
  }
  const bend=new T.CubicBezierCurve3(arm(.12),v([.699,3.674,1.016]),v([.645,3.597,1.033]),leading(.118))
  const elbow=small?8:14
  for(let i=0;i<=elbow;i++){
    pts.push(bend.getPoint(i/elbow));sizes.push(.139-.009*i/elbow+.004*sin(PI*i/elbow))
  }
  for(let i=1;i<=count;i++){
    const t=.118+.882*i/count
    pts.push(leading(t))
    sizes.push(.008+.137*pow(1-t,.77))
  }
  spar(pts,sizes,small?9:16)
  const rows=Array.from({length:count+1},(_,i)=>i/count)
  spar(rows.map(middle),rows.map(t=>.010+.050*pow(1-t,.8)),small?6:10,true)

  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(col,3))
  geo.setIndex(ix)
  geo.computeVertexNormals()
  return geo
}

export function wings(root:T.Group,small=false){
  const geo=sculpt(small)
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.57})
  const pair=[1,-1].map(sign=>{
    const g=sign>0?geo:geo.clone().scale(1,1,-1)
    if(sign<0){
      const a=g.index!.array
      for(let i=0;i<a.length;i+=3){const tmp=a[i];a[i]=a[i+1];a[i+1]=tmp}
    }
    const mesh=new T.Mesh(g,mat)
    mesh.name=sign>0?'Right wing':'Left wing'
    mesh.position.set(shoulder[0],shoulder[1],sign*shoulder[2])
    root.add(mesh)
    return mesh
  })
  function pose(mode:string,t:number,p:number){
    const a=2*PI*p
    let spread=0,roll=0,lift=0
    if(mode==='flight'){
      spread=.82+.09*cos(a)
      roll=.155+.655*sin(a-.30)
      lift=-.17+.10*cos(a+.38)
    }else if(mode==='strike'){
      const open=pow(sin(PI*p),2)
      spread=.54*open
      roll=open*(.18+.34*sin(a-2.4))
      lift=-.11*open
    }else if(mode==='walk'){
      spread=.042+.026*sin(2*a)
      roll=.066*sin(2*a-.3)
      lift=.035*sin(2*a)
    }else{
      const breath=sin(t*2*PI/3)
      spread=.028*breath
      roll=.041*breath
      lift=-.022*breath
    }
    pair.forEach((w,i)=>{
      const sign=i?-1:1
      w.rotation.set(sign*roll,sign*spread,lift,'XYZ')
    })
  }
  return {pose}
}
