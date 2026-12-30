// The studio's shared memory: references, versions, feedback and approvals.
// Records are small JSON documents. Files are stored once under their SHA-256,
// so any number of labs and collections can point at the same picture.
// This module knows nothing about the DOM or the network.
import {validDragon} from './creator-sync.mjs'
export const types=Object.freeze(['seen','dragon','thought','assignment','reply','gameplaytopic','pushdevice','ref','set','category','config','design','version','feedback','decision','approval','brief','theme','evidence','ownerkey','asset','architecture','job','delivery'])
export const validId=id=>typeof id==='string'&&/^[a-z0-9][a-z0-9-]{2,63}$/.test(id)
export const validHash=h=>typeof h==='string'&&/^[0-9a-f]{64}$/.test(h)
export const recordPath=r=>'workspace/'+r.type+'/'+r.id+'.json'
export const filePath=f=>'files/'+f.hash+'.'+f.ext
const text=(x,max=4000)=>typeof x==='string'?x.slice(0,max):''
const words=(x,max=40)=>Array.isArray(x)?[...new Set(x.filter(v=>typeof v==='string'&&v.trim()).map(v=>v.trim().slice(0,60)))].slice(0,max):[]
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
export const thumbOk=t=>typeof t==='string'&&/^data:image\/(webp|png|jpeg);base64,[\w+/=]{0,90000}$/.test(t)

const soon=864e5,plain=d=>{const t=Date.parse(d)||0;return new Date(t>Date.now()+soon?Date.now():t).toISOString()}
const strings=['title','name','text','lab','note','take','likes','dislikes','source','kind','state','letter','versionName','comment','context','by','stage','from','to','verdict','scope','category','arch','species','part','age','rig','proportions','wings','tail','clothing','accessories','style','limits','asset','version','format','instructions','thumbOf']
const required={ref:{title:'Uten navn'},set:{name:'Uten navn',lab:''},category:{name:'Uten navn'},config:{name:'Uten navn'},version:{name:'Uten navn',lab:'',stage:'idea'},feedback:{kind:'Erfaring',text:'',state:'Åpen'},decision:{title:'Uten navn',text:''},approval:{versionName:'',from:'idea',to:'idea',verdict:'moved'},brief:{title:'Uten navn',text:''},asset:{title:'Uten navn',category:'other'},architecture:{name:'Uten navn'},job:{title:'Uten navn',state:'draft'},delivery:{title:'Uten navn',category:'other',state:'waiting'}}
const last=Date.parse('2100-01-01'),day0=d=>new Date(Math.min(last,Date.parse(d)||0)).toISOString()
// Public halves of keys the owner has not registered yet. A copy that travelled
// through the shared folder could be swapped, so these never leave the device.
export const local=type=>type==='ownerkey'
// Every file a record points at, whatever kind of record it is.
export const filesOf=r=>[r?.file,...(Array.isArray(r?.files)?r.files:[])].filter(f=>f&&validHash(f.hash)&&/^[a-z0-9]{1,5}$/.test(f.ext||''))
// A model that waits at Tripo. The address may come from anyone with access to
// the shared folder, so only Tripo's own file servers are accepted.
export function tripoFile(url){try{const u=new URL(url),ext=u.pathname.split('.').pop().toLowerCase();return u.protocol==='https:'&&!u.username&&!u.port&&/(^|\.)data\.tripo3d\.com$/.test(u.hostname)&&['glb','fbx','obj','stl'].includes(ext)?ext:null}catch{return null}}
const uuid=x=>typeof x==='string'&&/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(x),tripoIds=x=>{const o=Object.fromEntries(['model','task','export'].filter(k=>uuid(x?.[k])).map(k=>[k,x[k]]));return Object.keys(o).length?o:undefined}
// A newer portal may have written things this one does not understand. Such a
// record is kept exactly as it is: carried along, never shown and never edited.
export const schema=1
export const foreign=r=>!!r&&typeof r==='object'&&validId(r.id)&&typeof r.type==='string'&&/^[a-z]{2,30}$/.test(r.type)&&(r.schema>schema||!types.includes(r.type))
// Anything read from storage or GitHub passes here before the page sees it.
export function clean(raw){
  if(foreign(raw))return {...raw,updated:day0(raw.updated),added:day0(raw.added||raw.updated)}
  if(!raw||typeof raw!=='object'||!types.includes(raw.type)||!validId(raw.id))return null
  // Verdicts are named as such, so nothing else can hide behind the same name.
  if((raw.type==='approval')!==raw.id.startsWith('approval-'))return null
  // A date from the future would win every comparison, so it becomes now.
  const r={...raw,schema,updated:plain(raw.updated)}
  r.added=raw.added?plain(raw.added):r.updated
  if(r.type==='dragon'){
    const {id,type,added,updated,data,removed}=r
    return !r.deleted&&validDragon(r)?{id,type,added,updated,schema,data,removed}:null
  }
  if(r.deleted)return {id:r.id,type:r.type,schema,added:r.added,updated:r.updated,deleted:true}
  for(const k of strings)if(r[k]!=null&&typeof r[k]!=='string')delete r[k]
  for(const [k,v] of Object.entries(required[r.type]||{}))if(!r[k])r[k]=v
  for(const [k,v] of Object.entries(r))if(typeof v==='string'&&k!=='thumb')r[k]=text(v,(k==='text'||(r.type==='assignment'&&k==='goal'))?60000:4000)
  if(r.type==='seen')return /^seen-[a-f0-9]{56}$/.test(r.id)&&['read','unread'].includes(r.state)?{id:r.id,type:r.type,schema,added:r.added,updated:r.updated,state:r.state}:null
  if(r.type==='thought'){
    if(!r.text?.trim()||!r.context||!['note','queued','review','question','confirmed'].includes(r.state))return null
    r.history=Array.isArray(r.history)?r.history.filter(x=>typeof x?.text==='string'):[]
    if(['review','confirmed','question'].includes(r.state)&&!r.take?.trim())return null
  }
  if(r.type==='assignment'){
    if(!r.id.startsWith('assignment-')||!r.text?.trim()||!['chat','studio'].includes(r.source)||
      (r.source==='studio'&&(!validId(r.thought)||!Number.isFinite(Date.parse(r.sourceUpdated)))))return null
  }
  if(r.type==='reply'){
    if(!r.id.startsWith('reply-')||!validId(r.thought)||typeof r.sourceUpdated!=='string'||!Number.isFinite(Date.parse(r.sourceUpdated))||
      !r.by?.trim()||!['read','ready','review','question'].includes(r.state)||
      (r.state==='ready'&&!validId(r.version))||(['review','question'].includes(r.state)&&!r.take?.trim()))return null
    const {id,type,added,updated,thought,sourceUpdated,state,by,version,take}=r
    return {id,type,schema,added,updated,thought,sourceUpdated,state,by,...(state==='ready'?{version}:{}),...(take?{take}:{}),
      ...(Array.isArray(r.topics)?{topics:r.topics.filter(s=>typeof s==='string'&&/^gameplay(?:\/[a-z0-9-]{1,60}){0,6}$/.test(s)).slice(0,40)}:{})}
  }
  if(r.type==='gameplaytopic'){
    if(typeof r.context!=='string'||!/^gameplay\/[a-z0-9-]{1,48}$/.test(r.context)||r.id!=='gameplaytopic-'+r.context.slice(9)||!r.name?.trim())return null
    r.name=text(r.name.trim(),80);r.text=text(r.text,500)
    r.icon=typeof r.icon==='string'&&/^[a-z][a-z0-9-]{0,24}$/.test(r.icon)?r.icon:'minigames'
    r.prompts=(Array.isArray(r.prompts)?r.prompts:[]).filter(x=>typeof x==='string'&&x.trim()).slice(0,6).map(x=>text(x.trim(),150))
  }
  if(r.type==='ref'){
    const f=r.file
    if(!f||!validHash(f.hash)||!/^[a-z0-9]{1,5}$/.test(f.ext||''))return null
    r.file={...f,hash:f.hash,ext:f.ext,name:text(f.name,120),bytes:Number(f.bytes)||0}
    for(const k of ['categories','tags','labs'])r[k]=words(r[k])
    r.priority=[1,2,3].includes(r.priority)?r.priority:2
    r.status=['New','Reviewed','Used','Archived'].includes(r.status)?r.status:'New'
    r.pins=(Array.isArray(r.pins)?r.pins:[]).filter(p=>p&&p.x>=0&&p.x<=1&&p.y>=0&&p.y<=1).slice(0,40).map(p=>({x:p.x,y:p.y,text:text(p.text,500)}))
    if(!thumbOk(r.thumb))delete r.thumb
  }
  if(r.tripo!==undefined){const t=tripoIds(r.tripo);if(t)r.tripo=t;else delete r.tripo}
  if(r.type==='delivery'){if(!tripoFile(r.url))delete r.url;if(r.expires)r.expires=day0(r.expires);if(r.state!=='fetched')r.state='waiting'}
  if(r.type==='delivery'||r.type==='asset'||(r.type==='version'&&r.lab==='assets')){
    for(const k of ['arch','species','part','category'])if(r[k]&&!slugOk(r[k]))delete r[k]
    if(!['baby','young','adult'].includes(r.age))delete r.age
    if(r.type==='version'&&!/^[A-Z]{1,3}$/.test(r.letter||''))r.letter=''
  }
  if(r.type==='evidence'&&r.report!==undefined){const x=cleanReport(r.report);if(x)r.report=x;else delete r.report}
  if(r.type==='asset'){if(!r.category)r.category='other';r.tags=words(r.tags);r.refs=words(r.refs,200);if(!thumbOk(r.thumb))delete r.thumb}
  if(r.type==='architecture'){for(const k of ['parts','animations','stages','refs'])r[k]=words(r[k],60);if(!Number.isInteger(r.limbs)||r.limbs<0||r.limbs>40)delete r.limbs}
  // Never turn malformed private input into an approvable set by coercing
  // sizes or silently removing an extra entry. Keep a visible invalid row.
  if(r.type==='version'&&r.kind==='turnaround'&&(!Array.isArray(r.files)||r.files.length!==4||
    r.files.some(f=>!Number.isSafeInteger(f?.bytes)||typeof f.ext!=='string'||!validHash(f.hash))))r.files=[]
  if(r.type==='version'&&r.files!==undefined)r.files=(Array.isArray(r.files)?r.files:[]).filter(f=>f&&validHash(f.hash)&&/^[a-z0-9]{1,5}$/.test(f.ext||'')).slice(0,200).map(f=>({...f,name:text(f.name,120),bytes:Number(f.bytes)||0}))
  if(r.type==='set'||r.type==='brief')r.refs=words(r.refs,2000)
  return r
}
// A control report may come from anyone with access to the shared folder, and
// ends up on pages, in briefs and in files for the AIs. Only known shapes pass.
const slugOk=s=>typeof s==='string'&&/^[a-z0-9][a-z0-9-]{0,40}$/.test(s),num=x=>typeof x==='number'&&Number.isFinite(x)?x:null,three=x=>Array.isArray(x)&&x.length===3&&x.every(n=>num(n)!=null)?x:null,list=(x,max)=>(Array.isArray(x)?x:[]).filter(v=>v&&typeof v==='object').slice(0,max)
export function cleanReport(x){
  if(!x||typeof x!=='object'||!['passed','warning','failed'].includes(x.status)||!x.facts||typeof x.facts!=='object')return
  const f=x.facts,box=three(f.box?.size)?{size:f.box.size,min:three(f.box.min)||[0,0,0],max:three(f.box.max)||f.box.size,exact:f.box.exact===true}:null,facts={format:text(f.format,12),box,compressed:f.compressed===true}
  for(const k of ['vertices','triangles','meshes','instances','drawCalls','materials','withoutMaterial','degenerate','withoutUV','withoutNormals','morphTargets','unusedTextures','skeletons','bones','skinnedParts'])facts[k]=num(f[k])
  facts.textures=Array.isArray(f.textures)?list(f.textures,60).map(t=>({name:text(t.name,80),format:text(t.format,12)||null,width:num(t.width),height:num(t.height),bytes:num(t.bytes)})):null
  facts.animations=Array.isArray(f.animations)?list(f.animations,60).map(a=>({name:text(a.name,80),seconds:num(a.seconds)??0,channels:num(a.channels)??0})):null
  facts.unreadable=words(f.unreadable,20);facts.problems=list(f.problems,40).map(p=>({id:text(p.id,40),text:text(p.text,400)}));if(f.convert===true)facts.convert=true;if(f.upright===false)facts.upright=false
  return {rules:num(x.rules)??0,profile:slugOk(x.profile)?x.profile:'',bytes:num(x.bytes)??0,limits:Object.fromEntries(Object.entries(x.limits&&typeof x.limits==='object'?x.limits:{}).filter(([k,v])=>/^[a-zA-Z]{1,20}$/.test(k)&&num(v)!=null).slice(0,12)),status:x.status,facts,
    findings:list(x.findings,80).filter(q=>['failed','warning','passed','info'].includes(q.level)).map(q=>({id:text(q.id,40),level:q.level,kind:['error','advice','fact'].includes(q.kind)?q.kind:'fact',label:text(q.label,80),text:text(q.text,400),value:num(q.value)??three(q.value),limit:num(q.limit)}))}
}
// A model file is written once: a copy with other files under the same name is
// not a newer version, it is another model.
const model=r=>r?.type==='version'&&r.lab==='assets'&&!r.deleted&&!foreign(r),fixed=r=>Object.fromEntries(['lab','asset','letter','files','by'].filter(k=>r[k]!==undefined).map(k=>[k,r[k]]))
// Newest edit wins. The losing copy is returned so the owner can restore it.
export function merge(mine,theirs){
  if(!mine)return {record:theirs}
  if(!theirs)return {record:mine}
  if(JSON.stringify(mine)===JSON.stringify(theirs))return {record:theirs}
  return mine.updated>theirs.updated?{record:mine,lost:theirs}:{record:theirs,lost:mine}
}
// A status belongs to the exact file that was checked. A concept and its image also form one revision.
const planRecord=(type,r)=>type==='config'&&['studio-progress-v1','studio-concept-v1','studio-swipe-v1','studio-age-swipe-v1'].includes(r?.kind)
// With the last shared copy at hand, edits to different fields can both stay.
export function mergeFields(base,mine,theirs,stamp){
  // A response and its source must travel as one revision.
  if(mine.type==='dragon'||planRecord(mine.type,mine)||planRecord(theirs.type,theirs)){
    if(sameFacts(mine,theirs)||sameFacts(mine,base))return {record:theirs}
    if(sameFacts(theirs,base))return {record:mine}
    return merge(mine,theirs)
  }
  if(mine.type==='thought')return merge(mine,theirs)
  const out={...theirs};let kept=false,clash=false
  for(const k of new Set([...Object.keys(base),...Object.keys(mine),...Object.keys(theirs)])){
    if(['updated','schema','thumb'].includes(k)||same(mine[k],base[k])||same(mine[k],theirs[k]))continue
    if(!same(theirs[k],base[k])){clash=true;if(mine.updated<=theirs.updated)continue}
    kept=true;if(mine[k]===undefined)delete out[k];else out[k]=mine[k]
  }
  if(mine.thumb&&!out.thumb)out.thumb=mine.thumb
  if(!kept)return {record:theirs,lost:clash?mine:undefined}
  out.updated=stamp
  return {record:out,lost:clash?(mine.updated>theirs.updated?theirs:mine):undefined}
}
export async function digest(blob){
  const h=await crypto.subtle.digest('SHA-256',blob instanceof Uint8Array?blob:await blob.arrayBuffer())
  return [...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('')
}
export const newId=type=>type+'-'+Date.now().toString(36)+'-'+[...crypto.getRandomValues(new Uint8Array(4))].map(b=>b.toString(16).padStart(2,'0')).join('')

// Storage drivers. "update" reads and writes in one step, so two open tabs can
// never work from the same old copy. Tests and private windows use memory.
export function memoryDriver(){
  const stores={records:new Map(),files:new Map()},copy=(s,v)=>s==='files'?v:structuredClone(v)
  return {name:'memory',listen(){},async all(s){return [...stores[s].values()].map(v=>copy(s,v))},async get(s,k){return stores[s].get(k)},
    async update(s,k,change){
      const old=stores[s].get(k);let extra
      const next=change(old&&copy(s,old),row=>{if(stores[s].has(row.id))throw Error('duplicate');extra=copy(s,row)})
      if(next)stores[s].set(k,copy(s,next))
      if(extra)stores[s].set(extra.id,extra)
      return next||old
    },
    async sweep(spare){const list=[...stores.records.values()];let n=0;for(const f of [...stores.files.values()])if(!spare(f,list)){stores.files.delete(f.hash);n++}return n}}
}
export async function browserDriver(name='dragon-isles-workspace'){
  const db=await new Promise((ok,no)=>{
    const r=indexedDB.open(name,1)
    r.onupgradeneeded=()=>{r.result.createObjectStore('records',{keyPath:'id'});r.result.createObjectStore('files',{keyPath:'hash'})}
    r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error?.name==='VersionError'?Object.assign(Error('Portalen er oppdatert. Last siden på nytt.'),{reload:true}):r.error);r.onblocked=()=>no(Error('blocked'))
  })
  db.onversionchange=()=>db.close()
  const talk=typeof BroadcastChannel==='function'?new BroadcastChannel(name):null
  // "work" starts its requests at once and may set the answer later.
  const run=(stores,mode,work)=>new Promise((ok,no)=>{
    const t=db.transaction(stores,mode);let out,broken
    t.oncomplete=()=>ok(out);t.onerror=t.onabort=()=>no(broken||t.error)
    work(t,x=>{out=x},e=>{broken=e;t.abort()})
  })
  const read=(s,ask)=>run([s],'readonly',(t,done)=>{const q=ask(t.objectStore(s));q.onsuccess=()=>done(q.result)})
  return {name:'browser',all:s=>read(s,o=>o.getAll()),get:(s,k)=>read(s,o=>o.get(k)),
    async update(s,k,change){
      // Adding the second note and settling the conflict must commit together.
      let extra
      const next=await run([s],'readwrite',(t,done,fail)=>{const o=t.objectStore(s),q=o.get(k);q.onsuccess=()=>{try{const x=change(q.result,row=>{o.add(row);extra=row.id});if(x)o.put(x);done(x||q.result)}catch(e){fail(e)}}})
      if(s==='records'){talk?.postMessage(k);if(extra)talk?.postMessage(extra)}
      return next
    },
    sweep:spare=>run(['records','files'],'readwrite',(t,done)=>{
      const q=t.objectStore('records').getAll()
      q.onsuccess=()=>{let n=0;const c=t.objectStore('files').openCursor();c.onsuccess=()=>{const at=c.result;if(!at){done(n);return}if(!spare(at.value,q.result)){at.delete();n++}at.continue()}}
    }),
    listen(hear){if(talk)talk.onmessage=e=>hear(e.data)}}
}

const facts=r=>{const {updated,added,schema,...x}=r;return JSON.stringify(x,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(n=>[n,v[n]])):v)},sameFacts=(a,b)=>facts(a)===facts(b)
const stops=r=>!r.statement&&['withdrawn','rejected','deferred'].includes(r.verdict),stricter=(a,b)=>stops(a)!==stops(b)?stops(a):facts(a)<facts(b)
const day=864e5,light=({thumb,...r})=>r
// Older rows held one losing copy, newer ones hold a list.
const losers=row=>row?.lost?[row.lost].flat():[]
const withLost=(row,lost)=>{const {lost:_,...rest}=row,list=lost.filter(l=>l&&!l.deleted).slice(-10);return list.length?{...rest,lost:list}:rest}
export async function openWorkspace(driver){
  const live=new Map(),watchers=new Set(),fileWatchers=new Set()
  // Each row wraps a record with facts about this device only.
  const take=row=>{const record=clean(row?.record);if(record)live.set(record.id,{...row,record})}
  const tell=()=>{for(const w of [...watchers])w()}
  async function refresh(){for(const row of await driver.all('records'))take(row)}
  await refresh()
  driver.listen(async id=>{take(await driver.get('records',id));tell()})
  let stamp=0
  const after=old=>{const t=Date.parse(old)||0;stamp=Math.max(Date.now(),stamp+1,t>Date.now()+soon?0:t+1);return new Date(stamp).toISOString()}
  // Disk first, memory second: what the page shows is what a reload will show.
  async function change(id,edit){
    let row
    try{row=await driver.update('records',id,edit)}
    catch(e){if(e.plain)throw e;throw unsaved(e)}
    if(row)take(row)
    return row
  }
  const unsaved=e=>Object.assign(Error(/quota/i.test(e?.name+' '+e?.message)?'Enheten har ikke plass til mer. Endringen ble ikke lagret.':'Endringen ble ikke lagret. Prøv igjen.'),{save:true,full:/quota/i.test(e?.name+' '+e?.message),cause:e})
  // Safari's private windows refuse file objects but take the bytes in them.
  async function putFile(hash,blob){
    const put=data=>driver.update('files',hash,old=>({hash,...data,at:Date.now(),pictures:old?.pictures}))
    try{await put({blob})}
    catch(e){if(/quota/i.test(e?.name+' '+e?.message))throw e;await put({bytes:await blob.arrayBuffer(),type:blob.type})}
    for(const fn of fileWatchers)try{fn(hash)}catch{} // A preview cannot invalidate the saved file.
  }
  const ws={
    driver:driver.name,refresh,
    all:(type,test=()=>true)=>[...live.values()].map(r=>r.record).filter(r=>r.type===type&&!r.deleted&&!foreign(r)&&test(r)).sort((a,b)=>b.added.localeCompare(a.added)),
    get(id){const r=live.get(id)?.record;return r&&!r.deleted&&!foreign(r)?r:null},
    // Rows only a newer portal understands. A kind of record this one simply does
    // not know is carried along in silence: reloading would never show it.
    newer:()=>[...live.values()].filter(r=>r.record.schema>schema&&!r.record.deleted).length,
    row:id=>live.get(id),rows:()=>[...live.values()],
    async restoreConflict(raw,removed){
      const r=clean(raw)
      if(!r||r.deleted||r.type==='approval')return
      await change(r.id,disk=>{
        // Only a local conflict anchor. Never replace a live record or send a deletion.
        if(!disk&&removed?.deleted&&removed.id===r.id&&removed.type===r.type)disk={id:r.id,record:clean(removed),dirty:false,localAnchor:true}
        const list=losers(disk)
        if(!disk||disk.record.type!==r.type||list.length>=10||[disk.record,...list].some(x=>sameFacts(x,r)))return disk
        return withLost(disk,[...list,r])
      })
    },
    async save(type,record){
      const id=record.id||newId(type),base=live.get(id)?.record
      const row=await change(id,disk=>{
        if(planRecord(type,record)&&disk&&(disk.record.updated!==record.updated||disk.record.kind!==record.kind||disk.record.deleted))
          throw Object.assign(Error('Dette steget eller forslaget har endret seg. Åpne planen på nytt.'),{plain:true})
        if(type==='thought'&&disk&&disk.record.updated!==record.updated)throw Object.assign(Error('Endret på en annen enhet. Les siste versjon først.'),{plain:true})
        if(disk&&foreign(disk.record))throw Object.assign(Error('Oppføringen er laget med en nyere utgave. Last siden på nytt.'),{plain:true})
        const there=disk&&clean(disk.record),lost=losers(disk);let next=record
        if(there&&!there.deleted&&there.updated!==base?.updated){
          // Somebody else saved in the meantime. Change only what was edited here.
          if(base&&!base.deleted){
            next={...there};let clash=false
            for(const k of new Set([...Object.keys(base),...Object.keys(record)]))if(k!=='updated'&&!same(base[k],record[k])){if(!same(there[k],base[k])&&!same(there[k],record[k]))clash=true;next[k]=record[k]}
            if(clash)lost.push(there)
          }else lost.push(there)
        }
        if(model(there))next={...next,...fixed(there)}
        const at=after(there?.updated),made=clean({...next,type,id,added:next.added||at,updated:at})
        if(!made)throw Object.assign(Error('Ugyldig oppføring'),{plain:true})
        return withLost({id,record:made,base:disk?.base,...(type==='thought'?{gitUpdated:disk?.gitUpdated}:{}),sha:disk?.sha,repo:disk?.repo,dirty:true},lost)
      })
      tell();return row.record
    },
    // Change a few fields of something that exists.
    edit(id,patch){const r=ws.get(id);return r?ws.save(r.type,{...r,...patch}):Promise.resolve(null)},
    // A deletion is remembered, so a copy on its way up or down cannot revive it.
    async remove(id){
      if(live.get(id)?.record.type==='dragon')throw Error('Bruk Mine drager for å fjerne en lagret drage.')
      if(live.get(id)?.record.type==='approval')throw Error('En vurdering kan ikke slettes. Trekk den tilbake i stedet.')
      if(model(live.get(id)?.record))throw Error('En modell kan ikke slettes. Arkiver den i stedet.')
      await change(id,disk=>disk&&{id,record:{id,type:disk.record.type,added:disk.record.added,updated:after(disk.record.updated),deleted:true},...(disk.record.type==='thought'?{base:disk.base,gitUpdated:disk.gitUpdated}:{}),sha:disk.sha,repo:disk.repo,dirty:true});tell()
    },
    // Something arrived from the shared repository.
    receive:(theirs,sha,repo,gitUpdated=theirs.updated)=>change(theirs.id,disk=>{
      const mine=disk&&clean(disk.record),lost=losers(disk),clear=(record,dirty,extra=[])=>withLost({id:theirs.id,record,base:light(theirs),sha,repo,dirty,...(theirs.type==='thought'?{gitUpdated}:{})},[...lost,...extra])
      if(local(theirs.type))return
      if(mine&&mine.type!==theirs.type)return
      if(disk?.localAnchor)return clear(theirs,false)
      // A verdict is written once. If two copies differ, every device must pick
      // the same one: a no before anything else, then a fixed order.
      if(mine?.type==='approval'&&!foreign(mine)&&(foreign(theirs)||!sameFacts(mine,theirs)))return theirs.type==='approval'&&!foreign(theirs)&&!theirs.deleted&&stricter(theirs,mine)?{id:theirs.id,record:theirs,sha,repo,dirty:false}:{...disk,sha,repo,dirty:true}
      let kept=false
      if(model(mine)&&!foreign(theirs)){
        // A publisher replacing or removing a private sheet invalidates its
        // grant. Retain the old bytes as a conflict, never publish them back.
        if(mine.kind==='concept-sheet'&&(theirs.deleted||!sameFacts({...mine,stage:null},{...theirs,stage:null})))
          return clear(theirs,false,[mine])
        if(theirs.deleted)return {...disk,sha,repo,dirty:true}
        // A publisher should use a fresh letter. If a set was replaced in
        // place, invalidate its old decision, retain the previous row and
        // never upload stale images in response to a read.
        if(mine.kind==='turnaround'&&theirs.kind==='turnaround'&&!sameFacts({files:mine.files},{files:theirs.files}))
          return clear(theirs,false,[mine])
        if(!sameFacts(fixed(mine),fixed(theirs))){theirs={...theirs,...fixed(mine)};kept=true}
      }
      if(!mine||(!disk.dirty&&disk.repo===repo))return clear(theirs,kept)
      if(foreign(mine)||foreign(theirs))return clear(mine.updated>theirs.updated?mine:theirs,mine.updated>theirs.updated)
      const m=disk.base&&disk.repo===repo&&!mine.deleted&&!theirs.deleted?mergeFields(disk.base,mine,theirs,after(mine.updated>theirs.updated?mine.updated:theirs.updated)):merge(mine,theirs)
      // The first upload of an offline restore drops the local restore flag.
      // Do not replay an older tombstone as a new conflict after that upload.
      if(disk.restored&&mine.type==='dragon'&&!mine.removed&&theirs.removed&&mine.updated>theirs.updated)
        return clear(mine,true)
      return clear(m.record,kept||m.record!==theirs,disk.restored&&m.record===theirs&&mine.type!=='dragon'?[]:[m.lost])
    }),
    // The repository has this record now. A later edit stays dirty.
    sent:(record,sha,repo)=>change(record.id,disk=>{
      if(!disk)return
      const {restored,...row}=disk
      return {...row,sha,repo,base:light(record),...(record.type==='thought'?{gitUpdated:record.updated}:{}),dirty:!same(clean(disk.record),clean(record))}
    }),
    // From a backup: the original date decides, so old copies never win.
    async restore(raw){
      const r=clean(raw);if(!r||r.deleted)return 'invalid'
      let used=false
      let wrong=false
      await change(r.id,disk=>{if(disk&&disk.record.type!==r.type){wrong=true;return}if(disk&&(disk.record.updated>=r.updated||r.type==='approval'))return;used=true;return withLost({id:r.id,record:model(disk?.record)?{...r,...fixed(disk.record)}:r,sha:disk?.sha,repo:disk?.repo,dirty:true,restored:true},[...losers(disk),(disk?.dirty||r.type==='dragon'&&disk&&!sameFacts(disk.record,r))?disk.record:null])})
      return wrong?'invalid':used?'used':'older'
    },
    async resolveThought({id,record,lost,index},choice){
      let copy
      await change(id,(disk,add)=>{
        const list=losers(disk),other=clean(list[index])
        if(record.type!=='thought'||other?.type!=='thought'||other.deleted||foreign(other)||foreign(record)||
          !same(clean(disk?.record),record)||!same(list[index],lost)||!['current','other','both'].includes(choice))
          throw Object.assign(Error('Notatet ble endret. Les begge tekstene på nytt.'),{plain:true})
        const kept=withLost(disk,list.filter((_,i)=>i!==index))
        if(choice==='other'){
          const {localAnchor,...row}=kept
          return {...row,record:{...other,updated:after(record.updated)},dirty:true}
        }
        if(choice==='both'){
          // A recovered copy never starts another request or changes a model decision.
          const at=after(),key=newId('thought'),{approval,take,by,history,...rest}=other
          const saved=take?[...history,{text:other.text,take,by,state:other.state,updated:other.updated}]:history
          copy={id:key,dirty:true,record:{...rest,id:key,state:'note',added:at,updated:at,history:saved}}
          add(copy)
        }
        return kept
      })
      if(copy)take(copy)
      tell()
      return copy?.id
    },
    // Drop one losing copy, or all of them.
    async settle(id,index){await change(id,disk=>disk&&withLost(disk,index==null?[]:losers(disk).filter((_,i)=>i!==index)));tell()},
    async addFile(blob){
      const hash=await digest(blob)
      try{await putFile(hash,blob)}catch(e){throw unsaved(e)}
      return hash
    },
    async hasFile(hash){return !!(await driver.get('files',hash))},
    // Derived pictures stay beside the verified file, never in synced records.
    // Removing a file removes its thumbnail, even when an older job finishes late.
    watchFiles(fn){fileWatchers.add(fn);return()=>fileWatchers.delete(fn)},
    async localPicture(hash,key){
      const item=await driver.get('files',hash)
      const picture=item?.pictures?.find(x=>x.key===key)?.picture
      if(thumbOk(picture))return picture
    },
    async keepPicture(hash,key,picture){
      if(!validHash(hash)||!validHash(key)||!thumbOk(picture))return
      // The same base file can also be an inspiration reference or use other textures.
      await driver.update('files',hash,item=>item?{...item,pictures:[{key,picture},...(item.pictures||[]).filter(x=>x.key!==key)].slice(0,3)}:null)
    },
    async file(hash){const f=await driver.get('files',hash);return f?.blob||(f?.bytes?new Blob([f.bytes],{type:f.type}):null)},
    // A download counts only when it is the file it claims to be.
    async keepFile(hash,blob){if(await digest(blob)!==hash)throw Error('Filen er skadet i den delte mappen.');await putFile(hash,blob)},
    // Remove files nothing points at. The answer comes from the disk, and new
    // files are spared: another tab may be about to save their reference.
    sweep:(age=day,retain=new Set())=>driver.sweep((f,rows)=>retain.has(f.hash)||(f.at||0)>Date.now()-age||rows.some(r=>foreign(r.record)||[r.record,...losers(r)].some(x=>filesOf(x).some(y=>y.hash===f.hash)))),
    pending:repo=>[...live.values()].filter(r=>!local(r.record.type)&&(r.record.deleted?r.dirty&&r.sha:r.dirty||(repo&&r.repo!==repo))).length,
    conflicts:()=>[...live.values()].flatMap(r=>losers(r).map((lost,index)=>({id:r.id,record:r.record,lost,index}))),
    watch(fn){watchers.add(fn);return()=>watchers.delete(fn)},changed:tell
  }
  return ws
}
