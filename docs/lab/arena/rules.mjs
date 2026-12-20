// Combat Lab 7.0. A single deterministic resolver feeds both previews and
// animation beats. No random state, campaign state, or clock is consulted.
import {book} from '../bloodline/book.mjs'
import {accepts,affinity,recipients} from './matchups.mjs'
import {signatures} from './signatures.mjs'

export const ids=Object.freeze(['ember','brook','fern','voltclaw','ashdrift','cinderwing','duskfire','nightveil','wraith','nightbolt','umbra'])
export const criticalMultiplier=1.25
export const moves=Object.freeze(['attack','mark','skill','ultimate'])
export const allMoves=Object.freeze([...moves.slice(0,3),'signature','ultimate'])
export const arenas=[
 {name:'Sunlit Grove',foes:['fern','ashdrift','cinderwing'],hint:'Mark with Water, then cast Electric for a chain hit.'},
 {name:'Phantom Falls',foes:['duskfire','nightveil','wraith'],hint:'Break mist with a free Strike. Use spells after the dodge.'},
 {name:'Eclipse Peak',foes:['umbra','wraith','nightbolt'],hint:'Watch the next attacker. Knock them out to cancel their turn.'}
]
export const combos=[
 {name:'Steam Burst',elements:['Fire','Water'],desc:'Deal 50% extra damage.'},
 {name:'Flashover',elements:['Fire','Smoke'],desc:'Deal 20% more damage. Add 8 base damage to each other foe.'},
 {name:'Shock',elements:['Water','Electric'],desc:'Deal 20% more damage. Chain 16 base damage to one other foe.'},
 {name:'Blackout',elements:['Smoke','Dark'],desc:'Deal 20% more damage. Haze halves their next hit.'},
 {name:'Bloom',elements:['Water','Nature'],desc:'Deal 20% more damage. Heal each ally by 10.'}
]
const pairKey=(a,b)=>[a,b].sort().join('/')
const reactions=new Map(combos.map(c=>[pairKey(...c.elements),c.name]))

// Skill element, power multiplier, description. Ultimate name, element,
// multiplier, description. Secondary hits are listed as a fraction of attack.
const kits={
 ember:['Fire',1.18,'Burn for 6 HP twice.','Phoenix Flare','Fire',1.93,'Burn for 10 HP twice.'],
 brook:['Water',1.16,'Wash burns off all allies.','Spring Surge','Water',1.60,'Heal each ally by 12. Clear all burns.'],
 fern:['Nature',1.23,'Cut the next hit on each ally by 30%.','Wild Rampart','Nature',1.86,'Cut the next hit on each ally by 55%.'],
 voltclaw:['Electric',1.12,'Chain 50% attack to one other foe.','Sky Breaker','Electric',1.58,'Chain 60% attack to both other foes.'],
 ashdrift:['Smoke',1.13,'Haze halves the target’s next hit.','Smoke Screen','Smoke',1.68,'Haze the target and all other rivals without Smoke.'],
 cinderwing:['Smoke',1.08,'Hit one other foe for 40% attack.','Cinderstorm','Fire',1.50,'Hit both others for 50% attack.'],
 duskfire:['Fire',1.36,'Extend an existing burn by one tick.','Obsidian Pyre','Dark',2.01,'Black fire burns for 7 HP twice.'],
 nightveil:['Dark',1.18,'Cut the next spell on each ally by 50%.','Phantom Tide','Dark',1.78,'Cut the next spell on each ally by 80%.'],
 wraith:['Smoke',1.00,'Dodge the next hit if Wraith is unmarked.','Moon Mirage','Dark',1.65,'Dodge even while marked. Haze the target.'],
 nightbolt:['Dark',1.31,'Knock out a foe to refund 1 focus.','Thunder Hunt','Electric',1.97,'Deal 16 extra to a foe below half HP.'],
 umbra:['Dark',1.19,'Drain up to 10 HP from the target.','Total Eclipse','Dark',1.55,'Drain up to 18 HP. Both others take 45% attack.']
}

// Each move can have an independent primary filter, a splash or a secondary
// status. Additional hits reuse the direct damage resolver on each recipient.
const spread={
 voltclaw:{skill:{mode:'weakest',scale:.50},ultimate:{mode:'all',scale:.60}},
 cinderwing:{skill:{mode:'weakest',scale:.40},ultimate:{mode:'all',scale:.50}},
 umbra:{ultimate:{mode:'all',scale:.45}},
 ashdrift:{ultimate:{mode:'all',status:'Haze',filter:{except:['Smoke']}}}
}
// Equal training in this lab. Compress book power to a common budget before
// restoring the full fixed trait. The book's HP/attack split preserves the role.
const profiles=Object.fromEntries(ids.map(id=>{
 const d=book[id],ratio=108/d.power
 const health=d.traitStat==='HP'?d.traitBonus:0,force=d.traitStat==='Attack'?d.traitBonus:0
 const hp=67+Math.round(.57*(d.hp-health)*ratio)+health
 const attack=16+Math.round(.50*(d.attack-force)*ratio)+force
 const [element,power,desc,name,ultElement,ultPower,ultDesc]=kits[id]
 const unitMoves={
   attack:{name:'Strike',desc:'Gain 1 focus. Physical hit.',cost:0,element:d.elements[0],power:1,physical:true},
   mark:{name:'Mark',desc:'Gain 2 focus. Mark for the next spell to hit 20% harder or trigger a combo.',cost:0,element:d.elements[0],power:.65},
   skill:{name:id==='umbra'?'Dark Siphon':d.skill,element,power,desc,cost:1,spread:spread[id]?.skill},
   signature:signatures[id],
   ultimate:{name,desc:ultDesc,cost:3,element:ultElement,power:ultPower,spread:spread[id]?.ultimate}
 }
 Object.values(unitMoves).forEach(Object.freeze)
 return [id,Object.freeze({hp,attack,moves:Object.freeze(unitMoves)})]
}))
export function profile(id){
 if(!ids.includes(id))throw new RangeError('Unknown arena species')
 return profiles[id]
}

function unit(id){
 const {hp,attack}=profile(id)
 return {id,hp,max:hp,attack,focus:1,mark:null,markBy:null,burn:0,ticks:0,haze:false,ward:0,veil:0,dodge:false,
   struck:false,hit:false,faded:false,cooldown:0,freeze:false,poison:0,poisonTicks:0,thorns:0}
}
export function start(team=['ember','brook','voltclaw'],arena=0,foes=arenas[arena]?.foes){
 if(!Number.isInteger(arena)||!arenas[arena])throw new RangeError('Unknown arena')
 if(!Array.isArray(team)||team.length!==3||new Set(team).size!==3||![...team].every(id=>ids.includes(id)))
   throw new RangeError('Pick three different arena species')
 if(!Array.isArray(foes)||foes.length!==3||new Set(foes).size!==3||![...foes].every(id=>ids.includes(id)))
   throw new RangeError('Pick three different rivals')
 return {teams:[team.map(unit),foes.map(unit)],arena,turn:0,winner:null}
}

export function statuses(u){
 if(!u.hp)return []
 const list=[],push=(name,desc)=>list.push({name,desc})
 if(u.mark)push(u.mark+' mark','The next spell gains 20% damage or triggers a combo.')
 if(u.freeze)push('Freeze','The next direct hit breaks the ice for 40% more damage.')
 if(u.poisonTicks)push('Poison','Lose '+u.poison+' HP after each action by your team. '+u.poisonTicks+' left.')
 if(u.thorns)push('Thorns','Return '+u.thorns+' damage on the next direct hit.')
 if(u.ticks)push('Burn','Lose '+u.burn+' HP after each action by your team. '+u.ticks+' left.')
 if(u.dodge)push('Dodge','Avoid the next direct hit and its effects.')
 if(u.haze)push('Haze','Next attack deals half damage.')
 if(u.ward)push('Ward','Block '+u.ward+'% of the next hit.')
 if(u.veil)push('Veil','Block '+u.veil+'% of the next spell.')
 return list
}

const copy=s=>({...s,teams:s.teams.map(team=>team.map(u=>({...u})))})
export function targetSide(s,actor,move,side=0){
 return profiles[s.teams[side][actor].id].moves[move].ally?side:1-side
}
function allowed(s,a,side){
 const user=s?.teams?.[side]?.[a?.actor]
 if(s?.winner!==null||!Number.isInteger(a?.actor)||!Number.isInteger(a.target)||!allMoves.includes(a.move)||!user?.hp)return false
 const action=profiles[user.id].moves[a.move]
 const dest=targetSide(s,a.actor,a.move,side)
 return (a.targetSide===undefined||a.targetSide===dest)&&accepts(s.teams[dest][a.target],action.filter)&&
   user.focus>=action.cost&&(!action.cooldown||!user.cooldown)
}
export function legal(s,a){return !!allowed(s,a,0)}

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


// An intent is locked before the player's move. Killing the announced caster
// interrupts its response. No surprise replacement or target switch.
export function intent(s){
 const plan=baseIntent(s)
 if(!plan)return null
 const u=s.teams[1][plan.actor]
 // The advanced rivals announce their signature before the player chooses.
 // Leave the practice formation predictable for the first combos.
 const mist=u.id==='wraith'&&plan.move==='skill'&&!u.mark&&!u.dodge
 if(s.arena>0&&s.turn%5===2&&!mist&&!u.cooldown&&u.focus&&plan.move!=='ultimate'&&!signatures[u.id].ally)
   return {...plan,move:'signature'}
 return plan
}
function baseIntent(s){
 if(!s||s.winner!==null)return null
 const [players,enemies]=s.teams,t=s.turn
 const foes=alive(enemies),targets=alive(players)
 if(!foes.length||!targets.length)return null
 if(s.arena===0){
   const actor=foes[t%foes.length],target=targets[(t+1)%targets.length],u=enemies[actor]
   const move=u.focus>=3?'ultimate':u.focus&&t%2?'skill':'attack'
   return {actor,target,move}
 }
 if(s.arena===1){
   // Three two-turn waves. Lead the second wave with a physical hit so
   // that even the most defensive lineup gets a window between wards.
   const actor=foes[Math.floor(t/2)%foes.length]
   const target=targets[Math.floor(t/2)%targets.length],u=enemies[actor]
   return {actor,target,move:t%6===2?'attack':u.focus>=3?'ultimate':u.focus&&players[target].mark?'skill':'mark'}
 }
 // The final formation punishes a vulnerable unit, sets up a mark and cashes
 // it in. A fresh unit can finish the setup if the first dragon is KO'd.
 const target=targets.sort((a,b)=>Number(!!players[b].mark)-Number(!!players[a].mark)||
   players[a].hp-players[b].hp)[0]
 const high=foes.find(i=>enemies[i].focus===3)
 if(high!==undefined)return {actor:high,target,move:'ultimate'}
 const hunter=foes.find(i=>enemies[i].id==='nightbolt')
 if(hunter!==undefined&&players[target].hp<=enemies[hunter].attack*1.24)
   return {actor:hunter,target,move:'attack'}
 if(enemies[foes[0]].id==='wraith'&&enemies[foes[0]].focus)
   return {actor:foes[0],target,move:'skill'}
 const actor=foes.find(i=>enemies[i].focus&&players[target].mark)
 if(actor!==undefined)return {actor,target,move:'skill'}
 return {actor:foes[t%foes.length],target,move:'mark'}
}

export function resolve(s,side,choice){
 if(!allowed(s,choice,side))return null
 return cast(s,side,choice,side===0?intent(s):null)
}
function cast(s,side,{actor,target,move},response=null){
 const after=copy(s)
 const friends=after.teams[side],foes=after.teams[1-side]
 const self=friends[actor],id=self.id,action=profiles[id].moves[move]
 const magic=spell(move),ult=move==='ultimate'
 const sig=move==='signature'
 const events=[],beat={side,actor,target,move,element:action.element,targetSide:action.ally?side:1-side,after,events}
 const emit=(side,index,label,delta=0)=>events.push({side,index,delta,label})
 const passive=()=>emit(side,actor,book[id].passive)
 const heal=(i,hp,label)=>{
   const u=friends[i]
   if(!u?.hp)return 0
   const value=Math.min(hp,injuries(u))
   if(!value)return 0
   u.hp+=value
   emit(side,i,label,value)
   return value
 }
 const damage=(side,i,value,label,factor)=>{
   const u=after.teams[side][i]
   if(!u.hp)return 0
   const hit=Math.min(u.hp,Math.max(1,Math.round(value)))
   u.hp-=hit
   emit(side,i,label,-hit)
   if(factor!==undefined)events[events.length-1].factor=factor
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
 const advance=team=>{
   for(const u of team)if(u.cooldown)u.cooldown--
 }
 const upkeep=s=>{
   for(const i of alive(after.teams[s])){
     const u=after.teams[s][i]
     for(const [count,power,label] of [['ticks','burn','Burn'],['poisonTicks','poison','Poison']]){
       if(!u.hp||!u[count])continue
       damage(s,i,u[power],label)
       events.at(-1).upkeep=true
       events.at(-1).source=u[power+'By']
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
       const friend=friends[i]
       if(friend.ticks||friend.poisonTicks||friend.freeze||friend.haze){
         friend.ticks=friend.burn=friend.poison=friend.poisonTicks=0
         friend.haze=friend.freeze=false
         emit(side,i,'Cleanse')
       }
       heal(i,i===target?action.heal:action.splashHeal,action.name)
     }
     if(ally.veil<action.veil)ally.veilBy=id
     ally.veil=Math.max(ally.veil,action.veil)
     emit(side,target,'Veil')
     heal(injured(friends),14,book[id].passive)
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
   const burning=rival.ticks>0
   let value=base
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
   if(id==='ember'&&self.hp*2<=self.max){value*=1.22;passive()}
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
   let defense=1
   if(rival.id==='fern'){defense*=.82;note(book.fern.passive)}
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
   const factor=affinity(action,rival)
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
   const hit=damage(1-side,i,value*defense*factor,label,factor)
   if(primary&&beat.critical)events.at(-1).critical=true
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
   if(beat.combo==='Blackout')haze(target)
   if(beat.combo==='Bloom')for(const i of alive(friends))heal(i,10,'Bloom')
   if(drain)heal(actor,drain,'Drain')
 }
 // Reflected hits resolve once, after the whole spell, without ricocheting.
 if(reflected&&damage(side,actor,reflected,'Reflect'))events.at(-1).source=reflectBy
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
 if(!player.interrupted&&allowed(player.after,response,1))beats.push(cast(player.after,1,response))
 const after=beats.at(-1).after
 after.turn++
 if(after.turn>=MAX_TURNS&&after.winner===null)after.winner=2
 return {after,beats}
}
