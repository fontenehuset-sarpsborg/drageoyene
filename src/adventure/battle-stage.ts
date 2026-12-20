// Combat 7 draws the same six skeletal actors, projections and attack phases
// here. Adventure supplies the forest floor, the extra elemental families
// and one held portrait per species when WebGL is unavailable.
import {createActors} from '../lab/arena/actors'
import {spriteEdges} from '../lab/arena/outline'
import {magic} from '../lab/arena/magic'
import {camera,impacts,moveDragon,reaction} from '../lab/arena/motion'
import {frameMonitor} from '../lab/arena/pacing.mjs'
import {book} from '../../docs/species.mjs'

const {min,max,sin,cos,PI}=Math
const families:Record<string,string>={
  Fire:'ember',Water:'brook',Nature:'fern',Smoke:'ashdrift',Electric:'voltclaw',
  Dark:'nightveil',Ice:'wraith',Light:'voltclaw',Earth:'fern',Storm:'nightbolt'
}
const voices=new Set([...Object.values(families),'umbra','cinderwing','duskfire'])
export function voice(id:string,element:string){
  return voices.has(id)?id:families[element]||'ember'
}

type Point={x:number,y:number}
type Seat=Point&{w:number}
type Cue={beat:any,p:number}
type Pen=CanvasRenderingContext2D

// Glyphs in this campaign's four new elements carry through to the hit.
function seal(c:Pen,element:string,center:Point,r:number,p:number){
  if(p<.57||p>=1)return
  const t=(p-.57)/.43
  c.save()
  c.translate(center.x,center.y)
  c.globalAlpha=1-t*t
  c.lineWidth=1.8
  c.strokeStyle='#13264f'
  c.fillStyle={Ice:'#afffff',Earth:'#ffbd60',Storm:'#cebbff',Light:'#fff594'}[element]
  const n=element==='Light'?12:element==='Ice'?6:8
  for(let i=0;i<n;i++){
    c.rotate(2*PI/n)
    c.save()
    c.translate(0,-r*(.53+.72*t))
    c.rotate(element==='Storm'?.98:element==='Earth'?i*2+t:0)
    c.scale(r*(1-.54*t),r*(1-.54*t))
    c.beginPath()
    c.moveTo(0,element==='Light'&&i%2===0?-.68:-.39)
    const d=element==='Earth'?.21:.086
    c.lineTo(d,0);c.lineTo(0,.19);c.lineTo(-d,0);c.closePath()
    c.lineWidth=.04;c.stroke();c.fill()
    c.restore()
  }
  c.restore()
}

// Elliptical contact shadows and small waystones keep the battlers seated
// on the clearing. The captain has an extra, engraved brass ring.
function floor(c:Pen,a:Seat,highlight:string,boss:boolean,lift:number,gone:number){
  const r=a.w*.46
  c.save();c.translate(a.x,a.y);c.scale(r,r*.34)
  c.globalAlpha=1-gone
  const ink=c.createRadialGradient(0,0,.04,0,0,1.2)
  ink.addColorStop(0,'#10224fea');ink.addColorStop(.68,'#10214d70');ink.addColorStop(1,'#09194500')
  c.fillStyle=ink;c.fillRect(-1.2,-1.2,2.4,2.4)
  c.beginPath();c.arc(0,0,.99,0,2*PI)
  c.strokeStyle='#1625459c';c.lineWidth=4/r;c.stroke()
  c.lineWidth=2/r;c.strokeStyle=highlight||(boss?'#ffd575':'#e6fffa94')
  c.stroke()
  if(highlight||boss){
    c.fillStyle=c.strokeStyle+'39';c.fill()
    if(boss){
      c.beginPath();c.arc(0,0,1.11,0,PI*2);c.strokeStyle='#ffd278';c.stroke()
    }
    c.fillStyle='#fff1ae'
    for(let i=0;i<(boss?12:4);i++){
      c.rotate(PI/(boss?6:2))
      c.beginPath();c.moveTo(-.06,.99);c.lineTo(0,.88);c.lineTo(.06,.99);c.lineTo(0,1.11);c.fill()
    }
  }
  c.scale(.75,.55);c.globalAlpha*=max(.2,1-2*lift/r)
  c.fillStyle=ink;c.fillRect(-1.2,-1.2,2.4,2.4);c.restore()
}

function portraits(canvas:HTMLCanvasElement,ids:string[],request:()=>void){
  const pen=canvas.getContext('2d')!,images=new Map<string,HTMLImageElement>()
  const edges=spriteEdges(420,420)
  for(const id of new Set(ids)){
    const image=new Image()
    images.set(id,image);image.onload=request
    image.src='../lab/bloodline/'+id+'.webp'
  }
  function render(w:number,h:number,q:number,players:any[]){
    if(canvas.width!==Math.round(w*q)||canvas.height!==Math.round(h*q)){
      canvas.width=Math.round(w*q);canvas.height=Math.round(h*q)
    }
    pen.resetTransform();pen.clearRect(0,0,canvas.width,canvas.height)
    return players.map(({id,x,y,w,dir,tilt,highlight})=>{
      const image=images.get(id)!
      const a=cos(tilt)*w,b=sin(tilt)*w
      const tier=book[id].tier,rise=tier===4?.6:tier>=2?.23:0
      const foot=420*(.5+(2.5+rise*.48)/6.98)
      if(image.complete&&image.naturalWidth){
        pen.setTransform(dir*a*q/420,dir*b*q/420,-b*q/420,a*q/420,x*q,y*q)
        if(highlight){
          const rim=edges.get(image,id,0,0,highlight,w/420)
          pen.drawImage(rim.image,-210-rim.pad,-foot-rim.pad)
        }
        pen.drawImage(image,-210,-foot,420,420)
      }
      return {x:x+dir*a*.35+b*.45,y:y+dir*b*.35-a*.45}
    })
  }
  return {render,dispose(){edges.clear();images.forEach(image=>image.onload=null);images.clear()}}
}

export function battleStage(host:HTMLElement,ids:string[],low:boolean,request:()=>void){
  const area=host.querySelector<HTMLElement>('.abArea')!
  const back=area.querySelector<HTMLCanvasElement>('.abFloor')!,front=area.querySelector<HTMLCanvasElement>('.abFx')!
  const ground=back.getContext('2d')!,pen=front.getContext('2d')!
  const monitor=frameMonitor()
  let canvas=document.createElement('canvas')
  let actors:ReturnType<typeof createActors>|ReturnType<typeof portraits>|undefined
  let w=0,h=0,q=1,tall=false,stopped=false
  function release(){
    canvas.removeEventListener('webglcontextlost',fallback)
    actors?.dispose()
    if(host.dataset.render==='live'){
      const context=canvas.getContext('webgl2')
      if(context&&!context.isContextLost())context.getExtension('WEBGL_lose_context')?.loseContext()
    }
    canvas.remove()
  }
  function fallback(){
    if(stopped||host.dataset.render==='sprites')return
    release();host.dataset.render='sprites'
    canvas=document.createElement('canvas')
    actors=portraits(canvas,ids,request);front.before(canvas)
    request()
  }
  if(!low){
    try{
      actors=createActors(canvas)
      canvas.addEventListener('webglcontextlost',fallback)
      host.dataset.render='live'
      front.before(canvas)
    }catch{fallback()}
  }else fallback()

  function resize(width:number,height:number,portrait:boolean){
    w=width;h=height;tall=portrait
    q=min(window.devicePixelRatio||1,2,Math.sqrt(1400000/max(1,w*h)))
    for(const c of [front,back]){
      c.width=Math.round(w*q);c.height=Math.round(h*q)
      c.getContext('2d')!.setTransform(q,0,0,q,0,0)
    }
    monitor.reset()
  }
  function draw(state:any,slots:Seat[][],colors:string[][],clock:number,cast:Cue|null,dt:number){
    if(!w||!h||stopped)return
    if(host.dataset.render==='live'&&monitor.add(dt*1000))fallback()
    const beat=cast?.beat,p=low?(cast&&cast.p>=.57?.66:0):cast?.p??0
    const side=beat?.side,receiver=beat?.targetSide
    const support=!!beat&&side===receiver
    const list=[]
    const frame={w,h,top:0,bottom:h,dockWidth:w,tall}
    ground.clearRect(0,0,w,h);pen.clearRect(0,0,w,h)
    for(let s=0;s<2;s++)for(let i=0;i<3;i++){
      const u=state.teams[s][i]
      if(!u.hp)continue
      const a=slots[s][i]
      const acting=s===side&&i===beat.actor,primary=s===receiver&&i===beat.target
      const events=beat?.events.filter(e=>e.side===s&&e.index===i)??[]
      const r=reaction(events,u.max,primary,s!==side)
      const ko=!!beat&&!beat.after.teams[s][i].hp
      const opponent=slots[1-s].reduce((a,b)=>b.w>a.w?b:a)
      const foe=!low&&acting&&!primary?slots[receiver][beat.target]:
        !low&&primary&&!support?slots[side][beat.actor]:opponent
      const dir=foe.x>a.x+10?1:foe.x<a.x-10?-1:s?-1:1
      const idle=low?0:(clock/3+.19*i+.32*s)%1
      const pose=moveDragon(a,foe,u.id,dir,idle,acting,ko,r,beat?.move,support,p,low,0,h,w)
      const highlight=pose.gone>.38||pose.hidden>.62?null:colors[s][i]
      const move={...pose.move,highlight}
      const reserve=slots[s].some(x=>x.w>a.w)
      list.push({a,s,i,acting,primary,move,reaction:r,ko,reserve})
      floor(ground,a,highlight,u.boss>0,pose.lift,pose.gone)
    }
    list.sort((a,b)=>Number(a.acting)-Number(b.acting)||a.a.y-b.a.y)
    const n=list.findIndex(o=>o.acting),v=list.findIndex(o=>o.primary)
    const target=list[v],caster=list[n]
    const view=!low&&caster&&target?camera(frame,list,caster.a,target.a,p,beat.move,target.reaction,support):
      {scale:1,x:0,y:0}
    area.style.transform=!low&&beat?'translate('+view.x+'px,'+view.y+'px) scale('+view.scale+')':''
    let mouths
    try{mouths=actors!.render(w,h,q,list.map(o=>o.move))}
    catch(err){
      if(host.dataset.render==='live'){fallback();return}
      throw err
    }
    if(!target||!caster)return
    const pt=({x,y,w}:Seat)=>({x,y:y-w*.4})
    const others=[],reflections=[],shattered=[]
    for(const o of list){
      const point=pt(o.move)
      if(o.s===receiver&&!o.primary&&o.reaction.events.some(e=>!e.upkeep&&e.label!=='Reflect'))others.push(point)
      if(o.reaction.events.some(e=>e.label==='Shatter'))shattered.push(point)
      if(o.s!==side&&o.reaction.hit&&state.teams[o.s][o.i].thorns&&caster.reaction.reflect)reflections.push(point)
    }
    const id=voice(caster.move.id,beat.element)
    const dst=pt(target.reaction.dodge?target.a:target.move)
    magic(pen,{id,move:beat.move,p,source:mouths[n],target:dst,others,critical:beat.critical,
      element:beat.element,reduced:low,caster:pt(caster.move),home:pt(caster.a),self:v===n,
      kindled:beat.events.some(e=>e.label==='Kindle'||e.label==='Detonate'),
      dodged:target.reaction.dodge,reflections,shattered,size:target.a.w})
    if(!target.reaction.dodge&&beat.move!=='attack'&&['Ice','Light','Earth','Storm'].includes(beat.element))
      seal(pen,beat.element,dst,min(46,target.a.w*.26),p)
    impacts(pen,list,p,low,side,frame,view)
  }
  return {draw,resize,dispose(){stopped=true;release()}}
}
