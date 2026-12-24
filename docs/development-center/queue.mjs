// A rehearsal of the future production queue. Pure state, no network, no
// timers and no worker: a job only moves when somebody presses a button.
const samples=[
  ['Grå silhuett, Wyvern-prøve','Blender-skript'],
  ['Portretter i 64 og 144 piksler','Bildeserie'],
  ['Kontroll av eksportert GLB','Modellsjekk']
]
const names={queued:'Venter',running:'Kjører',paused:'Pauset',done:'Ferdig',cancelled:'Avbrutt'}
const moves={
  pause:{from:['queued','running'],to:'paused'},
  resume:{from:['paused'],to:'queued'},
  cancel:{from:['queued','running','paused'],to:'cancelled'},
  retry:{from:['cancelled'],to:'queued'}
}
const job=(id,[title,type])=>({id,title,type,state:'queued',progress:0})
export const stateName=s=>names[s]
export const fresh=()=>({next:samples.length+1,jobs:samples.map((s,i)=>job(i+1,s)),log:[]})
export const allowed=j=>Object.keys(moves).filter(a=>moves[a].from.includes(j.state))
const note=(q,text)=>({...q,log:[text,...q.log].slice(0,12)})

export function act(q,id,action){
  const j=q.jobs.find(x=>x.id===id),move=moves[action]
  if(!j||!move?.from.includes(j.state))return q
  const changed={...j,state:move.to,progress:action==='retry'?0:j.progress}
  return note({...q,jobs:q.jobs.map(x=>x===j?changed:x)},j.title+': '+names[move.to].toLowerCase())
}
export function add(q){
  if(q.jobs.length>=12)return q
  const j=job(q.next,samples[(q.next-1)%samples.length])
  return note({...q,next:q.next+1,jobs:[...q.jobs,j]},j.title+': lagt til')
}
// One job runs at a time, like the single workstation in the proposal.
export function step(q){
  const j=q.jobs.find(x=>x.state==='running')||q.jobs.find(x=>x.state==='queued')
  if(!j)return q
  const progress=Math.min(100,j.progress+25),state=progress===100?'done':'running'
  return note({...q,jobs:q.jobs.map(x=>x===j?{...j,progress,state}:x)},j.title+': '+(state==='done'?'ferdig':progress+' %'))
}
export function restore(text){
  try{
    const q=JSON.parse(text)
    const ok=Number.isSafeInteger(q.next)&&Array.isArray(q.log)&&q.log.every(l=>typeof l==='string')&&Array.isArray(q.jobs)&&q.jobs.length<=12&&
      q.jobs.every(j=>Number.isSafeInteger(j.id)&&j.id<q.next&&typeof j.title==='string'&&typeof j.type==='string'&&Object.hasOwn(names,j.state)&&j.progress>=0&&j.progress<=100)
    return ok?q:fresh()
  }catch{return fresh()}
}
