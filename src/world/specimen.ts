// Reuse a single studio camera while the island is paused behind the book.
import {createStage,facing} from '../lab/bloodline/scene'
import {DURATION} from '../../docs/lab/motion.mjs'
let stage:ReturnType<typeof createStage>|null=null,canvas:HTMLCanvasElement
let stop=()=>{}
export function hideSpecimen(){stop();stop=()=>{}}
export function showSpecimen(id:string,box:HTMLElement,row:HTMLElement,low:boolean,graphics:string){
 if(graphics==='sprites'||!box)return
 try{
   if(!stage){
     canvas=document.createElement('canvas')
     stage=createStage(canvas)
     canvas.addEventListener('webglcontextlost',e=>{
       e.preventDefault();stage=null;hideSpecimen()
     },{once:true})
   }
   stage.select(id)
 }catch{stage=null;return}
 const modes=['idle','walk','flight','strike'],held=[0,.19,.9,.62]
 let clip=0,yaw=facing,frame=0,time=0,last=0,active=true,x=0
 let w=0,h=0
 const pose=row.querySelector('#pose') as HTMLButtonElement
 const spin=row.querySelector('#spin') as HTMLButtonElement
 function request(){
   if(active&&!frame&&!document.hidden)frame=requestAnimationFrame(draw)
 }
 function draw(ms:number){
   frame=0
   if(!stage||!active||!box.isConnected||!box.closest('dialog[open]'))return
   const W=box.clientWidth,H=box.clientHeight
   if(!W||!H)return
   if(W!==w||H!==h){w=W;h=H;stage.resize(w,h,Math.min(devicePixelRatio,1.7))}
   if(!low&&last)time+=Math.min((ms-last)/1000,.09)
   last=ms
   const mode=modes[clip]
   stage.draw(mode,low?held[clip]:time/DURATION[mode]%1,yaw,8,1,false,time)
   box.classList.add('live')
   if(!low)request()
 }
 canvas.setAttribute('aria-label','Drag to turn the dragon')
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);x=e.clientX}
 canvas.onpointermove=e=>{
   if(canvas.hasPointerCapture(e.pointerId)){
     yaw-=(e.clientX-x)*.82;x=e.clientX;request()
   }
 }
 box.append(canvas);row.hidden=false
 pose.onclick=()=>{
   clip=(clip+1)%modes.length;time=last=0
   pose.textContent=['Idle','Walk','Flight','Strike'][clip]+'  ›'
   request()
 }
 pose.textContent='Idle  ›'
 spin.onclick=()=>{yaw=(yaw+45)%360;request()}
 const obs=new ResizeObserver(request)
 obs.observe(box)
 document.addEventListener('visibilitychange',request)
 stop=()=>{
   active=false;cancelAnimationFrame(frame);obs.disconnect()
   document.removeEventListener('visibilitychange',request)
   canvas.onpointerdown=canvas.onpointermove=null
   canvas.remove();box.classList.remove('live');row.hidden=true
 }
 request()
}
