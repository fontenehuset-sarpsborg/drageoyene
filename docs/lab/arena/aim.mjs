import {preview} from './rules.mjs'

// Summarise the very same beat played by the stage. Burn ticks are the
// team's upkeep, and the opponent's reply is a second, separate beat.
export function project(state,beat){
 return state.teams.map((team,s)=>team.map((unit,n)=>{
   const events=beat.events.filter(e=>e.side===s&&e.index===n)
   const struck=events.find(e=>e.delta<0&&e.factor!==undefined)
   const loss=struck?-struck.delta:0
   const gain=events.reduce((sum,e)=>sum+Math.max(0,e.delta),0)
   const rival=s!==beat.side
   const primary=rival&&beat.target===n
   const blocked=events.find(e=>e.blocked)?.blocked
   const dodged=events.some(e=>e.label==='Dodge')&&rival
   const effect=events.find(e=>!e.delta&&(
     rival?e.label==='Haze':e.label==='Ward'||e.label==='Veil'||e.label==='Cleanse'||e.label==='Dodge'
   ))?.label
   const status=dodged?'Dodge':blocked?'No '+blocked:effect||''
   const role=blocked&&!loss&&!dodged?'blocked':primary?'primary':rival?
     (loss||status?'secondary':'none'):(gain||status?'support':'none')
   return {role,status,loss,gain,hp:unit.hp-loss+gain,factor:struck?.factor??null}
 }))
}

// Every row is its own possible primary hit. Do not merge secondary effects
// across mutually exclusive casts. Keep the complete plan for retargeting.
export function alternatives(state,actor,move){
 return state.teams[1].map((unit,target)=>{
   const plan=preview(state,{actor,move,target})
   if(!plan)return {plan:null,option:{role:unit.hp?'blocked':'none',status:'Immune',loss:0,gain:0,hp:unit.hp,factor:null}}
   const rows=project(state,plan.beats[0])
   return {plan,rows,option:{...rows[1][target],role:'option'}}
 })
}
