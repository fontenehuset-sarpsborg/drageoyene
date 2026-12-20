// Only the opt-in battle bundle links this factory. The three familiar
// companions, move timing and encounter logic are shared with Formation 4.1.
import * as T from 'three'
import {makeBrood as original} from '../shapes'
import {makeEmbertail} from './model'

export function makeBrood(index:number,small:boolean){
  if(index!==0)return original(index,small)
  const actor=makeEmbertail(true)
  const root=new T.Group()
  root.name='Battle Embertail'
  // A shallower view reveals both the folded wing and the near eye at
  // phone size. Keep the feet on the same projected stone as the party.
  root.scale.setScalar(.742)
  root.rotation.set(-.245,-.555,0,'XYZ')
  root.add(actor.root)
  return {root,pose:actor.pose,mouth:actor.mouth}
}
