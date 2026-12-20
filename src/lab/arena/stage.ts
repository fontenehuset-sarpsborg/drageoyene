import {createActors,createSprites} from './actors'
import {magic} from './magic'

import {profile} from '../../../docs/lab/arena/rules.mjs'
import {camera,impacts,moveDragon,reaction} from './motion'

const {max,min,PI}=Math
type Point={x:number,y:number,w:number}
type View={slots:Point[][],state:any,active:number,target:number,clock:number,low:boolean,cast:any,highlights?:(string|null)[][]}
function canvas(id:string){return document.getElementById(id) as HTMLCanvasElement}

export async function stage(preferSprites:boolean,changed:()=>void){
 const floor=canvas('floor'),fx=canvas('magic'),scene=document.getElementById('scene')!
 const field=document.getElementById('field'),sky=document.getElementById('sky')
 const ctx=floor.getContext('2d')!,pen=fx.getContext('2d')!
 const ring=new Image()
 ring.src='../combat/ring.webp'
 await ring.decode()
 const stone=document.createElement('canvas')
 stone.width=ring.naturalWidth;stone.height=ring.naturalHeight
 const tint=stone.getContext('2d')!
 if('filter' in tint)tint.filter='saturate(72%) brightness(.94)'
 tint.drawImage(ring,0,0);tint.globalCompositeOperation='source-atop'
 tint.fillStyle='#223a721a';tint.fillRect(0,0,stone.width,stone.height)
 let top=0,bottom=0,dockWidth=0,tall=false
 let actors:any,w=0,h=0,ratio=1,last='',version=0
 let previousBeat:unknown,previousPhase=0
 function resize(){
   w=scene.clientWidth;h=scene.clientHeight
   top=document.getElementById('top')?.getBoundingClientRect().bottom??0
   const dock=document.getElementById('dock')?.getBoundingClientRect()
   bottom=dock?.top??h;dockWidth=dock?.width??w
   tall=document.getElementById('board')?.dataset.axis==='tall'
   ratio=min(devicePixelRatio||1,2,Math.sqrt(1500000/(w*h)))
   for(const c of [floor,fx]){
     c.width=Math.round(w*ratio);c.height=Math.round(h*ratio)
     c.getContext('2d')!.setTransform(ratio,0,0,ratio,0,0)
   }
   last=''
 }
 async function renderer(sprites:boolean){
   const token=++version
   const next=document.createElement('canvas')
   next.id='actors';next.setAttribute('aria-hidden','true')
   let created
   if(!sprites){
     try{created=createActors(next)}
     catch{return renderer(true)}
     next.addEventListener('webglcontextlost',e=>{
       e.preventDefault()
       if(token===version)void renderer(true)
     })
   }else created=await createSprites(next)
   if(token!==version){created.dispose();return}
   actors?.dispose();actors=created
   canvas('actors').replaceWith(next)
   document.body.dataset.mode=sprites?'sprites':'live'
   last='';changed()
 }
 resize();await renderer(preferSprites)
 function draw({slots,state,active,target,clock,low,cast,highlights}:View){
   const t=low?0:clock,beat=cast?.beat,actor=beat?.actor,side=beat?.side
   // Reduced motion has one fixed pose on each side of contact.
   const p=low?(cast?.p>=.57?.61:0):cast?.p??0
   const recipient=beat?.targetSide??1-side,support=!!beat&&recipient===side
   const frame={w,h,top,bottom,dockWidth,tall}
   const token=[active,target,low,highlights?.flat().join(','),...slots.flat().map(o=>o.x+','+o.y+','+o.w),...state.teams.flat().map(u=>u.hp)].join('/')
   // During a hit stop keep even the idle joints and mouth sockets still.
   // A resize or renderer change invalidates last and forces a fresh frame.
   if(beat&&beat===previousBeat&&p===previousPhase&&token===last)return
   const redraw=!!beat||!!previousBeat||token!==last
   last=token;previousBeat=beat;previousPhase=p
   if(redraw)ctx.clearRect(0,0,w,h)
   const list=[]
   for(let s=0;s<2;s++)for(let i=0;i<3;i++){
     const unit=state.teams[s][i]
     if(!unit.hp)continue
     const a=slots[s][i],acting=!!beat&&s===side&&i===actor
     const primary=!!beat&&s===recipient&&i===beat.target
     const events=beat?.events.filter(e=>e.side===s&&e.index===i)??[]
     const response=reaction(events,unit.max,primary,s!==side)
     const ko=!!beat&&!beat.after.teams[s][i].hp
     const look=slots[1-s][s===0?target:active]
     const foe=low?look:acting&&(!support||i!==beat.target)?slots[recipient][beat.target]:
       beat&&s!==side?slots[side][actor]:look
     const dir=foe.x>a.x+10?1:foe.x<a.x-10?-1:(s?-1:1)
     const idle=(t/3+.17*i+.32*s)%1
     const pose=moveDragon(a,foe,unit.id,dir,idle,acting,ko,response,beat?.move,support,p,low,top,bottom,w)
     const highlight=pose.gone>.38||pose.hidden>.62?null:highlights?.[s]?.[i]??null
     list.push({s,i,move:{...pose.move,highlight},a,acting,dir,gone:pose.gone,lift:pose.lift,
       reaction:response,ko,primary,reserve:slots[s].some(seat=>seat.w>a.w)})
   }
   const focus=list.find(o=>o.primary)
   const view=focus&&!low?camera(frame,list,slots[side][actor],focus.a,p,beat.move,focus.reaction,support):
     {scale:1,x:0,y:0,vignette:0}
   const transform=focus&&!low?'translate('+view.x+'px,'+view.y+'px) scale('+view.scale+')':''
   if(transform||scene.style.transform){
     scene.style.transform=transform
     if(field)field.style.transform=transform
     if(sky)sky.style.boxShadow=view.vignette?'inset 0 0 '+min(w,h)*.35+'px rgba(10,21,71,'+view.vignette+')':''
   }
   list.sort((a,b)=>Number(a.acting)-Number(b.acting)||a.a.y-b.a.y)
   if(redraw)for(const {a,s,i,gone,dir,lift,move} of list){
     const selected=!beat&&i===(s?target:active)&&move.highlight
     const m=a.w*.973
     ctx.save();ctx.translate(a.x,a.y);ctx.scale(dir,1)
     ctx.globalAlpha=1-gone
     ctx.drawImage(stone,-m*.5,-m*.268,m,m*.75)
     if(selected){
       ctx.strokeStyle=selected;ctx.lineWidth=max(1.4,m*.013)
       ctx.globalAlpha*=.82
       ctx.beginPath();ctx.ellipse(0,0,m*.446,m*.215,0,0,PI*2);ctx.stroke()
     }
     // The shadow trails a launch while keeping the feet grounded at rest.
     ctx.translate(.012*m+dir*(move.x-a.x)*.38,0);ctx.scale(m*.39,m*.091)
     const grad=ctx.createRadialGradient(0,0,0,0,0,1)
     grad.addColorStop(0,'#0c1945bf');grad.addColorStop(.55,'#122c606e');grad.addColorStop(1,'#09143200')
     ctx.globalAlpha*=max(.24,1-4*lift/m);ctx.fillStyle=grad;ctx.fillRect(-1,-1,2,2);ctx.restore()
   }
   let mouths
   try{mouths=actors.render(w,h,ratio,list.map(o=>o.move))}
   catch(err){
     if(document.body.dataset.mode!=='live')throw err
     if(!scene.dataset.recovering){
       scene.dataset.recovering='yes'
       renderer(true).finally(()=>delete scene.dataset.recovering)
     }
     return
   }
   pen.clearRect(0,0,w,h)
   if(!beat)return
   const points=list.map(({move})=>({x:move.x,y:move.y-move.w*.40}))
   const n=list.findIndex(o=>o.acting),v=list.findIndex(o=>o.s===recipient&&o.i===beat.target)
   const extras=points.filter((_,idx)=>list[idx].s===recipient&&idx!==v&&beat.events.some(e=>
     e.side===recipient&&e.index===list[idx].i&&!e.upkeep&&(support?e.delta>0||e.label==='Cleanse':e.delta<0||e.label==='Haze'||e.label==='Poison')))
   const dodged=!support&&beat.events.some(e=>e.side===recipient&&e.index===beat.target&&e.label==='Dodge')
   const reflections=beat.events.some(e=>e.label==='Reflect'&&e.delta<0)?
     points.filter((_,idx)=>list[idx].s!==side&&state.teams[1-side][list[idx].i].thorns&&
       beat.events.some(e=>e.side!==side&&e.index===list[idx].i&&e.delta<0&&!e.upkeep)):[]
   const shattered=points.filter((_,idx)=>beat.events.some(e=>e.label==='Shatter'&&e.side===list[idx].s&&e.index===list[idx].i))
   if(n>=0&&v>=0)magic(pen,{id:list[n].move.id,move:beat.move,p,source:mouths[n],target:dodged?{x:list[v].a.x,y:list[v].a.y-list[v].a.w*.40}:points[v],
     critical:!!beat.critical,element:beat.element??profile(list[n].move.id).moves[beat.move].element,
     caster:points[n],self:n===v,home:{x:list[n].a.x,y:list[n].a.y-list[n].a.w*.40},reflections,shattered,
     kindled:beat.events.some(e=>e.label==='Kindle'||e.label==='Detonate'),dodged,others:extras,size:list[v].a.w,reduced:low})
   impacts(pen,list,p,low,side,frame,view)
 }
 return {draw,resize,renderer}
}
