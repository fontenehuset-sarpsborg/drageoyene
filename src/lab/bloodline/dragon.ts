import {makeEmbertail} from '../emberlab/model'
import {getLook} from './spec'
import {paintBody} from './skin'
import {fitWings} from './pinions'
import {fitTip} from './tips'
import {fitFin} from "./fins"
import {fitRegalia} from './regalia'
import {movement} from './movements'

// One skeleton. Attach to the animated pivots once, then let each piece
// follow its parent. The stage owns all particles, lights and camera work.
export function makeDragon(id:string,small=false){
 const look=getLook(id)
 const rig=makeEmbertail(small)
 rig.root.name=look.name
 paintBody(rig,look,small)
 fitWings(rig,look,small)
 const tail=(['water','leaf','petal','ice','stone'].includes(look.tip)?fitFin:fitTip)(rig,look,small)
 const gear=fitRegalia(rig,look,small)
 // Keep combat and island rigs in sync with their baked 2.5D poses.
 const gesture=small?null:movement(rig.root,id)
 const pose=(mode:string,t:number,p:number)=>{
   rig.pose(mode,t,p)
   tail(mode,t,p);gear(mode,t,p)
   gesture?.(mode,p)
 }
 pose('idle',0,0)
 return {...rig,look,pose}
}
