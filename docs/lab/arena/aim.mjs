import {preview,targetSide} from './rules.mjs'

// Hits and healing belong to the action. Timed damage and the second beat
// belong to the turn summary, even when an interruption skips the counter.
const afflictions=['Stun','Poison','Freeze','Haze','Shatter','Pierce','Kindle','Detonate','−1 focus']
const buffs=['Thorns','Ward','Veil','Cleanse','Dodge','+1 focus','Reflect']
export function project(state,beat){
 return state.teams.map((team,s)=>team.map((unit,n)=>{
   const events=beat.events.filter(e=>!e.upkeep&&e.side===s&&e.index===n)
   const struck=events.find(e=>e.delta<0&&e.factor!==undefined)
   const loss=-events.reduce((sum,e)=>sum+Math.min(0,e.delta),0)||0
   const gain=events.reduce((sum,e)=>sum+Math.max(0,e.delta),0)
   const rival=s!==beat.side
   const main=beat.targetSide===s&&beat.target===n
   const blocked=events.find(e=>e.blocked)?.blocked
   const dodged=events.some(e=>e.label==='Dodge')&&rival
   const effect=(rival?afflictions:buffs).find(label=>events.some(e=>e.label===label))
   const status=dodged?'Dodge':blocked?'No '+blocked:effect||''
   const role=blocked&&!loss&&!dodged?'blocked':rival?
     main?'primary':loss||status?'secondary':'none':
     main||gain||status?'support':'none'
   return {role,main,critical:!!struck?.critical,status,loss,gain,hp:unit.hp-loss+gain,factor:struck?.factor??null}
 }))
}

// Each option is an independent cast. Never add effects of exclusive casts.
export function alternatives(state,actor,move){
 const side=targetSide(state,actor,move)
 return state.teams[side].map((unit,target)=>{
   const plan=preview(state,{actor,move,target})
   if(!plan)return {plan:null,option:{role:unit.hp?'blocked':'none',main:false,status:'Immune',loss:0,gain:0,hp:unit.hp,factor:null}}
   const rows=project(state,plan.beats[0])
   return {plan,rows,option:{...rows[side][target],role:'option'}}
 })
}
