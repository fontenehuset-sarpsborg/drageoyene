// One card per design. A shared family is a design hypothesis, never a delivered file.
import {ids,name} from '../production/element-balance.mjs'
import {families,forStage} from './milestones.mjs'
import {sheetDecision} from './concept-sheet.mjs'
import {validId} from '../workspace.mjs'

export const groups=[
  ['Glød','fire','lava','smoke'],['Hav','water','ice','steam'],['Vekst','nature','earth','poison'],
  ['Himmel','electric','light','wind'],['Mineral','rock','metal','sand'],['Skygge','dark','psychic','chaos']
]
export const cards=['base',...ids,'boss']
export const label=id=>id==='base'?'Base':id==='boss'?'Boss':name(id)
export const goals={concept:'Konseptark',body:'3D-modell',rig:'Rigg og mimikk',motion:'Animasjoner',surface:'Tekstur',effect:'Effekter',test:'Kontroll på mobil',trinkets:'Trinkets og smykker',clothing:'Enkel bekledning'}
export const choices={open:'Mangler',doing:'Pågår',done:'Levert'}
export const finishes={open:'Uavklart',shared:'Felles tekstur',individual:'Egen tekstur',custom:'Annen løsning'}
const share=id=>groups.find(g=>g.slice(1).includes(id))?.[0]
export const keyOf=(arch,model='all',age='all',step='')=>['plan',arch,model,age,step].filter(Boolean).join('-')
export const proposalKind='studio-concept-v1'
export const markKind='studio-progress-v1'
export const scope=(p,m)=>!m?'Arkitektur':m.id==='base'?'Grunnmodell':m.id==='boss'?'Boss · Adult':p.id==='mech'?'Unik voksenmodell':m.group
export function planIndex(ws){
  const marks=new Map(),proposals=new Map(),notes=new Map()
  const add=(map,k,v)=>{if(!map.has(k))map.set(k,[]);map.get(k).push(v)}
  if(ws){
    for(const row of ws.all('config')){
      if(row.kind===markKind)marks.set(row.id,row)
      if(row.kind!==proposalKind||!validId(row.id)||typeof row.title!=='string'||!row.title.trim()||typeof row.text!=='string')continue
      const family=families.find(p=>p.id===row.arch)
      if(!family||!(row.model==='all'||cards.includes(row.model))||row.target!==keyOf(row.arch,row.model))continue
      const stages=row.model==='boss'?['adult']:family.stages
      if(!stages.includes(row.age)&&!(stages.length>1&&row.age==='all'))continue
      add(proposals,row.target,row)
    }
    for(const row of ws.all('thought',r=>r.kind==='studio-comment-v1'))add(notes,row.target,row)
  }
  return {marks,proposals,notes}
}
export async function reviewedIndex(ws){
  const index=planIndex(ws)
  index.decisions=new Map()
  await Promise.all([...index.proposals.values()].flat().filter(r=>r.sheetVersion).map(async r=>{
    const decision=await sheetDecision(ws,r)
    if(decision)index.decisions.set(r.id,decision)
  }))
  return index
}
export function answered(index,r){
  if(r.sheetVersion)return ['approved','deferred','rejected'].includes(index.decisions?.get(r.id)?.status)
  return index.notes.get(r.target)?.some(n=>n.proposal===r.id&&n.proposalUpdated===r.updated&&n.sourceHash===(r.file?.hash||''))||false
}
export async function waitingProposals(ws){
  const index=await reviewedIndex(ws)
  return [...index.proposals.values()].flat().filter(r=>!answered(index,r)).sort((a,b)=>b.added.localeCompare(a.added))
}
export function nextStep(plan){
  const pending=plan.tasks.filter(t=>!t.done)
  const model=pending[0]?.model
  const own=pending.filter(t=>t.model===model)
  return own.find(t=>t.age==='all')||['adult','young','baby'].map(age=>own.find(t=>t.age===age)).find(Boolean)
}
export function ratio(tasks){
  const total=tasks.length,done=tasks.filter(t=>t.done).length
  // Partial work never rounds up to a finished plan.
  const percent=total&&done===total?100:total?Math.min(99.9,Math.round(done*1000/total)/10):0
  return {total,done,percent}
}
export function makePlan(p,catalogue,index=planIndex()){
  function task(model,age,step,proof='',hash=''){
    const id=keyOf(p.id,model,age,step),r=index.marks.get(id)
    // A note or a review decision cannot complete a step. Never carry checks between base files.
    const mark=r?.kind===markKind&&r.sourceHash===hash?r:null
    const finish=Object.hasOwn(finishes,mark?.finish)?mark.finish:'open'
    let state=Object.hasOwn(choices,mark?.state)?mark.state:'open'
    if(step==='surface'&&finish==='open'&&state==='done')state='open'
    const done=!!proof||state==='done'
    return {id,age,model,step,hash,label:goals[step],proof,mark,state:done?'done':state,finish,done}
  }
  const models=cards.map(id=>{
    const target=keyOf(p.id,id),stages=id==='boss'?['adult']:[...p.stages]
    const proposals=index.proposals.get(target)||[]
    const tasks=[task(id,'all','concept',id==='base'&&stages.every(a=>p.views?.[a])?'Stilark':'')]
    const byAge=stages.map(age=>{
      const ref=id==='base'&&forStage(p.id,age,catalogue)
      const file=ref&&['registry','trial'].includes(ref.kind)?ref:null
      const hash=file?.file?.sha256||''
      const items=['body','rig','motion','surface','effect','test'].map(step=>{
        const proof=step==='body'&&file?file.label||'Modellfil':step==='motion'&&file?.clips>=11?file.clips+' klipp':''
        return task(id,age,step,proof,hash)
      })
      tasks.push(...items)
      return {age,file,items,...ratio(items)}
    })
    return {id,target,stages,byAge,proposals,label:label(id),group:p.id==='mech'?null:share(id),tasks,...ratio(tasks)}
  })
  const gear=['trinkets','clothing'].map(s=>task('all','all',s))
  const tasks=[...models.flatMap(m=>m.tasks),...gear]
  const breakdown=Object.entries(goals).map(([step,label])=>({step,label,...ratio(tasks.filter(t=>t.step===step))}))
  const target=keyOf(p.id)
  return {p,target,models,gear,breakdown,tasks,proposals:index.proposals.get(target)||[],...ratio(tasks)}
}
