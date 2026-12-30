// Separate receipts keep the owner's original words and edit history intact.
// A receipt only speaks for the revision and repository it was delivered with.
import {el} from './ui.mjs'
import {filePath} from './workspace.mjs'
import {fileAccess,shareInfo} from './studio.mjs'
import {formatOf,mainFile,moved,playgroundLink,reportOf} from './pipeline/model.mjs'

// A view of the owner's record. Never save a reply into the owner's file at sync.
export function conversations(ws){
  const index=new Map()
  for(const a of ws.all('reply',r=>['review','question'].includes(r.state))){
    const key=a.thought+'@'+a.sourceUpdated,source=ws.row?.(a.thought),row=ws.row?.(a.id)
    if(ws.row&&(!row?.sha||row.dirty||!source?.sha||source.dirty||source.repo!==row.repo))continue
    const prior=index.get(key)
    if(!prior||a.updated>prior.updated||(a.updated===prior.updated&&a.id>prior.id))index.set(key,a)
  }
  return ws.all('thought').map(r=>answered(ws,r,index))
}
export function answered(ws,r,index){
  if(!r||r.state!=='queued')return r
  if(!index)return conversations(ws).find(x=>x.id===r.id)||r
  const a=index.get(r.id+'@'+(ws.row?.(r.id)?.gitUpdated||r.updated))
  if(!a)return r
  const view={...r,state:a.state,take:a.take,by:a.by,topics:[...new Set([...(Array.isArray(r.topics)?r.topics:[]),...(a.topics||[])])]}
  // UI metadata must not follow a confirmed or edited record back to disk.
  return Object.defineProperty(view,'response',{value:a})
}
export function modelNote(v,text){
  return {state:'queued',text,title:(v.letter?v.letter+' · ':'')+v.name,context:'modell/'+v.asset,
    origin:'modell/'+v.asset+'?v='+v.id,asset:v.asset,version:v.id,sha256:mainFile(v).hash}
}
export function replyFor(ws,r,files=fileAccess()){
  const row=ws.row(r.id),shared=id=>{
    const item=ws.row(id)
    return item?.sha&&!item.dirty&&item.repo===row.repo
  }
  if(r.state!=='queued'||!shared(r.id)||row.record.updated!==r.updated)return null
  const replies=ws.all('reply',x=>x.thought===r.id&&x.sourceUpdated===(row.gitUpdated||r.updated)&&shared(x.id))
  for(const reply of replies){
    if(reply.state!=='ready')continue
    const asset=ws.get(r.asset),before=ws.get(r.version),after=ws.get(reply.version)
    if(asset?.type!=='asset'||asset.archived||!shared(asset.id)||![before,after].every(v=>v?.type==='version'&&v.lab==='assets'&&
      v.asset===asset.id&&shared(v.id)&&v.kind!=='turnaround'&&!moved(ws,v)&&formatOf(v)!=='source'))continue
    const file=mainFile(after)
    if(after.added<=r.updated||reportOf(ws,after)?.status==='failed'||mainFile(before).hash!==r.sha256||file.hash===r.sha256||
       !after.files.every(f=>Number.isSafeInteger(f.bytes)&&f.bytes>0&&files?.has(filePath(f))))continue
    if(before.productionKey||after.productionKey){
      if(!playgroundLink(before)||!playgroundLink(after))continue
      const [a,n]=before.productionKey.split('@'),[b,m]=after.productionKey.split('@')
      if(a!==asset.productionId||a!==b||+m<=+n)continue
    }else if(after.added<=before.added)continue
    return reply
  }
  return replies.find(x=>x.state!=='ready')||null
}
export function queueStatus(ws,r,info=shareInfo(ws,r)){
  if(info.shared&&r?.response)return 'Svar fra '+r.by
  if(!info.shared||r?.state!=='queued')return info.label
  const reply=replyFor(ws,r)
  if(reply?.state==='ready')return el('a',{href:'#modell/'+r.asset+'?v='+reply.version},'Ny versjon klar ›')
  return reply?'Lest av '+reply.by:'Sendt til delt AI-kø. Ingen chat er startet.'
}
