// The campaign host and the map run these same rules. The frame sends choices,
// never XP, unlocks, rosters or an asserted winner.
import {readNursery} from '../../docs/nursery.mjs'
import {start,preview} from './combat.mjs'
import {solved} from './story.mjs'
import {encounter} from './encounters.mjs'
export const rosterOf=starfall=>[...new Set(readNursery(starfall?.nursery).roster.map(d=>d.species))]

// Preserve 11.0 record IDs and the original Emerald Wilds exports. Save order
// is topological: every requirement is checked before reading its dependent.
const group=(prefix,n)=>Array.from({length:n},(_,i)=>prefix+(i+1))
export const main=group('m',15),side=group('s',10),secrets=group('h',5),all=[...main,...side,...secrets]
export const emberMain=group('e',15),emberSide=group('d',10),emberSecrets=group('v',5)
export const emberAll=[...emberMain,...emberSide,...emberSecrets]
const saveOrder=[...all,...emberAll]
const chapters=[
 all,
 [...emberMain.slice(0,5),...emberSide.slice(0,3),'v1'],
 [...emberMain.slice(5,10),...emberSide.slice(3,7),'v2','v3'],
 [...emberMain.slice(10),...emberSide.slice(7),'v4','v5']
]
const locations=new Map(chapters.flatMap((sites,i)=>sites.map(id=>[id,i])))
const crossings=[null,'m15','e5','e10']
export const chapterOf=id=>locations.get(id)??-1
export const isEmber=id=>chapterOf(id)>0
export const sitesFor=chapter=>Number.isInteger(chapter)&&chapters[chapter]||[]
export const done=(s,id)=>!!s.records[id]?.wins
export const canTravel=(s,chapter=0)=>chapter===0||
  (Number.isInteger(chapter)&&chapter>0&&chapter<chapters.length&&done(s,crossings[chapter]))
export const modes=['story','classic','master']
export const glassTypes=['sun','tide']
export const needs=Object.fromEntries([...main,...emberMain].map((id,i,route)=>[id,i?[route[i-1]]:[]]))
side.forEach((id,i)=>needs[id]=['m'+[1,3,5,6,8,9,10,11,13,14][i]])
emberSide.forEach((id,i)=>needs[id]=['e'+[1,3,4,6,7,8,9,11,12,14][i]])
Object.assign(needs,{
 h1:['s1','s2'],h2:['s3','s4','s5'],h3:['s6','s7','s8'],h4:['s9','s10'],h5:['m15','h1','h2','h3','h4'],
 v1:['e5','d1','d2','d3'],v2:['d4','d5'],v3:['d6','d7'],v4:['d8','d9'],v5:['e15','d10','v1','v2','v3','v4']
})
export const available=(s,id)=>locations.has(id)&&needs[id].every(key=>done(s,key))
export const nextSite=(s,chapter=0)=>sitesFor(chapter).find(id=>!done(s,id)&&available(s,id))
export const level=(s,id)=>Math.min(10,1+Math.floor((s.xp[id]||0)/7))
export const countStars=bits=>(bits&1)+((bits>>1)&1)+((bits>>2)&1)
export const par=id=>encounter(id)?.boss?14:11
export const reward=(s,id)=>done(s,id)?1:side.includes(id)||emberSide.includes(id)?2:
 encounter(id)?.boss||secrets.includes(id)||emberSecrets.includes(id)?4:3
const validParty=(party,roster)=>Array.isArray(party)&&party.length===3&&new Set(party).size===3&&[...party].every(id=>roster.includes(id))
const nat=(n,max=99999)=>Number.isSafeInteger(n)&&n>0?Math.min(n,max):0

// Permanent bit positions for cosmetic Glass Wings. Replaying the same fight
// can qualify another level-ten species, never earn the same mark twice.
const wingSites=['e2','e4','e5','e7','e9','e10','e11','e13','e14','e15','d4','d6','d9','v1','v5']
const wingBit=new Map(wingSites.map((id,i)=>[id,1<<i]))
export function glassWins(s,id){
 let count=0
 for(let bits=s.wings?.[id]||0;bits;bits&=bits-1)count++
 return count
}
export const hasWing=(s,id)=>glassWins(s,id)>=5

export function readAdventure(raw,roster){
 const party=validParty(raw?.party,roster)?[...raw.party]:roster.slice(0,3)
 const mode=modes.includes(raw?.mode)?raw.mode:'classic'
 const s={party,mode,chapter:0,glass:null,wings:{},records:{},xp:{}}
 for(const id of roster)s.xp[id]=nat(raw?.xp?.[id],63)
 let eligible=0
 for(const id of saveOrder){
   const r=raw?.records?.[id]
   if(!r||!available(s,id))continue
   const wins=nat(r.wins),failures=nat(r.failures,5),fight=!!encounter(id)
   if(!wins&&(!fight||!failures))continue
   const bits=wins?fight?([1,3,5,7].includes(r.bits)?r.bits:1):7:0
   s.records[id]={wins,bits,stars:countStars(bits),turns:wins&&fight?nat(r.turns,30):0,
     failures:fight?failures:0,master:!!(wins&&fight&&r.master===true)}
   if(wins&&fight&&wingBit.has(id))eligible|=wingBit.get(id)
 }
 for(const id of roster){
   const bits=raw?.wings?.[id]
   if(level(s,id)===10&&Number.isInteger(bits)&&bits>0&&bits<2**wingSites.length&&(bits&eligible)){
     s.wings[id]=bits&eligible
   }
 }
 if(Number.isInteger(raw?.chapter)&&canTravel(s,raw.chapter))s.chapter=raw.chapter
 if(done(s,'e1')&&glassTypes.includes(raw?.glass))s.glass=raw.glass
 return s
}
export function buildFight(s,id){
 const spec=encounter(id,s.records[id]?.failures,s.mode)
 const fight=spec&&start(s.party,spec.foes,{...spec,levels:Object.fromEntries(s.party.map(k=>[k,level(s,k)]))})
 if(fight&&isEmber(id)&&done(s,'e1')){
   if(s.glass==='sun')fight.teams[0][0].focus=2
   if(s.glass==='tide')for(const member of fight.teams[0])member.ward=20
 }
 return fight
}
export function resolve(s,cmd){
 const id=cmd?.id
 if(!available(s,id)||chapterOf(id)!==(s.chapter??0))return null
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
 if(cmd?.action==='travel'&&Number.isInteger(cmd.chapter)&&canTravel(s,cmd.chapter))return {...s,chapter:cmd.chapter}
 if(cmd?.action==='glass'&&s.chapter>0&&done(s,'e1')&&(cmd.glass===null||glassTypes.includes(cmd.glass)))return {...s,glass:cmd.glass}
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
 const xp={...s.xp},wings={...s.wings}
 if(won)for(const dragon of s.party){
   if(wingBit.has(id)&&level(s,dragon)===10)wings[dragon]=(wings[dragon]||0)|wingBit.get(id)
   xp[dragon]=Math.min(63,xp[dragon]+reward(s,id))
 }
 return {...s,xp,wings,records:{...s.records,[id]:r}}
}
