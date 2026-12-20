// Audio and motion share the same windup. Accumulate game time rather than
// scheduling wall-clock callbacks that could run in a dialog or background tab.
export function duration(move,low){
 return low?.31:move==='ultimate'?1.52:move==='attack'?.82:1.08
}
export function advanceCast(a,dt,speed,low){
 const span=duration(a.beat.move,low)
 const elapsed=a.p*span+dt*speed
 if(!a.hit&&elapsed>=.57*span){
   a.hit=true
   // Keep the first impact frame visible even if a device skipped the contact.
   a.p=low||a.soft?Math.min(1,elapsed/span):.61
   a.hold=low||a.soft?0:a.beat.critical?.096:a.ko?.082:a.beat.move==='ultimate'?.072:.032
   return true
 }
 const hold=low?0:Math.min(a.hold||0,dt*speed)
 a.hold=low?0:Math.max(0,(a.hold||0)-hold)
 a.p=Math.min(1,(elapsed-hold)/span)
 return false
}
