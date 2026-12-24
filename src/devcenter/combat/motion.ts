export * from '../../lab/arena/motion'
import * as arena from '../../lab/arena/motion'
import {design} from './lab'
// Blending toward the resting frame keeps every clamp the arena computed.
const k=Number(design.camera)/100
export const camera:typeof arena.camera=(...a)=>{
  const v=arena.camera(...a)
  return {scale:1+(v.scale-1)*k,x:v.x*k,y:v.y*k,vignette:v.vignette*k}
}
