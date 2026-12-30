// One review entry for a byte-verified production release or an ordinary import.
// Unverified files keep their own clips and never inherit a different face.
import * as T from 'three'
import {rigPlayer} from '../../docs/development-center/pipeline/rig-player.mjs'
import {profileForHash} from '../../docs/development-center/pipeline/player-profile.mjs'
import {attachFace,portraitFrame} from '../../production/apps/playground/face'
import eyes from '../../production/data/eyelids.json'
import type {Opened} from './files'

type Command='seek'|'start'|null
const api={AnimationMixer:T.AnimationMixer,PropertyBinding:T.PropertyBinding,Vector3:T.Vector3,
  Matrix4:T.Matrix4,Quaternion:T.Quaternion,Vector2:T.Vector2,Color:T.Color}

export function filePlayer({root,clips}:Opened,hash:string|undefined,synchronized:boolean){
  const byName=new Map<string,T.AnimationClip>()
  clips.forEach((clip,i)=>{
    let name=clip.name||'Animasjon '+(i+1)
    while(byName.has(name))name+=' ’'
    byName.set(name,clip)
  })
  const custom=hash&&synchronized?rigPlayer(api,root,clips,hash):null
  if(custom)return {
    byName,framing:custom.framing,blink:custom.blink,
    show:custom.show,dispose:custom.dispose,
  }

  // Plain painted eyelids accept measured bind-space values as data. Do not
  // infer an eye position from a model's box or from the name of a bone.
  const settings=profileForHash(hash)
  const face=hash&&Object.hasOwn(eyes,hash)?eyes[hash as keyof typeof eyes]:settings?.eyelids
  const blink=face?attachFace(root,face):undefined
  const mixer=new T.AnimationMixer(root)
  let action:T.AnimationAction|null=null,active:string|null=null
  return {
    byName,blink,framing:settings?.framing??portraitFrame(face),
    show(name:string|null,t:number,_playing:boolean,_command:Command,_missing:boolean){
      const clip=name!=null?byName.get(name):undefined
      if((clip?name:null)!==active){
        mixer.stopAllAction()
        action=clip?mixer.clipAction(clip):null
        action?.play()
        active=clip?name:null
      }
      if(!action)return blink?.pose('',0)
      const duration=action.getClip().duration||1
      action.time=t%duration
      mixer.update(0)
      blink?.pose(active||'',action.time/duration)
    },
    dispose(){blink?.dispose();mixer.stopAllAction();mixer.uncacheRoot(root)}
  }
}
