// Nursery proportions share the original markings, joints, regalia and tail.
// A hatchling has a rounder skull, a short muzzle and its own large, glossy eyes.
import * as T from 'three'
import type {makeEmbertail} from '../emberlab/model'
import type {Look} from './spec'

const {sin,cos,PI,min,max}=Math
const clamp=(x:number)=>min(1,max(0,x))
const bump=(x:number)=>sin(PI*clamp(x))**2

function babyEye(eye:T.Object3D,side:number,accent:string,young:boolean){
  release(eye);eye.clear()
  eye.position.set(.709,.516,side*(side>0?.627:.54))
  const size=young?.84:1
  eye.rotation.set(-side*.14,side*.41,.02,'YXZ')
  const xyz:number[]=[],rgb:number[]=[],tri:number[]=[]
  const ink=new T.Color('#1b1231'),pupil=new T.Color('#100f2b')
  const iris=new T.Color(accent).lerp(new T.Color('#ffaa54'),.18)
  const mark=new T.Color('#fffdf1')
  // Concentric patches follow the same convex cornea, including the highlights.
  function disc(x:number,y:number,w:number,h:number,z:number,tint:(u:number,v:number)=>T.Color){
    const base=xyz.length/3,n=32
    for(let r=0;r<=6;r++)for(let j=0;j<n;j++){
      const a=j*2*PI/n,u=x+w*cos(a)*r/6,v=y+h*sin(a)*r/6
      xyz.push(size*u,size*v,side*(z-.77*u*u-.5*v*v))
      rgb.push(...tint(u,v).toArray())
      if(r){
        const i=base+r*n+j,k=base+r*n+(j+1)%n
        if(side<0)tri.push(i-n,k-n,i,i,k-n,k)
        else tri.push(i-n,i,k-n,i,k,k-n)
      }
    }
  }
  disc(0,0,.297,.317,.079,()=>ink)
  disc(0,-.005,.276,.288,.083,()=>mark)
  disc(.026,.009,.236,.274,.087,(_,y)=>iris.clone().lerp(ink,clamp(.45+2.45*y)))
  disc(.043,.035,.184,.218,.091,(_,y)=>pupil.clone().lerp(new T.Color('#4d4373'),clamp(2*y)))
  disc(-.041,.115,.071,.073,.097,()=>mark)
  disc(.119,-.073,.032,.035,.095,()=>mark)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  geo.setIndex(tri)
  eye.add(new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true})))
}

// Installation sets the age proportions once. Apply the returned gesture
// after the base animation and before the anatomy-specific joints.
export function fitGrowth(rig:ReturnType<typeof makeEmbertail>,look:Look,stage:number){
  const young=stage===1,adult=stage===2
  const {root}=rig
  const get=(name:string)=>root.getObjectByName(name)!
  if(adult){
    const right=get('Right wing'),left=get('Left wing'),head=get('Head')
    return (_t:number,age:number)=>{
      const spread=bump(age/1.04)
      const lift=bump((age-.18)/.68)
      right.rotation.y+=.46*spread
      left.rotation.y-=.46*spread
      right.rotation.z-=.19*spread
      left.rotation.z-=.19*spread
      head.rotation.z+=.08*lift
      root.position.y=.25*lift
      return lift
    }
  }
  const chest=get('Breast and neck'),neck=get('Neck'),head=get('Head'),jaw=get('Jaw')
  const tail=get('Tail swivel'),wings=[get('Right wing'),get('Left wing')]
  const legs=['Front R','Front L','Hind R','Hind L'].map((prefix,i)=>{
    const upper=get(prefix+' upper'),paw=get(prefix+' paw')
    paw.scale.set(1.09,young?1.17:1.32,1.04)
    upper.position.x*=young?.89:.78;upper.position.z*=young?.94:.83
    return {upper,height:i<2?2.048:1.89}
  })
  // Compact the jaw and muzzle together in head space. Leave the base
  // of each horn intact so that the age-specific crest stays fitted.
  for(const name of ['Crown and muzzle','Chin','Tongue','Mouth and teeth','Crests and horns','Horn bands and crest']){
    const node=get(name) as T.Mesh
    if(!node)continue
    const geom=node.geometry,pos=geom.attributes.position
    const off=node.parent===jaw?jaw.position.x:0
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i)+off,y=pos.getY(i)
      pos.setX(i,x-off-max(0,x-.83)*(young?.17:.35))
      const brow=name==='Crests and horns' && x>.35 && Math.abs(pos.getZ(i))>.27
      const lift=brow?clamp((x-.35)*2)*(young?.109:.195):0
      pos.setY(i,y-max(0,y-.92)*(young?.17:.36)+lift)
    }
    geom.computeVertexNormals()
  }
  const eyes=[get('Left eyelid'),get('Right eyelid')]
  eyes.forEach((eye,i)=>babyEye(eye,i?-1:1,look.accent,young))
  if(young)head.scale.set(1.24,1.27,1.32)
  else head.scale.set(1.55,1.57,1.79)
  for(const [i,wing] of wings.entries()){
    if(young)wing.scale.set(.8,.83,.85)
    else wing.scale.set(.55,.6,.7)
    wing.position.set(young?.87:.64,1.45,(i?-1:1)*(young?.64:.56))
  }
  if(young)tail.scale.set(.95,.86,.9)
  else tail.scale.set(.84,.72,.78)
  tail.position.set(young?-1.095:-.99,1.16,0)

  function pose(t:number,age:number){
    const q=t*2*PI/(young?2.93:2.65),wave=sin(q),breath=.022*wave
    const windup=bump(age/.21),land=bump((age-.62)/.29)
    const air=clamp((age-.16)/.52)
    const rise=4*air*(1-air)
    const squash=.115*windup+.155*land
    const flap=bump((age-.1)/.45)+.58*bump((age-.52)/.33)
    root.position.y=.35*rise
    chest.position.y=(young?1.58:1.24)+breath-squash
    if(young)chest.scale.set(.88+.006*wave,.815+breath*.22,.94+.014*wave)
    else chest.scale.set(.75+.006*wave,.63+breath*.22,.86+.014*wave)
    for(const {upper,height} of legs){
      const s=(young?.78:.59)-squash/height+breath*.18
      upper.position.y=height*s+(young?.04:.058)+.06*rise
      upper.scale.set(young?.9:.75,s,young?.91:.79)
      upper.rotation.z+=.1*rise
    }
    neck.position.set(young?1.45:1.15,(young?2.84:2.06)+.064*wave-squash,.04)
    head.rotation.y=(young?-.298:-.382)-.083*sin(.5*q)-.08*rise
    head.rotation.z=.012+.044*sin(q-.3)+.105*rise-.092*land
    head.rotation.x=.07*cos(q*.5)+.105*flap
    jaw.rotation.z=-.048-.031*wave-.137*rise
    const blink=bump(((t+1.02)%3.2)/.19)
    for(const eye of eyes)eye.scale.y=1-.96*max(blink,.84*windup,.72*land)
    wings.forEach((wing,i)=>{
      const s=i?-1:1
      wing.position.y=(young?1.88:1.45)+breath-squash
      wing.rotation.set(s*(.04+.07*wave+.11*flap),s*(.17+.072*wave+.48*flap),(young?-.12:-.27)-.07*wave-.37*flap)
    })
    tail.position.y=(young?1.41:1.16)+breath-.75*squash
    tail.rotation.set(.042*wave,.17*sin(q+.55)+.11*flap,.075+.072*cos(q)+.1*rise-.095*land)
    return rise
  }
  return pose
}

export function release(root:T.Object3D){
  const materials=new Set<T.Material>()
  root.traverse(node=>{
    if(node instanceof T.Mesh){
      node.geometry.dispose()
      for(const material of Array.isArray(node.material)?node.material:[node.material])materials.add(material)
    }
  })
  materials.forEach(m=>m.dispose())
}

