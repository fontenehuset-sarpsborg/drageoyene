import {spriteGaze} from './sprite-eyes.mjs'
// Studio player for the verified Adult B only. A viewer may pass a calibrated
// eye driver and an in-memory cruise clip. Neither mutates the received GLB.
export const spriteHash='4105b67fab28602aaedcd183a4fb3168b8b45bf7a2a2d5dca68b3d0155176f5c'
const clamp=t=>Math.max(0,Math.min(t,1))
const ease=t=>t*t*(3-2*t)
export function spritePlayer(T,root,clips,hash,{eyes,cruise}={}){
  if(hash!==spriteHash)return null
  const mesh=root.getObjectByProperty('isSkinnedMesh',true)
  if(!mesh?.skeleton||mesh.skeleton.bones.length!==44||!mesh.skeleton.getBoneByName('jaw')||clips.length!==11)return null
  const mixer=new T.AnimationMixer(root)
  const actions=new Map(clips.map(c=>[c.name,mixer.clipAction(c.name==='glide'&&cruise?cruise(c):c)]))
  const eye=eyes?.(T,mesh,hash)
  const snapshot=()=>({joints:mesh.skeleton.bones.map(b=>({b,p:b.position.clone(),q:b.quaternion.clone(),s:b.scale.clone()})),morphs:mesh.morphTargetInfluences.slice()})
  const save=frame=>{
    for(const {b,p,q,s} of frame.joints){
      p.copy(b.position);q.copy(b.quaternion);s.copy(b.scale)
    }
    for(let i=0;i<frame.morphs.length;i++)frame.morphs[i]=mesh.morphTargetInfluences[i]
  }
  const blend=(frame,k)=>{
    for(const {b,p,q,s} of frame.joints){
      b.position.lerp(p,k);b.quaternion.slerp(q,k);b.scale.lerp(s,k)
    }
    const dst=mesh.morphTargetInfluences
    for(let i=0;i<dst.length;i++)dst[i]+=k*(frame.morphs[i]-dst[i])
  }
  // Keep last unblended pose around. A mixer can legitimately skip a constant
  // channel on the following update, even when its displayed bone was blended.
  const raw=snapshot(),from=snapshot(),neutral=snapshot()
  let active=null,last=0,fade=1,length=.18,manual=-1,disposed=false
  let previousGaze=[0,0,0],gaze=[0,0,0]
  function paint(){
    if(!eye)return
    const goal=spriteGaze(active,last)
    gaze=goal.map((value,i)=>previousGaze[i]+(value-previousGaze[i])*ease(fade))
    const close=Math.max(gaze[2],manual>=0?Math.sin(Math.PI*manual/.24)**2:0)
    eye.seek(active,last,close,gaze)
  }
  const blink=eye?{
    get active(){return manual>=0},
    trigger(){if(manual<0)manual=0},
    update(dt){if(manual>=0){manual+=Math.max(0,dt);if(manual>=.24)manual=-1;paint()}},
    pose(name,phase){eye.seek(name,phase*(actions.get(name)?.getClip().duration||0),undefined)},
    dispose(){eye.dispose()}
  }:undefined
  function play(name,t,moving=true,restart=false){
    if(disposed)return
    const action=actions.get(name)
    if(!action){
      if(active){mixer.stopAllAction();blend(neutral,1);save(raw);active=null;last=0;fade=1;paint()}
      return
    }
    const duration=action.getClip().duration,oneShot=name==='takeoff'||name==='landing'
    const at=oneShot?Math.min(Math.max(0,t),duration-1e-7):Math.max(0,t)%duration
    const changed=name!==active||restart
    if(!changed&&at===last)return
    let dt=changed?0:at-last
    if(dt<0)dt+=duration
    // A switch interrupted by another switch starts at the last displayed pose.
    if(!moving||!active||dt>.16)fade=1
    else if(changed){
      length=['takeoff','hover','flight','glide','landing'].includes(name)||['hover','flight','glide'].includes(active) ? .32 : .18
      fade=0;save(from);previousGaze=gaze
    }
    blend(raw,1)
    if(changed){
      mixer.stopAllAction()
      blend(neutral,1)
      action.reset().play()
      active=name
    }
    action.time=at
    mixer.update(0)
    save(raw)
    if(fade<1){fade=clamp(fade+dt/length);blend(from,1-ease(fade))}
    last=at;paint()
  }
  function advance(dt){
    if(!active||disposed)return
    const elapsed=clamp(dt/.16)*.16
    blink?.update(elapsed)
    const d=actions.get(active).getClip().duration
    let next=last+elapsed
    if(next>=d&&(active==='takeoff'||active==='landing')){
      const target=active==='takeoff'?'hover':'idle'
      play(active,d)
      play(target,0)
      next-=d
    }
    play(active,next)
  }
  // Explicit scrubbing is independent of pause. Even at the same time it
  // should show the unblended pose, including the automatic eye expression.
  function seek(name,seconds){
    if(disposed||!actions.has(name)||!Number.isFinite(seconds))return
    manual=-1
    const end=actions.get(name).getClip().duration-1e-7
    play(name,Math.min(end,Math.max(0,seconds)),false,true)
  }
  return {play,advance,seek,restart(name){play(name,0,true,true)},get current(){return active},get time(){return last},get expression(){return gaze.slice()},blink,framing:{x:2.43,y:3.83,scale:1.02},dispose(){
    if(disposed)return
    disposed=true;blink?.dispose();mixer.stopAllAction();mixer.uncacheRoot(root);blend(neutral,1)
  }}
}
