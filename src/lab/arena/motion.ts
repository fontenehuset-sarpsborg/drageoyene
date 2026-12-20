// The choreography is sampled from the resolver's beat and the same phase as
// the particle pass. No wall clock, RAF or random wobble, including hit stops.
const {max,min,sin,cos,hypot}=Math
const bound=(x:number,lo:number,hi:number)=>max(lo,min(hi,x))
const ease=(x:number)=>bound(x,0,1)**2*(3-2*bound(x,0,1))
const pulse=(p:number,a:number,b:number,c:number)=>ease((p-a)/(b-a))*(1-ease((p-b)/(c-b)))
type Seat={x:number,y:number,w:number}
type Event={side:number,index:number,label:string,delta:number,upkeep?:boolean,critical?:boolean,factor?:number}
type Frame={w:number,h:number,top:number,bottom:number,dockWidth:number,tall:boolean}
type Draw={a:Seat,move:Seat&{left:number,right:number,height:number}}

// Compute a reaction for every participant, including anyone hit by splash
// or reflected damage. Upkeep ticks have no impulse. A shield softens it.
export function reaction(events:Event[],hp:number,primary:boolean,enemy:boolean){
 const hit=events.find(e=>e.delta<0&&!e.upkeep)
 const has=(name:string)=>events.some(e=>e.label===name)
 const guard=enemy&&(has('Ward')||has('Veil'))
 const dodge=enemy&&has('Dodge')
 const reflect=!!hit&&hit.label==='Reflect'
 const critical=!!hit?.critical
 const amount=hit?min(1,-hit.delta/hp):0
 const force=hit?(.26+Math.sqrt(amount)*.96)*(primary?1:.7)*(guard?.60:critical?1.25:1):0
 const help=!enemy&&(has('Thorns')||has('Ward')||has('Veil')||events.some(e=>e.delta>0))
 return {events,hit,guard,dodge,reflect,critical,force,help}
}
type Response=ReturnType<typeof reaction>

export function moveDragon(a:Seat,foe:Seat,id:string,dir:number,idle:number,acting:boolean,ko:boolean,
                           r:Response,action:string,support:boolean,p:number,low:boolean,top:number,bottom:number,width:number){
 const attack=action==='attack',big=action==='ultimate',mark=action==='mark'
 const dx=foe.x-a.x,dy=(foe.y-foe.w*.39)-(a.y-a.w*.39)
 const d=max(1,hypot(dx,dy)),unit=a.w
 const actingNow=acting&&!low
 // Accelerate the windup in the shared joint clip, then hold the open jaw
 // through release. Both live and atlas versions use this exact same phase.
 const phase=actingNow?(p<.17?p*.235/.17:p<.48?.235+(p-.17)*.39/.31:.625+(p-.48)*.375/.52):idle
 const wind=actingNow?pulse(p,0,.135,.31):0
 const thrust=actingNow?pulse(p,.135,attack?.50:.38,.885):0
 const settle=actingNow?pulse(p,.67,.84,.99):0
 const blink=actingNow&&id==='nightveil'&&action==='signature'
 const hidden=blink?pulse(p,.15,.32,.48)+pulse(p,.65,.8,.98):0
 const step=blink?ease((p-.30)/.05)*(1-ease((p-.78)/.05)):0
 const reach=attack?.44:big?.14:support?.07:mark?.10:.25
 const arc=thrust*(big?.156:support?.10:attack?.055:mark?.028:.07)
 const center=thrust*min(unit*reach,d*(attack?.235:.16))-min(d*.08,unit*.05)*(wind+settle*.34)
 const forward=center+step*d*.235
 const contact=r.reflect?.71:.57
 const kick=low?0:r.force*pulse(p,contact,contact+.085,.93)
 const recoil=kick-(low?0:.16*r.force*pulse(p,.765,.895,1))
 const evade=low||!r.dodge?0:pulse(p,.36,.565,.88)
 const brace=low||!r.guard?0:pulse(p,.32,.53,.78)
 const aid=low||!r.help?0:pulse(p,.52,.71,.96)
 const gone=ko&&!low?ease((p-.73)/.255):0
 const away=.113*recoil+.07*gone
 const size=unit*(1-gone*.99)*(1-hidden*.999)
 const x0=a.x+dx/d*(forward-away*unit)-dir*unit*(evade*.13+.023*recoil)
 const y0=a.y+dy/d*(forward-away*unit)
 const lift=(arc-.027*wind-.021*settle+.079*kick+.135*evade-.024*brace+.043*aid+.14*gone+.40*hidden)*unit
 const aim=Math.atan2(dy,Math.abs(dx)+1)
 const bank=aim*.15*thrust-.073*wind+.05*settle-.164*recoil+.058*brace+.09*evade-.065*aid+.68*gone
 const tilt=dir*bank
 const yaw=9*wind-12*thrust+18*evade+8*kick+5*brace+11*gone
 // A tilted tail extends past the original footprint. Envelope measured
 // from the pose sheets, including Umbracrown's taller crest.
 const tail=size*((actingNow?.51:.475)+max(0,-bank)*.57)
 const nose=size*(.43+max(0,bank-.08)*.45)
 const left=dir===1?tail:nose,right=dir===1?nose:tail
 const height=size*((id==='umbra'?.80:.75)+Math.abs(bank)*.30)
 const x=bound(x0,left+2,width-right-2)
 const y=bound(y0-lift,top+height,bottom-size*.16)
 return {gone,hidden,lift:a.y-y,move:{id,x,y,w:size,dir,pose:actingNow?'strike':'idle',p:phase,tilt,yaw,left,right,height}}
}

// A push toward the caster becomes a pan toward the hit. Clamp after adding
// the impulse, using every live silhouette and the actual header and dock.
export function camera(frame:Frame,actors:Draw[],a:Seat,b:Seat,p:number,move:string,r:Response,support:boolean){
 const {w,h,top,bottom}=frame
 const big=move==='ultimate',signature=move==='signature'
 const rush=pulse(p,.02,.45,.965),hit=pulse(p,.57,.616,.82)
 const energy=big?.086:signature?.049:move==='mark'?.019:.030
 const weight=support?0:min(1.45,r.force)
 const desired=1+rush*energy+hit*weight*(r.critical?.049:big?.036:.018)
 let left=w,right=0,up=h,down=0
 for(const {move:m,a:base} of actors){
   left=min(left,m.x-m.left,base.x-base.w*.425)
   right=max(right,m.x+m.right,base.x+base.w*.425)
   up=min(up,m.y-m.height)
   // The final row of focus diamonds may sit beside a narrow dock.
   const beside=Math.abs(base.x-w/2)>frame.dockWidth/2+17
   down=max(down,m.y+.08*m.w,min(bottom,base.y+.19*base.w+(beside?14:33)))
 }
 const scale=max(1,min(desired,(w-4)/max(1,right-left),(bottom-top)/max(1,down-up)))
 const pan=ease((p-.21)/.36)
 const cx=a.x+(b.x-a.x)*pan,cy=(a.y-.4*a.w)*(1-pan)+(b.y-.4*b.w)*pan
 const shake=hit*weight*(r.critical?3.4:big?2.8:1.65)
 const dx=(w/2-cx)*(scale-1)+sin(92*p)*shake
 const dy=(h/2-cy)*(scale-1)+cos(81*p)*shake*.8
 const x=bound(dx,2-left+(w/2-left)*(scale-1),w-2-right+(w/2-right)*(scale-1))
 const y=bound(dy,top-up+(h/2-up)*(scale-1),bottom-down+(h/2-down)*(scale-1))
 return {scale,x,y,vignette:(big?.32:r.critical?.19:0)*rush}
}

type LabelActor={s:number,i:number,a:Seat,move:Seat&{dir:number},reaction:Response,ko:boolean,primary:boolean,reserve:boolean}
const palette={gold:'#ffda63',green:'#98ffc1',ice:'#b8f6ff',coral:'#ffa483',navy:'#0b2442'}
function result(r:Response,ko:boolean,enemy:boolean){
 const {events,hit,critical,guard,reflect}=r
 const ticks=events.filter(e=>e.upkeep)
 const tick=-ticks.reduce((a,e)=>a+e.delta,0)
 const heal=events.reduce((a,e)=>a+max(0,e.delta),0)
 const status=events.find(e=>!e.upkeep&&['Thorns','Freeze','Poison','Cleanse','Shatter','Kindle','Detonate','Pierce','Stun','Immune','+1 focus','−1 focus'].includes(e.label))?.label
 const minor=events.find(e=>['Dodge','Veil','Ward','Haze','Burn'].includes(e.label))?.label
 const value=heal?'+'+heal:hit?'−'+Math.abs(hit.delta):tick?'−'+tick:status||minor
 if(!value)return
 const extra=reflect&&heal?'−'+Math.abs(hit!.delta):''
 const factor=hit?.factor??1
 const bonus=factor!==1&&!critical?'×'+factor:''
 const tag=ko?reflect?'Reflect KO':'KO':reflect?'Reflect':guard?'Guard':tick&&!hit&&!heal?ticks[0].label:
   (hit||heal?status:'')||bonus
 const ticksWithHit=tick&&(hit||heal)?'−'+tick:''
 const title=[critical?'CRIT':'',tag,extra||ticksWithHit].filter(Boolean).join(' · ')
 const color=ko||reflect?palette.coral:critical?palette.gold:heal?palette.green:
   factor>1?palette.gold:palette.ice
 const ink=critical?palette.gold:heal?palette.green:hit||tick?enemy?'#fff1ac':'#ffbea3':palette.ice
 return {title,value,color,ink,numeric:!!(hit||tick||heal)}
}

// Draw labels in scene coordinates, keeping the two-line stack clear of the
// HUD and the health of a teammate directly above it on short landscapes.
export function impacts(c:CanvasRenderingContext2D,actors:LabelActor[],p:number,low:boolean,side:number,
                         frame:Frame,view:{scale:number,x:number,y:number}){
 if(p<.57)return
 const {scale,x:dx,y:dy}=view,{top,w,h,bottom}=frame
 const t=low?.5:(p-.57)/.43
 const toWorld=(v:number,center:number,d:number)=>center+(v-center-d)/scale
 const {tall}=frame
 const hud=toWorld(top+3,h/2,dy)
 for(const actor of actors){
   const {a,reaction:r,primary,ko,move}=actor
   if(!r.events.length)continue
   const info=result(r,ko,actor.s!==side)
   if(!info)continue
   const {title,value,color,ink,numeric}=info
   const small=a.w<100
   const pop=low?1:1+.11*pulse(t,0,.145,.44)
   const n=bound(a.w*(primary?.22:.18),small?16:20,primary?34:28)*(numeric?1:.77)*(r.critical?1.12:1)
   const size=bound(n*.46,10,14)
   const cap=min(max(60,a.w*.87),w*.30)
   c.save()
   c.textAlign='center';c.textBaseline='middle';c.lineJoin='round'
   c.font='900 '+size+'px system-ui,sans-serif'
   const bw=title?min(cap,c.measureText(title).width+12):0,bh=title?size+6:0
   const font='900 '+n+'px system-ui,sans-serif'
   c.font=font
   const half=max(bw,min(cap,c.measureText(value).width))*.5*pop+3
   const left=toWorld(3,w/2,dx)+half,right=toWorld(w-3,w/2,dx)-half
   // Portrait has sky below the far reserves. In wide mode the gap
   // between reserves and leaders leaves room next to a crowded row.
   const rise=.14*ease(t/.87)
   const {reserve}=actor
   const under=tall&&reserve&&actor.s===1
   const wideGap=!tall&&reserve&&bottom-top<430
   const y0=under?a.y+a.w*(.34-rise)+41+bh+n*.45:a.y-a.w*((wideGap?.46:.97)+rise)
   const y=min(toWorld(bottom-8,h/2,dy)-n/2,max(y0,hud+(bh+n*.54)*pop))
   const edge=bound((y-y0)/max(1,a.w*.29),0,1)
   const shift=wideGap?Math.sign(w/2-a.x)*.585:!tall&&!reserve?move.dir*.055:under?0:-move.dir*(.035+edge*.16)
   const x=bound(a.x+shift*a.w,left,right)
   c.translate(x,y);c.scale(pop,pop)
   c.globalAlpha=1-ease((t-.78)/.22)
   c.lineWidth=max(3.5,n*.16);c.strokeStyle=palette.navy
   c.strokeText(value,0,0,cap)
   c.fillStyle=ink;c.fillText(value,0,0,cap)
   if(title){
     const cy=-n*.56-bh/2
     c.lineWidth=1.25;c.strokeStyle=color;c.fillStyle=palette.navy
     c.beginPath();c.roundRect(-bw/2,cy-bh/2,bw,bh,6);c.fill();c.stroke()
     c.font='900 '+size+'px system-ui,sans-serif'
     c.fillStyle=color;c.fillText(title,0,cy,bw-8)
   }
   c.restore()
 }
}
