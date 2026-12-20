import {book,ids as library} from '../../../docs/lab/bloodline/book.mjs'
import {restore} from '../../../docs/lab/bloodline/nest.mjs'
import {start,profile,preview,statuses,legal,moves,arenas,combos,ids} from '../../../docs/lab/arena/rules.mjs'
import {layout} from '../../../docs/lab/arena/layout.mjs'
import {icon,defs} from '../../../docs/lab/arena/icons.mjs'
import {stage} from './stage'
import {sound} from './sound'
import {frameMonitor} from './pacing.mjs'
import {alternatives,project} from '../../../docs/lab/arena/aim.mjs'
import {beats,strong,resisted} from '../../../docs/lab/arena/matchups.mjs'

const $=(id:string)=>document.getElementById(id)!
const modal=(id:string)=>$(id) as HTMLDialogElement
const btn=(id:string)=>$(id) as HTMLButtonElement
const html=(id:string,s:string)=>$(id).innerHTML=s
const text=(id:string,s:string)=>$(id).textContent=s
const pressed=(e:Element,v:boolean)=>e.setAttribute('aria-pressed',String(v))
const label=(e:Element,s:string)=>e.setAttribute('aria-label',s)
const face=(id:string)=>'<span class="face" style="background-position:'+100*library.indexOf(id)/(library.length-1)+'% center"></span>'
const audio=sound()
const pacing=frameMonitor()
let automatic=true,slowFrames=false,adapting=false
const key='windfarers-arena-v1'
const read=(key:string)=>{try{return localStorage.getItem(key)}catch{return null}}
const owned=()=>new Set(restore(read('windfarers-bloodline-v2')).roster.map(u=>u.species))
const prefers=matchMedia('(prefers-reduced-motion:reduce)')
const params=new URLSearchParams(location.search)
const first=['ember','brook','voltclaw']
let squad=[...first],arena=0,speed=1,mute=true,low=prefers.matches,sprites=false
try{
 const saved=JSON.parse(read(key)??'{}')
 start(saved.squad,saved.arena)
 if(Array.isArray(saved.squad))squad=[...saved.squad]
 arena=saved.arena??0
 speed=saved.speed===2?2:1;mute=saved.mute!==false;low=prefers.matches||saved.low===true;sprites=saved.sprites===true
}catch{}
const species=params.get('species')
if(species&&ids.includes(species))squad=[species,...squad.filter(id=>id!==species)].slice(0,3)
if(['0','1','2'].includes(params.get('arena')!))arena=Number(params.get('arena'))
const data=document.body.dataset
let battle=start(squad,arena),pick={actor:0,target:0,move:'attack'},forecast:any
let view:Awaited<ReturnType<typeof stage>>,area:any,slots:any
let clock=0,frame=0,last=0,cast:any=null,drag:any=null,history:any[]=[],bubble=0
const buttons:HTMLButtonElement[][]=[[],[]],spells:HTMLButtonElement[]=[]
const opened=()=>!!document.querySelector('dialog[open]')
const active=()=>data.phase==='ready'&&!opened()
const current=()=>battle.teams[0][pick.actor]
function save(){
 try{localStorage.setItem(key,JSON.stringify({squad,arena,speed,mute,low,sprites}))}
 catch{notify('Settings will last for this visit.')}
}
function open(id:string){
 const dialog=modal(id)
 pacing.reset();slowFrames=false
 cancelDrag();$('bubble').hidden=true
 dialog.showModal();dialog.scrollTop=0;last=0
}
const x='<svg viewBox="0 0 24 24"><path d="m5 5 14 14M5 19 19 5"/></svg>'
document.querySelectorAll<HTMLButtonElement>('[data-close]').forEach(el=>{
 if(!el.textContent)el.innerHTML=x
 el.onclick=()=>el.closest('dialog')!.close()
})
for(const d of document.querySelectorAll('dialog')){
 d.addEventListener('close',()=>{last=0;request()})
 d.addEventListener('cancel',e=>{if(d.id==='result')e.preventDefault()})
}
html('symbols',defs)
function request(){if(!frame&&view&&!opened()&&!document.hidden)frame=requestAnimationFrame(tick)}
function notify(message:string){
 text('bubble',message);$('bubble').hidden=false
 clearTimeout(bubble);bubble=window.setTimeout(()=>{$('bubble').hidden=true},2450)
}
function place(el:HTMLElement,x:number,y:number){
 el.style.left=x+'px';el.style.top=y+'px'
}
function relayout(){
 pacing.reset();slowFrames=false
 const field=$('board'),bottom=$('dock').getBoundingClientRect().top
 area=layout(field.clientWidth,$('top').getBoundingClientRect().bottom+4,bottom-6)
 field.dataset.axis=area.tall?'tall':'wide'
 field.style.setProperty('--diam',area.size+'px')
 field.style.setProperty('--mid',area.mid+'px')
 field.classList.toggle('tiny',area.size<60)
 place($('bubble'),field.clientWidth/2,area.tall?area.mid+area.size*.65:bottom-29)
 field.classList.toggle('compact',!area.tall||area.bottom-area.top<area.width*1.38)
 for(const [i,b] of spells.entries())place(b,area.belt[i].x,area.belt[i].y)
 position()
 view?.resize();request()
}
function position(){
 if(!area)return
 slots=[[],[]]
 for(const s of [0,1]){
   const leader=s?Math.max(0,battle.teams[1].findIndex(u=>u.hp)):pick.actor
   const order=[leader,...[0,1,2].filter(i=>i!==leader)]
   for(let j=0;j<3;j++){
     const n=order[j],a=area.seats[s][j],b=buttons[s][n]
     slots[s][n]=a
     const height=a.w*.98+10
     place(b,a.x,a.y-.79*a.w+height/2)
     b.style.width=Math.max(44,a.w*.95)+'px';b.style.height=height+'px'
     b.style.setProperty('--plate',Math.min(122,Math.max(54,a.w*.73))+'px')
     const lowSeat=!area.tall&&j===2&&area.bottom-area.top<390
     const shift=lowSeat?a.w*(s?-.63:.63):0
     const down=Math.max(lowSeat?11:0,area.top+15-(a.y-.79*a.w))
     b.style.setProperty('--status','translate('+shift+'px,'+down+'px)')
   }
 }
}
// This automatic choice only lasts for the current page. Explicit choices
// still save, and a player who switches back to 3D gets the final say.
async function adapt(){
 automatic=false;adapting=true;btn('graphics').disabled=true
 try{
   await view.renderer(true)
   if(opened())settings()
   else if(!drag&&!cast)notify('Using 2.5D for smoother play. Change in Pause.')
 }catch{ /* Keep the existing WebGL canvas if the sheets cannot load. */ }
 finally{adapting=false;btn('graphics').disabled=false;last=0;request()}
}
function tick(now:number){
 frame=0
 if(!view||document.hidden||opened()||adapting){last=0;return}
 const dt=last?Math.min(.12,(now-last)*.001):0
 if(!cast&&last&&dt<.039){request();return}
 if(automatic&&data.mode==='live'&&last&&!low){
   slowFrames=slowFrames||pacing.add(now-last)
   if(slowFrames&&active()&&!drag){void adapt();return}
 }
 last=now
 clock+=dt
 if(cast){
   const a=cast
   const duration=low?.31:a.beat.move==='ultimate'?1.52:a.beat.move==='attack'?.82:1.08
   a.p=Math.min(1,a.p+dt*speed/duration)
   if(!a.hit&&a.p>=.57){
     a.hit=true;impact(a.beat)
   }
   if(a.p>=1)finishBeat()
 }
 const to=drag?.target
 view.draw({slots,state:battle,active:pick.actor,target:to!=null&&to>=0?to:pick.target,clock,low,cast,highlights})
 if(!low||cast)request()
 else last=0
}
function startBattle(){
 for(const d of document.querySelectorAll<HTMLDialogElement>('dialog[open]'))d.close()
 battle=start(squad,arena);cast=null;history=[];last=0
 aimed=false
 btn('commit').disabled=false
 pick={actor:0,target:0,move:'attack'}
 $('board').dataset.arena=String(arena)
 text('place',arenas[arena].name)
 data.phase='ready';data.ready='true'
 refresh();relayout()
}
const cross='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/></svg>'
const link='<svg viewBox="0 0 24 24"><path d="M4 3v6q0 6 6 6h10m-5-5 5 5-5 5"/></svg>'
const counterArrow='<svg viewBox="0 0 24 24"><path d="m9 5-6 6 6 6M4 11h11q6 0 6 6v2"/></svg>'
const factorTag=(k:number)=>'<span class="factor">'+(k>1?'▲ ':k<1?'▼ ':'')+'×'+k+'</span>'
let highlights:(string|null)[][]=[[],[]]
let aimed=false
function tint(beat:any,rows:any){
 highlights=rows.map((team:any[],s:number)=>team.map((x,n)=>{
   if(s===beat.side&&beat.actor===n)return '#ffd777'
   if(x.role==='primary')return '#ff7755'
   if(x.role==='secondary')return '#66ecff'
   if(x.role==='support')return '#82ffb3'
   return null
 }))
}
function card(s:number,n:number,unit:any,entry:any=null){
 const b=buttons[s][n],d=book[unit.id]
 b.hidden=b.disabled=!unit.hp
 const {role='none',factor,status='',loss=0,gain=0}=entry||{}
 Object.assign(b.dataset,{impact:role,loss:String(loss),gain:String(gain),factor:factor==null?'':String(factor),
   affinity:factor>1?'up':factor&&factor<1?'down':'even'})
 if(!unit.hp)return
 const focus=unit.focus
 pressed(b,s===0?pick.actor===n:role==='primary')
 const counter=s===1&&entry&&data.aim!=='compare'&&forecast.beats[1]?.actor===n
 const detail=data.aim==='target'||data.aim==='compare'
 const special=detail&&role!=='none'
 const number=special&&loss?'−'+loss:special&&gain?'+'+gain:String(unit.hp)
 const effectLabel=(factor!=null?', ×'+factor:'')+(loss?', lose '+loss+' HP':gain?', gain '+gain+' HP':'')+(status?', '+status:'')
 label(b,d.name+', '+unit.hp+' / '+unit.max+' HP, '+focus+' focus, '+(s?'rival':'ally')+(counter?', next attacker':'')+
   (special?', '+role+effectLabel:''))
 const after=entry?.hp??unit.hp
 const diff=after-unit.hp
 const terms=statuses(unit).map(t=>t.name)
 if(special&&role==='secondary'&&loss&&status)terms.unshift(status)
 const info=terms.length?'<div class="ailments">'+terms.slice(0,1).map(v=>'<i>'+v+'</i>').join('')+(terms.length>1?'<i>+'+(terms.length-1)+'</i>':'')+'</div>':''
 const prefix=role==='primary'?cross:role==='secondary'?link:''
 const tag=special?prefix+(factor!=null?factorTag(factor):status||(gain?'Heal':d.name)):
   (counter?counterArrow:'')+d.name
 const content=info+'<div class="plate"><span class="tag">'+tag+'</span>'+
   '<span class="hp"><span><u class="'+(diff>0?'heal':'loss')+'" style="width:'+100*Math.max(after,unit.hp)/unit.max+'%"></u>'+
   '<i style="width:'+100*Math.min(after,unit.hp)/unit.max+'%"></i></span>'+icon(d.elements[0])+'<b>'+number+'</b></span>'+
   '<span class="focus">'+[1,2,3].map(j=>'<i class="'+(j<=focus?'on':'')+'"></i>').join('')+'</span></div>'
 if(b.dataset.html!==content){b.innerHTML=content;b.dataset.html=content}
}
const damage=(beat:any)=>-beat.events.filter(e=>e.side!==beat.side&&e.delta<0).reduce((n,e)=>n+e.delta,0)
const healing=(beat:any)=>beat.events.filter(e=>e.side===beat.side&&e.delta>0).reduce((n,e)=>n+e.delta,0)
const named=(s:number,i:number)=>book[battle.teams[s][i].id].name
const effect=(beat:any)=>profile(battle.teams[beat.side][beat.actor].id).moves[beat.move]
const headline=(beat:any)=>beat.combo&&beat.combo!=='Mark burst'?beat.combo:effect(beat).name
const skillIcon=(id:string,move:string)=>icon(move==='ultimate'?id:move==='skill'?profile(id).moves.skill.element:move)
function compare(){
 data.aim='compare'
 const a=profile(current().id).moves[drag.move]
 highlights=[[],[]];highlights[0][pick.actor]='#ffd777'
 for(let i=0;i<3;i++){
   card(0,i,battle.teams[0][i])
   card(1,i,battle.teams[1][i],drag.choices[i].option)
 }
 text('action',a.name)
 text('reply',a.spread?'Aim to see extra targets':'Drag to choose a target')
 text('live',(a.physical?'Physical':a.element)+' · Compare hits')
 text('commit','Aim')
 request()
}
function predict(action:any,choice?:any){
 const plan=choice?choice.plan:preview(battle,action)
 if(!plan)return
 forecast=plan
 const [hit,reply]=plan.beats,stats=effect(hit)
 const gain=healing(hit)
 const after=plan.after
 const rows=choice?.rows||project(battle,hit)
 data.aim=drag||aimed?'target':'idle'
 tint(hit,rows)
 for(const s of [0,1])for(let i=0;i<3;i++){
   const u=rows[s][i]
   if(data.aim==='idle'&&!s)u.hp=after.teams[s][i].hp
   card(s,i,battle.teams[s][i],u)
 }
 const title=headline(hit),total=damage(hit)
 html('action',title+' <b>−'+total+(gain?' / +'+gain:'')+'</b>')
 const counter=reply&&damage(reply)
 html('reply',reply?counterArrow+' <span class="caster">'+named(1,reply.actor)+' → </span>'+named(0,reply.target)+' <b>−'+counter+(counter>0&&reply.events.some(e=>e.side===0&&e.delta<0&&e.index!==reply.target)?' total':'')+'</b>':
   after.winner===0?'Winning blow':after.winner===1?'Last stand':after.winner===2?'Draw':'Counter cancelled')
 if(drag){
   const main=rows[1][action.target],others=rows[1].flatMap((r,i)=>r.role==='secondary'?[{i,value:r.loss?'−'+r.loss:r.status}]:[])
   const foe=battle.teams[1][action.target]
   text('live',named(1,action.target)+' · '+(main.loss?foe.hp+' → '+main.hp:main.status||'No hit'))
   if(others.length===1)html('reply',link+' '+named(1,others[0].i)+' · '+others[0].value)
   else if(others.length>1)html('reply',link+' '+others.length+' extra · '+(others.every(o=>o.value===others[0].value&&!o.value.startsWith('−'))?
       others[0].value:others.map(o=>o.value).join(' / ')))
   else if(main.status||hit.after.teams[1][action.target].ticks>foe.ticks)
     text('reply',main.status||'Burn · '+hit.after.teams[1][action.target].burn+' per turn')
 }
 text('commit',drag?'Release':action.move==='attack'?'Strike':'Cast')
 label($('commit'),stats.name+' on '+named(1,action.target)+', '+total+' total damage')
 request()
}
let suggested=-1
function cue(){
 suggested=-1
 if(forecast.beats[0].combo)return forecast.beats[0].combo
 if(pick.move==='mark')return profile(current().id).moves.mark.element+' mark · +2 focus'
 if(!battle.turn&&!aimed)return 'Hold a spell to compare'
 if(aimed)return named(1,pick.target)+' · '+battle.teams[1][pick.target].hp+' → '+forecast.beats[0].after.teams[1][pick.target].hp
 const marked=battle.teams[1][pick.target].mark
 if(marked&&pick.move==='attack'){
   // Suggest only a usable skill that would actually trigger a combo.
   for(const actor of [pick.actor,(pick.actor+1)%3,(pick.actor+2)%3]){
     const plan=preview(battle,{actor,target:pick.target,move:'skill'})
     const combo=plan?.beats[0].combo
     if(combo&&combo!=='Mark burst'){
       suggested=actor
       return actor===pick.actor?'Skill → '+combo:'Tap '+named(0,actor)+' for '+combo
     }
   }
 }
 if(battle.turn===1&&pick.move==='attack')return 'Tap an ally to switch'
 return ''
}
function refresh(){
 position()
 Object.assign(data,{turn:String(battle.turn),move:pick.move,actor:String(pick.actor),target:String(pick.target)})
 text('round','Turn '+(battle.turn+1))
 const u=current(),d=book[u.id],kit=profile(u.id)
 html('info',face(u.id))
 predict(pick)
 text('live',cue())
 for(const [i,m] of moves.entries()){
   const b=spells[i],a=kit.moves[m]
   const disabled=u.focus<a.cost||!battle.teams[1].some((_,target)=>legal(battle,{actor:pick.actor,target,move:m}))
   pressed(b,pick.move===m)
   b.setAttribute('aria-disabled',String(disabled))
   label(b,a.name+' · '+(a.cost?a.cost+' focus':a.desc)+' · '+d.name)
   b.classList.toggle('charged',m==='ultimate'&&!disabled)
   b.innerHTML=skillIcon(u.id,m)+'<b>'+(['Strike','Mark','Skill','<span class="long">Ultimate</span><span class="short">Ult</span>'][i])+'</b>'+
     '<small class="'+(!a.cost?'gain':'')+'">'+(a.cost||('+'+(i+1)))+'</small>'
 }
 request()
}
function commit(){
 if(!active()||drag||!legal(battle,pick))return
 $('bubble').hidden=true
 data.phase='casting';data.aim='idle';last=0
 const plan=preview(battle,pick)!
 history.push({turn:battle.turn+1,beats:plan.beats})
 beginBeat(plan,0)
}
function beginBeat(plan:any,index:number){
 const beat=plan.beats[index],id=battle.teams[beat.side][beat.actor].id
 cast={plan,index,beat,p:0,hit:false}
 tint(beat,project(battle,beat))
 const who=named(beat.side,beat.actor),name=effect(beat).name
 audio.play('cast',id,beat.move)
 text('live',headline(beat))
 text('action',who+' → '+named(1-beat.side,beat.target))
 text('reply',(beat.side?'Rival':'Ally')+' · '+name)
 btn('commit').disabled=true;text('commit','•••')
 for(const s of [0,1])for(let n=0;n<3;n++)card(s,n,battle.teams[s][n])
 request()
}
function impact(beat:any){
 const id=battle.teams[beat.side][beat.actor].id
 const ko=beat.after.teams.some((team,s)=>team.some((u,i)=>!u.hp&&battle.teams[s][i].hp))
 audio.play('hit',id,beat.move)
 if(ko)audio.play('ko',id,beat.move)
 else if(beat.combo)audio.play('combo',id,beat.move)
 for(const s of [0,1])for(let n=0;n<3;n++)card(s,n,beat.after.teams[s][n])
 text('reply',(ko?'Knockout · ':'')+damage(beat)+' damage'+(healing(beat)?' · +'+healing(beat)+' healed':''))
}
function finishBeat(){
 const {plan,index,beat}=cast
 battle=beat.after
 cast=null
 if(plan.beats[index+1]){beginBeat(plan,index+1);return}
 btn('commit').disabled=false
 data.turn=String(battle.turn)
 if(battle.winner!==null){data.phase='ended';endBattle();return}
 data.phase='ready'
 if(!current().hp)pick.actor=battle.teams[0].findIndex(u=>u.hp)
 if(!battle.teams[1][pick.target].hp)pick.target=battle.teams[1].findIndex(u=>u.hp)
 pick.move='attack';aimed=false
 refresh()
}
function endBattle(){
 const win=battle.winner===0
 audio.play(win?'victory':'defeat')
 const score=history.flatMap(h=>h.beats.filter(b=>!b.side))
 const peak=score.reduce((a,b)=>damage(b)>damage(a)?b:a)
 html('score','<small>'+arenas[arena].name.toUpperCase()+' · '+battle.turn+' TURNS</small>'+
  '<h2 id="ending">'+(win?'Victory!':battle.winner===2?'Draw':'Defeat')+'</h2>'+
  '<div class="endteam">'+squad.map(id=>'<img src="../bloodline/'+id+'.webp" alt="'+book[id].name+'">').join('')+'</div>'+
  '<h3>'+named(0,peak.actor)+' · '+headline(peak)+'</h3><p>Best hit '+damage(peak)+' · '+score.filter(b=>b.combo&&b.combo!=='Mark burst').length+' combos</p>'+
  (!win?'<p>'+arenas[arena].hint+'</p>':''))
 $('advance').hidden=!win||arena===arenas.length-1
 text('live','');open('result')
}


// A drag is a provisional action. Only release over a living enemy commits
// the forecast. Taps and keyboard actions use the same resolver.
function cancelDrag(){
 const d=drag
 if(!d)return
 drag=null;d.b.classList.remove('holding')
 $('aim').setAttribute('hidden','')
 btn('commit').disabled=false
 if(d.b.hasPointerCapture(d.id))d.b.releasePointerCapture(d.id)
 if(data.phase==='ready')refresh()
}
function selectMove(m:string){
 if(!active()||drag)return
 const u=current(),a=profile(u.id).moves[m]
 if(u.focus<a.cost){notify(a.name+' needs '+a.cost+' focus. Try Mark.');return}
 const permits=(target:number)=>legal(battle,{actor:pick.actor,target,move:m})
 const target=permits(pick.target)?pick.target:battle.teams[1].findIndex((_,i)=>permits(i))
 if(target<0){notify('No eligible targets.');return}
 pick.target=target;pick.move=m;aimed=true;refresh();audio.play('tap')
}
function point(e:PointerEvent){
 if(!drag||drag.id!==e.pointerId)return
 const d=drag,{clientX:x,clientY:y}=e
 if(!d.started&&Math.hypot(d.x-x,d.y-y)<9)return
 d.started=true
 const aim=$('aim')
 aim.removeAttribute('hidden')
 const c=area.belt[moves.indexOf(d.move)]
 const curve='M'+c.x+' '+c.y+' Q'+(c.x+x)/2+' '+((c.y+y)/2-(area.tall?0:33))+' '+x+' '+y
 for(const p of aim.querySelectorAll('path'))p.setAttribute('d',curve)
 const dot=aim.querySelector('circle')!
 dot.setAttribute('cx',String(x));dot.setAttribute('cy',String(y))
 let distance=Infinity,who=-1
 for(const [i,b] of buttons[1].entries()){
   if(b.hidden)continue
   const r=b.getBoundingClientRect()
   const n=Math.hypot((x-r.x-r.width/2)/r.width,(y-r.y-r.height/2)/r.height)
   if(n<.61&&n<distance){who=i;distance=n}
 }
 if(d.target===who)return
 d.target=who
 if(who===-1||!d.choices[who].plan){
   compare()
   if(who!==-1)text('live',named(1,who)+' · Immune')
   return
 }
 predict({...pick,target:who,move:d.move},d.choices[who])
}
function controls(){
 // Touch ends on the old formation. A later compatibility click can land
 // on a different dragon, even after a slow repaint. Only the next real
 // mouse or pen press should re-enable pointer clicks on this formation.
 let touching=false
 document.addEventListener('pointerdown',e=>{
   if(e.isPrimary)touching=e.pointerType==='touch'
 },{capture:true})
 for(const s of [0,1])for(let i=0;i<3;i++){
   const b=document.createElement('button')
   b.className='fighter';b.dataset[s?'rival':'friend']=String(i)
   function choose(){
     if(!active()||drag||!battle.teams[s][i].hp)return
     audio.play('tap')
     if(s===1){
       if(!legal(battle,{...pick,target:i})){notify('This spell cannot target '+named(1,i)+'.');return}
       pick.target=i
     }
     else if(pick.actor===i){guidePage('stats');open('details');return}
     else{pick.actor=i;aimed=i===suggested;pick.move=aimed?'skill':'attack'}
     refresh()
   }
   let origin:any=null
   b.onpointerdown=e=>{if(e.isPrimary&&e.pointerType==='touch')origin=e}
   b.onpointerup=e=>{
     if(origin?.pointerId!==e.pointerId)return
     if(Math.hypot(e.clientX-origin.clientX,e.clientY-origin.clientY)<11)choose()
     origin=null
   }
   b.onpointercancel=()=>origin=null
   b.onclick=e=>{if(!e.detail||!touching)choose()}
   $('field').append(b);buttons[s].push(b)
 }
 for(const m of moves){
   const b=document.createElement('button')
   b.dataset.move=m
   b.onpointerdown=e=>{
     if(!active()||drag||!e.isPrimary||e.button)return
     e.preventDefault()
     if(b.getAttribute('aria-disabled')==='true'){selectMove(m);return}
     drag={b,id:e.pointerId,x:e.clientX,y:e.clientY,move:m,started:false,target:null,choices:alternatives(battle,pick.actor,m)}
     b.setPointerCapture(e.pointerId)
     $('bubble').hidden=true
     btn('commit').disabled=true
     for(const other of spells)pressed(other,other===b)
     b.classList.add('holding')
     compare()
   }
   b.onpointermove=point
   b.onpointerup=e=>{
     if(!drag||drag.id!==e.pointerId)return
     point(e)
     const {started,target,choices}=drag
     cancelDrag()
     if(!started){selectMove(m);return}
     if(choices[target]?.plan){pick.target=target;pick.move=m;refresh();commit()}
   }
   b.onpointercancel=b.onlostpointercapture=e=>{if(drag?.id===e.pointerId)cancelDrag()}
   b.onclick=e=>{if(!e.detail)selectMove(m)}
   b.oncontextmenu=e=>e.preventDefault()
   $('belt').append(b);spells.push(b)
 }
 $('commit').onclick=commit
}
function explanation(beat:any){
 const a=beat.after.teams
 const entries=beat.events.map(e=>{
   const d=book[a[e.side][e.index].id]
   return '<span class="effect '+(e.delta>0?'plus':e.delta<0?'minus':'')+'">'+d.name+' '+
     (e.delta?(e.delta>0?'+':'')+e.delta+' HP':'')+(e.factor!=null?' · ×'+e.factor:'')+(e.blocked?' · No '+e.blocked:e.label?' · '+e.label:'')+'</span>'
 })
 return '<section class="event"><strong>'+(beat.side?'Rival':'Ally')+' · '+named(beat.side,beat.actor)+' → '+named(1-beat.side,beat.target)+'</strong>'+
   '<p>'+effect(beat).name+(beat.combo?' · '+beat.combo:'')+'</p>'+[...new Set(entries)].join('')+'</section>'
}
function record(){
 html('entries',history.length?[...history].reverse().map(h=>'<h3>Turn '+h.turn+'</h3>'+h.beats.map(explanation).join('')).join(''):'<p>Cast a spell to record the first turn.</p>')
 open('record');$('entries').scrollTop=0
}
function details(id:string,u?:any){
 const d=book[id],kit=profile(id)
 return '<section class="bio"><div class="row">'+face(id)+'<div><h3>'+d.name+'</h3><p>'+d.rarity+' · '+d.role+'</p></div></div>'+
   '<p>'+d.elements.join(' · ')+' &nbsp; '+(u?u.hp+'/':'')+kit.hp+' HP · '+kit.attack+' ATK'+(u?' · '+u.focus+' focus':'')+'</p>'+
   (u?statuses(u).map(x=>'<p><b>'+x.name+'</b> · '+x.desc+'</p>').join(''):'')+
   '<p><b>'+d.trait+'</b> · +'+d.traitBonus+' '+d.traitStat+' included</p>'+
   '<p><b>'+d.passive+'</b> · '+d.effect+'</p>'+
   ['skill','ultimate'].map(m=>'<div class="ability">'+skillIcon(id,m)+'<p><b>'+kit.moves[m].name+
   '</b> · '+kit.moves[m].element+' · '+kit.moves[m].cost+' focus<br>'+kit.moves[m].desc+'</p></div>').join('')+
   '<a class="booklink" target="_blank" rel="noopener" href="../bloodline/?species='+id+'">Open book page ↗︎</a></section>'
}
function guidePage(page:string){
 for(const b of document.querySelectorAll<HTMLButtonElement>('[data-page]'))pressed(b,b.dataset.page===page)
 if(page==='preview'){
   const a=profile(current().id).moves[pick.move]
   const reply=forecast.beats[1]
   html('guide','<h3>'+a.name+'</h3><p>'+a.desc+'</p>'+forecast.beats.map(explanation).join('')+
    (!reply?'<p>No enemy counter this turn.</p>':'')+
    '<p>Hold to compare possible hits. Aim to see the main target in coral, extra hits in cyan and team support in green. Stripes show the immediate amount. The curved arrow shows the counter.</p>'+
    '<p>▲ ×'+strong+' advantage · ▼ ×'+resisted+' resistance. The same element resists. Conflicting types cancel. Passive abilities and shields still affect the final number.</p>'+
    Object.entries(beats).map(([type,list])=>'<p><b>'+type+'</b> beats '+list.join(' and ')+'</p>').join(''))
 }else if(page==='stats'){
   html('guide','<p>Equal training narrows differences in book power. Traits and passives stay with the species.</p>'+
     [0,1].map(s=>battle.teams[s].map((u,i)=>({u,i})).sort((a,b)=>{
       const k=s?pick.target:pick.actor
       return Number(b.i===k)-Number(a.i===k)
     }).map(({u})=>'<small>'+(s?'RIVAL':'ALLY')+'</small>'+details(u.id,u)).join('')).join(''))
 }else{
   html('guide','<p>Mark a rival to gain 2 focus. Switch dragons for free, then hit the same rival with a skill or ultimate. The combo uses the spell’s element. Other spells get a 20% boost from the mark.</p>'+
     combos.map(k=>'<section class="event"><div class="ability">'+k.elements.map(icon).join('')+'<h3>'+k.name+'</h3></div><p>'+k.elements.join(' + ')+' · '+k.desc+'</p></section>').join(''))
 }
 $('guide').scrollTop=0
}
document.querySelectorAll<HTMLButtonElement>('[data-page]').forEach(b=>b.onclick=()=>guidePage(b.dataset.page!))
$('info').onclick=()=>{if(active()){guidePage('preview');open('details')}}

// Loan dragons are confined to this roster. The Dragon Book save is read-only.
let draft:string[]=[],zone=0,onlyMine=false
function editor(){
 if(cast)return
 draft=[...squad];zone=arena;onlyMine=false
 renderEditor();open('editor');document.querySelector('.editorbody')!.scrollTop=0
}
function renderEditor(message=''){
 const known=owned()
 const roster=ids.filter(id=>!onlyMine||known.has(id))
 pressed($('all'),!onlyMine);pressed($('mine'),onlyMine)
 text('mine','My nest · '+ids.filter(id=>known.has(id)).length)
 html('arenas',arenas.map((a,i)=>'<button data-arena="'+i+'" aria-pressed="'+(i===zone)+'"><small>'+['Practice','Veteran','Expert'][i]+'</small>'+a.name+'</button>').join(''))
 text('arenaHint',arenas[zone].hint)
 html('roster',roster.map(id=>{
   const d=book[id],n=draft.indexOf(id)
   return '<button data-team="'+id+'" aria-pressed="'+(n>=0)+'" class="tier'+d.tier+'">'+
    '<img src="../bloodline/'+id+'.webp" alt="" draggable="false">'+
    '<span class="order">'+(n<0?'':n+1)+'</span><b>'+d.name+'</b><small>'+d.rarity+'</small></button>'
 }).join(''))
 html('slots',[0,1,2].map(i=>draft[i]?'<button data-remove="'+draft[i]+'" aria-label="Remove '+book[draft[i]].name+'">'+face(draft[i])+'</button>':'<span>'+(i+1)+'</span>').join(''))
 btn('launch').disabled=draft.length!==3
 text('selection',message||(draft.length===3?'Tap a selected dragon to swap it.':'Pick '+(3-draft.length)+' more. The first dragon leads.'))
}
function choose(id:string){
 if(draft.includes(id))draft=draft.filter(d=>d!==id)
 else if(draft.length===3){
   text('selection',book[id].name+' · '+book[id].role+' · '+profile(id).moves.skill.name+'. Remove one first.')
   return
 }else draft.push(id)
 const p=profile(id)
 renderEditor(book[id].name+' · '+book[id].role+' · '+p.moves.skill.name)
}
$('editor').onclick=e=>{
 const b=(e.target as HTMLElement).closest('button')?.dataset
 if(!b)return
 if(b.team||b.remove)choose(b.team||b.remove!)
 else if(b.arena!==undefined){zone=Number(b.arena);renderEditor()}
}
$('mine').onclick=()=>{
 onlyMine=true
 const mine=owned()
 draft=draft.filter(id=>mine.has(id))
 renderEditor('Discovered in your Dragon Book on this device.')
}
$('all').onclick=()=>{onlyMine=false;renderEditor('Try all 11, including loan dragons.')}
$('launch').onclick=()=>{
 if(draft.length!==3)return
 squad=[...draft];arena=zone;save()
 try{window.history.replaceState(null,'',location.pathname)}catch{}
 startBattle()
}
$('squad').onclick=editor
$('advance').onclick=()=>{arena++;save();startBattle()}
$('retry').onclick=$('restart').onclick=startBattle
$('recruit').onclick=$('change').onclick=editor
$('report').onclick=$('log').onclick=record
function settings(){
 text('sound','Sound · '+(mute?'Off':'On'));text('speed','Speed · '+speed+'×')
 text('reduce','Motion · '+(low?'Low':'Full'));text('graphics','Art · '+(data.mode==='live'?'3D':'2.5D'))
 text('restart',cast?'Restart fight':'Restart')
 btn('change').disabled=!!cast
}
$('pause').onclick=()=>{if(view){settings();open('settings')}}
$('sound').onclick=()=>{mute=!mute;audio.enable(!mute);audio.play('tap');save();settings()}
$('speed').onclick=()=>{speed=speed===1?2:1;save();settings()}
$('reduce').onclick=()=>{low=!low;save();settings()}
$('graphics').onclick=async()=>{
 automatic=false
 btn('graphics').disabled=true
 const mode=data.mode==='live'
 try{
   await view.renderer(mode)
   sprites=data.mode==='sprites';save();settings()
   if(!mode&&sprites)text('graphics','3D unavailable')
 }finally{btn('graphics').disabled=false}
}
prefers.addEventListener('change',()=>{if(prefers.matches){low=true;request()}})
document.addEventListener('pointerdown',()=>{if(!mute)audio.enable(true)},{capture:true})
document.addEventListener('visibilitychange',()=>{cancelDrag();pacing.reset();slowFrames=false;last=0;request()})
window.addEventListener('blur',cancelDrag)
window.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!opened()){
   e.preventDefault()
   if(drag)cancelDrag()
   else $('pause').click()
 }
})
async function boot(){
 controls()
 if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{})
 view=await stage(sprites,request)
 $('load').hidden=true
 startBattle()
 new ResizeObserver(()=>{cancelDrag();relayout()}).observe($('board'))
}
boot().catch(err=>{console.error(err);text('load','Could not open the arena. Tap to retry.');$('load').onclick=()=>location.reload()})

