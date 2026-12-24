import {layout as arena} from '../../../docs/lab/arena/layout.mjs'
import {design} from './lab'
// Tray moves the five spells to the thumb and lets the teams share the middle.
// Short landscape screens have no spare row, so they keep the belt.
export function layout(width:number,top:number,bottom:number){
  const own:any=arena(width,top,bottom)
  const row=own.size*1.16+8
  if(design.layout!=='tray'||bottom-top<(own.tall?340:430))return own
  const o:any=arena(width,top,bottom-row)
  const y=bottom-own.size*.5-4,step=Math.min(own.size*1.2,(width-own.size-10)/4)
  const close=o.tall?own.size*.3:0
  for(const s of o.seats[0])s.y-=close*.55
  o.seats[1][0].y+=close
  o.belt=[-2,-1,0,1,2].map(i=>({x:width/2+i*step,y}))
  return Object.assign(o,{size:own.size,bottom:bottom-row,clear:0})
}
