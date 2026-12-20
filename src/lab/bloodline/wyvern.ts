// A wyvern carries its weight on the hind pair. Its only forelimbs are
// shoulder → elbow → wing fingers. +X faces the muzzle, +Z the right side.
import * as T from 'three'
import type {makeEmbertail} from '../emberlab/model'
import type {Look} from './spec'

type Point=[number,number,number]
const vec=(p:Point)=>new T.Vector3(...p)
const {PI,sin,cos,min}=Math
const shoulder:Point=[1.19,2.19,.605]
const elbow:Point=[.31,1.785,1.14]
const wrist:Point=[.317,3.91,1.258]
const arc=(...points:Point[])=>new T.CatmullRomCurve3(points.map(vec),false,'catmullrom',.48)

// Bake the two rigid parts in their own joint spaces. Vertex colors and
// indexed triangles work in the book, packed combat shader and GLB skin.
function wingGeometry(look:Look,small:boolean,side:number){
  const pos:number[]=[],rgb:number[]=[],ix:number[]=[]
  const tint=(hex:string)=>new T.Color(hex)
  const skin=tint(look.main),edge=tint(look.shadow),hot=tint(look.light)
  const accent=tint(look.accent),gold=tint(look.glow),horn=tint(look.horn)
  const membrane=tint(look.membrane)
  const n=small?12:23,sides=small?8:14
  function vertex(p:T.Vector3,c:T.Color){
    pos.push(p.x,p.y,p.z*side)
    rgb.push(c.r,c.g,c.b)
  }
  function quad(a:number,b:number,c:number,d:number){ix.push(a,b,c,a,c,d)}
  function finish(origin:Point){
    const g=new T.BufferGeometry()
    if(side<0)for(let i=0;i<ix.length;i+=3)[ix[i],ix[i+1]]=[ix[i+1],ix[i]]
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
    g.setIndex(ix)
    g.translate(-origin[0],-origin[1],-origin[2]*side)
    g.computeVertexNormals()
    pos.length=rgb.length=ix.length=0
    return g
  }
  function bone(path:T.CatmullRomCurve3,radius:(t:number)=>number,shade:(t:number)=>T.Color){
    const axis=new T.Vector3(0,0,1),cross=new T.Vector3()
    for(let i=0;i<=n;i++){
      const t=i/n,tangent=path.getTangent(t),centre=path.getPoint(t)
      cross.crossVectors(axis,tangent).normalize()
      axis.crossVectors(tangent,cross).normalize()
      const r=radius(t),color=shade(t),row=pos.length/3
      for(let j=0;j<sides;j++){
        const a=2*PI*j/sides
        const normal=cross.clone().multiplyScalar(cos(a)).addScaledVector(axis,sin(a))
        vertex(centre.clone().addScaledVector(normal,r),color.clone().multiplyScalar(.91+.18*normal.y))
        if(i){
          const l=row+j,k=row+(j+1)%sides
          quad(l-sides,k-sides,k,l)
        }
      }
      if(i===0||i===n)for(let j=1;j<sides-1;j++){
        if(i)ix.push(row,row+j,row+j+1)
        else ix.push(row,row+j+1,row+j)
      }
    }
  }

  // The rounded bicep sweeps down from the breast. A ball at its end
  // keeps the inside of the joint closed throughout the stroke.
  const arm=arc([1.34,2.23,.4],shoulder,[.798,1.935,1.016],elbow,[.088,1.78,1.18])
  bone(arm,t=>.012+.34*sin(PI*t)**.37*(1.22-.52*t),
    t=>skin.clone().lerp(edge,.14+.62*t*t).lerp(hot,.25*sin(t*PI)))
  const upper=finish(shoulder)

  // Three scalloped panels use the same centre-lines as their spars.
  const rays=[
    arc(wrist,[-.10,4.22,1.35],[-.72,4.621,1.44],[-1.38,4.733,1.51],[-1.80,4.58,1.53]),
    arc(wrist,[-.352,3.666,1.46],[-.8,3.168,1.532],[-1.027,2.387,1.54]),
    arc(wrist,[-.081,3.216,1.437],[-.27,2.416,1.45],[-.35,1.72,1.413]),
    arc(wrist,[.432,3.33,1.32],[.252,2.55,1.35],[.31,1.911,1.14],elbow,[.341,1.653,1.14])
  ]
  const m=small?9:16
  for(let k=0;k<3;k++){
    const left=rays[k],right=rays[k+1]
    // Two faces, both with a warm sunlit edge. The first panel is cut
    // deeper so its curved leading finger echoes the tail hook.
    const begin=pos.length/3
    for(const face of [1,-1])for(let i=0;i<=n;i++){
      const t=.03+.97*i/n
      const a=left.getPoint(t),b=right.getPoint(t)
      for(let j=0;j<=m;j++){
        const u=j/m,bow=4*u*(1-u)
        const p=a.clone().lerp(b,u)
        p.lerp(vec(wrist),[.332,.294,.192][k]*bow*t**4)
        p.z+=bow*t*(.24-.115*t)+face*(.004+.024*sin(PI*t)*bow)
        const silk=(1-.7*(1-u)**6)*(1-.73*u**6)
        const c=edge.clone().lerp(membrane,(.2+.8*t)*silk)
        c.lerp(accent,(.06+.66*silk)*t*t)
        c.lerp(gold,.89*t**12).multiplyScalar(face>0?1.12:.91)
        const q=pos.length/3
        vertex(p,c)
        if(i&&j){
          if(face>0)quad(q-m-2,q-1,q,q-m-1)
          else quad(q-m-2,q-m-1,q,q-1)
        }
      }
    }
    const back=(n+1)*(m+1)
    for(let j=0;j<m;j++){
      const a=begin+j,b=begin+n*(m+1)+j
      quad(a,a+1,a+back+1,a+back)
      quad(b+1,b,b+back,b+back+1)
    }
    for(let i=0;i<n;i++){
      const a=begin+i*(m+1),b=a+m
      quad(a+m+1,a,a+back,a+back+m+1)
      quad(b,b+m+1,b+back+m+1,b+back)
    }
  }
  rays.forEach((ray,k)=>{
    if(k===3){
      bone(ray,t=>.141+.102*t*t-.24*t**24+.057*Math.exp(-((t-.06)**2)*115)-.117*(1-t)**23,
        t=>skin.clone().lerp(edge,.195+.286*t))
    }else{
      bone(ray,t=>.007+(k===0?.147:.071)*(1-t)**.66,
        t=>edge.clone().lerp(skin,.15+.64*t).lerp(accent,.97*t**5))
    }
  })
  bone(arc([.319,3.774,1.252],wrist,[.415,4.127,1.237],[.392,4.35,1.23],[.298,4.491,1.227]),
    t=>.004+.138*(1-t)**.66,t=>accent.clone().lerp(horn,min(1,t*1.67)))
  // A raised band wraps the wrist at both levels of detail. It echoes the
  // tail stripe and keeps the hinge readable when the web is edge-on.
  const hinge=rays[3]
  bone(arc(...[.119,.145,.176,.196].map(t=>hinge.getPoint(t).toArray() as Point)),
    t=>.154+.017*sin(PI*t)-.043*(2*t-1)**8,
    t=>edge.clone().lerp(accent,min(1,t*5,(1-t)*5)).lerp(horn,.69*sin(t*PI)**2))
  return {upper,forearm:finish(elbow)}
}

export function wyvern(rig:ReturnType<typeof makeEmbertail>,look:Look,small:boolean,stage:number){
  const get=(name:string)=>rig.root.getObjectByName(name) as T.Mesh
  const torso=get('Breast and neck'),neck=get('Neck'),tail=get('Tail swivel')
  const adult=stage===2,young=stage===1
  // Shorten the waist behind the ribcage, keeping both the head and the
  // breast stripe registered with the shared neck joint.
  const geo=torso.geometry,v=geo.attributes.position
  for(let i=0;i<v.count;i++){
    const x=v.getX(i),y=v.getY(i)
    const lift=T.MathUtils.smoothstep(x,-.54,1.85)*(1-T.MathUtils.smoothstep(y,.16,1.76))
    v.setXYZ(i,x*.85+.086,y+.31*lift,v.getZ(i)*.92)
  }
  geo.computeVertexNormals()
  geo.computeBoundingSphere()
  const pair=[1,-1].map(side=>{
    const wing=get(side>0?'Right wing':'Left wing')
    const leg=side>0?'Hind R':'Hind L'
    const hip=get(leg+' upper'),paw=get(leg+' paw')
    // Keep the legacy island's IK targets available but omit the entire
    // obsolete chain from rendering, combat packing and glTF export.
    get(side>0?'Front R upper':'Front L upper').visible=false
    const {upper,forearm}=wingGeometry(look,small,side)
    wing.geometry.dispose()
    wing.geometry=upper
    wing.position.x=shoulder[0]*(adult?1.119:young?.936:.69)
    wing.position.z=shoulder[2]*side*(adult?1:young?.95:.84)
    const fore=new T.Mesh(forearm,wing.material)
    fore.name=side>0?'Right forewing':'Left forewing'
    fore.position.copy(vec(elbow).sub(vec(shoulder)))
    fore.position.z*=side
    wing.add(fore)
    // Bring the feet underneath the centre of gravity. The rotation about
    // each hip is compensated at the paw rather than tilting the foot pads.
    hip.position.x=adult?.181:young?.132:.08
    // Thicken the thigh in mesh space. A non-uniform x/y joint scale
    // would shear the ankle as the knee rotates and push toes underground.
    hip.geometry.scale(adult?1.115:young?1.27:1.36,1,1)
    paw.scale.multiply(new T.Vector3(adult?1.15:young?1.32:1.45,1,1.067))
    return {wing,fore,hip,paw,side}
  })
  tail.scale.y*=.706
  tail.scale.z*=.9
  tail.position.x+=.16
  tail.scale.x*=.982
  const tip=get('Wick')
  const angle=.342
  const delta=(part:T.Object3D,z:number)=>part.position.x*(sin(z)-sin(z+angle))+
    part.position.y*(cos(z)-cos(z+angle))
  return (mode:string,_t:number,p:number)=>{
    const phase=p*2*PI
    const launch=mode==='flight'
    const strike=mode==='strike'?sin(PI*p)**2:0
    neck.position.x-=adult?.162:young?.133:.095
    tail.rotation.z+=.19
    tip.rotation.z+=.132-.079*strike
    const extension=launch?1:strike*.56
    const roll=launch?sin(phase-.29):0
    for(const {wing,fore,hip,paw,side} of pair){
      // Resolve the base gait first, rotate it forward and carry the hip
      // by the same vertical correction so both toes stay grounded.
      const shank=paw.parent!
      const a=hip.rotation.z,b=shank.rotation.z+a
      hip.position.y+=(delta(shank,a)+delta(paw,b))*hip.scale.y
      hip.rotation.z+=angle
      paw.rotation.z-=angle
      hip.scale.x=hip.scale.y
      if(adult)hip.scale.z=1.07
      wing.rotation.x*=.36
      wing.rotation.y*=.27
      if(!adult)wing.rotation.z+=young?.026:.103
      wing.rotation.z*=.64
      fore.rotation.set(side*(.033+.79*extension+.526*roll),side*.095*extension,
        -.069*extension+.033*sin(phase),'XYZ')
    }
  }
}
