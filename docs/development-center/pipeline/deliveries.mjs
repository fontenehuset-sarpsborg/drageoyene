// Public revision facts only. File access always goes through the private tree.
import releases from './revisions.json' with {type:'json'}
import {plans} from '../production/family-plans.mjs'
import {validHash} from '../workspace.mjs'

export const order=(a,b)=>String(b.changed||'').localeCompare(a.changed||'')||
  a.id.localeCompare(b.id,'en')||b.version-a.version||a.file.sha256.localeCompare(b.file.sha256)
const allowed=new Map(plans.map(p=>[p.id,p.stages]))
export function published(rows=releases){
  const map=new Map()
  for(const r of rows){
    if(!allowed.get(r?.arch)?.includes(r.stage)||!['trial','registry','history','reference'].includes(r.kind)||
       !Number.isSafeInteger(r.revision)||r.revision<1||!validHash(r.file?.sha256)||
       !Number.isSafeInteger(r.file.bytes)||r.file.bytes<1||r.file.bytes>95000000||
       !Number.isInteger(r.clips)||r.clips<0||typeof r.label!=='string'||!r.label.trim()||
       !Number.isFinite(Date.parse(r.changed))||typeof r.change!=='string')throw Error('Ugyldig visningsfil')
    const key=r.arch+'/'+r.stage
    const list=map.get(key)||[]
    if(r.registryVersion!==undefined&&(r.kind!=='registry'||!Number.isSafeInteger(r.registryVersion)||r.registryVersion<1))throw Error('Ugyldig registerversjon')
    if(list.some(m=>m.revision===r.revision))throw Error('Duplikat i visningslisten')
    list.push({...r,architecture:r.arch,id:r.arch+'-'+r.stage+'-base',variant:'base',version:r.registryVersion??r.revision})
    map.set(key,list.sort((a,b)=>b.revision-a.revision))
  }
  return map
}
export const revisions=published()
export function resolveStage(arch,age,c,index=revisions){
  const meta=index.get(arch+'/'+age)||[]
  const entry=c?.current?.find(m=>m.architecture===arch&&m.stage===age&&m.variant==='base')
  if(!entry)return meta[0]
  if(entry.kind&&Number.isInteger(entry.clips))return entry
  const fact=meta.find(m=>m.file.sha256===entry.file.sha256&&m.file.bytes===entry.file.bytes)
  return {...entry,entry,kind:fact?.kind||'registry',label:fact?.label||'v'+entry.version,clips:new Set(entry.clips.map(x=>x.name)).size,
    changed:fact?.changed||entry.changed,change:fact?.change||'Ny registerversjon'}
}
export function delivered(c,{selected,review,comparison,index=revisions}={}){
  const visible=plans.flatMap(p=>p.stages.map(age=>resolveStage(p.id,age,c,index))).filter(Boolean)
  const current=[...visible.filter(m=>!['history','reference'].includes(m.kind)),...c.current.filter(m=>m.variant!=='base')].sort(order)
  const all=[...c.all,...[...index.values()].flat().filter(r=>r.kind!=='registry')]
  const find=hash=>current.find(m=>m.file.sha256===hash)
  const focus=find(review)||find(selected)||current[0]
  return {...c,visible,current,all,focus,priority:[find(review),find(selected),all.find(m=>m.file.sha256===comparison)].filter(Boolean)}
}
