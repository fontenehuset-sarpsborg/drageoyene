// Orthographic scene coordinates shared between the live rig, sprite bake and UI.
export const DURATION={idle:3,walk:1.1,flight:1.35,strike:1.42}
export const FRAMES={idle:16,walk:16,flight:20,strike:24}
export const pitch=Math.atan2(5,11),cp=Math.cos(pitch),sp=Math.sin(pitch)
export const site={x:2.22,z:-.75}
export const base={x:-1.98,z:1.1}
export const cut={isle:[0,1.18,13.4,8.1],pet:[0,1.65,5.74,4.92]}
export function travel(mode,t,p){
 const a=p*2*Math.PI
 let x=base.x,z=base.z,y=0,turn=0
 if(mode==='walk'){
   const b=t*Math.PI/(DURATION.walk*2)
   x+=.72*Math.sin(b)
   z+=.30*Math.sin(2*b)
   turn=-Math.atan2(.60*Math.cos(2*b),.72*Math.cos(b))
 }else if(mode==='flight'){
   y=.94+.19*Math.cos(a)
   x+=.23*Math.sin(a/2)**2
 }else if(mode==='strike'){
   x+=-.18*Math.sin(Math.min(p/.375,1)*Math.PI)+.46*Math.sin(Math.max(0,(p-.26)/.74)*Math.PI)
 }
 return {x,z,y,turn}
}
export function projected(x,y,z,yaw){
 const c=Math.cos(yaw),s=Math.sin(yaw)
 return [x*c-z*s,y*cp-(z*c+x*s)*sp]
}
