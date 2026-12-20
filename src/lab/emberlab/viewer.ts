import {studio,held,frameCount,startAngle,atlasColumns,tile} from './studio'
import {DURATION} from '../../../docs/lab/motion.mjs'

const get=(id:string)=>document.getElementById(id)!
const stage=get('stage'),dialog=get('art') as HTMLDialogElement
const choices=Array.from(document.querySelectorAll<HTMLButtonElement>('[data-mode]'))
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const clamp=(x:number,min:number,max:number)=>Math.max(min,Math.min(x,max))
let canvas=stage.querySelector('canvas')!
let live:ReturnType<typeof studio>|undefined
let mode='idle',paused=reduced.matches,spin=false,face=false
let angle=startAngle,pitch=7,zoom=1,time=0,w=0,h=0
let dirty=true,scheduled=false,last=0
const atlases=new Map<string,HTMLImageElement>()
function showAtlas(){
 live=undefined;face=false;spin=false;paused=true
 const fresh=document.createElement('canvas')
 fresh.setAttribute('aria-hidden','true');canvas.replaceWith(fresh);canvas=fresh
 delete document.body.dataset.renderer
 updateButtons();resize()
}
function ready(renderer:string){
 get('loading').hidden=true
 if(document.body.dataset.renderer!==renderer)document.body.dataset.renderer=renderer
}
function paint(){
 stage.dataset.yaw=String(angle)
 stage.classList.toggle('detail',face||zoom>1.12)
 if(live){
   live.draw(mode,(time/DURATION[mode])%1,angle,pitch,zoom,face)
   ready('live');return
 }
 let atlas=atlases.get(mode)
 if(!atlas){
   const requested=mode
   atlas=new Image()
   atlas.onload=()=>{if(mode===requested)invalidate()}
   atlas.onerror=()=>{
     if(mode!==requested)return
     get('loading').textContent='Unable to load this pose. Try another move or reload.'
     get('loading').hidden=false
     atlases.delete(mode)
   }
   atlas.src='./turn-'+mode+'.webp'
   atlases.set(mode,atlas)
 }
 if(!atlas.complete||!atlas.naturalWidth)return
 const pen=canvas.getContext('2d')!
 const size=Math.min(canvas.width,canvas.height/.965)*zoom
 const frame=(Math.round((angle-startAngle)*frameCount/360)%frameCount+frameCount)%frameCount
 pen.clearRect(0,0,canvas.width,canvas.height);pen.imageSmoothingQuality='high'
 pen.drawImage(atlas,frame%atlasColumns*tile,Math.floor(frame/atlasColumns)*tile,tile,tile,
   (canvas.width-size)*.5,(canvas.height-size)*.5,size,size)
 ready('atlas')
}
function tick(now:number){
 scheduled=false
 if(document.hidden||dialog.open){last=0;return}
 const dt=last?clamp((now-last)*.001,0,.085):0
 last=now
 if(!paused&&live)time+=dt
 if(spin)angle=(angle+dt*25)%360
 if(dirty||(!paused&&live)||spin)paint()
 dirty=false
 if((!paused&&live)||spin)schedule()
 else last=0
}
function schedule(){
 if(!scheduled){scheduled=true;requestAnimationFrame(tick)}
}
function invalidate(){dirty=true;schedule()}
function size(){
 w=Math.max(stage.clientWidth,1);h=Math.max(stage.clientHeight,1)
}
function resize(){
 size()
 if(live)live.resize(w,h,devicePixelRatio)
 else{
   const dpr=Math.min(2,devicePixelRatio)
   canvas.width=w*dpr;canvas.height=h*dpr
 }
 invalidate()
}
function updateButtons(){
 const state={spin,focus:face,pause:paused}
 for(const [id,value] of Object.entries(state))get(id).setAttribute('aria-pressed',String(value))
 get('pause').title=paused?'Play animation':'Pause animation'
 for(const button of choices)button.setAttribute('aria-pressed',String(button.dataset.mode===mode))
}
function reset(){
 angle=startAngle;pitch=7;zoom=1;spin=false;face=false
 updateButtons();invalidate()
}
function manual(){
 if(spin){spin=false;updateButtons()}
 invalidate()
}
const points=new Map<number,{x:number,y:number}>()
const span=()=>{
 const [a,b]=points.values()
 return Math.max(2,Math.hypot(a.x-b.x,a.y-b.y))
}
stage.addEventListener('pointerdown',e=>{
 if(e.button||points.size>1)return
 stage.setPointerCapture(e.pointerId)
 points.set(e.pointerId,{x:e.clientX,y:e.clientY})
 manual()
})
stage.addEventListener('pointermove',e=>{
 const prev=points.get(e.pointerId)
 if(!prev)return
 const pinch=points.size>1?span():0
 points.set(e.pointerId,{x:e.clientX,y:e.clientY})
 if(pinch)zoom=clamp(zoom*span()/pinch,.78,2.85)
 else{
   angle=(angle-(e.clientX-prev.x)*234/Math.min(w,h*1.4))%360
   pitch=clamp(pitch+(e.clientY-prev.y)*88/h,2,42)
 }
 invalidate()
})
for(const name of ['pointerup','pointercancel','lostpointercapture']){
 stage.addEventListener(name,e=>points.delete((e as PointerEvent).pointerId))
}
stage.addEventListener('wheel',e=>{
 e.preventDefault()
 zoom=clamp(zoom*Math.exp(-e.deltaY*.0012),.78,2.85);manual()
},{passive:false})
stage.addEventListener('keydown',e=>{
 switch(e.key){
   case 'ArrowRight':angle+=15;break
   case 'ArrowLeft':angle-=15;break
   case 'ArrowDown':pitch=clamp(pitch-5,2,42);break
   case 'ArrowUp':pitch=clamp(pitch+5,2,42);break
   case '+':case '=':zoom=Math.min(zoom*1.16,2.85);break
   case '-':zoom=Math.max(zoom/1.16,.78);break
   case 'Home':case '0':reset();break
   case ' ':if(live)get('pause').click();break
   default:return
 }
 e.preventDefault();manual()
})
get('reset').onclick=reset
get('pause').onclick=()=>{paused=!paused;updateButtons();invalidate()}
get('spin').onclick=()=>{spin=!spin;updateButtons();invalidate()}
get('focus').onclick=()=>{face=!face;zoom=1;updateButtons();invalidate()}
get('compare').onclick=()=>dialog.showModal()
get('close').onclick=()=>dialog.close()
dialog.onclose=()=>{last=0;invalidate()}
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return
 const b=dialog.getBoundingClientRect()
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()
})
for(const button of choices)button.onclick=()=>{
 mode=button.dataset.mode!
 time=paused?held[mode]*DURATION[mode]:0
 updateButtons();invalidate()
}
document.addEventListener('visibilitychange',()=>{last=0;invalidate()})
reduced.addEventListener('change',e=>{
 if(e.matches){paused=true;spin=false;time=held[mode]*DURATION[mode];updateButtons();invalidate()}
})
if(matchMedia('(pointer:fine)').matches)get('zoomHint').textContent='Scroll to zoom'
try{
 live=studio(canvas)
 canvas.addEventListener('webglcontextlost',showAtlas,{once:true})
 resize()
}catch{showAtlas()}
new ResizeObserver(resize).observe(stage)
updateButtons()
if('serviceWorker' in navigator){
 navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{})
 navigator.serviceWorker.getRegistration('../formation/').then(r=>{
   if(r?.scope.endsWith('/formation/'))return r.update()
 }).catch(()=>{})
}
