import {createActors,createSprites} from './actors'
import {magic} from './magic'

const {max,min,sin,cos,PI}=Math
const clamp=(v:number)=>min(1,max(0,v))
const smooth=(x:number)=>clamp(x)**2*(3-2*clamp(x))
const pulse=(p:number,a:number,b:number,c:number)=>smooth((p-a)/(b-a))*(1-smooth((p-b)/(c-b)))
type Point={x:number,y:number,w:number}
type View={slots:Point[][],state:any,active:number,target:number,clock:number,low:boolean,cast:any,highlights?:(string|null)[][]}
function canvas(id:string){return document.getElementById(id) as HTMLCanvasElement}

export async function stage(preferSprites:boolean,changed:()=>void){
 const floor=canvas('floor'),fx=canvas('magic'),scene=document.getElementById('scene')!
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
 let actors:any,w=0,h=0,ratio=1,last='',version=0
 function resize(){
   w=scene.clientWidth;h=scene.clientHeight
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
   const t=low?0:clock,beat=cast?.beat,p=cast?.p??0,actor=beat?.actor,side=beat?.side
   const big=beat?.move==='ultimate',recipient=beat?.targetSide??1-side
   const support=!!beat&&recipient===side
   const hit=low||support?0:pulse(p,.56,.625,.88),rush=low?0:pulse(p,.03,.42,.87)
   const zoom=1+rush*(big?.093:.023)+hit*(big?.065:.019)
   if(beat&&!low){
     const a=slots[side][actor],b=slots[recipient][beat.target],r=smooth((p-.23)/.36)
     const strength=(big?4.5:1.6)*hit
     const dx=(w/2-a.x-(b.x-a.x)*r)*(zoom-1)+sin(81*p)*strength
     const dy=(h/2-a.y-(b.y-a.y)*r+b.w*.37)*(zoom-1)+cos(90*p)*strength
     scene.style.transform='translate('+dx+'px,'+dy+'px) scale('+zoom+')'
   }else scene.style.transform=''
   const token=[active,target,highlights?.flat().join(','),...slots.flat().map(o=>o.x+','+o.y+','+o.w),...state.teams.flat().map(u=>u.hp)].join('/')
   const redraw=!!beat||token!==last
   last=beat?'':token
   if(redraw)ctx.clearRect(0,0,w,h)
   const list=[]
   for(let s=0;s<2;s++)for(let i=0;i<3;i++){
     const unit=state.teams[s][i]
     if(!unit.hp)continue
     const a=slots[s][i],acting=!!beat&&s===side&&i===actor
     const victim=beat&&s===recipient&&i===beat.target
     const struck=beat?.events.some((e:any)=>e.side===s&&e.index===i&&e.delta<0&&!e.upkeep)
     const ko=beat&&!beat.after.teams[s][i].hp
     const gone=ko?smooth((p-.7)/.29):0
     const foe=acting?slots[recipient][beat.target]:slots[1-s][s===0?target:active]
     const dir=foe.x>a.x+10?1:foe.x<a.x-10?-1:(s?-1:1)
     const thrust=acting&&!low?pulse(p,.12,.42,.91):0
     const yTilt=acting?Math.atan2(foe.y-a.y,Math.abs(foe.x-a.x)+1)*thrust:0
     // Nightveil slips into the first portal and emerges closer to the target.
     // The joint pose, silhouette and breath socket travel as a single rig.
     const step=acting&&unit.id==='nightveil'&&beat.move==='signature'&&!low
     const hidden=step?pulse(p,.15,.32,.48)+pulse(p,.65,.8,.98):0
     const jump=step?smooth((p-.30)/.05)*(1-smooth((p-.78)/.05)):0
     const lunge=jump*.24+(acting?thrust*(big?.091:support?.057:.128):0)
     const jolt=struck?hit*(victim?.065:.034):0
     const evade=!low&&victim&&beat.events.some(e=>e.side===s&&e.index===i&&e.label==='Dodge')?pulse(p,.37,.57,.94):0
     const shiftX=(foe.x-a.x)*lunge-(jolt+evade*.10)*dir*a.w
     const shiftY=(foe.y-a.y)*lunge-jolt*a.w*.55
     const lift=(thrust*(big?.17:.045)+gone*.17+evade*.12)*a.w
     const x=a.x+shiftX,y=a.y+shiftY-lift-hidden*.40*a.w
     const phase=acting&&!low?p:(t/3+.17*i+.32*s)%1
     const yaw=acting?-10*thrust:22*evade
     const tilt=dir*(jolt*-.92+yTilt*.17+(low?0:gone*.66))
     const highlight=gone>.38||hidden>.62?null:highlights?.[s]?.[i]??null
     const move={id:unit.id,x,y,w:a.w*(1-gone*.99)*(1-hidden*.999),dir,pose:acting&&!low?'strike':'idle',p:phase,tilt,yaw,highlight}
     list.push({s,i,move,a,acting,dir,gone,lift})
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
     ctx.translate(.012*m,0);ctx.scale(m*.39,m*.091)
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
     caster:points[n],self:n===v,home:{x:list[n].a.x,y:list[n].a.y-list[n].a.w*.40},reflections,shattered,
     kindled:beat.events.some(e=>e.label==='Kindle'||e.label==='Detonate'),dodged,others:extras,size:list[v].a.w,reduced:low})
   if(p<.57)return
   const q=clamp((p-.57)/.43)
   for(const {s,i,a} of list){
     const events=beat.events.filter(e=>e.side===s&&e.index===i)
     if(!events.length)continue
     const tick=events.reduce((sum,e)=>sum+(e.upkeep?e.delta:0),0)
     const direct=events.reduce((sum,e)=>sum+e.delta,0)-tick
     const diff=direct||tick
     const reflected=events.find(e=>e.label==='Reflect'&&e.delta<0)
     const condition=reflected?'Reflect':events.some(e=>e.label==='Stun')?'Stun':
       events.find(e=>!e.upkeep&&['Thorns','Freeze','Poison','Cleanse','Shatter','Kindle','Detonate','Pierce','+1 focus','−1 focus'].includes(e.label))?.label
     const special=condition||events.find(e=>['Dodge','Ward','Haze','Veil','Burn'].includes(e.label))?.label
     if(!diff&&!special)continue
     pen.save()
     const n=max(15,min(35,a.w*.245)),x=a.x,y=max(n,a.y-a.w*(low?.72:.76+.19*q))
     pen.globalAlpha=1-smooth((q-.77)/.23)
     pen.textAlign='center';pen.textBaseline='middle';pen.lineJoin='round'
     const value=reflected&&direct>reflected.delta?'+'+(direct-reflected.delta)+' / −'+(-reflected.delta):
       diff?(diff>0?'+':'−')+Math.abs(diff):special
     pen.font='900 '+n*(diff?1:.73)+'px system-ui,sans-serif'
     pen.strokeStyle='#101938';pen.lineWidth=4.5;pen.strokeText(value,x,y,a.w)
     pen.fillStyle=diff>0?'#98ffbe':s===side&&diff?'#ffcc9a':'#fff1a8'
     pen.fillText(value,x,y,a.w)
     if(diff&&(condition||tick)||reflected){
       const label=reflected&&!tick&&!beat.after.teams[s][i].hp?'Reflect KO':
         [condition||(!direct?events.find(e=>e.upkeep)?.label:''),direct&&tick?'−'+Math.abs(tick):''].filter(Boolean).join(' · ')
       pen.font='900 '+max(11,n*.52)+'px system-ui,sans-serif'
       pen.strokeText(label,x,y+n*.76,a.w*.94)
       pen.fillStyle=reflected?'#deff91':'#bff8ff'
       pen.fillText(label,x,y+n*.76,a.w*.94)
     }
     pen.restore()
   }
 }
 return {draw,resize,renderer}
}
