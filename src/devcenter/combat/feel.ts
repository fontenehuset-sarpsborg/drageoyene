import {duration,advanceCast as advance} from '../../lab/arena/feel.mjs'
import {design} from './lab'
const k=Number(design.speed)
export {duration}
export const advanceCast=(a:any,dt:number,speed:number,low:boolean)=>advance(a,dt,speed*k,low)
