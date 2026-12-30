// One timeline and one set of pose snapshots for all calibrated rigs.
// The grounded correction and the painted eye islands are optional adapters.
import {closure,eyes as amberEyes,gaze as amberGaze} from './drake-eyes.mjs'
import {spriteGaze,spriteEyes} from './sprite-eyes.mjs'
import {cruise} from './sprite-cruise.mjs'
import {grounded} from './grounded-player.mjs'
import {profileForHash} from './player-profile.mjs'

const ease=t=>t*t*(3-2*t)
const available=(map,name)=>map&&Object.hasOwn(map,name)?map[name]:undefined

// Keep the last unblended pose. Three may skip unchanged channels, including
// the ones we moved to blend a transition or correct the feet on the last frame.
function pose(mesh){
  const joints=mesh.skeleton.bones.map(b=>({b,p:b.position.clone(),q:b.quaternion.clone(),s:b.scale.clone()}))
  const target=mesh.morphTargetInfluences??[],morphs=target.slice()
  return {
    save(){
      for(const {b,p,q,s} of joints){
        p.copy(b.position);q.copy(b.quaternion);s.copy(b.scale)
      }
      for(let i=0;i<morphs.length;i++)morphs[i]=target[i]
    },
    apply(k=1){
      for(const {b,p,q,s} of joints){
        if(k===1){b.position.copy(p);b.quaternion.copy(q);b.scale.copy(s)}
        else{b.position.lerp(p,k);b.quaternion.slerp(q,k);b.scale.lerp(s,k)}
      }
      for(let i=0;i<morphs.length;i++)target[i]=k===1?morphs[i]:target[i]+k*(morphs[i]-target[i])
    },
  }
}

// The eyes use different UV mappings. Rig-specific shader code is never
// inferred from a label, proportions or a similar skeleton.
function face(T,mesh,profile,options){
  if(profile.eyes==='amber'){
    const eye=amberEyes(T,mesh.material)
    return {
      duration:.28,closure,gaze:amberGaze,dispose:eye.dispose,
      seek(name,t,close,[x,y]){
        eye.look(x,y)
        eye.blink(close)
      },
    }
  }
  const eye=options.eyes?.(T,mesh,profile.file.sha256)
  return eye&&{...eye,duration:.24,closure:t=>t<0?0:Math.sin(Math.PI*t/.24)**2,gaze:spriteGaze}
}

export function rigPlayer(T,root,clips,hash,options={eyes:spriteEyes,cruise}){
  const config=profileForHash(hash)
  if(!config?.fade)return null
  const mesh=root?.getObjectByProperty('isSkinnedMesh',true)
  if(!mesh?.skeleton)return null
  const req=config.required
  if(req&&(mesh.skeleton.bones.length!==req.bones||!mesh.skeleton.getBoneByName(req.joint)||clips.length!==req.clips))return null
  const gait=config.gait?grounded(T,root,mesh,config.gait):null
  const mixer=new T.AnimationMixer(root)
  const actions=new Map(clips.map(c=>[c.name,mixer.clipAction(c.name===config.cruise&&options.cruise?options.cruise(c):c)]))
  const eye=face(T,mesh,config,options)
  const raw=pose(mesh),from=pose(mesh),neutral=pose(mesh)
  let active=null,last=0,fade=1,length=config.fade,manual=-1,disposed=false
  let previousGaze=[0,0,0],gaze=[0,0,0]
  function paint(name=active,t=last){
    if(!eye)return
    const goal=eye.gaze(name,t)
    gaze=goal.map((v,i)=>previousGaze[i]*(1-ease(fade))+v*ease(fade))
    eye.seek(name,t,Math.max(gaze[2],eye.closure(manual)),gaze)
  }
  const blink=eye?{
    get active(){return manual>=0},
    trigger(){if(manual<0||gait)manual=0},
    update(dt){
      if(manual<0)return
      manual+=Math.max(0,dt)
      if(manual>=eye.duration)manual=-1
      paint()
    },
    pose(name,phase){paint(name,phase*(actions.get(name)?.getClip().duration||0))},
    dispose(){eye.dispose()}
  }:undefined

  const after=name=>available(config.next,name)
  function play(name,t,moving=true,restart=false){
    if(disposed||!Number.isFinite(t))return
    const action=actions.get(name)
    if(!action){
      if(active&&!gait){mixer.stopAllAction();neutral.apply();raw.save();active=null;last=0;fade=1;paint()}
      return
    }
    const d=action.getClip().duration||1
    const at=after(name)?Math.max(0,Math.min(t,d-1e-7)):Math.max(0,t)%d
    const changed=name!==active||restart
    if(!changed&&at===last)return
    let dt=changed?(gait?t:0):at-last
    if(dt<0)dt+=d
    if(!moving||!active||dt<0||dt>.16){
      fade=1;gait?.reset()
    }else if(changed){
      // Slow down transitions from an unpivoting turn or between airborne poses.
      const air=after(name)||config.air?.includes(name)||config.air?.includes(active)
      if(air&&config.airFade)length=config.airFade
      else length=gait&&active==='turn'&&last>.16 ? .4 : config.fade
      fade=0;from.save();previousGaze=gaze;gait?.interrupt()
    }
    raw.apply()
    if(changed){
      mixer.stopAllAction()
      if(!gait)neutral.apply()
      action.reset().play()
      active=name
    }
    action.time=at
    mixer.update(0)
    raw.save()
    if(fade<1){
      fade=Math.min(fade+dt/length,1)
      from.apply(1-ease(fade))
    }
    last=at
    paint()
    gait?.correct(name,dt,ease(fade))
  }
  function advance(dt){
    if(!active||disposed)return
    const elapsed=Math.min(.16,Math.max(0,dt))
    blink?.update(elapsed)
    const d=actions.get(active).getClip().duration
    let next=last+elapsed
    const target=after(active)
    if(next>=d&&target&&actions.has(target)){
      play(active,d);play(target,0)
      next-=d
    }
    play(active,next)
  }
  function seek(name,seconds){
    if(disposed||!actions.has(name)||!Number.isFinite(seconds))return
    manual=-1
    const end=actions.get(name).getClip().duration-1e-7
    play(name,Math.min(end,Math.max(0,seconds)),false,true)
  }
  function rest(){
    if(active==='idle'&&last===0&&fade===1&&!gait?.held)return
    play('idle',0,false,true)
  }
  return {
    play,advance,seek,rest,restart(name){play(name,0,true,true)},
    show(name,t,moving,command,missing){
      if(gait&&missing)rest()
      else if(!gait&&command==='seek'&&name)seek(name,t)
      else play(name,t,moving,!gait&&command==='start')
    },
    get current(){return active},get time(){return last},get expression(){return gaze.slice()},
    get travel(){return gait?.travel??0},blink,framing:config.framing,
    dispose(){
      if(disposed)return
      disposed=true;blink?.dispose();mixer.stopAllAction();mixer.uncacheRoot(root);neutral.apply()
    }
  }
}
