import {makeEmbertail} from '../emberlab/model'
import {getLook} from './spec'
import {paintBody} from './skin'
import {fitWings} from './pinions'
import {fitTip} from './tips'
import {fitFin} from "./fins"
import {fitRegalia} from './regalia'
import {movement} from './movements'

import {bodyPlanFor,bodyPlans} from './anatomy'
import {fitGrowth} from './growth'

// The book, nursery, arena and GLB exporter all enter through this factory.
// Detail and age are independent: the packed battle model is still an adult.
export function makeDragon(id:string,small=false,stage=2){
 if(!Number.isInteger(stage)||stage<0||stage>2)throw new RangeError('Unknown growth stage')
 const look=getLook(id)
 const rig=makeEmbertail(small)
 rig.root.name=look.name
 paintBody(rig,look,small)
 fitWings(rig,look,small)
 const tail=(['water','leaf','petal','ice','stone'].includes(look.tip)?fitFin:fitTip)(rig,look,small)
 const gear=fitRegalia(rig,look,small)
 // Keep combat and island rigs in sync with their baked 2.5D poses.
 const gesture=small?null:movement(rig.root,id)
 const family=bodyPlanFor(id)
 const grow=fitGrowth(rig,look,stage)
 const articulate=bodyPlans[family].fit?.(rig,look,small,stage)
 const pose=(mode:string,t:number,p:number,greeting?:number)=>{
   rig.pose(mode,t,p)
   tail(mode,t,p);gear(mode,t,p)
   gesture?.(mode,p)
   const lift=stage===2&&greeting===undefined?0:grow(t,greeting??2)
   articulate?.(mode,t,p)
   return lift
 }
 pose('idle',0,0)
 return {...rig,look,pose,family,stage}
}
