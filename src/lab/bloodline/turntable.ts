import {ids,book} from './spec'
import {createStage,facing} from './scene'
import {DURATION} from '../../../docs/lab/motion.mjs'
const $=(id:string)=>document.getElementById(id)!
const clamp=(x:number,a:number,b:number)=>Math.max(a,Math.min(b,x))
const inNest=ids.filter((key:string)=>book[key].parents.length)
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
export function turntable(){
 const stage=$('stage')
 let canvas=stage.querySelector('canvas')!,live:ReturnType<typeof createStage>|undefined
 let age=2,greeting=2
 let art=new Image(),id='',yaw=facing,tilt=7,zoom=1,focus=false,rotate=false
 let running=false,paused=reduced.matches,anim='idle',time=0,last=0,frame=0
 const held:Record<string,number>={idle:0,flight:.90,walk:.19,strike:.62}
 const request=()=>{if(!frame&&running&&!document.hidden)frame=requestAnimationFrame(tick)}
 function tick(now:number){
   frame=0
   if(!running||document.hidden||document.querySelector('dialog[open]')){last=0;return}
   const dt=last?clamp((now-last)*.001,0,.09):0
   last=now
   if(!paused)time+=dt
   if(rotate)yaw=(yaw+dt*24)%360
   stage.dataset.yaw=String(yaw)
   stage.classList.toggle('zoom',focus||zoom>1.16)
   if(live){
     greeting+=dt
     live.draw(anim,(time/DURATION[anim])%1,yaw,tilt,zoom,focus,time,greeting)
     if(rotate||!paused||greeting<1)request()
   }else{
     if(!art.complete||!art.naturalWidth)return
     const pen=canvas.getContext('2d')!,s=Math.min(canvas.width,canvas.height*1.08)*zoom
     pen.clearRect(0,0,canvas.width,canvas.height)
     if(age===2)pen.drawImage(art,(canvas.width-s)/2,(canvas.height-s)/2,s,s)
     else{
       const i=inNest.indexOf(id),w=Math.min(canvas.width,canvas.height*256/208)*zoom,h=w*208/256
       pen.drawImage(art,(i%8)*256,Math.floor(i/8)*208,256,208,(canvas.width-w)/2,(canvas.height-h)/2,w,h)
     }
   }
   if(!frame)last=0
   stage.dataset.shown=id+'-'+age
   $('loading').hidden=true
   document.body.dataset.renderer=live?'live':'atlas'
 }
 function resize(){
   const w=Math.max(1,stage.clientWidth),h=Math.max(1,stage.clientHeight)
   if(live)live.resize(w,h,devicePixelRatio)
   else{canvas.width=w*2;canvas.height=h*2}
   request()
 }
 function update(){
   for(const [key,value] of Object.entries({orbit:rotate,pause:paused,focus}))$(key).setAttribute('aria-pressed',String(value))
   $('pause').innerHTML='<svg viewBox="0 0 24 24"><use href="#ico-'+(paused?'play':'pause')+'"/></svg>'
   $('pause').ariaLabel=paused?'Play animation':'Pause animation'
   $('motion').innerText=age===2?anim[0].toUpperCase()+anim.slice(1)+'  ›':'Greet'
   $('motion').title=age===2?'Change animation':'Greet this dragon'
   request()
 }
 function reset(){
   yaw=facing;tilt=7;zoom=1;focus=rotate=false
   update()
 }
 function still(){
   art=new Image()
   art.onload=request
   art.src=age===2?id+'.webp':'../../world/'+(age===0?'babies':'young')+'.webp'
 }
 function fallback(){
   live=undefined;paused=true;rotate=focus=false
   const replacement=document.createElement('canvas')
   canvas.replaceWith(replacement);canvas=replacement
   if(id)still()
   reset();resize()
 }
 try{
   live=createStage(canvas)
   canvas.addEventListener('webglcontextlost',fallback,{once:true})
 }catch{fallback()}
 function select(next:string,nextAge=2){
   if(id===next&&age===nextAge){resize();return}
   const same=id===next
   id=next;age=nextAge;time=0;anim='idle';greeting=2
   if(live)live.select(id,age!==2,age)
   else still()
   if(same)update();else reset()
   resize()
 }
 const points=new Map<number,[number,number]>()
 function distance(){
   const [a,b]=points.values()
   return Math.max(2,Math.hypot(a[0]-b[0],a[1]-b[1]))
 }
 stage.onpointerdown=e=>{
   if(e.button||points.size>=2)return
   stage.setPointerCapture(e.pointerId)
   points.set(e.pointerId,[e.clientX,e.clientY])
   rotate=false;update()
 }
 stage.onpointermove=e=>{
   const prev=points.get(e.pointerId)
   if(!prev)return
   const pinch=points.size===2?distance():0
   points.set(e.pointerId,[e.clientX,e.clientY])
   if(pinch)zoom=clamp(zoom*distance()/pinch,.75,2.75)
   else if(live){
     yaw=(yaw-(e.clientX-prev[0])*220/Math.min(stage.clientWidth,stage.clientHeight*1.5))%360
     tilt=clamp(tilt+82*(e.clientY-prev[1])/stage.clientHeight,2,42)
   }
   request()
 }
 stage.onpointerup=stage.onpointercancel=stage.onlostpointercapture=e=>{points.delete(e.pointerId)}
 stage.onwheel=e=>{e.preventDefault();zoom=clamp(zoom*Math.exp(-e.deltaY*.001),.75,2.75);request()}
 stage.onkeydown=e=>{
   switch(e.key){
     case 'ArrowLeft':yaw-=15;break
     case 'ArrowRight':yaw+=15;break
     case 'ArrowDown':tilt=clamp(tilt-6,2,42);break
     case 'ArrowUp':tilt=clamp(tilt+6,2,42);break
     case '+':case '=':zoom=Math.min(zoom*1.2,2.75);break
     case '-':zoom=Math.max(zoom/1.2,.75);break
     case 'Home':reset();break
     default:return
   }
   e.preventDefault();rotate=false;update()
 }
 $('reset').onclick=reset
 $('pause').onclick=()=>{paused=!paused;update()}
 $('focus').onclick=()=>{focus=!focus;zoom=1;update()}
 $('orbit').onclick=()=>{rotate=!rotate;update()}
 $('motion').onclick=()=>{
   if(age!==2){greeting=0;request();return}
   const names=['idle','walk','flight','strike']
   anim=names[(names.indexOf(anim)+1)%names.length]
   time=paused?held[anim]*DURATION[anim]:0
   update()
 }
 reduced.addEventListener('change',e=>{if(e.matches){rotate=false;paused=true;update()}})
 new ResizeObserver(resize).observe(stage)
 document.addEventListener('visibilitychange',()=>{last=0;request()})
 document.querySelectorAll('dialog').forEach(d=>d.addEventListener('close',request))
 return {select,setActive(active:boolean){running=active;last=0;if(active)resize()}}
}
