// The reserve keeps observations on the current island save. Learnt pages
// are derived from the original memories and verified steps, never from
// the device-wide model viewer or by accepting a list of unlocked dragons.
import {book,ids} from './species.mjs'
import {trails} from './trails.mjs'

export const visitor=id=>Object.hasOwn(trails,id)
export const discovered=(log,id)=>ids.includes(id)&&(visitor(id)
  ? log.traces?.[id]===trails[id].length : log.book[id]===2)
export const countPages=log=>ids.filter(id=>discovered(log,id)).length
export const available=(log,id)=>ids.includes(id)&&(!visitor(id)||book[id].parents.every(k=>discovered(log,k)))

// Stable depth-first order, even for earlier pages whose parents were
// catalogued later. A resident can always be met on the island directly.
export function route(log,goal){
 const order=[],seen=new Set()
 function step(id){
   if(!ids.includes(id)||seen.has(id)||discovered(log,id))return
   seen.add(id)
   if(visitor(id))book[id].parents.forEach(step)
   order.push(id)
 }
 step(goal)
 return order
}
export function lead(log){
 const id=route(log,log.seek)[0]
 if(!id)return null
 if(!visitor(id))return {id,host:id,step:0,steps:1}
 const step=log.traces[id]||0
 const [host,action,sky,clue]=trails[id][step]
 return {id,step,host,action,sky,clue,steps:trails[id].length}
}

export function readGuide(log,raw){
 log.traces={}
 if(raw?.traces&&typeof raw.traces==='object'){
   const checked=new Set()
   function restore(id){
     if(!visitor(id)||checked.has(id))return
     checked.add(id)
     const n=raw.traces[id]
     if(!Number.isInteger(n)||n<1||n>trails[id].length)return
     book[id].parents.forEach(restore)
     if(available(log,id))log.traces[id]=n
   }
   ids.forEach(restore)
 }
 log.seek=ids.includes(raw?.seek)&&!discovered(log,raw.seek)?raw.seek:null
 log.cover=discovered(log,raw?.cover)?raw.cover:null
 return log
}

// Evaluate against the previous state. One action can never clear a memory
// and the first step of the next trail, even across an automatic sky change.
export function observe(log,d){
 if(d?.event==='seek'&&(d.value===null||ids.includes(d.value)&&!discovered(log,d.value)))log.seek=d.value
 if(d?.event==='cover'&&(d.value===null||discovered(log,d.value)))log.cover=d.value
 if(!log.seek||!['play','fly'].includes(d?.event))return
 const l=lead(log)
 if(l?.action===d.event&&l.host===d.id&&l.sky===d.sky&&(log.sky==='auto'||d.sky===log.sky)){
   log.traces[l.id]=l.step+1
 }
}
