// Stage one combat effect between two dragons. The arena's own painter draws
// it from the clock, so scrubbing shows the same frame as the game.
import {magic} from '../lab/arena/magic'
import {duration} from '../lab/arena/feel.mjs'

type Cast={id:string,move:any,foe:string,ally:boolean,critical:boolean,spread:boolean,element?:string}
export const span=(move:string)=>duration(move,false) as number
export function effectStage(portrait:(id:string)=>string){
  const canvas=document.createElement('canvas')
  canvas.className='effect';canvas.setAttribute('role','img')
  const c=canvas.getContext('2d')!,art=new Map<string,HTMLImageElement>()
  let cast:Cast|null=null,p=.3,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,speed=1,last=0,rest=0,w=0,h=0,dirty=true
  let listen=(_p:number,_playing:boolean)=>{}
  function image(id:string){
    if(!art.has(id)){const i=new Image();i.src=portrait(id);i.onload=()=>{dirty=true};art.set(id,i)}
    return art.get(id)!
  }
  function dragon(id:string,x:number,y:number,s:number,flip:boolean){
    const i=image(id)
    if(!i.naturalWidth)return
    c.save();c.translate(x,y);if(flip)c.scale(-1,1);c.drawImage(i,-s/2,-s/2,s,s);c.restore()
  }
  function paint(){
    const ratio=Math.min(2,devicePixelRatio)
    w=canvas.clientWidth;h=canvas.clientHeight
    if(!w||!h||!cast)return
    if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)}
    c.setTransform(ratio,0,0,ratio,0,0);c.clearRect(0,0,w,h)
    const s=Math.min(w*.46,h*.72),y=h*.6
    const from={x:s*.52,y},to={x:w-s*.52,y}
    const others=cast.spread?[{x:to.x-s*.12,y:h*.2}]:[]
    for(const o of others)dragon(cast.foe,o.x,o.y,s*.5,!cast.ally)
    dragon(cast.foe,to.x,to.y,s,!cast.ally);dragon(cast.id,from.x,from.y,s,false)
    const mouth={x:from.x+s*.35,y:from.y-s*.09}
    magic(c,{id:cast.id,move:cast.move,p,source:mouth,target:{x:to.x,y:to.y-s*.03},others,size:s,reduced:false,critical:cast.critical,
      element:cast.element,caster:from,home:from})
  }
  function frame(now:number){
    requestAnimationFrame(frame)
    const dt=Math.min(.1,(now-last)/1000);last=now
    if(!cast||!canvas.isConnected||document.hidden)return
    if(playing){
      if(rest>0)rest-=dt
      else{p+=dt*speed/span(cast.move);if(p>=1){p=0;rest=.45}}
      dirty=true
    }
    if(dirty||canvas.clientWidth!==w||canvas.clientHeight!==h){dirty=false;paint();listen(p,playing)}
  }
  requestAnimationFrame(frame)
  return {el:canvas,
    show(next:Cast,label:string){cast=next;canvas.setAttribute('aria-label',label);if(playing){p=0;rest=0}dirty=true},
    play(on:boolean){playing=on;dirty=true},seek(x:number){p=Math.min(.999,x);playing=false;dirty=true},
    speed(x:number){speed=x},get playing(){return playing},follow(fn:typeof listen){listen=fn}}
}
