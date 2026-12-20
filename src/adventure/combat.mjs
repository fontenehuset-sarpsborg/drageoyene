// Adventure is an isolated Combat 7.0 ruleset: the league keeps its own AI,
// eleven-species roster and saves. A preview is the complete deterministic turn.
import * as arena from '../../docs/lab/arena/rules.mjs'
import {book,ids} from '../../docs/species.mjs'
import {identity,traitFactor} from '../../docs/identity.mjs'
import {beats,accepts,recipients,strong,resisted} from '../../docs/lab/arena/matchups.mjs'
import {profile} from './skills.mjs'
export {ids,profile}
export const {allMoves,criticalMultiplier}=arena
export const combos=Object.freeze([...arena.combos,
 {name:'Avalanche',elements:['Ice','Earth'],desc:'Freeze the rival for a follow-up hit.'},
 {name:'Sunshower',elements:['Light','Storm'],desc:'Shield allies for 20%.'}
])
const pairKey=(a,b)=>[a,b].sort().join('/')
const reactions=new Map(combos.map(c=>[pairKey(...c.elements),c.name]))
export const elements=Object.freeze({...beats,Fire:['Nature','Ice'],Nature:['Electric','Earth'],Water:['Fire','Earth'],
 Earth:['Electric','Light'],Ice:['Storm','Nature'],Storm:['Water','Smoke'],Light:['Dark','Ice']})
export function affinity(move,unit){
 if(move.physical)return 1
 const types=book[unit.id].elements,e=move.element
 const up=types.some(t=>elements[e]?.includes(t))
 const down=types.some(t=>t===e||elements[t]?.includes(e))
 return up===down?1:up?strong:resisted
}
const trio=t=>Array.isArray(t)&&t.length===3&&new Set(t).size===3&&[...t].every(id=>ids.includes(id))
const index=i=>Number.isInteger(i)&&i>=0&&i<=2
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
export function start(team,foes,options={}){
 if(!trio(team)||!trio(foes))throw new RangeError('Choose three distinct species per team')
 const difficulty=Number.isFinite(options.difficulty)?clamp(options.difficulty,.7,1.25):1
 const boss=index(options.boss)?options.boss:0
 function unit(id,side,i){
   const spec=profile(id),rank=side&&i===0?boss:0
   const v=options.levels?.[id]
   const level=!side&&Number.isInteger(v)?clamp(v,1,10):1
   const hp=Math.round(spec.hp*(side?difficulty*(1+rank*.15):1+(level-1)*.028))
   const attack=Math.round(spec.attack*(side?difficulty:1+(level-1)*.022))
   return {id,hp,max:hp,attack,level,boss:rank,identity:!!identity(id),focus:1,mark:null,markBy:null,burn:0,ticks:0,haze:false,ward:0,veil:0,dodge:false,
     struck:false,hit:false,faded:false,cooldown:0,freeze:false,poison:0,poisonTicks:0,thorns:0,used:false,armor:0,barbs:false}
 }
 return {teams:[team.map((id,i)=>unit(id,0,i)),foes.map((id,i)=>unit(id,1,i))],
   turn:0,winner:null,difficulty,boss,active:[0,0],arena:0}
}
export function statuses(u){
 const list=arena.statuses(u)
 if(u.hp&&u.boss)list.push({name:'Captain',desc:'Empowered reply every third turn. Stun or knock out to cancel.'})
 if(u.hp&&u.armor)list.push({name:'Hardening',desc:'Block '+u.armor+'% until switching out.'})
 if(u.hp&&u.barbs)list.push({name:'Static Barbs',desc:'Next hit deals 9 extra damage.'})
 return list
}
const copy=s=>({...s,active:[...s.active],teams:s.teams.map(team=>team.map(u=>({...u})))})
export function targetSide(s,actor,move,side=0){
 if(!index(actor)||!allMoves.includes(move))return null
 return profile(s.teams[side][actor].id).moves[move].ally?side:1-side
}
function allowed(s,a,side){
 if(s?.winner!==null||!index(a?.actor)||!index(a.target)||!allMoves.includes(a.move))return false
 const user=s.teams[side][a.actor],action=profile(user.id).moves[a.move]
 const dest=action.ally?side:1-side
 return !!user.hp&&(a.targetSide===undefined||a.targetSide===dest)&&accepts(s.teams[dest][a.target],action.filter)&&
   user.focus>=action.cost&&(!action.cooldown||!user.cooldown)
}
export const legal=(s,a)=>allowed(s,a,0)
const alive=t=>[0,1,2].filter(i=>t[i].hp)
const injuries=u=>u.max-u.hp
const weakest=(t,index)=>alive(t).filter(i=>i!==index).sort((a,b)=>t[a].hp-t[b].hp)[0]
const injured=t=>alive(t).sort((a,b)=>injuries(t[b])-injuries(t[a]))[0]
const underHalf=u=>u.hp*2<u.max
const spell=move=>move==='skill'||move==='ultimate'||move==='signature'
const MAX_TURNS=30
function result(s){
 const left=s.teams.map(t=>t.some(u=>u.hp))
 if(!left[0]||!left[1])return left[0]?0:left[1]?1:2
 return null
}

// The forecast is fixed before a player selects a move. Reserve KOs and
// interrupts cancel a reply rather than handing it to another dragon.
export function intent(s){
 if(!s||s.winner!==null)return null
 const [players,enemies]=s.teams,t=s.turn,foes=alive(enemies),targets=alive(players)
 if(!foes.length||!targets.length)return null
 const charged=!!(s.boss&&enemies[0].hp&&t%3===2)
 const hard=s.difficulty>=1.1,easy=s.difficulty<.86
 const actor=charged?0:foes[(hard?Math.floor(t/2):t)%foes.length]
 const u=enemies[actor],kit=profile(u.id).moves
 let target=easy?targets[(t+1)%targets.length]:targets[Math.floor(t/2)%targets.length]
 if(hard)target=targets.sort((a,b)=>Number(!!players[b].mark)-Number(!!players[a].mark)||players[a].hp-players[b].hp)[0]
 let move=u.focus===3?'ultimate':charged?(u.focus?'skill':'attack'):
    !easy&&!players[target].mark&&u.focus===1?'mark':u.focus?'skill':'attack'
 if(!charged&&!easy&&u.focus&&!u.cooldown&&move!=='ultimate'&&t%4===1){
   if(!kit.signature.ally)move='signature'
   else if(injuries(enemies[injured(enemies)])>=24){move='signature';target=injured(enemies)}
 }
 const spec=kit[move]
 return {actor,target,move,targetSide:spec.ally?1:0,element:spec.element,name:spec.name,desc:spec.desc,charged}
}
function cast(s,side,choice,response=null){
 const {actor,target,move}=choice
 const charged=!!(side&&s.teams[side][actor].boss&&s.turn%3===2)
 const spec=profile(s.teams[side][actor].id).moves[move]
 // Original support spells and legacy-only matchups use the original resolver.
 // Adventure supplies its own telegraph to interrupt spells, and its own
 // damage pipeline when a new passive, element or captain can change a hit.
 if(!charged&&!spec.interrupt&&(
   spec.ally&&s.teams[side].every(u=>arena.ids.includes(u.id))||
   s.teams.every(group=>group.every(u=>arena.ids.includes(u.id)))
 )){
   const beat=arena.resolve(s,side,choice)
   beat.after.active=[...s.active]
   beat.after.active[side]=actor
   beat.charged=false
   return beat
 }
 const after=copy(s)
 const friends=after.teams[side],foes=after.teams[1-side]
 const self=friends[actor],id=self.id,action=profile(id).moves[move]
 const prior=after.active[side],switched=prior!==actor,full=self.focus===3
 if(switched)friends[prior].armor=0
 after.active[side]=actor
 const magic=spell(move),ult=move==='ultimate'
 const sig=move==='signature'
 const events=[],beat={charged,side,actor,target,move,element:action.element,targetSide:action.ally?side:1-side,after,events}
 const emit=(side,index,label,delta=0)=>events.push({side,index,delta,label})
 const passive=()=>emit(side,actor,book[id].passive)
 const heal=(i,hp,label)=>{
   const u=friends[i]
   if(!u?.hp)return 0
   if(!injuries(u))return 0
   if(id==='dew'&&!self.used){hp+=5;self.used=true;passive()}
   const value=Math.min(hp,injuries(u))
   if(!value)return 0
   u.hp+=value
   emit(side,i,label,value)
   if(id==='bell'&&u.mark){u.mark=u.markBy=null;emit(side,i,book[id].passive)}
   if(id==='lace'&&i!==actor)heal(actor,12,book[id].passive)
   return value
 }
 const damage=(side,i,value,label,meta)=>{
   const team=after.teams[side],u=team[i]
   if(!u.hp)return 0
   const wasHealthy=u.hp*2>=u.max
   let hit=Math.min(u.hp,Math.max(1,Math.round(value)))
   if(u.id==='solstice'&&hit===u.hp&&!u.used){
     u.used=true
     hit--
     emit(side,i,book.solstice.passive)
   }
   u.hp-=hit
   emit(side,i,label,-hit)
   if(meta)Object.assign(events.at(-1),meta)
   if(wasHealthy&&u.hp&&underHalf(u)){
     const singer=team.find(d=>d.id==='dawn'&&!d.used&&d.hp)
     if(singer){
       singer.used=true
       const amount=Math.min(injuries(u),25)
       u.hp+=amount
       emit(side,i,book.dawn.passive,amount)
       events.at(-1).source='dawn'
     }
   }
   return hit
 }
 const haze=i=>{
   if(foes[i]?.hp&&!foes[i].haze){
     foes[i].haze=true
     emit(1-side,i,'Haze')
   }
 }
 const shield=(key,percent,label)=>{
   for(const i of alive(friends))if(friends[i][key]<percent){
     friends[i][key]=percent
     friends[i][key+'By']=id
     emit(side,i,label)
   }
 }
 const cleanse=i=>{
   const u=friends[i]
   if(u.ticks||u.poisonTicks||u.freeze||u.haze){
     u.ticks=u.burn=u.poison=u.poisonTicks=0
     u.haze=u.freeze=false
     emit(side,i,'Cleanse')
   }
 }
 const advance=team=>{
   for(const u of team)if(u.cooldown)u.cooldown--
 }
 const upkeep=s=>{
   for(const i of alive(after.teams[s])){
     const u=after.teams[s][i]
     for(const [count,power,label] of [['ticks','burn','Burn'],['poisonTicks','poison','Poison']]){
       if(!u.hp||!u[count])continue
       damage(s,i,u[power],label,{upkeep:true,source:u[power+'By']})
       if(!--u[count])u[power]=0
     }
   }
 }
 advance(friends)
 self.cooldown=action.cooldown||self.cooldown
 self.focus=Math.min(3,self.focus+(move==='attack'?1:move==='mark'?2:-action.cost))
 if(action.ally){
   const ally=friends[target]
   if(action.ward){
     if(ally.ward<action.ward)ally.wardBy=id
     ally.ward=Math.max(ally.ward,action.ward)
     ally.thornsBy=id
     ally.thorns=action.thorns
     emit(side,target,'Thorns')
   }
   if(action.heal){
     for(const i of alive(friends)){
       cleanse(i)
       heal(i,i===target?action.heal:action.splashHeal,action.name)
     }
     if(ally.veil<action.veil)ally.veilBy=id
     ally.veil=Math.max(ally.veil,action.veil)
     emit(side,target,'Veil')
     if(id==='sunroot')for(const i of alive(friends))heal(i,8,book[id].passive)
     if(id==='brook')heal(injured(friends),14,book[id].passive)
   }
   upkeep(side)
   after.winner=result(after)
   return beat
 }
 const impaired=self.haze
 if(impaired){
   self.haze=false
   emit(side,actor,'Haze')
 }
 // Every direct impact uses the same defensive pipeline, including chain hits.
 // Secondary impacts cannot spend a second mark or trigger another combo.
 let reflected=0,drain=0,reflectBy
 function strike(i,base,label,primary=false){
   const rival=foes[i]
   if(!rival?.hp)return 0
   const note=label=>emit(1-side,i,label)
   if(rival.dodge){
     rival.dodge=false
     note('Dodge')
     return 0
   }
   const marked=primary&&magic&&rival.mark
   const factor=affinity(action,rival)
   const burning=rival.ticks>0
   let value=base*(charged?1+self.boss*.27:1)
   if(primary&&action.kindle&&rival.ticks){value+=action.kindle;note('Kindle')}
   if(primary&&action.detonate&&(rival.ticks||rival.poisonTicks)){
     value+=action.detonate+rival.burn*rival.ticks+rival.poison*rival.poisonTicks
     rival.ticks=rival.burn=rival.poisonTicks=rival.poison=0
     note('Detonate')
   }
   if(rival.freeze){
     rival.freeze=false
     value*=1.4
     note('Shatter')
   }
   if(impaired)value*=.5
   if(self.mark&&foes.some(u=>u.hp&&u.id==='tempest')){value*=.82;emit(side,actor,book.tempest.passive)}
   if(id==='sunburst'&&magic&&full){value*=1.18;passive()}
   if(id==='glass'&&rival.hp===rival.max){value*=1.15;passive()}
   if(id==='hook'&&switched&&primary){value*=1.20;passive()}
   if(id==='rime'&&underHalf(self)&&!self.used){value+=24;self.used=true;passive()}
   if(id==='nettle'&&self.barbs){self.barbs=false;value+=9;passive()}
   if(id==='moth'&&marked&&self.focus<3){self.focus++;passive()}
   if(id==='voltclaw'&&!self.struck){value*=1.12;passive()}
   if(id==='nightbolt'&&underHalf(rival)){value*=1.24;passive()}
   if(id==='duskfire'&&magic&&burning){value*=1.18;passive()}
   if(id==='umbra'&&marked){value*=1.25;passive()}
   self.struck=true
   if(marked){
     beat.combo=reactions.get(pairKey(marked,action.element))||'Mark burst'
     value*=beat.combo==='Steam Burst'?1.5:1.2
     if(rival.markBy!==id&&friends.some(u=>u.id===rival.markBy)&&beat.combo!=='Mark burst'){
       value*=criticalMultiplier
       beat.critical=true
       beat.setupBy=rival.markBy
     }
     rival.mark=rival.markBy=null
   }
   const procs=[]
   let defense=traitFactor(self,rival,factor,{cast:magic,power:s.turn%3===2,procs})
   for(const proc of procs)if(proc.def)note(proc.name);else passive()
   if(rival.id==='amber'){
     if(rival.armor){defense*=1-rival.armor/100;note(book.amber.passive)}
     rival.armor=Math.min(20,rival.armor+5)
   }
   if(rival.id==='briar'||rival.id==='thimble'&&!rival.hit){
     reflected+=rival.id==='briar'?8:6
     reflectBy=rival.id
     note(book[rival.id].passive)
   }
   if(rival.id==='nettle'&&magic){rival.barbs=true;note(book.nettle.passive)}
   if(rival.id==='ashdrift'&&!rival.hit){defense*=.90;note(book.ashdrift.passive)}
   if(rival.id==='nightveil'&&magic){defense*=.90;note(book.nightveil.passive)}
   if(rival.id==='wraith'&&underHalf(rival)&&!rival.faded){
     defense*=.6
     rival.faded=true
     note(book.wraith.passive)
   }
   rival.hit=true
   if(action.pierce&&(rival.ward||rival.veil||rival.thorns)){
     rival.ward=rival.veil=rival.thorns=0
     note('Pierce')
   }
   if(rival.thorns){
     reflectBy=rival.thornsBy
     reflected+=rival.thorns
     rival.thorns=0
   }
   // Record the HP each layer actually saved, in resolution order. Cap
   // both values to the remaining HP so an overkill cannot earn protection.
   const incoming=()=>Math.min(rival.hp,Math.max(1,Math.round(value*defense*factor)))
   const guard=(key,label)=>{
     const before=incoming()
     defense*=1-rival[key]/100
     rival[key]=0
     note(label)
     Object.assign(events.at(-1),{source:rival[key+'By'],saved:before-incoming()})
   }
   if(rival.ward)guard('ward','Ward')
   if(rival.veil&&magic)guard('veil','Veil')
   const hit=damage(1-side,i,value*defense*factor,label,primary&&beat.critical?{factor,critical:true}:{factor})
   if(id==='soot'&&burning)heal(actor,4,book.soot.passive)
   if(id==='orchid')heal(injured(friends),7,book.orchid.passive)
   if(id==='coral'){
     const wounded=alive(friends).filter(j=>friends[j].hp*2<=friends[j].max)
       .sort((a,b)=>injuries(friends[b])-injuries(friends[a]))[0]
     if(wounded!==undefined)heal(wounded,20,book.coral.passive)
   }
   if(action.leech)drain+=Math.min(hit,action.leech)
   if(id==='umbra'&&marked)heal(actor,12,book.umbra.passive)
   if(!rival.hp){
     if(primary&&action.harvest)for(const j of alive(friends)){
       if(friends[j].focus>=3)continue
       friends[j].focus++
       emit(side,j,'+1 focus')
     }
     if(id==='nightbolt'&&move==='skill'){
       self.focus++
       emit(side,actor,'+1 focus')
     }
     return hit
   }
   if(move==='mark'){
     rival.mark=action.element
     rival.markBy=id
     note(action.element+' mark')
     if(rival.id==='fox'&&!rival.used){
       rival.used=true
       self.mark=book.fox.elements[0]
       self.markBy=rival.id
       emit(side,actor,book.fox.passive)
     }
   }
   if(magic){
     const burn=action.ignite||(id==='ember'?(ult?10:6):id==='cinderwing'?4:id==='duskfire'&&ult?7:0)
     if(burn){
       rival.burnBy=id
       rival.burn=burn
       rival.ticks=2
       note(id==='cinderwing'?book[id].passive:'Burn')
     }
     if(id==='duskfire'&&!ult&&!sig&&rival.ticks){
       rival.ticks++
       note('+1 burn')
     }
     if(primary&&action.haze)haze(i)
     if(primary&&(id==='ashdrift'&&!sig||id==='wraith'&&ult))haze(i)
     if(primary&&action.poison){rival.poisonBy=id;rival.poison=action.poison;rival.poisonTicks=3;note('Poison')}
     if(primary&&action.freeze){rival.freeze=true;note('Freeze')}
     if(primary&&action.interrupt){
       if(response?.actor===i){
         beat.interrupted='Stun'
         note('Stun')
       }else if(rival.focus){rival.focus--;note('−1 focus')}
     }
   }
   return hit
 }
 const bonus=id==='nightbolt'&&ult&&underHalf(foes[target])?16:0
 const first=strike(target,self.attack*action.power+bonus,'',true)
 const others=alive(foes).filter(i=>i!==target)
 if(magic){
   if(id==='brook'){
     for(const i of alive(friends)){
       if(friends[i].ticks){
         friends[i].burn=friends[i].ticks=0
         emit(side,i,'Cleanse')
       }
     }
     heal(injured(friends),14,book[id].passive)
     if(ult)for(const i of alive(friends))heal(i,12,action.name)
   }
   if(action.teamWard)shield('ward',action.teamWard,'Ward')
   if(action.teamVeil)shield('veil',action.teamVeil,'Veil')
   if(action.cleanse)for(const i of alive(friends))cleanse(i)
   if(id==='sunroot')for(const i of alive(friends))heal(i,8,book.sunroot.passive)
   if(id==='brine'&&first)heal(weakest(friends),8,book.brine.passive)
   if(action.mending)for(const i of alive(friends))heal(i,action.mending,action.name)
   if(action.evade){self.dodge=true;emit(side,actor,'Dodge')}
   if(id==='fern')shield('ward',ult?55:30,'Ward')
   if(id==='nightveil'&&!sig)shield('veil',ult?80:50,'Veil')
   // A visible mark reveals Wraith through ordinary mist. Moon Mirage
   // still hides Wraith, but the mark survives the dodge.
   if(id==='wraith'&&!sig&&!self.dodge&&(!self.mark||ult)){
     self.dodge=true
     emit(side,actor,'Dodge')
   }
   if(id==='umbra'&&!sig)heal(actor,Math.min(first,ult?18:10),'Drain')
   // Combine intrinsic and elemental splash into one impact. A single
   // dodge, ward or first-hit passive must protect against the full hit.
   const area=action.spread,group=recipients(foes,target,area)
   const linked=weakest(foes,target)
   for(const i of others){
     const applies=group.includes(i)
     if(applies&&area.status==='Haze')haze(i)
     const extra=beat.combo==='Flashover'?8:beat.combo==='Shock'&&i===linked?16:0
     const value=extra+(applies&&area.scale?area.scale*self.attack:0)
     if(area?.filter&&!accepts(foes[i],area.filter)){
       events.push({side:1-side,index:i,label:'Immune',blocked:area.status||'spread',delta:0})
     }
     if(value)strike(i,value,extra?beat.combo:area.mode==='weakest'?'Chain':'Splash')
   }
   if(beat.combo==='Avalanche'&&foes[target].hp){foes[target].freeze=true;emit(1-side,target,'Freeze')}
   if(beat.combo==='Sunshower')shield('ward',20,'Ward')
   if(beat.combo==='Blackout')haze(target)
   if(beat.combo==='Bloom')for(const i of alive(friends))heal(i,10,'Bloom')
   if(drain)heal(actor,drain,'Drain')
 }
 // Reflected hits resolve once, after the whole spell, without ricocheting.
 if(reflected)damage(side,actor,reflected,'Reflect',{source:reflectBy})
 upkeep(side)
 if(beat.interrupted){advance(foes);upkeep(1-side)}
 after.winner=result(after)
 return beat
}

export function preview(state,action){
 if(!legal(state,action))return null
 const response=intent(state)
 const player=cast(state,0,action,response)
 const beats=[player]
 if(!player.interrupted&&response&&allowed(player.after,response,1))beats.push(cast(player.after,1,response))
 const after=beats.at(-1).after
 after.turn++
 if(after.turn>=MAX_TURNS&&after.winner===null)after.winner=2
 return {state:after,after,beats}
}
