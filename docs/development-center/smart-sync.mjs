// Read-only, version-aware model warming. The workspace remains the source of
// owner decisions; this module never creates a record, uploads or changes a model.
import {digest} from './workspace.mjs'
import {privatePaths} from './production/registry.mjs'
const mib=1048576,setting='dragon-isles-studio-cache-mode',snapshot='dragon-isles-studio-cache-snapshot'
export const modes=['smart','full','minimal']
const hashOk=h=>typeof h==='string'&&/^[0-9a-f]{64}$/.test(h)
const valid=m=>m&&typeof m.id==='string'&&/^[a-z0-9-]{1,64}$/.test(m.id)&&Number.isSafeInteger(m.version)&&m.version>0&&hashOk(m.file?.sha256)&&Number.isSafeInteger(m.file.bytes)&&m.file.bytes>0&&m.file.bytes<=95000000
let transient='smart',override=false
export function readSetting(storage){if(override)return transient;try{const m=storage.getItem(setting);return modes.includes(m)?m:transient}catch{return transient}}
export function writeSetting(mode,storage){if(!modes.includes(mode))throw Error('Ukjent lagringsmodus.');transient=mode;try{storage.setItem(setting,mode);override=false}catch{override=true}}
// The authenticated tree is a snapshot: use the immutable Git blob SHA and
// never request a missing file. Avoids 404 storms if catalogue publication
// precedes the private file upload. The caller must inspect a private repo.
export async function modelFromTree(hub,head,m){
  for(const path of privatePaths(m).reverse()){
    const sha=head?.files?.get(path)
    if(typeof sha==='string'&&/^[a-f0-9]{40}$/.test(sha))return hub.blob(sha)
  }
  throw Object.assign(Error('Modellfilen er ikke publisert i den private mappen ennå.'),{status:404,pending:true})
}
export const modelSnapshot=c=>Object.fromEntries(c.current.filter(valid).map(m=>[m.id,{version:m.version,hash:m.file.sha256}]))
export function changes(before,next){
  const out={added:[],replaced:[],removed:[]}
  if(!before)return out
  for(const [id,n] of Object.entries(next)){
    const old=Object.hasOwn(before,id)?before[id]:null
    if(!old)out.added.push({id,to:n.version})
    else if(old.version!==n.version||old.hash!==n.hash)out.replaced.push({id,from:old.version,to:n.version,fromHash:old.hash,toHash:n.hash})
  }
  for(const [id,o] of Object.entries(before))if(!Object.hasOwn(next,id))out.removed.push({id,from:o.version})
  return out
}
export function readSnapshot(storage){
  try{
    const s=JSON.parse(storage.getItem(snapshot))
    if(!s?.current||typeof s.current!=='object'||Array.isArray(s.current)||!Array.isArray(s.pins)||!Object.values(s.current).every(v=>Number.isSafeInteger(v?.version)&&hashOk(v.hash)))return null
    if(s.delta&&!['added','replaced','removed'].every(k=>Array.isArray(s.delta[k])))return null
    return s
  }catch{return null}
}
export function writeSnapshot(value,storage){try{storage.setItem(snapshot,JSON.stringify(value))}catch{}}
export const retainedHashes=storage=>new Set((readSnapshot(storage)?.pins||[]).filter(hashOk))
export async function predecessor(ws,before,m){
  const options=[before?.current?.[m.id]?.hash,before?.fallbacks?.[m.id]]
  for(const hash of options)if(hashOk(hash)&&hash!==m.file.sha256&&await ws.hasFile(hash))return hash
  return null
}
// Current focus and its prior revision first; the same bytes are downloaded
// once. Smart mode pins a bounded set, full mode pins active revisions only.
export function planDownloads(c,mode,{limitBytes=32*mib,limitCount=8}={}){
  if(mode==='minimal')return []
  const previous=c.focus&&c.all.filter(m=>m.id===c.focus.id&&m.version<c.focus.version).sort((a,b)=>b.version-a.version)[0]
  const models=[...(c.priority||[]),c.focus,...(mode==='smart'?[previous]:[]),...c.current],out=[],seen=new Set()
  let size=0
  for(const m of models){
    if(!valid(m)||seen.has(m.file.sha256))continue
    if(mode==='smart'&&(out.length>=limitCount||size+m.file.bytes>limitBytes))continue
    seen.add(m.file.sha256);size+=m.file.bytes;out.push(m)
  }
  return out
}
// Advance a full-mode cursor past the last attempted file. Endless 404s at
// the front must not starve later models as their cooldown expires.
export function rotated(models,cursor){
  if(!models.length)return models
  const n=((cursor%models.length)+models.length)%models.length
  return [...models.slice(n),...models.slice(0,n)]
}
// Single-file requests, capped work per pass. Every newly received byte goes
// through the same SHA check as an ordinary file import. Nothing is removed.
export async function cacheModels(ws,models,load,{
  sharedScope=null,available=Infinity,runBytes=48*mib,maxAttempts=12,verified=new Set(),current=()=>true,skip=()=>false,progress=()=>{},onFailure=()=>{}
}={}){
  const result={ready:0,downloaded:0,bytes:0,failed:0,deferred:0,cancelled:false}
  let attempted=0,halted=false,checkedBytes=0
  for(const m of models){
    if(!current()){result.cancelled=true;break}
    if(!valid(m)){result.failed++;continue}
    let cached
    try{cached=await ws.file(m.file.sha256)}catch{result.failed++;continue}
    if(cached?.size===m.file.bytes){
      if(verified.has(m.file.sha256)){result.ready++;continue}
      if(checkedBytes>0&&cached.size>runBytes-checkedBytes){result.deferred++;continue}
      checkedBytes+=cached.size
      try{if(await digest(cached)===m.file.sha256){verified.add(m.file.sha256);result.ready++;continue}}catch{}
    }
    verified.delete(m.file.sha256)
    if(halted||attempted>=maxAttempts||skip(m)||m.file.bytes>available-result.bytes||
      (result.downloaded>0&&m.file.bytes>runBytes-result.bytes)){
      result.deferred++;continue
    }
    if(!current()){result.cancelled=true;break}
    attempted++
    progress({...result,model:m.label||m.id})
    try{
      const blob=sharedScope?await readModel(ws,m,load,{scope:sharedScope,current}):await load(m)
      if(!current()){result.cancelled=true;break}
      if(blob?.size!==m.file.bytes)throw Error('Feil filstørrelse.')
      if(!sharedScope)await ws.keepFile(m.file.sha256,blob)
      verified.add(m.file.sha256);result.ready++;result.downloaded++;result.bytes+=blob.size
    }catch(e){
      if(e.pending)result.deferred++;else result.failed++;onFailure(m,e)
      // Don't hammer a refused connection or a full device.
      if([401,403,429].includes(e.status)||e.wait||/quota/i.test(e.name+' '+e.message))halted=true
    }
  }
  return result
}

// Coalesce the interactive reader and the warmer. A different workspace or
// authentication session cannot join a pending request. Recheck after locks.
const jobs=new WeakMap()
export function readModel(ws,m,load,{scope=ws,current=()=>true,persist=true}={}){
  if(!valid(m))throw Error('Ukjent modellfil.')
  const hash=m.file.sha256
  const pending=jobs.get(scope)||new Map()
  jobs.set(scope,pending)
  const key=hash+'/'+m.file.bytes
  if(!pending.has(key)){
    const work=async()=>{
      if(!current())throw Error('Hentingen ble avbrutt.')
      const cached=await ws.file(hash)
      if(cached?.size===m.file.bytes&&await digest(cached)===hash)return cached
      if(!current())throw Error('Koblingen ble endret.')
      const blob=await load(m)
      if(!current())throw Error('Hentingen ble avbrutt.')
      if(blob?.size!==m.file.bytes||await digest(blob)!==hash)throw Error('Feil størrelse eller filavtrykk.')
      if(persist)try{await ws.keepFile(hash,blob)}catch(e){
        if(!/quota/i.test(e.name+' '+e.message+' '+e.cause?.name)&&!e.full)throw e
        e.verifiedBlob=blob
        throw e
      }
      return blob
    }
    const locks=globalThis.navigator?.locks
    pending.set(key,(locks?locks.request('studio-file-'+hash,work):work()).finally(()=>pending.delete(key)))
  }
  return pending.get(key)
}

// A read-only restore rehearsal. Check the actual bytes in the supplied source
// and the local copy independently, without writing a record or touching Drive.
export async function reconcile(models,read){
  const rows=[]
  for(const m of models){
    let state='missing'
    try{
      const b=await read(m)
      if(b)state=b.size===m.file.bytes&&await digest(b)===m.file.sha256?'verified':'invalid'
    }catch{state='unknown'}
    rows.push({id:m.id,version:m.version,hash:m.file.sha256,bytes:m.file.bytes,state})
  }
  return rows
}
