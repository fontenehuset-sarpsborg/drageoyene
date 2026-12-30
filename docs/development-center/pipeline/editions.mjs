// The public registry supplies version numbers. Trial revision numbers are a
// separate sequence (e.g. a fifth study can be the second registered model).
import {revisions} from './deliveries.mjs'
import {families,forStage} from './milestones.mjs'

export function stageEditions(arch,age,c){
  const main=forStage(arch,age,c)
  if(!main)return []
  const published=revisions.get(arch+'/'+age)||[]
  const registered=(c?.all||[]).filter(r=>r.architecture===arch&&r.stage===age&&r.variant==='base'&&!r.kind)
    .sort((a,b)=>b.version-a.version)
    .map(r=>forStage(arch,age,{current:[r]})).filter(Boolean)
  const result=[],seen=new Set()
  for(const r of [main,...registered,...published]){
    const key=r.version+'/'+r.file.sha256
    if(seen.has(key)||r.kind==='history')continue
    if(r.kind==='registry'&&c?.all&&registered.length&&!registered.some(x=>x.version===r.version&&x.file.sha256===r.file.sha256))continue
    result.push(r)
    seen.add(key)
  }
  return result
}
export const currentModels=c=>families.flatMap(p=>p.stages.map(age=>forStage(p.id,age,c)).filter(Boolean))
export function selection(editions,pinned,version){
  const current=pinned||version?editions.find(m=>(!pinned||m.file.sha256===pinned)&&(!version||m.version===Number(version))):editions[0]
  const index=editions.indexOf(current)
  return {current,prior:current&&editions[index+1]}
}
