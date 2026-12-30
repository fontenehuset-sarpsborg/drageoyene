// Separate receipts keep the owner's original words and edit history intact.
// A receipt only speaks for the revision and repository it was delivered with.
import {el} from './ui.mjs'
import {filePath} from './workspace.mjs'
import {fileAccess,shareInfo} from './studio.mjs'
import {formatOf,mainFile,moved,playgroundLink,reportOf} from './pipeline/model.mjs'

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
  if(!info.shared||r?.state!=='queued')return info.label
  const reply=replyFor(ws,r)
  if(reply?.state==='ready')return el('a',{href:'#modell/'+r.asset+'?v='+reply.version},'Ny versjon klar ›')
  return reply?'Lest av '+reply.by:'Sendt til delt AI-kø. Ingen chat er startet.'
}
