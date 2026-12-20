// The same model feeds the turntable, glTF export and optional battle renderer.
// Model units are shared across all four sculpted parts. +X points to the muzzle.
import * as T from 'three'
import {body} from './body'
import {wings} from './wings'
import {tail} from './tail'
import {head} from './head'

export function makeEmbertail(small=false){
 const root=new T.Group()
 root.name='Embertail'
 const trunk=body(root,small),fins=wings(root,small),plume=tail(root,small)
 const neck=new T.Group()
 neck.name='Neck'
 root.add(neck)
 const face=head(neck,small)
 function pose(mode:string,t:number,p:number){
   trunk.pose(mode,t,p)
   trunk.anchor.parent!.updateMatrix()
   neck.position.copy(trunk.anchor.position).applyMatrix4(trunk.anchor.parent!.matrix)
   neck.rotation.set(0,0,0)
   face.pose(mode,t,p)
   fins.pose(mode,t,p)
   plume.pose(mode,t,p)
 }
 pose('idle',0,0)
 return {root,pose,mouth:face.mouth,fire:plume.fire}
}
