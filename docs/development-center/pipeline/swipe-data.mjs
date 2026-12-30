// An informal preference is separate from production approvals and review tasks.
import {digest,validId,validHash,thumbOk} from '../workspace.mjs'
import {families,title,ages} from './milestones.mjs'
import {cards,keyOf,label,planIndex} from './work-plan.mjs'
import {modelPreview,panelPreview} from './plan-gallery.mjs'

export const reasons={style:'Stil',boring:'Kjedelig',busy:'For mye',realistic:'For realistisk'}
export const votes={change:'Tegn om',later:'Senere',like:'Liker'}
export const sets={studio:'Studio',style:'Stilprøver',test:'Tidligere utkast'}
const kind='studio-swipe-v1'
const ageKind='studio-age-swipe-v1'
const fingerprint=({r,hash})=>[r.id,r.updated,hash].join('/')
const keyOfAge=(key,age)=>age?key+'/'+age:key
// Adult-only cards have exactly one choice in both modes. Existing whole-card
// answers keep their original IDs and are never copied to individual ages.
export function deck(ws,perAge=false){
  const index=planIndex(ws),all=[],samples=new Map()
  for(const r of ws.all('config',x=>x.kind==='studio-swatch-v1')){
    if(!['style','test'].includes(r.group)||!validHash(r.sourceHash)||!thumbOk(r.thumb)||!validId(r.id))continue
    const target=keyOf(r.arch,r.model)
    if(!samples.has(target))samples.set(target,[])
    samples.get(target).push(r)
  }
  for(const p of families)for(const model of cards){
    const stages=model==='boss'?['adult']:p.stages
    const target=keyOf(p.id,model)
    const add=(view,hash,group)=>{
      if(!view?.complete)return
      const item={...view,hash,group,target,heading:title(p)+' · '+label(model)}
      const key=fingerprint(item)
      if(perAge&&view.r.age==='all'){
        for(const age of Object.keys(ages))all.push({...item,age,key:keyOfAge(key,age)})
      }else all.push({...item,key})
    }
    for(const r of index.proposals.get(target)||[]){
      add(modelPreview(ws,{proposals:[r],stages}),r.file?.hash,'studio')
    }
    for(const r of samples.get(target)||[]){
      if(r.arch!==p.id||r.model!==model||r.age!==(stages.length>1?'all':'adult'))continue
      add(panelPreview(r,r.thumb,r.panels,stages),r.sourceHash,r.group)
    }
  }
  const order=Object.keys(sets)
  return all.sort((a,b)=>order.indexOf(a.group)-order.indexOf(b.group))
}
export function matches(row,r,hash=r.file?.hash){
  const valid=row?.kind===kind||row?.kind===ageKind&&r.age==='all'&&Object.hasOwn(ages,row.age)
  return valid&&row.proposal===r.id&&row.proposalUpdated===r.updated&&row.sourceHash===hash
}
export const scopeLabel=(r,age)=>r.age==='adult'?'Adult':ages[age]||'Hele kortet'
export function preferences(ws,items){
  const result=new Map(),lookup=new Map(items.map(x=>[keyOfAge(x.r.id,x.age),x]))
  for(const row of ws.all('config',x=>x.kind===kind||x.kind===ageKind)){
    const item=lookup.get(keyOfAge(row.proposal,row.kind===ageKind?row.age:null))
    if(item&&matches(row,item.r,item.hash)&&(row.vote==='open'||Object.hasOwn(votes,row.vote)))result.set(item.key,row)
  }
  return result
}
export const why=row=>row?.vote==='change'?Object.keys(reasons).filter(k=>Array.isArray(row.reasons)&&row.reasons.includes(k)):[]
export const summary=row=>[votes[row.vote],...why(row).map(k=>reasons[k]),row.note].filter(Boolean).join(' · ')
export async function recordVote(ws,item,expected,vote,picks=[],note=''){
  const {r,hash,key,target,heading,age}=item
  if(key!==keyOfAge(fingerprint(item),age)||age!==undefined&&(r.age!=='all'||!Object.hasOwn(ages,age)||!item.panels[age]))throw Error('Ugyldig alder.')
  if(!Object.hasOwn(votes,vote)&&vote!=='open')throw Error('Ukjent valg.')
  const id='swipe-'+(await digest(new TextEncoder().encode(key))).slice(0,48)
  const source=ws.get(r.id),existing=ws.get(id)
  if(!source||source.kind!==r.kind||source.updated!==r.updated||source.arch!==r.arch||source.model!==r.model||
    (source.file?.hash||source.sourceHash)!==hash||
    existing?.updated!==expected?.updated||existing?.id!==expected?.id||
    existing&&(!matches(existing,r,hash)||existing.age!==age)){
    throw Object.assign(Error('Kortet eller svaret er endret. Hent siste versjon og prøv igjen.'),{plain:true})
  }
  return ws.save('config',{id,kind:age?ageKind:kind,...(age?{age}:{}),added:existing?.added,updated:existing?.updated,name:heading,target,
    arch:r.arch,model:r.model,proposal:r.id,proposalUpdated:r.updated,sourceHash:hash,
    vote,reasons:why({vote,reasons:picks}),note:vote==='open'?'':note.trim().slice(0,600)})
}
