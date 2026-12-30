// Mine drager is the saved v2 library. Work in progress, models and picture
// caches are local. Never infer a deletion from a missing or inaccessible DB.
import {canonical,hex,sha256} from './approval.mjs'

const digest=async x=>hex(await sha256(x)).slice(0,56)
const key=async id=>'dragon-'+await digest(id)
const object=x=>x&&typeof x==='object'&&!Array.isArray(x)
const fields=(x,list)=>object(x)&&Object.keys(x).every(k=>list.includes(k))
const bounded=(s,n)=>typeof s==='string'&&Array.from(s).length<=n
const time=n=>Number.isFinite(n)&&n>=0&&n<=8.64e15
const unit=n=>Number.isFinite(n)&&Math.abs(n)<=1
const baby=['muscle','chest','wingSpan'],classic=[...baby,'wingFold']
const profiles={baby,adult:classic,young:classic,'adult-parts':[...classic,'hornLength','hornWidth','ridgeHeight','barbLength','maneLength']}
function validDraft(d){
  if(!fields(d,['size','recipe','extras'])||!unit(d.size)||!fields(d.recipe,['version','profile','values']))return false
  const {version,profile,values}=d.recipe
  if(typeof profile!=='string')return false
  const controls=Object.hasOwn(profiles,profile)?profiles[profile]:/^wyvern-(baby|young|adult)$/.test(profile)?[]:
    /^serpent-(baby|young|adult)$/.test(profile)?['chest','muscle']:null
  if(!controls||version!==1||!fields(values,controls)||!controls.every(k=>unit(values[k])))return false
  // Carry unknown optional modules through unchanged, as Creator itself does.
  return d.extras===undefined||object(d.extras)&&Object.entries(d.extras).every(([id,x])=>
    /^[a-z][a-z0-9-]{0,31}$/.test(id)&&fields(x,['version','values'])&&Number.isInteger(x.version)&&object(x.values)&&
    Object.keys(x.values).length<=512&&Object.entries(x.values).every(([k,v])=>
      /^[a-z]\w{0,31}$/i.test(k)&&(typeof v==='boolean'||Number.isFinite(v)||typeof v==='string'&&v.length<=120)))
}
function validData(x){
  return fields(x,['v','id','name','time','made','favourite','folder','tags','code','draft','versions'])&&
    x.v===2&&typeof x.id==='string'&&x.id.length>0&&x.id.length<=80&&bounded(x.name,40)&&!!x.name.trim()&&
    time(x.time)&&time(x.made)&&typeof x.favourite==='boolean'&&bounded(x.folder,30)&&typeof x.code==='string'&&x.code.length<=9000&&
    Array.isArray(x.tags)&&x.tags.length<=8&&x.tags.every(t=>bounded(t,24))&&validDraft(x.draft)&&
    Array.isArray(x.versions)&&x.versions.length<=20&&x.versions.every(v=>fields(v,['time','draft'])&&
      time(v.time)&&validDraft(v.draft)&&v.draft.recipe.profile===x.draft.recipe.profile)
}
export const validDragon=r=>r?.type==='dragon'&&typeof r.id==='string'&&/^dragon-[a-f0-9]{56}$/.test(r.id)&&typeof r.removed==='boolean'&&validData(r.data)

const metaKeys=id=>['studio-base/'+id,'studio-removed/'+id]
async function browser(){
  const db=await new Promise((ok,no)=>{
    const open=indexedDB.open('dragon-creator-library',1)
    open.onupgradeneeded=()=>{for(const table of ['drafts','work','pictures','meta'])open.result.createObjectStore(table)}
    open.onsuccess=()=>ok(open.result)
    open.onerror=()=>no(open.error)
  })
  const run=(mode,work)=>new Promise((ok,no)=>{
    const tx=db.transaction(['drafts','meta'],mode)
    let result
    tx.oncomplete=()=>ok(result)
    tx.onabort=()=>no(tx.error||Error('Kunne ikke lagre Mine drager.'))
    work(tx.objectStore('drafts'),tx.objectStore('meta'),answer=>{result=answer})
  })
  return {
    close:()=>db.close(),
    snapshot:()=>run('readonly',(drafts,meta,done)=>{
      const rows=new Map()
      const put=(id,k,v)=>rows.set(id,{...rows.get(id),[k]:v})
      const all=drafts.getAll(),ids=drafts.getAllKeys()
      ids.onsuccess=()=>ids.result.forEach((id,i)=>put(id,'draft',all.result[i]))
      const keys=meta.getAllKeys(),values=meta.getAll()
      values.onsuccess=()=>keys.result.forEach((k,i)=>{
        const match=/^studio-(base|removed)\/([\s\S]+)$/.exec(k)
        if(match)put(match[2],match[1]==='base'?'base':'marker',values.result[i])
      })
      done(rows)
    }),
    async commit(changes){
      const notify=[]
      const ok=await run('readwrite',(drafts,meta,done)=>{
        let clean=true
        for(const {id,seen,draft,base,project} of changes){
          const [baseKey,removedKey]=metaKeys(id)
          const old=drafts.get(id),last=meta.get(baseKey),deleted=meta.get(removedKey)
          deleted.onsuccess=()=>{
            // Read and compare in the same transaction as the write. An edit,
            // undo or deletion during a network request gets another turn.
            if(old.result?.rev!==seen?.draft?.rev||!!old.result!==!!seen?.draft||
               canonical(last.result)!==canonical(seen?.base)||canonical(deleted.result)!==canonical(seen?.marker)){
              clean=false
            }else{
              if(project){
                if(draft)drafts.put(draft,id)
                else drafts.delete(id)
                notify.push(id)
              }
              meta.put(base,baseKey)
              meta.delete(removedKey)
            }
            done(clean)
          }
        }
      })
      if(notify.length&&globalThis.BroadcastChannel){
        const channel=new BroadcastChannel('dragon-creator-library')
        for(const id of notify)channel.postMessage(id)
        channel.close()
      }
      return ok
    }
  }
}

// Compare full records, not timestamps: a rename can leave the model time intact.
const signature=r=>digest(canonical([r.removed,r.data]))
async function reconcile(ws,db){
  await ws.refresh()
  let invalid=0,changed=0
  const rows=await db.snapshot(),changes=[],ids=new Set(rows.keys())
  const save=async(id,data,removed)=>{
    await ws.save('dragon',{id,data,removed})
    changed++
  }
  async function preserve(data){
    // Idempotent across retries and devices, even for metadata-only conflicts.
    const source=canonical(data)
    for(let n=0;;n++){
      const copy='copy-'+await digest(n?source+'#'+n:source),id=await key(copy)
      const entry={...data,id:copy,name:Array.from(data.name).slice(0,32).join('')+' (kopi)'}
      const current=ws.get(id)
      if(!ws.row(id)){await save(id,entry,false);ids.add(copy);return}
      if(current&&!current.removed&&canonical(current.data)===canonical(entry)){ids.add(copy);return}
    }
  }
  for(const {id,record,lost,index} of [...ws.conflicts()].reverse()){
    if(!validDragon(record)||!validDragon(lost)||record.data.id!==lost.data.id||id!==await key(record.data.id))continue
    if(!lost.removed&&canonical(record.data)!==canonical(lost.data))await preserve(lost.data)
    if(lost.removed&&!record.removed&&!ws.row(id)?.restored){
      if(canonical(record.data)!==canonical(lost.data))await preserve(record.data)
      await save(id,lost.data,true)
    }
    await ws.settle(id,index)
  }
  for(const r of ws.all('dragon')){
    if(validDragon(r)&&await key(r.data.id)===r.id)ids.add(r.data.id)
    else invalid++
  }
  for(const local of ids){
    const seen=rows.get(local),raw=seen?.draft??seen?.marker
    const {rev,...data}=raw??{}
    if(raw&&(!validData(data)||local!==data.id)){invalid++;continue}
    const id=await key(local),remote=ws.get(id)
    if(ws.row(id)&&(!validDragon(remote)||remote.data.id!==local)){invalid++;continue}
    const here=raw&&{data,removed:!seen.draft}
    if(!here&&!remote)continue
    const previous=seen?.base?.sig
    const mine=here&&await signature(here),there=remote&&await signature(remote)
    let winner=remote
    if(here&&(!remote||mine!==previous&&mine!==there)){
      if(!remote||there===previous)winner=here
      else{
        // Both sides edited since their last common copy. Deletion takes the
        // original slot, a concurrent live edit gets its own visible dragon.
        if(here.removed&&!remote.removed)winner=here
        const other=winner===here?remote:here
        if(!other.removed&&canonical(other.data)!==canonical(winner.data))await preserve(other.data)
      }
    }
    if(winner===here)await save(id,data,here.removed)
    const sig=winner===here?mine:there
    const project=winner.removed?!!seen?.draft:mine!==sig
    if(!project&&sig===previous&&!seen?.marker)continue
    const revision=Math.max(rev||0,seen?.base?.rev||0)+(project?1:0)
    const draft=winner.removed?undefined:project?{...winner.data,rev:revision}:seen.draft
    changes.push({id:local,seen,draft,base:{sig,rev:revision},project})
    if(project)changed++
  }
  const count=ws.all('dragon').filter(r=>!r.removed).length
  return {count,invalid,changed,done:!changes.length||await db.commit(changes)}
}
export async function syncCreator(ws,store){
  if(!store&&!globalThis.indexedDB)return {count:0,invalid:0,changed:0}
  const run=async()=>{
    const db=store||await browser()
    try{
      let changed=0
      for(let attempt=0;attempt<3;attempt++){
        const result=await reconcile(ws,db)
        changed+=result.changed
        if(result.done)return {count:result.count,invalid:result.invalid,changed}
      }
      throw Error('Mine drager er endret. Prøv igjen.')
    }finally{if(!store)db.close()}
  }
  return globalThis.navigator?.locks?navigator.locks.request('dragon-isles-creator',run):run()
}
