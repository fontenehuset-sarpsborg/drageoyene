// What the lab hands to the arena app instead of its own rules, storage and
// timing. The parent page owns the configuration; opened alone, the shipped
// values apply. Nothing here can reach a player's save.
import {createEngine,wording} from '../../../docs/development-center/combat/engine.mjs'
import {readDesign} from '../../../docs/development-center/combat/config.mjs'

let given:any={}
try{if(parent!==self&&parent.location.origin===location.origin)given=(parent as any).dragonLabFight||{}}catch{/* opened alone */}
export const design=readDesign(given.design) as any
const E:any=createEngine(given.config)
const post=(type:string,data={})=>{if(parent!==self)parent.postMessage({type:'dragon-lab-'+type,...data},location.origin)}

export const {profile,preview,legal,allMoves,moves,ids,targetSide,intent,resolve,alternatives,project,strong,resisted,beats,affinity,accepts,recipients,assistPoints,criticalMultiplier,book,library,signatures}=E
export const crit=Math.round((criticalMultiplier-1)*100)
export const say=(text:string)=>wording(text,E.config.rules)
export const gains=[E.config.rules.strikeFocus,E.config.rules.markFocus]
export const free=(i:number)=>i<2?'+'+gains[i]:'0'
export const markShare=Math.round((E.config.rules.mark-1)*100)+'%'
export const statuses=(u:any)=>E.statuses(u).map((s:any)=>({...s,desc:say(s.desc)}))
export const combos=E.combos.map((c:any)=>({...c,desc:say(c.desc)}))
export const arenas=E.arenas
export const start=(team:string[]=E.team)=>E.start(team,0,E.foes)
export function honors(team:string[],history:any[]){
  const rows=E.honors(team,history).filter((r:any)=>E.seats[0][team.indexOf(r.id)])
  const last=history.at(-1)?.beats.at(-1)?.after
  if(last)post('result',{winner:last.winner,turns:history.length,rows,left:last.teams[0].reduce((n:number,u:any)=>n+u.hp,0)})
  return rows
}
// The arena's preferences live and die with this frame.
const memory=new Map<string,string>([['windfarers-arena-v1',JSON.stringify({squad:E.team,arena:Number(design.backdrop),speed:1,mute:true,low:design.motion==='low',sprites:design.art==='25d'})]])
export const labStorage={getItem:(k:string)=>memory.get(k)??null,setItem:(k:string,v:string)=>{memory.set(k,String(v))},removeItem:(k:string)=>{memory.delete(k)}}

Object.assign(document.body.dataset,{labLayout:design.layout,labSkin:design.skin,labPlates:design.plates,labSpells:design.spells,labShort:String(E.seats[0].filter(Boolean).length<3)})
new MutationObserver((_,o)=>{if(document.body.dataset.ready){o.disconnect();post('ready')}}).observe(document.body,{attributes:true,attributeFilter:['data-ready']})
