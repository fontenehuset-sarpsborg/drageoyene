// Use the same projected coordinates for scenery, creatures, shadows, taps and zoom.
export const clamp=(n,min,max)=>Math.max(min,Math.min(max,n))
export function limits(w,h){
 const tall=h>w
 const fit=Math.max(.145,Math.min((w-8)/1470,(h-(tall?148:72))/1110))
 const start=Math.max(fit,Math.min(w/(tall?1150:1390),tall?h/1300:(h-76)/925))
 return {fit,start,max:Math.max(1.65,Math.min(w,h)/245),x:w*.5,y:h*(tall?.48:.47)}
}
export function bound(cam,w,h,loose=false){
 const b=limits(w,h)
 const z=clamp(cam.z,b.fit,b.max)
 const ex=Math.max(0,810-w*.38/z),ey=Math.max(0,665-h*.30/z)
 return {x:clamp(cam.x,-ex,ex),y:clamp(cam.y,-ey,ey),z}
}
export function connectCamera(scene,api){
 const points=new Map()
 let dragged=false,origin,start,base,key
 const dist=([a,b])=>Math.max(12,Math.hypot(a.x-b.x,a.y-b.y))
 const center=([a,b])=>b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2}:a
 function reset(){
   base=[...points.values()]
   origin=center(base)
   start={...api.camera()}
 }
 const point=e=>({x:e.clientX,y:e.clientY})
 scene.addEventListener('pointerdown',e=>{
   if(e.button!==0)return
   if(!points.size){
     dragged=false
     key=e.target.closest('button')
     api.unlock()
   }
   points.set(e.pointerId,point(e))
   if(points.size>1)dragged=true
   scene.setPointerCapture(e.pointerId)
   reset()
 })
 scene.addEventListener('pointermove',e=>{
   if(!points.has(e.pointerId))return
   points.set(e.pointerId,point(e))
   const pts=[...points.values()]
   const c=center(pts),dx=c.x-origin.x,dy=c.y-origin.y
   if(!dragged&&Math.hypot(dx,dy)<7)return
   dragged=true
   const range=limits(innerWidth,innerHeight)
   const z=clamp(start.z*(pts.length<2?1:dist(pts)/dist(base)),range.fit,range.max)
   api.move({x:start.x+(origin.x-range.x)/start.z-(c.x-range.x)/z,y:start.y+(origin.y-range.y)/start.z-(c.y-range.y)/z,z})
 })
 function done(e){
   if(!points.delete(e.pointerId))return
   if(e.type!=='pointerup')dragged=true
   if(points.size){reset();return}
   if(!dragged)api.tap(key,e.clientX,e.clientY)
   key=null
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])scene.addEventListener(type,done)
 scene.addEventListener('click',e=>{if(!e.detail&&!e.pointerType&&e.target.closest('button'))api.tap(e.target.closest('button'))})
 scene.addEventListener('wheel',e=>{
   e.preventDefault()
   const b=limits(innerWidth,innerHeight),c=api.camera()
   const z=clamp(c.z*Math.exp(-e.deltaY*.0017),b.fit,b.max)
   api.move({x:c.x+(e.clientX-b.x)*(1/c.z-1/z),y:c.y+(e.clientY-b.y)*(1/c.z-1/z),z})
 },{passive:false})
 window.addEventListener('blur',()=>{dragged=true;points.clear()})
}
