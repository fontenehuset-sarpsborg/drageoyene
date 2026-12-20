// The campaign host and the map run these same rules. The frame sends choices,
// never XP, unlocks, rosters or an asserted winner.
import {readNursery} from '../../docs/nursery.mjs'
import {start,preview} from './combat.mjs'
import {quests,solved} from './story.mjs'
import {encounter} from './encounters.mjs'
export const rosterOf=starfall=>[...new Set(readNursery(starfall?.nursery).roster.map(d=>d.species))]
const group=tag=>Object.keys(quests).filter(id=>id[0]===tag)
export const main=group('m'),side=group('s'),secrets=group('h'),all=[...main,...side,...secrets]
export const modes=['story','classic','master']
export const needs=Object.fromEntries(main.map((id,i)=>[id,i?[main[i-1]]:[]]))
side.forEach((id,i)=>needs[id]=['m'+[1,3,5,6,8,9,10,11,13,14][i]])
Object.assign(needs,{h1:['s1','s2'],h2:['s3','s4','s5'],h3:['s6','s7','s8'],h4:['s9','s10'],h5:['m15','h1','h2','h3','h4']})
export const done=(s,id)=>!!s.records[id]?.wins
export const available=(s,id)=>all.includes(id)&&needs[id].every(key=>done(s,key))
export const nextSite=s=>all.find(id=>!done(s,id)&&available(s,id))
export const level=(s,id)=>Math.min(10,1+Math.floor((s.xp[id]||0)/7))
export const countStars=bits=>(bits&1)+((bits>>1)&1)+((bits>>2)&1)
export const par=id=>encounter(id)?.boss?14:11
export const reward=(s,id)=>done(s,id)?1:id[0]==='s'?2:encounter(id)?.boss||id[0]==='h'?4:3
const validParty=(party,roster)=>Array.isArray(party)&&party.length===3&&new Set(party).size===3&&[...party].every(id=>roster.includes(id))
const nat=(n,max=99999)=>Number.isSafeInteger(n)&&n>0?Math.min(n,max):0

export function readAdventure(raw,roster){
 const party=validParty(raw?.party,roster)?[...raw.party]:roster.slice(0,3)
 const mode=modes.includes(raw?.mode)?raw.mode:'classic'
 const s={party,mode,records:{},xp:{}}
 for(const id of roster)s.xp[id]=nat(raw?.xp?.[id],63)
 for(const id of all){
   const r=raw?.records?.[id]
   if(!r||!available(s,id))continue
   const wins=nat(r.wins),failures=nat(r.failures,5),fight=!!encounter(id)
   if(!wins&&(!fight||!failures))continue
   const bits=wins?fight?([1,3,5,7].includes(r.bits)?r.bits:1):7:0
   s.records[id]={wins,bits,stars:countStars(bits),turns:wins&&fight?nat(r.turns,30):0,
     failures:fight?failures:0,master:!!(wins&&fight&&r.master===true)}
 }
 return s
}
export function buildFight(s,id){
 const spec=encounter(id,s.records[id]?.failures,s.mode)
 return spec&&start(s.party,spec.foes,{...spec,levels:Object.fromEntries(s.party.map(k=>[k,level(s,k)]))})
}
export function resolve(s,cmd){
 const id=cmd?.id
 if(!available(s,id))return null
 let battle=buildFight(s,id)
 if(!battle){
   if(!Array.isArray(cmd.answers)||cmd.answers.length>4096||!solved(id,cmd.answers))return null
   return {won:true,bits:7,turns:0}
 }
 if(!Array.isArray(cmd.moves)||cmd.moves.length>30)return null
 for(const choice of cmd.moves){
   const turn=preview(battle,choice)
   if(!turn)return null
   battle=turn.state
 }
 if(battle.winner===null)return null
 const turns=battle.turn,won=battle.winner===0
 const bits=won?1|(battle.teams[0].every(u=>u.hp>0)?2:0)|(turns<=par(id)?4:0):0
 return {won,bits,turns,draw:battle.winner===2}
}
export function apply(s,cmd,roster){
 if(cmd?.action==='party'&&validParty(cmd.party,roster))return {...s,party:[...cmd.party]}
 if(cmd?.action==='mode'&&modes.includes(cmd.mode))return {...s,mode:cmd.mode}
 if(cmd?.action!=='attempt')return s
 const result=resolve(s,cmd)
 if(!result)return s
 const id=cmd.id,prev=s.records[id]||{}
 const {won,turns}=result,bits=(prev.bits||0)|result.bits
 const r={wins:nat((prev.wins||0)+Number(won)),bits,stars:countStars(bits),
   turns:won?Math.min(prev.turns||30,turns):prev.turns||0,
   failures:won?0:Math.min(5,(prev.failures||0)+1),
   master:!!(prev.master||won&&turns&&s.mode==='master')}
 const xp={...s.xp}
 if(won)for(const dragon of s.party)xp[dragon]=Math.min(63,xp[dragon]+reward(s,id))
 return {...s,xp,records:{...s.records,[id]:r}}
}
