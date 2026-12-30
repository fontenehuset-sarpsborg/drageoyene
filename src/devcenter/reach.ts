// How far a model reaches through a whole clip, as the outermost points of its
// body. Measured on a copy that is never drawn, so the one on screen keeps its
// pose. Some hundred vertices are enough, because what they miss of the resting
// body is added on every side.
import * as T from 'three'
import {clone} from 'three/examples/jsm/utils/SkeletonUtils.js'

type Socket={scale:number}&({cap:string}|{points:number[]})
const POINTS=700,STEPS=24,WAYS=96
// Evenly spread directions. The outermost point in each keeps a wing tip or a
// horn, where a plain box would also count its empty corners.
const ways=Array.from({length:WAYS},(_,i)=>{const y=1-(2*i+1)/WAYS,r=Math.sqrt(1-y*y),a=i*Math.PI*(3-Math.sqrt(5));return new T.Vector3(Math.cos(a)*r,y,Math.sin(a)*r)})
export const corners=(b:T.Box3)=>[b.min.x,b.max.x].flatMap(x=>[b.min.y,b.max.y].flatMap(y=>[b.min.z,b.max.z].map(z=>new T.Vector3(x,y,z))))

export function reachOf(root:T.Object3D,socket?:Socket){
  const twin=clone(root),ids:string[]=[]
  // Files may point at a part by its id when it has no name.
  root.traverse(o=>{ids.push(o.uuid)});let n=0;twin.traverse(o=>{o.uuid=ids[n++]})
  const parts:[T.Mesh,number[]][]=[],found=new Map<string,T.Vector3[]>(),v=new T.Vector3()
  twin.traverseVisible(o=>{
    const m=o as T.Mesh,count=m.isMesh?m.geometry.getAttribute('position')?.count??0:0,step=Math.max(1,Math.ceil(count/POINTS))
    if(count)parts.push([m,Array.from({length:Math.ceil(count/step)},(_,i)=>i*step)])
  })
  const bone=socket&&'cap' in socket?twin.getObjectByName(socket.cap):undefined
  const skin=socket&&'points' in socket?twin.getObjectByName('body') as T.Mesh|undefined:undefined
  let clips=new Map<string,T.AnimationClip>(),mixer:T.AnimationMixer|undefined,least:T.Vector3|undefined,most:T.Vector3
  function sweep(each:(p:T.Vector3)=>void){
    twin.updateMatrixWorld(true)
    for(const [m,list] of parts)for(const i of list)each(m.getVertexPosition(i,v).applyMatrix4(m.matrixWorld))
    if(!socket)return
    // The flame stands on the tail and leans with the wind.
    if(bone)bone.getWorldPosition(v)
    else if(skin&&'points' in socket&&socket.points[0]<skin.geometry.getAttribute('position').count)skin.getVertexPosition(socket.points[0],v).applyMatrix4(skin.matrixWorld)
    else return
    const s=socket.scale,[x,y,z]=v
    for(const up of [0,1.9])for(const a of [-.4,.4])for(const b of [-.4,.4])each(v.set(x+a*s,y+up*s,z+b*s))
  }
  return {
    clips(list:Map<string,T.AnimationClip>){clips=list},
    points(name:string|null,rest:T.Box3){
      const key=name??'',known=found.get(key);if(known)return known
      if(!least){
        const seen=new T.Box3(),none=new T.Vector3();sweep(p=>seen.expandByPoint(p))
        least=seen.min.clone().sub(rest.min).max(none);most=rest.max.clone().sub(seen.max).max(none)
      }
      const far=new Float64Array(WAYS).fill(-Infinity),out=ways.map(()=>new T.Vector3()),clip=name===null?undefined:clips.get(name)
      const keep=(p:T.Vector3)=>{for(let i=0;i<WAYS;i++){const w=ways[i],d=p.x*w.x+p.y*w.y+p.z*w.z;if(d>far[i]){far[i]=d;out[i].copy(p)}}}
      if(clip){
        mixer??=new T.AnimationMixer(twin);mixer.stopAllAction()
        const action=mixer.clipAction(clip);action.play()
        for(let i=0;i<STEPS;i++){action.time=clip.duration*Math.min(.9999,i/(STEPS-1));mixer.update(0);sweep(keep)}
        mixer.stopAllAction()
      }else sweep(keep)
      out.forEach((p,i)=>{const w=ways[i];p.x+=w.x>0?most.x:-least!.x;p.y+=w.y>0?most.y:-least!.y;p.z+=w.z>0?most.z:-least!.z})
      found.set(key,out);return out
    }
  }
}
