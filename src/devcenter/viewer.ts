// One viewer moves between the panels, so a phone never holds a WebGL context
// for each page. Nothing is drawn while it is off screen or unchanged.
import {createStage,facing} from '../lab/bloodline/scene'
import {DURATION} from '../../docs/lab/motion.mjs'
import {createBench,type Item} from './bench'
import {count,meshes} from './models'
export {effectStage,span as effectSeconds} from './effects'
export {eggArt} from '../world/egg'

type Dragon={type:'dragon',id:string,stage:number,small?:boolean}
export const seconds=(clip:string)=>clip==='greet'?1.2:(DURATION as Record<string,number>)[clip]
export function createViewer(){
  const el=document.createElement('div')
  el.className='view'
  const note=document.createElement('p')
  note.className='viewnote';note.setAttribute('role','status')
  const book=document.createElement('canvas'),table=document.createElement('canvas')
  for(const c of [book,table]){c.tabIndex=0;c.hidden=true;c.setAttribute('role','img')}
  const tools=document.createElement('div')
  tools.className='viewtools'
  el.append(book,table,note,tools)
  let stage:ReturnType<typeof createStage>|undefined,bench:ReturnType<typeof createBench>|undefined
  let mode:'dragon'|'bench'|null=null,current:any=null
  let yaw=facing,tilt=7,zoom=1,clip='idle',playing=true,speed=1,p=0,clock=0,dirty=true,last=0,w=0,h=0,seen=true
  const still=matchMedia('(prefers-reduced-motion: reduce)')
  playing=!still.matches
  let listen=(_p:number,_playing:boolean)=>{}
  function button(label:string,sign:string,run:()=>void){
    const b=document.createElement('button')
    b.type='button';b.setAttribute('aria-label',label);b.title=label;b.textContent=sign
    b.onclick=run;tools.append(b);return b
  }
  const turn=(y:number,t=0)=>{yaw+=y;tilt=Math.max(-12,Math.min(80,tilt+t));dirty=true}
  const scale=(k:number)=>{zoom=Math.max(.6,Math.min(4,zoom*k));dirty=true}
  const reset=()=>{yaw=facing;tilt=mode==='bench'&&current?.type!=='part'?20:7;zoom=1;dirty=true}
  button('Zoom inn','+',()=>scale(1.3));button('Zoom ut','−',()=>scale(1/1.3))
  button('Se rett på igjen','↺',reset)
  const big=button('Stor visning','⤢',()=>toggle(!el.classList.contains('big')))
  function expand(on:boolean){
    el.classList.toggle('big',on);document.body.classList.toggle('viewing',on)
    big.textContent=on?'×':'⤢';big.setAttribute('aria-label',on?'Lukk stor visning':'Stor visning');big.title=big.getAttribute('aria-label')!
    dirty=true
  }
  // The phone's Back gesture closes the large view before it leaves the page.
  function toggle(on:boolean){
    if(on===el.classList.contains('big'))return
    if(on)history.pushState({view:true},'')
    else if(history.state?.view){history.back();return}
    expand(on)
  }
  addEventListener('popstate',()=>{if(el.classList.contains('big'))expand(false)})
  const fingers=new Map<number,[number,number]>()
  let gap=0
  el.addEventListener('pointerdown',e=>{
    if((e.target as Element).closest('button'))return
    fingers.set(e.pointerId,[e.clientX,e.clientY]);(e.target as Element).setPointerCapture?.(e.pointerId);gap=0
  })
  el.addEventListener('pointermove',e=>{
    const old=fingers.get(e.pointerId)
    if(!old)return
    fingers.set(e.pointerId,[e.clientX,e.clientY])
    if(fingers.size===1)turn(-(e.clientX-old[0])*.55,(e.clientY-old[1])*.3)
    else{
      const [a,b]=[...fingers.values()],next=Math.hypot(a[0]-b[0],a[1]-b[1])
      if(gap)scale(next/gap)
      gap=next
    }
  })
  for(const name of ['pointerup','pointercancel'] as const)el.addEventListener(name,e=>{fingers.delete(e.pointerId);gap=0})
  el.addEventListener('wheel',e=>{if(e.ctrlKey||el.classList.contains('big')){e.preventDefault();scale(Math.exp(-e.deltaY*.002))}},{passive:false})
  el.addEventListener('keydown',e=>{
    const act:Record<string,()=>void>={ArrowLeft:()=>turn(-12),ArrowRight:()=>turn(12),ArrowUp:()=>turn(0,6),ArrowDown:()=>turn(0,-6),'+':()=>scale(1.2),'-':()=>scale(1/1.2),Escape:()=>toggle(false)}
    if(act[e.key]&&(e.key==='Escape'||(e.target as Element).tagName==='CANVAS')){e.preventDefault();act[e.key]()}
  })
  new IntersectionObserver(list=>{seen=list[list.length-1].isIntersecting;dirty=true}).observe(el)
  for(const c of [book,table])c.addEventListener('webglcontextlost',e=>{e.preventDefault();note.textContent='3D-visningen stoppet. Last siden på nytt for å starte den igjen.';mode=null})
  function frame(now:number){
    requestAnimationFrame(frame)
    const dt=Math.min(.1,(now-last)/1000);last=now
    if(!mode||!el.isConnected||!seen||document.hidden)return
    const run=playing&&(mode==='dragon'||!still.matches)
    const surface=mode==='dragon'?book:table
    if(!run&&!dirty&&surface.clientWidth===w&&surface.clientHeight===h)return
    if(surface.clientWidth!==w||surface.clientHeight!==h){
      w=surface.clientWidth;h=surface.clientHeight
      if(!w||!h)return
      stage?.resize(w,h,devicePixelRatio);bench?.resize(w,h,devicePixelRatio)
    }
    if(run){clock+=dt*speed;p=(p+dt*speed/seconds(clip))%1}
    dirty=false
    if(mode==='dragon')stage!.draw(clip==='greet'?'idle':clip,p,yaw,tilt,zoom,false,current.stage<2?(clip==='greet'?0:p*3):clock,clip==='greet'?p*1.2:2)
    else bench!.draw(yaw,tilt,zoom,clock)
    if(mode==='dragon')listen(p,playing)
  }
  requestAnimationFrame(frame)
  function show(item:Dragon|Item,label:string){
    const before=mode,kind=current?.type
    note.textContent=''
    try{
      if(item.type==='dragon'){
        if(!stage){book.hidden=false;stage=createStage(book)}
        const dragon=stage.select(item.id,item.small,item.stage)
        mode='dragon';current=item;w=0;book.hidden=false;table.hidden=true;book.setAttribute('aria-label',label)
        if(before!=='dragon')reset()
        dirty=true
        return count(meshes([dragon.root]))
      }
      if(!bench){table.hidden=false;bench=createBench(table)}
      const facts=bench.show(item)
      mode='bench';current=item;w=0;book.hidden=true;table.hidden=false;table.setAttribute('aria-label',label)
      if(before!=='bench'||kind!==item.type)reset()
      dirty=true
      return facts
    }catch(error){
      mode=null;current=null;book.hidden=table.hidden=true
      note.textContent=stage||bench?'Denne modellen kunne ikke vises.':'Nettleseren støtter ikke 3D-visning her.'
      console.warn(error)
      return null
    }
  }
  return {el,show,expand,
    clip(name:string){clip=name;p=0;dirty=true},
    play(on:boolean){playing=on;dirty=true;listen(p,playing)},
    rest(){expand(false);listen=()=>{};speed=1;playing=!still.matches;clip='idle';p=0;dirty=true},
    seek(x:number){p=Math.min(.9999,x);playing=false;dirty=true;listen(p,playing)},
    speed(x:number){speed=x},get playing(){return playing},
    // Read back in the same task as the draw, before the browser clears it.
    snapshot(){
      if(mode!=='bench')return null
      const c=document.createElement('canvas');c.width=c.height=160
      bench!.resize(320,320,1);bench!.draw(yaw,tilt,1,0);c.getContext('2d')!.drawImage(table,0,0,160,160)
      w=0;dirty=true
      return c.toDataURL('image/webp',.8)
    },
    follow(fn:typeof listen){listen=fn}
  }
}
export async function exportDragon(id:string){return (await import('../lab/bloodline/download')).download(id)}
export async function readModel(file:Blob,name:string){return (await import('./files')).readModel(file,name)}
export const openFiles=()=>import('./files')
export const openInspector=()=>import('./inspector')
