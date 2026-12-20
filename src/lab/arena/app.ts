import {book,ids as library} from '../../../docs/lab/bloodline/book.mjs'
import {restore} from '../../../docs/lab/bloodline/nest.mjs'
import {start,profile,preview,statuses,legal,allMoves as moves,arenas,combos,ids,targetSide,intent} from '../../../docs/lab/arena/rules.mjs'
import {layout} from '../../../docs/lab/arena/layout.mjs'
import {icon,defs} from '../../../docs/lab/arena/icons.mjs'
import {stage} from './stage'
import {embedded,connectLeague,type League} from './sky'
import {advanceCast} from './feel.mjs'
import {honors,assistPoints} from '../../../docs/lab/arena/honors.mjs'
import {podium,preparePodium} from './podium'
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
const face=(id:string)=>'<span class="face" style="background-size:'+100*library.length+'% 100%;background-position:'+100*library.indexOf(id)/(library.length-1)+'% center"></span>'
const audio=sound()
const pacing=frameMonitor()
let automatic=true,slowFrames=false,adapting=false
let league:League|undefined
const key=embedded?'windfarers-sky-prefs-v1':'windfarers-arena-v1'
const read=(key:string)=>{try{return localStorage.getItem(key)}catch{return null}}
const owned=()=>new Set(restore(read('windfarers-bloodline-v2')).roster.map(u=>u.species))
const prefers=matchMedia('(prefers-reduced-motion:reduce)')
const params=new URLSearchParams(location.search)
const first=['ember','brook','voltclaw']
const presets={
 storm:{name:'Storm',team:['brook','voltclaw','ember'],hint:'Mark a rival with Reedwing. Tap Voltclaw and cast Shock on the same rival for a critical hit.'},
 venom:{name:'Venom',team:['ashdrift','duskfire','cinderwing'],hint:'Use Venom, then Duskfire’s Burst on the poisoned rival.'},
 frost:{name:'Shatter',team:['wraith','ember','nightbolt'],hint:'Freeze a rival, then break the ice with Embertail’s Skill.'},
 guard:{name:'Guard',team:['fern','brook','voltclaw'],hint:'Drag Thorns to the ally facing the counter. Follow up with Rain or Stun.'}
}
let squad=[...first],arena=0,speed=1,mute=true,low=prefers.matches,sprites=false
try{
 const saved=JSON.parse(read(key)??'{}')
 start(saved.squad,saved.arena)
 if(Array.isArray(saved.squad))squad=[...saved.squad]
 arena=saved.arena??0
 speed=saved.speed===2?2:1;mute=saved.mute!==false;low=prefers.matches||saved.low===true;sprites=saved.sprites===true
}catch{}
const preset=params.get('team')
if(!embedded&&preset&&Object.hasOwn(presets,preset))squad=[...presets[preset].team]
const species=params.get('species')
if(!embedded&&species&&ids.includes(species))squad=[species,...squad.filter(id=>id!==species)].slice(0,3)
if(!embedded&&['0','1','2'].includes(params.get('arena')!))arena=Number(params.get('arena'))
const data=document.body.dataset
const motion=()=>data.motion=low?'low':'full'
motion()
let battle=start(squad,arena),pick={actor:0,target:0,move:'attack'},forecast:any
let view:Awaited<ReturnType<typeof stage>>,area:any,slots:any
let clock=0,frame=0,last=0,cast:any=null,drag:any=null,history:any[]=[],bubble=0
const buttons:HTMLButtonElement[][]=[[],[]],spells:HTMLButtonElement[]=[]
const opened=()=>!!document.querySelector('dialog[open]')
const active=()=>data.phase==='ready'&&!opened()
const current=()=>battle.teams[0][pick.actor]
const sideFor=(move:string)=>targetSide(battle,pick.actor,move)
let lastRival=0
function save(){
 try{localStorage.setItem(key,JSON.stringify(embedded?{speed,low,sprites}:{squad,arena,speed,mute,low,sprites}))}
 catch{notify('Settings will last for this visit.')}
}
function open(id:string){
 const dialog=modal(id)
 pacing.reset();slowFrames=false
 cancelDrag();$('bubble').hidden=true
 if(id!=='result')audio.enable(false)
 dialog.showModal();dialog.scrollTop=0;last=0
}
const x='<svg viewBox="0 0 24 24"><path d="m5 5 14 14M5 19 19 5"/></svg>'
document.querySelectorAll<HTMLButtonElement>('[data-close]').forEach(el=>{
 if(!el.textContent)el.innerHTML=x
 el.onclick=()=>el.closest('dialog')!.close()
})
for(const d of document.querySelectorAll('dialog')){
 d.addEventListener('close',()=>{if(!opened()&&!document.hidden&&!mute)audio.enable(true);last=0;request()})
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
     const limit=area.tall&&!s&&!j?area.belt[2].y+area.size/2+18:area.top+15
     const down=Math.max(lowSeat?11:0,limit-(a.y-.79*a.w))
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
   if(advanceCast(a,dt,speed,low))impact(a.beat)
   if(a.p>=1)finishBeat()
 }
 const to=drag?.side===1?drag.target:null
 view.draw({slots,state:battle,active:pick.actor,target:to!=null&&to>=0?to:lastRival,clock,low,cast,highlights})
 if(!low||cast)request()
 else last=0
}
let clearPodium=()=>{}
let prepared:ReturnType<typeof preparePodium>|undefined
function stormOpener(){
 return arena===0&&!league?.hero&&battle.teams[1][1].id==='ashdrift'&&presets.storm.team.every((id,i)=>squad[i]===id)
}
function startBattle(){
 clearPodium();clearPodium=()=>{}
 prepared?.then(v=>v?.sprites.dispose());prepared=undefined
 for(const d of document.querySelectorAll<HTMLDialogElement>('dialog[open]'))d.close()
 battle=start(squad,arena,league?.match.foes);cast=null;history=[];last=0
 aimed=false
 lastRival=stormOpener()?1:0
 btn('commit').disabled=false
 pick={actor:0,target:lastRival,move:'attack'}
 $('board').dataset.arena=String(arena)
 text('place',league?.match.name??arenas[arena].name)
 data.phase='ready';data.ready='true'
 refresh();relayout();league?.begin()
}
const cross='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/></svg>'
const link='<svg viewBox="0 0 24 24"><path d="M4 3v6q0 6 6 6h10m-5-5 5 5-5 5"/></svg>'
const protect='<svg viewBox="0 0 24 24"><path d="M12 2 3 6v5q1 7 9 11 8-4 9-11V6Z"/><path d="M8 11h8m-4-4v8"/></svg>'
const counterArrow='<svg viewBox="0 0 24 24"><path d="m9 5-6 6 6 6M4 11h11q6 0 6 6v2"/></svg>'
const factorTag=(k:number)=>'<span class="factor">'+(k>1?'▲ ':k<1?'▼ ':'')+'×'+k+'</span>'
let highlights:(string|null)[][]=[[],[]]
let aimed=false
function tint(beat:any,rows:any){
 highlights=rows.map((team:any[],s:number)=>team.map((x,n)=>{
   if(s===beat.side&&beat.actor===n)return '#ffd777'
   if(x.role==='primary')return '#ff7755'
   if(x.role==='secondary')return '#66ecff'
   if(x.role==='support')return x.loss?'#ff7755':'#82ffb3'
   return null
 }))
}
function card(s:number,n:number,unit:any,entry:any=null){
 const b=buttons[s][n],d=book[unit.id]
 b.hidden=b.disabled=!unit.hp
 const {role='none',factor,status='',loss=0,gain=0}=entry||{}
 Object.assign(b.dataset,{critical:String(!!entry?.critical),impact:role,main:String(!!entry?.main&&role!=='option'),loss:String(loss),gain:String(gain),factor:factor==null?'':String(factor),
   affinity:factor>1?'up':factor&&factor<1?'down':'even'})
 if(!unit.hp)return
 const focus=unit.focus
 pressed(b,s===0?pick.actor===n:role==='primary')
 const counter=s===1&&data.phase==='ready'&&(data.aim==='compare'?intent(battle)?.actor===n:forecast.beats[1]?.actor===n)
 const detail=data.aim==='target'||data.aim==='compare'
 const special=detail&&role!=='none'
 const net=gain-loss
 const number=special&&net?(net>0?'+':'−')+Math.abs(net):String(unit.hp)
 const effectLabel=(entry?.critical?', Critical hit, 25% bonus':'')+(factor!=null?', ×'+factor:'')+(loss?', lose '+loss+' HP':'')+(gain?', gain '+gain+' HP':'')+(status?', '+status:'')
 label(b,d.name+', '+unit.hp+' / '+unit.max+' HP, '+focus+' focus, '+(s?'rival':'ally')+(counter?', next attacker':'')+
   (special?', '+role+effectLabel:''))
 const after=entry?.hp??unit.hp
 const diff=after-unit.hp
 const terms=statuses(unit).map(t=>t.name).filter(name=>!entry?.critical||!name.endsWith(' mark'))
 if(special&&loss&&status&&s&&(role==='secondary'||['Stun','Poison','Freeze','Shatter','Pierce','Kindle','Detonate','−1 focus'].includes(status)))terms.unshift(status)
 if(entry?.critical)terms.unshift('CRIT +25%')
 const info=terms.length?'<div class="ailments">'+terms.slice(0,1).map(v=>'<i>'+v+'</i>').join('')+(terms.length>1?'<i>+'+(terms.length-1)+'</i>':'')+'</div>':''
 const prefix=role==='primary'?cross:role==='secondary'?link:!s&&entry?.main?protect:role==='option'&&counter&&drag?.move==='signature'?counterArrow:''
 const incoming=counter?intent(battle)?.move:null
 const warning=incoming==='signature'||incoming==='ultimate'?'<span class="threat">'+skillIcon(unit.id,incoming)+'</span>':''
 const tag=special?prefix+(factor!=null?factorTag(factor):status||(gain?'Heal':d.name)):
   (counter?counterArrow:'')+d.name+warning
 const content=info+'<div class="plate"><span class="tag">'+tag+'</span>'+
   '<span class="hp"><span><u class="'+(diff>0?'heal':'loss')+'" style="width:'+100*Math.max(after,unit.hp)/unit.max+'%"></u>'+
   '<i style="width:'+100*Math.min(after,unit.hp)/unit.max+'%"></i></span>'+icon(d.elements[0])+'<b>'+number+'</b></span>'+
   '<span class="focus">'+[1,2,3].map(j=>'<i class="'+(j<=focus?'on':'')+'"></i>').join('')+'</span></div>'
 if(b.dataset.html!==content){b.innerHTML=content;b.dataset.html=content}
}
const damage=(beat:any)=>-beat.events.filter(e=>!e.upkeep&&e.side!==beat.side&&e.delta<0).reduce((n,e)=>n+e.delta,0)
const healing=(beat:any)=>beat.events.filter(e=>e.side===beat.side&&e.delta>0).reduce((n,e)=>n+e.delta,0)
const named=(s:number,i:number)=>book[battle.teams[s][i].id].name
const effect=(beat:any)=>profile(battle.teams[beat.side][beat.actor].id).moves[beat.move]
const headline=(beat:any)=>beat.combo&&beat.combo!=='Mark burst'?beat.combo:effect(beat).name
const skillIcon=(id:string,move:string)=>icon(move==='signature'?'sig-'+id:move==='ultimate'?id:move==='skill'?profile(id).moves.skill.element:move)
function describeTarget(beat:any,row:any){
 const side=beat.targetSide,i=beat.target,u=battle.teams[side][i]
 return named(side,i)+' · '+(row.hp!==u.hp?u.hp+' → '+row.hp:row.status||'No hit')
}
function setAim(mode:string,side:number){
 data.aim=mode;data.side=String(side)
}
function compare(){
 setAim('compare',drag.side)
 const a=profile(current().id).moves[drag.move]
 highlights=[[],[]];highlights[0][pick.actor]='#ffd777'
 for(const s of [0,1])for(let i=0;i<3;i++){
   card(s,i,battle.teams[s][i],s===drag.side?drag.choices[i].option:null)
 }
 text('action',a.name)
 text('reply',a.interrupt?'Stop '+named(1,intent(battle).actor)+'’s turn':a.hint|| (a.spread?'Aim to see extra targets':'Drag to choose a target'))
 text('live',a.ally?'Choose an ally':(a.physical?'Physical':a.element)+' · Compare hits')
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
 setAim(drag||aimed?'target':'idle',hit.targetSide)
 tint(hit,rows)
 for(const s of [0,1])for(let i=0;i<3;i++){
   const u=rows[s][i]
   if(data.aim==='idle'&&!s)u.hp=after.teams[s][i].hp
   card(s,i,battle.teams[s][i],u)
 }
 const title=headline(hit),total=damage(hit)
 html('action',(hit.critical?'<em>CRIT</em> ':'')+title+' <b>'+(stats.ally?'':'−'+total)+(gain?(stats.ally?'':' / ')+'+'+gain:'')+'</b>')
 const counter=reply&&damage(reply)
 const reflect=reply?.events.find(e=>e.label==='Reflect')
 html('reply',reply?counterArrow+' <span class="caster">'+named(1,reply.actor)+' → </span>'+named(0,reply.target)+' <b>−'+counter+(counter>0&&reply.events.some(e=>e.side===0&&e.delta<0&&e.index!==reply.target)?' total':'')+'</b>':
   after.winner===0?'Winning blow':after.winner===1?'Last stand':after.winner===2?'Draw':hit.interrupted?'Stun · counter stopped':'Counter cancelled')
 if(stats.ally){
   if(drag)text('live',describeTarget(hit,rows[0][action.target]))
   if(reflect)text('reply','Block '+stats.ward+'% · Return '+(-reflect.delta))
   else if(drag)text('reply',stats.ward?'Guard next hit · 65%':'Cleanse team · Veil 45%')
 }
 else if(drag){
   const main=rows[1][action.target],others=rows[1].flatMap((r,i)=>r.role==='secondary'?[{i,value:r.loss?'−'+r.loss:r.status}]:[])
   const foe=battle.teams[1][action.target]
   text('live',describeTarget(hit,main))
   if(others.length===1)html('reply',link+' '+named(1,others[0].i)+' · '+others[0].value)
   else if(others.length>1)html('reply',link+' '+others.length+' extra · '+(others.every(o=>o.value===others[0].value&&!o.value.startsWith('−'))?
       others[0].value:others.map(o=>o.value).join(' / ')))
   else if(!hit.interrupted&&(main.status||hit.after.teams[1][action.target].ticks>foe.ticks))
     text('reply',main.status==='Freeze'?'Next hit +40%':main.status==='Poison'?'Poison · 9 HP × 3':main.status||'Burn · '+hit.after.teams[1][action.target].burn+' per turn')
 }
 text('commit',drag?'Release':action.move==='attack'?'Strike':'Cast')
 label($('commit'),(hit.critical?'Critical ':'')+stats.name+' on '+named(hit.targetSide,action.target)+(stats.ally?', '+gain+' healed':', '+total+' total damage'))
 request()
}
let suggested=-1,suggestedMove='skill'
function cue(){
 suggested=-1;suggestedMove='skill'
 if(forecast.beats[0].combo)return (forecast.beats[0].critical?'Critical · ':'')+forecast.beats[0].combo
 if(pick.move==='mark')return profile(current().id).moves.mark.element+' mark · +2 focus'
 if(!battle.turn&&!aimed){
   if(league?.hero&&current().id!==league.hero)return 'Act with '+book[league.hero].name
   if(!pick.actor&&stormOpener())return 'Drag Mark to Ashdrift'
   const a=profile(current().id).moves.signature
   if(a.ward)return 'Thorns → '+named(0,intent(battle).target)
   if(a.interrupt)return 'Stun → '+named(1,intent(battle).actor)
   return 'Drag '+a.badge+(a.ally?' to an ally':' to a rival')
 }
 if(aimed){
   const hit=forecast.beats[0]
   return describeTarget(hit,project(battle,hit)[hit.targetSide][pick.target])
 }
 const reply=forecast.beats[1]
 if(reply&&(reply.move==='signature'||reply.move==='ultimate'))return '↶ '+effect(reply).name
 const foe=battle.teams[1][pick.target],marked=foe.mark
 if(marked&&pick.move==='attack'){
   // Prefer an available team reaction. A tap only previews the suggestion.
   let best:any
   for(const move of ['skill','signature','ultimate']){
     for(const actor of [pick.actor,(pick.actor+1)%3,(pick.actor+2)%3]){
       const hit=preview(battle,{actor,target:pick.target,move})?.beats[0]
       if(hit?.combo&&hit.combo!=='Mark burst'&&!best?.critical&&(!best||hit.critical))best=hit
     }
     if(best?.critical)break
   }
   if(best){
     suggested=best.actor;suggestedMove=best.move
     const caption=best.move==='signature'?profile(current().id).moves.signature.badge:best.move==='skill'?'Skill':'Ult'
     return suggested===pick.actor?caption+' → '+best.combo:'Tap '+named(0,suggested)+' for '+best.combo
   }
 }
 if(pick.move==='attack'&&!foe.dodge){
   const next=foe.freeze?'ember':foe.poisonTicks||foe.ticks?'duskfire':''
   const actor=squad.indexOf(next)
   const move=next==='ember'?'skill':'signature'
   if(actor!==-1&&legal(battle,{actor,move,target:pick.target})){
     suggested=actor;suggestedMove=move
     const button=move==='skill'?'Skill':'Burst'
     return actor===pick.actor?button+' → '+(foe.freeze?'Shatter':'Detonate'):'Tap '+named(0,actor)+' · '+button
   }
 }
 if(battle.turn===1&&pick.move==='attack')return 'Tap an ally to switch'
 return ''
}
function refresh(){
 $('bubble').hidden=true
 position()
 if(sideFor(pick.move)===1)lastRival=pick.target
 Object.assign(data,{turn:String(battle.turn),move:pick.move,actor:String(pick.actor),target:String(pick.target)})
 text('round','Turn '+(battle.turn+1))
 const u=current(),d=book[u.id],kit=profile(u.id)
 html('info',face(u.id)+(league?.crestMark||''))
 predict(pick)
 text('live',cue())
 for(const [i,m] of moves.entries()){
   const b=spells[i],a=kit.moves[m]
   const wait=a.cooldown?u.cooldown:0
   const disabled=!!wait||u.focus<a.cost||!battle.teams[sideFor(m)].some((_,target)=>legal(battle,{actor:pick.actor,target,move:m}))
   pressed(b,pick.move===m)
   b.setAttribute('aria-disabled',String(disabled))
   b.dataset.cooldown=String(wait)
   b.dataset.ally=String(!!a.ally)
   label(b,a.name+' · '+(a.ally?'Ally · ':'')+(wait?wait+' turns left':a.cost?a.cost+' focus':a.desc)+' · '+d.name)
   b.classList.toggle('charged',m==='ultimate'&&!disabled)
   b.innerHTML=skillIcon(u.id,m)+'<b>'+(['Strike','Mark','Skill',a.badge,'<span class="long">Ultimate</span><span class="short">Ult</span>'][i])+'</b>'+
     '<small class="'+(wait?'wait':!a.cost?'gain':'')+'">'+(wait?wait+'t':a.cost||('+'+(i+1)))+'</small>'
 }
 request()
}
function commit(){
 if(!active()||drag||!legal(battle,pick))return
 $('bubble').hidden=true
 data.phase='casting';data.aim='idle';last=0
 const plan=preview(battle,pick)!
 if(plan.after.winner!==null)prepared=preparePodium()
 history.push({turn:battle.turn+1,beats:plan.beats})
 beginBeat(plan,0)
}
function beginBeat(plan:any,index:number){
 const beat=plan.beats[index],id=battle.teams[beat.side][beat.actor].id
 const ko=beat.after.teams.some((team,s)=>team.some((u,i)=>!u.hp&&battle.teams[s][i].hp))
 const support=beat.targetSide===beat.side
 const dodge=!support&&beat.events.some(e=>e.side===beat.targetSide&&e.index===beat.target&&e.label==='Dodge')
 cast={plan,index,beat,p:0,hit:false,ko,dodge,soft:dodge||support}
 tint(beat,project(battle,beat))
 const who=named(beat.side,beat.actor),name=effect(beat).name
 audio.play('cast',id,beat.move,speed,low)
 text('live',(beat.critical?'Critical · ':'')+headline(beat))
 text('action',who+' → '+named(beat.targetSide,beat.target))
 text('reply',(beat.side?'Rival':'Ally')+' · '+name)
 btn('commit').disabled=true;text('commit','•••')
 for(const s of [0,1])for(let n=0;n<3;n++)card(s,n,battle.teams[s][n])
 request()
}
function impact(beat:any){
 const id=battle.teams[beat.side][beat.actor].id
 const {ko,dodge}=cast
 const blocked=beat.events.some(e=>e.side===beat.targetSide&&e.index===beat.target&&e.saved>0)
 const cue=dodge?'dodge':beat.critical?'critical':beat.targetSide===beat.side?(id==='brook'?'heal':'guard'):blocked?'guard':'hit'
 audio.play(cue,id,beat.move,speed,low)
 if(ko)audio.play('ko',id,beat.move,speed,low)
 else if(beat.combo&&!beat.critical)audio.play('combo',id,beat.move,speed,low)
 for(const s of [0,1])for(let n=0;n<3;n++){
   const before=battle.teams[s][n].hp,u=beat.after.teams[s][n]
   card(s,n,u)
   if(!low&&u.hp&&before>u.hp){
     const chip=buttons[s][n].querySelector<HTMLElement>('.hp u')
     chip?.animate([{width:100*before/u.max+'%',background:'#fff5bb'},{width:100*u.hp/u.max+'%',background:'#ffb762'}],
       {duration:285/speed,easing:'ease-in'})
   }
 }
 const reflect=beat.events.find(e=>e.label==='Reflect')
 const loss=damage(beat),gain=healing(beat)
 let response=gain?'−'+loss+' · +'+gain+' HP':loss+' damage'
 if(beat.targetSide===beat.side)response=gain?'+'+gain+' HP':'Guarded'
 if(dodge&&!loss)response='Dodged'
 if(beat.interrupted)response+=' · Stun'
 if(ko)response='KO · '+response
 if(reflect)response=(beat.after.teams[beat.side][beat.actor].hp?'Reflected':'Reflect KO')+' · −'+(-reflect.delta)
 text('reply',response)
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
 pick.target=battle.teams[1][lastRival].hp?lastRival:battle.teams[1].findIndex(u=>u.hp)
 pick.move='attack';aimed=false
 refresh()
}
function endBattle(){
 const win=battle.winner===0,draw=battle.winner===2
 const rows=honors(squad,history),star=rows[0]
 const scores=history.flatMap(h=>h.beats.filter(b=>!b.side))
 const best=scores.reduce((a,b)=>damage(b)>damage(a)?b:a)
 const count=rows.reduce((n,r)=>n+r.criticals,0)
 const result=modal('result')
 result.dataset.won=String(win)
 html('score','<div class="ceremony"><small>'+arenas[arena].name.toUpperCase()+' · '+battle.turn+' TURNS</small>'+
   '<h2 id="ending">'+(win?'Victory!':draw?'Draw':'Defeat')+'</h2>'+
   '<canvas id="podium" aria-hidden="true"></canvas>'+
   '<h3 data-mvp="'+star.id+'"><span>MVP</span> '+book[star.id].name+'</h3></div>'+
   '<div class="breakdown"><div class="best">'+(win?'Best hit · '+headline(best)+' −'+damage(best)+' &nbsp;·&nbsp; '+count+' crit'+(count===1?'':'s'):arenas[arena].hint)+'</div>'+
   rows.map(r=>{
     const desc=[r.dealt+' dealt',r.healed?r.healed+' healed':'',r.saved?r.saved+' blocked':'',
       r.assists?r.assists+' assist'+(r.assists>1?'s':''):''].filter(Boolean).join(' · ')
     return '<div data-performance="'+r.id+'">'+face(r.id)+'<div><b>'+book[r.id].name+'</b><p>'+desc+'</p></div>'+
       '<strong>'+r.points+'<small> PTS</small></strong></div>'
   }).join('')+'</div>')
 $('advance').hidden=!!league||!win||arena===arenas.length-1
 if(league){
   if(!win)document.querySelector('#score .best')!.textContent=league.match.hint
   league.finish(squad,scores.map(({actor,target,move})=>({actor,target,move})))
 }
 text('live','');open('result')
 audio.play(win?'victory':'defeat',star.id)
 clearPodium=podium($('podium') as HTMLCanvasElement,rows.map(r=>r.id),win,()=>low,prepared!)
 prepared=undefined
}

// A drag is a provisional action. Only release over an eligible dragon commits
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
 if(a.cooldown&&u.cooldown){notify(a.name+' ready in '+u.cooldown+(u.cooldown===1?' turn':' turns'));return}
 if(u.focus<a.cost){notify(a.name+' needs '+a.cost+' focus. Try Mark.');return}
 if(a.ally&&pick.move===m){pick.move='attack';pick.target=lastRival;aimed=false;refresh();return}
 const permits=(target:number)=>legal(battle,{actor:pick.actor,target,move:m})
 const team=battle.teams[sideFor(m)]
 const preferred=a.ally?(a.heal?team.reduce((best,v,j)=>v.hp&&v.max-v.hp>team[best].max-team[best].hp?j:best,intent(battle).target):intent(battle).target):a.interrupt?intent(battle).actor:lastRival
 const target=permits(preferred)?preferred:team.findIndex((_,i)=>permits(i))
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
 for(const [i,b] of buttons[d.side].entries()){
   if(b.hidden)continue
   const r=b.getBoundingClientRect()
   const n=Math.hypot((x-r.x-r.width/2)/r.width,(y-r.y-r.height/2)/r.height)
   if(n<.61&&n<distance){who=i;distance=n}
 }
 if(d.target===who)return
 d.target=who
 if(who===-1||!d.choices[who].plan){
   compare()
   if(who!==-1)text('live',named(d.side,who)+' · Immune')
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
   if(e.isPrimary){touching=e.pointerType==='touch';$('field').classList.add('touching')}
 },{capture:true})
 for(const s of [0,1])for(let i=0;i<3;i++){
   const b=document.createElement('button')
   b.className='fighter';b.dataset[s?'rival':'friend']=String(i)
   function choose(){
     if(!active()||drag||!battle.teams[s][i].hp)return
     audio.play('tap')
     if(s===sideFor(pick.move)){
       if(!legal(battle,{...pick,target:i})){notify('This spell cannot target '+named(s,i)+'.');return}
       pick.target=i
     }
     else if(s===1){notify('Choose an ally or tap Strike to switch.');return}
     else if(pick.actor===i){guidePage('stats');open('details');return}
     else{pick.actor=i;aimed=i===suggested;pick.move=aimed?suggestedMove:'attack'}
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
   b.onclick=e=>{if((e as PointerEvent).pointerType!=='touch'&&(!e.detail||!touching))choose()}
   $('field').append(b);buttons[s].push(b)
 }
 for(const m of moves){
   const b=document.createElement('button')
   b.dataset.move=m
   b.onpointerdown=e=>{
     if(!active()||drag||!e.isPrimary||e.button)return
     e.preventDefault()
     if(b.getAttribute('aria-disabled')==='true'){selectMove(m);return}
     drag={b,id:e.pointerId,x:e.clientX,y:e.clientY,move:m,side:sideFor(m),started:false,target:null,choices:alternatives(battle,pick.actor,m)}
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
   // Chromium can send a touch click with detail 0 after pointerup. The
   // pointer handler already selected the move. Keep keyboard activation.
   b.onclick=e=>{if(!e.detail&&!(e as PointerEvent).pointerType)selectMove(m)}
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
     (e.delta?(e.delta>0?'+':'')+e.delta+' HP':'')+(e.factor!=null?' · ×'+e.factor:'')+(e.critical?' · CRIT +25%':'')+(e.saved?' · '+e.saved+' blocked':'')+(e.blocked?' · No '+e.blocked:e.label?' · '+e.label:'')+'</span>'
 })
 return '<section class="event"><strong>'+(beat.side?'Rival':'Ally')+' · '+named(beat.side,beat.actor)+' → '+named(beat.targetSide,beat.target)+'</strong>'+
   '<p>'+effect(beat).name+(beat.combo?' · '+beat.combo:'')+(beat.critical?' · Set up by '+book[beat.setupBy].name:'')+'</p>'+[...new Set(entries)].join('')+'</section>'
}
function record(){
 html('entries',(battle.winner!==null?'<p>Each HP dealt, restored or blocked by Ward or Veil earns one point. Setting up a critical hit or stopping a turn with Stun earns '+assistPoints+' points per assist. Ties follow squad order.</p>':'')+(history.length?[...history].reverse().map(h=>'<h3>Turn '+h.turn+'</h3>'+h.beats.map(explanation).join('')).join(''):'<p>Cast a spell to record the first turn.</p>'))
 open('record');$('entries').scrollTop=0
}
function details(id:string,u?:any){
 const d=book[id],kit=profile(id)
 return '<section class="bio"><div class="row">'+face(id)+'<div><h3>'+d.name+'</h3><p>'+d.rarity+' · '+d.role+'</p></div></div>'+
   '<p>'+d.elements.join(' · ')+' &nbsp; '+(u?u.hp+'/':'')+kit.hp+' HP · '+kit.attack+' ATK'+(u?' · '+u.focus+' focus':'')+'</p>'+
   (u?statuses(u).map(x=>'<p><b>'+x.name+'</b> · '+x.desc+'</p>').join(''):'')+
   '<p><b>'+d.trait+'</b> · +'+d.traitBonus+' '+d.traitStat+' included</p>'+
   '<p><b>'+d.passive+'</b> · '+d.effect+'</p>'+
   ['signature','skill','ultimate'].map(m=>'<div class="ability">'+skillIcon(id,m)+'<p><b>'+kit.moves[m].name+
   '</b> · '+kit.moves[m].element+' · '+kit.moves[m].cost+' focus'+(m==='signature'?'<br>Signature · '+(kit.moves[m].ally?'Ally':'Rival')+' · '+(u?.cooldown?u.cooldown+' turns left':'2 turns to recharge'):'')+'<br>'+kit.moves[m].desc+'</p></div>').join('')+
   (league?'':'<a class="booklink" target="_blank" rel="noopener" href="../bloodline/?species='+id+'">Open book page ↗︎</a>')+'</section>'
}
const criticalGuide='<p><b>CRIT +25%</b> · Mark with one dragon and trigger a listed combo with a different dragon. Only the main hit gains this extra bonus. The HP preview already includes it.</p>'
function guidePage(page:string){
 for(const b of document.querySelectorAll<HTMLButtonElement>('[data-page]'))pressed(b,b.dataset.page===page)
 if(page==='preview'){
   const a=profile(current().id).moves[pick.move]
   const reply=forecast.beats[1]
   html('guide','<h3>'+a.name+'</h3><p>'+a.desc+'</p>'+forecast.beats.map(explanation).join('')+criticalGuide+
    (!reply?'<p>No enemy counter this turn.</p>':'')+
    '<p>The fourth button is your dragon’s signature. It costs one focus and rests for two turns, including turns on the bench. Drag Rain or Thorns onto an ally, including yourself. Tap the same support spell again to cancel.</p>'+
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
   html('guide','<p>Mark a rival to gain 2 focus. Switch dragons for free, then hit that rival with a skill, offensive signature or ultimate. Other elemental pairs get 20% more damage.</p>'+criticalGuide+
     combos.map(k=>'<section class="event"><div class="ability">'+k.elements.map(icon).join('')+'<h3>'+k.name+'</h3></div><p>'+k.elements.join(' + ')+' · '+k.desc+'</p></section>').join(''))
 }
 $('guide').scrollTop=0
}
document.querySelectorAll<HTMLButtonElement>('[data-page]').forEach(b=>b.onclick=()=>guidePage(b.dataset.page!))
$('info').onclick=()=>{if(active()){guidePage('preview');open('details')}}

// Loan dragons are confined to this roster. The Dragon Book save is read-only.
let draft:string[]=[],zone=0,onlyMine=false
function editor(){
 if(cast||!view)return
 draft=[...squad];zone=arena;onlyMine=false
 renderEditor();open('editor');document.querySelector('.editorbody')!.scrollTop=0
}
function quickTeams(){
 const hero=league?.hero
 if(!hero)return presets
 return Object.fromEntries(Object.entries(presets).map(([id,p])=>[id,p.team.includes(hero)?p:
   {...p,team:[p.team[0],p.team[1],hero],hint:p.name+' · '+book[hero].name+' joins in slot 3.'}]))
}
function renderEditor(message=''){
 const known=league?new Set():owned()
 const roster=ids.filter(id=>league||!onlyMine||known.has(id))
 pressed($('all'),!onlyMine);pressed($('mine'),onlyMine)
 text('mine','My nest · '+ids.filter(id=>known.has(id)).length)
 if(!league)html('arenas',arenas.map((a,i)=>'<button data-arena="'+i+'" aria-pressed="'+(i===zone)+'"><small>'+['Practice','Veteran','Expert'][i]+'</small>'+a.name+'</button>').join(''))
 const canChain=draft.includes('brook')&&draft.includes('voltclaw')
 const linked=draft.length===3?combos.filter(c=>draft.some(id=>draft.some(other=>other!==id&&
   ['skill','signature','ultimate'].some(m=>{
     const a=profile(other).moves[m],mark=profile(id).moves.mark.element
     return !a.ally&&mark!==a.element&&c.elements.includes(mark)&&c.elements.includes(a.element)
   })))):[]
 text('arenaHint',draft.length===3?(linked.length?'Critical combos · '+linked.map(c=>c.name).join(' · '):'No team combo. Marks still add 20% damage.'):
   league?league.needed||'Choose any three. All 11 dragons are free.':!zone&&!canChain?'Pick a quick team or choose any three dragons.':arenas[zone].hint)
 $('presets').hidden=onlyMine
 const teams=quickTeams()
 html('presets',Object.entries(teams).map(([id,p])=>
   '<button data-preset="'+id+'" aria-pressed="'+p.team.every((x,i)=>x===draft[i])+'" aria-label="'+p.name+' team. '+p.hint+'"><span>'+p.team.map(face).join('')+'</span>'+p.name+'</button>').join(''))
 html('roster',roster.map(id=>{
   const d=book[id],n=draft.indexOf(id)
   return '<button data-team="'+id+'" aria-pressed="'+(n>=0)+'" class="tier'+d.tier+'">'+
    '<img src="../bloodline/'+id+'.webp" alt="" draggable="false">'+
    '<span class="order">'+(n<0?'':n+1)+'</span><span class="crest">'+skillIcon(id,'signature')+'</span><b>'+d.name+'</b><small>'+d.rarity+'</small></button>'
 }).join(''))
 html('slots',[0,1,2].map(i=>draft[i]?'<button data-remove="'+draft[i]+'" aria-label="Remove '+book[draft[i]].name+'">'+face(draft[i])+'</button>':'<span>'+(i+1)+'</span>').join(''))
 const missing=!!league?.hero&&!draft.includes(league.hero)
 btn('launch').disabled=missing||draft.length!==3
 if(missing)message=league!.needed
 const ready=Object.values(teams).find(p=>p.team.every((x,i)=>x===draft[i]))
 text('selection',message||ready?.hint||(draft.length===3?'Tap a selected dragon to swap it.':'Pick '+(3-draft.length)+' more. The first dragon leads.'))
}
function choose(id:string){
 if(draft.includes(id))draft=draft.filter(d=>d!==id)
 else if(draft.length===3){
   text('selection',book[id].name+' · '+profile(id).moves.signature.name+'. Remove a dragon first.')
   return
 }else draft.push(id)
 const p=profile(id)
 renderEditor(book[id].name+' · '+book[id].role+' · '+p.moves.signature.name)
}
$('editor').onclick=e=>{
 const b=(e.target as HTMLElement).closest('button')?.dataset
 if(!b)return
 if(b.team||b.remove)choose(b.team||b.remove!)
 else if(b.preset&&Object.hasOwn(presets,b.preset)){
   const chosen=quickTeams()[b.preset]
   draft=[...chosen.team]
   renderEditor(chosen.hint)
 }
 else if(!league&&b.arena!==undefined){zone=Number(b.arena);renderEditor()}
}
$('mine').onclick=()=>{
 if(league)return
 onlyMine=true
 const mine=owned()
 draft=draft.filter(id=>mine.has(id))
 renderEditor('Discovered in your Dragon Book on this device.')
}
$('all').onclick=()=>{onlyMine=false;renderEditor('Try all 11, including loan dragons.')}
$('launch').onclick=()=>{
 if(draft.length!==3||league?.hero&&!draft.includes(league.hero))return
 squad=[...draft];arena=league?.match.arena??zone;save()
 if(league)league.settings(squad,mute)
 else try{window.history.replaceState(null,'',location.pathname)}catch{}
 startBattle()
}
$('squad').onclick=editor
$('advance').onclick=()=>{if(!league){arena++;save();startBattle()}}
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
// A cached 6.0 shell can briefly share the updated bundle during a reload.
// The pause menu still handles sound if the quick toggle is absent.
function showSound(){
 if(!$('volume'))return
 pressed($('volume'),!mute)
 label($('volume'),mute?'Turn sound on':'Turn sound off')
}
showSound()
$('sound').onclick=()=>{
 mute=!mute;audio.enable(!mute);audio.play('tap');save();showSound();settings();league?.settings(squad,mute)
}
if($('volume'))$('volume').onclick=$('sound').onclick
$('speed').onclick=()=>{speed=speed===1?2:1;save();settings()}
$('reduce').onclick=()=>{low=!low;motion();save();settings()}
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
prefers.addEventListener('change',()=>{if(prefers.matches){low=true;motion();request()}})
document.addEventListener('pointerdown',()=>{if(!mute&&!opened())audio.enable(true)},{capture:true})
document.addEventListener('visibilitychange',()=>{audio.enable(!document.hidden&&!mute&&!opened());cancelDrag();pacing.reset();slowFrames=false;last=0;request()})
window.addEventListener('blur',cancelDrag)
window.addEventListener('keydown',e=>{
 if(e.key==='Tab')$('field').classList.remove('touching')
 if(!mute&&!opened()&&(e.key==='Enter'||e.key===' '))audio.enable(true)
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
function launch(){
 boot().catch(err=>{
   console.error(err)
   text('load',league?'Could not open the arena. Tap for Sky League.':'Could not open the arena. Tap to retry.')
   $('load').onclick=()=>league?league.exit():location.reload()
 })
}
if(embedded){
 connectLeague(session=>{
   league=session
   squad=[...league.team];arena=league.match.arena;mute=league.mute;showSound()
   launch()
 })
}else launch()

