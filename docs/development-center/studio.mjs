// One workspace and one connection for the whole portal.
import {drafts as edits,validDrafts,useDraftStorage} from './drafts.mjs'
import {delivered} from './pipeline/deliveries.mjs'
import {readModel,reconcile} from './smart-sync.mjs'
import {openWorkspace,browserDriver,memoryDriver,filesOf,digest,validHash,clean} from './workspace.mjs'
import {github,sync} from './sync.mjs'
import {forSync} from './labs/versions.mjs'
import {state,el,fill,head,said} from './ui.mjs'
import {drafts} from './store.mjs'
import {canLock,createKey,lock,unlock} from './passkey.mjs'
import {readTrusted,saveTrusted,clearTrusted} from './trusted.mjs'
import {foreground} from './live.mjs'
import {prepareTests,pendingTests} from './pipeline/phone-results.mjs'
import {readCatalogue,privatePaths} from './production/registry.mjs'
import {readSetting,writeSetting,readSnapshot,writeSnapshot,retainedHashes,modelSnapshot,changes,planDownloads,cacheModels,predecessor,rotated,modelFromTree} from './smart-sync.mjs'

// The approval page is gone, and so is the GitHub key it kept on the phone.
try{localStorage.removeItem('dragon-isles-approve')}catch{}
const place='dragon-isles-reference-shelf'
let opening
export function studio(){
  return opening??=(async()=>{
    let ws
    try{ws=await openWorkspace(await browserDriver())}catch(e){if(e.reload)throw e;console.warn(e);ws=await openWorkspace(memoryDriver())}
    if(ws.driver==='browser'){navigator.storage?.persist?.().catch(()=>{});await adopt(ws).catch(e=>console.warn(e));ws.sweep(undefined,retainedHashes(cacheSettings())).catch(()=>{})}
    // A trusted-device choice is explicit; old passkeys are not silently bypassed.
    if(ws.driver==='browser'&&!connection()&&!lockedConnection())try{
      const restored=await readTrusted();if(restored){session=restored;mode='trusted'}
    }catch{report({state:'failed',text:'Kunne ikke åpne husket kobling. Koble til på nytt.'})}
    automatic(ws);smartAutomatic(ws);return ws
  })()
}
// Files added with the first version of the reference page move in once.
async function adopt(ws){
  const old=await drafts.all()
  for(const d of old){
    const id='ref-'+d.id.toLowerCase()
    if(ws.row(id)||!d.blob)continue
    try{const hash=await ws.addFile(d.blob);await ws.save('ref',{id,title:d.name,file:{hash,ext:d.file.split('.').pop().toLowerCase(),name:d.file,bytes:d.blob.size},thumb:d.thumb,take:d.note,categories:[],tags:[d.about],labs:[],priority:2,status:'New',added:d.added})}catch(e){console.warn(e)}
  }
  // The old shelf stays as it was, so nothing is lost if the copy fails.
}
// The GitHub key stays in this page's memory. If the owner wants the device to
// remember it, passkey protection or explicit trusted-device storage is available.
let session=null,mode='session',remote=null
// An automatic shell reload would erase a connection kept only in memory.
export const temporaryConnection=()=>!!session&&mode==='session'
const safe='dragon-isles-shared-folder',site=()=>location.hostname
let notices=null
if(typeof window!=='undefined'&&typeof BroadcastChannel==='function'){
  notices=new BroadcastChannel('dragon-isles-dev-studio-auth')
  notices.onmessage=e=>{
    if(e.data==='disconnect'){session=half=remote=null;phonePending=false;mode='session';report({state:'idle',at:0,text:'',retryAt:0})}
  }
}
export function connection(){
  // Earlier versions kept the key readable. Take it over once and clean up.
  try{for(const s of [sessionStorage,localStorage]){const c=JSON.parse(s.getItem(place));s.removeItem(place);if(!session&&c?.repo&&c?.key)session=c}}catch{}
  return session
}
export function lockedConnection(){try{const c=JSON.parse(localStorage.getItem(safe));return !session&&c?.repo&&c.box?.id?c:null}catch{return null}}
export async function openConnection(){const c=lockedConnection();if(c){session={repo:c.repo,key:await unlock(c.box,site(),c.repo)};mode='passkey';remote=null;report({state:'idle',at:0,text:'',retryAt:0})}return session}
export async function forget(){
  session=half=remote=null;phonePending=false;mode='session'
  try{localStorage.removeItem(safe)}catch{}
  await clearTrusted()
  notices?.postMessage('disconnect')
  if(running)await running.catch(()=>{})
  report({state:'idle',at:0,text:'',retryAt:0})
}
async function trustConnection(){
  if(!session)throw Error('Koble til først.')
  await saveTrusted(session)
  try{localStorage.removeItem(safe)}catch{}
  half=null;mode='trusted';report({state:auto.state,text:auto.text})
}
// This passkey opens the folder and nothing else.
// Phones allow one such question per tap. If the second is refused, "half" keeps
// the new passkey so that one more tap finishes the job.
let half=null
export const halfway=()=>!!half&&!!session
export async function rememberConnection(){
  half??=await createKey(site(),'Delt mappe')
  const box=await lock(session.key,site(),[half],session.repo)
  await clearTrusted();localStorage.setItem(safe,JSON.stringify({repo:session.repo,box}));half=null;mode='passkey'
}
export const isShared=(ws,id)=>{const r=ws.row(id);const c=connection();return !!r?.sha&&!r.dirty&&(!c||r.repo===c.repo)}
// Only a completed private commit can attest to this exact revision.
// Keep previous evidence distinct from the live local draft during retries.
export function shareInfo(ws,record){
  const c=connection(),online=globalThis.navigator?.onLine!==false
  const head=c&&remote?.name===c.repo?remote:null
  const known=!!head?.versions&&online&&auto.state==='done'
  const checked=head?.checked
  const time=checked?new Date(checked).toLocaleTimeString('nb-NO',{hour:'2-digit',minute:'2-digit'}):''
  const previous=record&&head?.versions?.get(record.id)
  const row=record&&ws.row(record.id)
  const matches=!!previous&&previous.updated===(row?.gitUpdated||record.updated)&&Date.parse(previous.updated)===Date.parse(record.updated)&&previous.state===record.state&&
    row?.repo===c.repo&&row.sha===previous.sha&&!row.dirty
  const shared=known&&matches
  let label=!c?(lockedConnection()?'Privat mappe låst':'Bare på denne enheten'):
    !online?'Uten nett':auto.state==='failed'?'Synkronisering feilet':auto.state==='partial'?'Delvis synkronisert':
    known?'Delt mappe synkronisert':'Sjekker deling …'
  if(record){
    if(shared)label=record.state==='queued'?'Delt · klar for AI':'Delt'
    else if(matches)label='Sist delt '+time+' · kan ikke bekrefte nå'
    else if(previous?.state==='queued'||row?.base?.state==='queued')label='Endring venter · forrige versjon kan fortsatt ligge i AI-køen'
    else if(row?.dirty||!row?.sha)label=c?'Venter på deling':'Kun lokalt · venter på deling'
    else label='Deling ikke bekreftet'
  }
  return {known,shared,label,checked,previousQueued:!matches&&(previous?.state==='queued'||row?.base?.state==='queued')}
}

export async function fetchFile(ws,ref){
  const here=await ws.file(ref.file.hash)
  if(here)return here
  const c=connection()
  if(!c)throw Error(lockedConnection()?'Filen ligger i den delte mappen. Lås den opp under Lagring og deling.':'Filen ligger på en annen enhet. Koble til den delte mappen for å hente den.')
  const blob=await github(c.repo,c.key).call('/contents/files/'+ref.file.hash+'.'+ref.file.ext,'GET',null,true)
  try{await ws.keepFile(ref.file.hash,blob)}catch(e){if(/skadet/.test(e.message))throw e}
  return blob
}
// Received measurements live only in the authenticated session. In particular,
// they never become local phone evidence that could be sent to another folder.
let phonePending=false
const projectFolder=name=>!!name&&name.toLowerCase()===state.data?.references?.repo?.toLowerCase()
export function phoneResult(family,local){
  const connected=projectFolder(session?.repo),entry=connected&&remote?.name===session.repo?remote.tests?.[family]:null
  const shared=entry?.latest
  const pending=local&&!entry?.shared?.has(JSON.stringify(local))
  const row=!local||shared?.at>local.at?shared:local
  const status=entry?.blocked?'Delt måling kunne ikke leses. Lokale data beholdes.':
    !connected?'Kun på enheten · koble til privat mappe':
    !pending&&shared?'Synkronisert':
    auto.state==='failed'||navigator.onLine===false?'Lagret på enheten · venter på nett eller tilkobling':
    auto.state==='busy'?'Synkroniserer …':'Lagret på enheten · venter på deling'
  return {row,status,connected}
}
let running=null
export const syncInProgress=()=>!!running
export function syncNow(ws,progress){
  const c=connection()
  if(!c)return Promise.reject(Error('Koble til den delte mappen først.'))
  const work=()=>{
    // A stale tab must not keep posting after a disconnect or a folder change.
    const hub=github(c.repo,c.key,(...args)=>{
      if(connection()!==c)throw Error('Koblingen er endret.')
      return fetch(...args)
    })
    return sync(ws,hub,{
      labs:()=>forSync(ws),extra:async()=>(await import('./pipeline/ai.mjs')).assetPages(ws),
      progress,measurements:(head,api,tree,name)=>projectFolder(c.repo)&&projectFolder(name)
        ?prepareTests(head,api,tree):undefined,
      onHead:h=>{
        if(connection()!==c)return
        if(h.files)access={session:c,files:h.files,at:Date.now()}
        remote={...h,checked:Date.now(),versions:new Map(h.thoughts.map(r=>[r.id,r]))}
        phonePending=false
        report({})
      }
    })
  }
  // One tab at a time.
  if(running)return running
  running=(navigator.locks?navigator.locks.request('dragon-isles-sync',work):work()).finally(()=>{running=null})
  report({state:'busy',text:''})
  return running
}
// Once the folder is open, everything saved goes out by itself a moment later.
// The same picture is never sent twice, so a refusal cannot turn into a loop.
export const auto={state:'idle',at:0,text:'',retryAt:0,watch:new Set()}
const report=x=>{Object.assign(auto,x);for(const w of [...auto.watch])w()}
const modelRetryAt=new WeakMap()
const failedSync=(e,c)=>{
  if(connection()!==c)return
  const retryAt=e.status===401||e.status===404?Infinity:Date.now()+Math.max(60,e.wait||0)*1000
  // Upload-only failures must not stop independent model reads.
  if([401,403,404,429].includes(e.status)||e.wait)modelRetryAt.set(c,retryAt)
  report({state:'failed',text:e.message,retryAt})
}
export async function quietSync(ws){
  const c=connection();if(!c)return null
  if(navigator.onLine===false){report({state:'failed',text:'Uten nett · prøver igjen når nettet er tilbake.'});return null}
  if(running)return running.catch(()=>null)
  report({state:'busy',text:''})
  try{
    const r=await syncNow(ws)
    if(connection()===c){
      modelRetryAt.delete(c)
      const incomplete=r.unreadable+r.refused+r.missing
      report({state:incomplete?'partial':'done',at:Date.now(),retryAt:0,text:incomplete?'Delvis synkronisert · kontroller Lagring og sikkerhetskopi.':''})
      void warmModels(ws)
    }
    return r
  }
  catch(e){console.warn(e);failedSync(e,c);return null}
}
function automatic(ws){
  let timer,tried=''
  const picture=()=>ws.rows().filter(r=>r.dirty).map(r=>r.record.id+r.record.updated).sort().join()
  const poll=async()=>{
    const c=connection()
    if(!c||running||Date.now()<auto.retryAt)return
    // One ref check when idle. Only changed content or local edits need a full sync.
    try{
      if(remote?.name===c.repo&&!ws.pending(c.repo)&&(!projectFolder(c.repo)||!await pendingTests(remote.tests))){
        const hub=github(c.repo,c.key),r=await hub.call('/git/ref/heads/'+encodeURIComponent(remote.branch))
        if(connection()!==c)return
        if(r.object?.sha===remote?.sha&&auto.state!=='partial'){
          remote.checked=Date.now()
          report({state:'done',at:remote.checked,retryAt:0,text:''});return
        }
      }
      if(connection()===c)await quietSync(ws)
    }catch(e){failedSync(e,c)}
  }
  addEventListener('offline',()=>report({state:'failed',text:'Uten nett · prøver igjen når nettet er tilbake.'}))
  addEventListener('online',()=>{if(auto.state==='failed'&&Number.isFinite(auto.retryAt))report({retryAt:0})})
  const live=foreground(poll,{interval:45000})
  // A BFCache return needs its timer again; don't destroy it on suspension.
  const schedule=()=>{
    clearTimeout(timer)
    timer=setTimeout(async()=>{
      const c=connection()
      if(!c||!active()||Date.now()<auto.retryAt)return
      // A note can be saved during the previous upload. Recheck once it
      // finishes, even if the save happened after its snapshot was taken.
      if(running)await running.catch(()=>{})
      if(connection()!==c||!active()||Date.now()<auto.retryAt||!ws.pending(c.repo))return
      const now=picture()
      if(!now||now===tried)return
      tried=now
      await quietSync(ws)
    },1200)
  }
  // The Creator uses its own IndexedDB store. A save can land after a
  // workspace snapshot. Wait for that commit, then check the active head.
  let testTimer
  const checkTests=()=>{
    clearTimeout(testTimer)
    testTimer=setTimeout(async()=>{
      const c=connection()
      if(!projectFolder(c?.repo)||!active()||Date.now()<auto.retryAt)return
      if(running)await running.catch(()=>{})
      if(connection()!==c||!active()||Date.now()<auto.retryAt)return
      if(!await pendingTests(remote?.name===c.repo?remote.tests:null))return
      if(connection()!==c||!active())return
      phonePending=true
      await quietSync(ws)
    },300)
  }
  addEventListener('message',e=>{
    if(e.origin===location.origin&&e.data?.type==='creator-measured'&&e.source&&
      e.source===document.querySelector('.creator-page iframe')?.contentWindow)checkTests()
  })
  addEventListener('hashchange',e=>{
    if(e.oldURL?.includes('#creator')||location.hash.startsWith('#pipeline'))checkTests()
  })
  ws.watch(schedule)
  void live.tick(true).catch(()=>{})
}
// Five-minute freshness window belongs to the header, not to the evidence
// that a particular comment revision was shared. Offline/errors are explicit.
export function headerSyncState({connected,online,state,at,pending=false,busy=false,now=Date.now()}){
  if(!connected||!online)return 'not-synced'
  if(busy||state==='busy')return 'syncing'
  if(state!=='done'||pending||!Number.isFinite(at)||at<=0||now-at>300000)return 'not-synced'
  return 'synced'
}
export function mountHeaderSync(ws,box){
  if(!box)return
  const names={synced:'Synced',syncing:'Syncing','not-synced':'Not synced'}
  const label=box.querySelector('#header-sync-time')
  function draw(){
    // The header only observes the restored session. connection() migrates
    // (and removes) legacy storage, so it must not run in a visibility timer.
    const c=session,now=Date.now(),at=auto.at
    const next=headerSyncState({connected:!!c,online:navigator.onLine!==false,state:auto.state,at,
      pending:!!(c&&(phonePending||ws.pending(c.repo))),busy:syncInProgress(),now})
    const minutes=at?Math.max(0,Math.floor((now-at)/60000)):null
    const time=minutes===null?'–':minutes<1?'Nå':minutes<60?minutes+' min siden':minutes<1440?Math.floor(minutes/60)+' t siden':Math.floor(minutes/1440)+' d siden'
    const description=names[next]+' · '+(at?'Sist sjekket '+time:'Ingen sjekk ennå')
    box.dataset.sync=next
    label.textContent=time
    box.title=description;box.setAttribute('aria-label',description)
    box.setAttribute('href',c?'#lagring':'#lagring?koble')
  }
  auto.watch.add(draw);const off=ws.watch(draw)
  const timer=setInterval(draw,5000)
  addEventListener('online',draw);addEventListener('offline',draw);document.addEventListener('visibilitychange',draw)
  draw()
  return ()=>{clearInterval(timer);off();auto.watch.delete(draw);removeEventListener('online',draw);removeEventListener('offline',draw);document.removeEventListener('visibilitychange',draw)}
}
// The model cache is independent of the metadata sync. A release may contain
// a new model even if the private workspace commit has not changed.
export const cacheSettings=()=>{try{return localStorage}catch{return null}}
useDraftStorage(cacheSettings)
const smartState={state:'idle',ready:0,total:0,downloaded:0,failed:0,delta:null,model:''}
let warming=null,warmContext=null,rerun=false,fullCursor=0,previousMode=null,coldHead=null
const cold=new Map(),verifiedCache=new Set()
const smartReport=x=>{Object.assign(smartState,x);report({})}
const active=()=>document.visibilityState!=='hidden'&&navigator.onLine!==false
let selectedHash,access
export const fileAccess=()=>access?.session&&access.session===connection()&&navigator.onLine!==false?access.files:null
export async function openModelFile(ws,m){
  const c=connection()
  selectedHash=m.file.sha256
  const current=()=>connection()===c
  try{
    const blob=await readModel(ws,m,async model=>{
      if(!c||!active())throw Error('Filen er ikke lagret på enheten.')
      const hub=github(c.repo,c.key,(...args)=>{if(!current())throw Error('Kobling endret.');return fetch(...args)})
      const repo=await hub.inspect(),head=await hub.head(repo.default_branch||'main')
      return modelFromTree(hub,head,model)
    },{scope:c||ws,current})
    verifiedCache.add(m.file.sha256)
    return blob
  }catch(e){
    if(e.verifiedBlob){smartReport({state:'partial',failed:1});return e.verifiedBlob}
    throw e
  }
}
export async function lastGood(ws,m){
  const prev=readSnapshot(cacheSettings())?.fallbacks?.[m.id]
  if(!validHash(prev)||prev===m.file.sha256)return null
  const blob=await ws.file(prev)
  return blob&&await digest(blob)===prev?{blob,hash:prev}:null
}
function choices(c){
  const [route,query]=(globalThis.location?.hash||'').slice(1).split('?'),q=new URLSearchParams(query)
  const lookup=k=>c.all.find(m=>m.id+'@'+m.version===k)?.file.sha256
  const selected=delivered(c).current.find(m=>route==='pipeline/'+m.architecture&&m.stage===(q.get('age')||'adult'))
  return delivered(c,{review:route.startsWith('playground/')?lookup(route.slice(11)):null,
    selected:selected?.file.sha256||selectedHash,comparison:lookup(q.get('mot'))})
}
export function warmModels(ws){
  if(ws.driver!=='browser'||!active())return Promise.resolve()
  // The read-only model pass inspects the private repo for itself. Waiting
  // for onHead here also waited for every upload, including failed uploads.
  const c=connection(),mode=readSetting(cacheSettings()),ready=!!c&&Date.now()>=(modelRetryAt.get(c)||0)
  if(warming){if(warmContext?.c!==c||warmContext?.mode!==mode||warmContext?.ready!==ready)rerun=true;return warming}
  warmContext={c,mode,ready}
  // Capture the exact connection and mode: a logout or setting change must
  // stop requests before the next private file, not continue with stale keys.
  const current=()=>active()&&connection()===c&&readSetting(cacheSettings())===mode
  const work=async()=>{
    if(!current())return
    const catalog=choices(await readCatalogue({fallback:false}))
    if(!current())return
    const before=readSnapshot(cacheSettings()),next=modelSnapshot(catalog),delta=changes(before?.current,next)
    const changed=delta.added.length+delta.replaced.length+delta.removed.length
    const last=changed?delta:before?.delta||null
    const hub=ready&&github(c.repo,c.key,(...args)=>{if(!current())throw Error('Koblingen er endret.');return fetch(...args)})
    let head
    if(hub&&(!changed||!before)&&fileAccess()&&Date.now()-access.at<40000)head={files:access.files}
    else if(hub&&mode!=='minimal'){
      const repo=await hub.inspect()
      head=await hub.head(repo.default_branch||'main')
      if(!current())return
      access={session:c,files:head&&new Map([...head.files].filter(([p])=>p.startsWith('files/')||p.startsWith('rigged/'))),at:Date.now()}
    }
    const eligible=m=>!head||privatePaths(m).some(path=>head.files.has(path))||verifiedCache.has(m.file.sha256)
    const filtered={...catalog,all:catalog.all.filter(eligible),current:catalog.current.filter(eligible),
      priority:catalog.priority.filter(eligible),focus:catalog.focus&&eligible(catalog.focus)?catalog.focus:null}
    const models=planDownloads(filtered,mode)
    if(changed||previousMode!==mode)fullCursor=0
    previousMode=mode
    const order=mode==='full'?rotated(models,fullCursor):models
    const positions=new Map(models.map((m,i)=>[m.file.sha256,i]))
    smartReport({state:'busy',total:models.length,ready:0,failed:0,model:'',delta:last})
    let available=96*1048576
    try{
      const estimate=await navigator.storage?.estimate?.()
      if(Number.isFinite(estimate?.quota)&&Number.isFinite(estimate?.usage))
        available=Math.max(0,Math.floor((estimate.quota-estimate.usage)*.8)-16*1048576)
    }catch{}
    const headKey=ready&&remote?.name===c.repo?remote.sha:null
    if(headKey!==coldHead){cold.clear();coldHead=headKey}
    for(const [h,until] of cold)if(until<=Date.now())cold.delete(h)
    const result=await cacheModels(ws,order,m=>{if(mode==='full')fullCursor=(positions.get(m.file.sha256)+1)%models.length;return modelFromTree(hub,head,m)},{
      sharedScope:c,available,current,verified:verifiedCache,skip:m=>!ready||(cold.get(m.file.sha256)||0)>Date.now(),
      progress:r=>smartReport({ready:r.ready,model:r.model}),
      onFailure:(m,e)=>cold.set(m.file.sha256,Date.now()+Math.max(120000,(e.wait||0)*1000))
    })
    if(!current())return
    const pins=new Set([...catalog.current,...models].map(m=>m.file.sha256))
    const present=[]
    for(const m of new Map([...catalog.all,...models].map(m=>[m.file.sha256,m])).values()){
      if(!current())return
      const b=await ws.file(m.file.sha256)
      if(b?.size===m.file.bytes&&(verifiedCache.has(m.file.sha256)||await digest(b)===m.file.sha256)){
        verifiedCache.add(m.file.sha256);present.push(m)
      }else verifiedCache.delete(m.file.sha256)
    }
    smartState.bytes=present.reduce((total,m)=>total+m.file.bytes,0)
    smartState.names=present.map(m=>m.architecture+' · '+m.stage)
    smartState.waiting=models.filter(m=>!verifiedCache.has(m.file.sha256)).map(m=>m.architecture+' · '+m.stage)
    // Preserve a cached predecessor on a failed replacement. Only keep a
    // fallback for models selected by the current policy; originals and owner
    // records are never managed by this cache.
    const fallbacks={}
    for(const m of catalog.current){
      if(verifiedCache.has(m.file.sha256))continue
      const hash=await predecessor(ws,before,m)
      if(hash){pins.add(hash);fallbacks[m.id]=hash}
    }
    if(!current())return
    writeSnapshot({current:next,pins:[...pins],fallbacks,delta:last},cacheSettings())
    smartReport({state:result.failed?'partial':'done',ready:result.ready,total:models.length,failed:result.failed,downloaded:result.downloaded,model:'',delta:last,deferred:result.deferred})
    // Cached bytes alone do not make new approvals or create dirty records.
    if(result.downloaded||changed)ws.changed()
  }
  const locked=()=>navigator.locks?navigator.locks.request('dragon-isles-model-cache',work):work()
  warming=locked().catch(()=>smartReport({state:'offline',model:''})).finally(()=>{warming=null;warmContext=null;if(smartState.state==='busy')smartReport({state:'idle',model:''});if(rerun){rerun=false;void warmModels(ws)}})
  return warming
}
// A manual refresh must see deliveries made after an in-flight read started.
async function refreshModels(ws){
  const session=connection()
  while(warming)await warming
  if(connection()!==session)return
  cold.clear();access=null
  return warmModels(ws)
}
function smartAutomatic(ws){
  const live=foreground(()=>warmModels(ws),{interval:45000})
  void live.tick(true).catch(()=>{})
}
const smartLine=()=>{
  const s=smartState,mode=readSetting(cacheSettings())
  if(mode==='minimal')return '3D-filer: ved behov'
  if(s.state==='busy')return '3D-filer: laster '+(s.model||'oversikt')+' i bakgrunnen'
  if(s.state==='offline')return '3D-filer: register utilgjengelig · lokale filer beholdes'
  if(s.state==='idle')return '3D-filer: Smart Sync klar'
  return '3D-filer: '+s.ready+' av '+s.total+' lagret lokalt'+(s.failed?' · '+s.failed+' kunne ikke hentes':'')+(s.deferred?' · '+s.deferred+' venter':'')
}
function smartPanel(ws){
  const box=el('section',{class:'sharing'})
  const select=el('select',{id:'smart-sync-mode',onchange:e=>{
    writeSetting(e.target.value,cacheSettings());smartReport({state:'idle',model:''})
    // A running pass observes the new setting and stops before saving.
    void warmModels(ws)
  }},[['smart','Smart (anbefalt)'],['full','Alle aktive 3D-modeller'],['minimal','Kun ved behov']].map(([value,label])=>el('option',{value,selected:value===readSetting(cacheSettings())},label)))
  const status=el('p',{role:'status',class:'fine'}),delta=el('div',{}),run=el('button',{type:'button',onclick:()=>{
    if(!connection()&&readSetting(cacheSettings())!=='minimal'){
      const panel=box.parentElement.querySelector('details.setup')
      if(panel){panel.open=true;panel.querySelector('summary').focus()}
      else box.parentElement.querySelector('.sharing button.gold')?.focus()
      return
    }
    void refreshModels(ws)
  }},'Hent 3D-filer nå')
  const storage=el('details',{}),summary=el('summary'),details=el('p')
  storage.append(summary,details)
  const update=()=>{
    const s=smartState
    summary.textContent='Kontrollert 3D-utvalg · '+(s.bytes?megabytes(s.bytes):'ingen måling')
    details.textContent='Klart uten nett i åpen app: '+(s.names?.join(', ')||'ingen bekreftet')+'. Venter: '+(s.waiting?.join(', ')||'ingen i utvalget')+'.'
    status.textContent=smartLine();run.textContent=readSetting(cacheSettings())==='minimal'?'Sjekk modellregisteret nå':connection()?'Hent 3D-filer nå':lockedConnection()?'Lås opp for å hente modeller':'Koble til for å hente modeller'
    const d=smartState.delta||readSnapshot(cacheSettings())?.delta
    fill(delta,d&&(d.replaced.length||d.added.length||d.removed.length)?el('details',{},
      el('summary',{},'Siste registerendring: '+d.replaced.length+' erstattet, '+d.added.length+' nye, '+d.removed.length+' utgått'),
      el('ul',{},[...d.replaced.map(x=>x.id+' · v'+x.from+' → v'+x.to+(x.from===x.to?' (nye bytes '+String(x.fromHash||'').slice(0,8)+' → '+String(x.toHash||'').slice(0,8)+')':'')),...d.added.map(x=>x.id+' · v'+x.to+' ny'),...d.removed.map(x=>x.id+' · v'+x.from+' utgått')].slice(0,30).map(t=>el('li',{},t)))):null)
  }
  const watch=()=>{if(box.isConnected)update()}
  auto.watch.add(watch);addEventListener('hashchange',()=>auto.watch.delete(watch),{once:true})
  fill(box,el('h2',{},'Smart Sync'),el('label',{for:'smart-sync-mode'},'Lagring på denne enheten'),select,
    status,storage,delta,el('p',{class:'fine'},'Henting skjer mens appen er åpen og den private mappen er tilgjengelig. Nye versjoner endrer ikke dine godkjenninger. Kilde- og Blender-filer ligger utenfor mobilen.'),
    run)
  update();return box
}
// One line that says whether Claude has the latest, and gets what is new.
export function syncBar(ws){
  const box=el('div',{class:'syncbar'})
  function draw(){
    const open=connection(),shut=lockedConnection(),failed=auto.state==='failed'||auto.state==='partial',pending=open&&ws.pending(open.repo)
    const go=el('button',{type:'button',class:shut?'gold':null,disabled:auto.state==='busy',onclick:async()=>{go.disabled=true;try{if(!connection())await openConnection()}catch(e){said(e.message);go.disabled=false;return}quietSync(ws)}},shut?'Lås opp og hent nytt':'Hent nytt')
    fill(box,open||shut?[el('span',{role:'status'},auto.state==='busy'?'Synkroniserer …':failed?auto.text:shut?'Privat mappe er låst · appen oppdateres likevel':pending?pending+(pending===1?' endring venter':' endringer venter'):'Automatisk synkronisering'),go]:[el('span',{},'Modeller og kommentarer'),el('a',{class:'button',href:'#lagring'},'Del med Claude')])
  }
  const mine=()=>{if(box.isConnected)draw()},off=ws.watch(mine);auto.watch.add(mine);addEventListener('hashchange',()=>{off();auto.watch.delete(mine)},{once:true})
  draw();if(connection()&&auto.state!=='busy'&&Date.now()>=auto.retryAt&&Date.now()-auto.at>120000)queueMicrotask(()=>quietSync(ws))
  const info=el('p',{class:'fine',role:'status'},smartLine()),update=()=>{if(info.isConnected)info.textContent=smartLine()}
  auto.watch.add(update);addEventListener('hashchange',()=>auto.watch.delete(update),{once:true})
  return el('div',{},box,info)
}
// A backup is one line of text about the content, then the files as they are.
// Nothing is unpacked in memory, so a large library fits on a phone.
const seal='dragon-isles-backup 2\n'
export async function backup(ws){
  const hashes=new Set(),parts=[],files=[];let missing=0
  for(const row of ws.rows())for(const x of [row.record,...[row.lost||[]].flat()])for(const f of filesOf(x)){
    if(hashes.has(f.hash))continue
    hashes.add(f.hash)
    const b=await ws.file(f.hash);if(b){if(await digest(b)!==f.hash)throw Error('Skadet lokal fil. Originalen er beholdt.');files.push({hash:f.hash,type:b.type,size:b.size});parts.push(b)}else missing++
  }
  const head=new TextEncoder().encode(JSON.stringify({kind:'dragon-isles-workspace',version:2,made:new Date().toISOString(),records:ws.rows().map(r=>r.record).filter(r=>!r.deleted),removed:ws.rows().filter(r=>r.record.deleted&&r.lost?.length).map(r=>r.record),conflicts:ws.conflicts().map(r=>r.lost),edits:edits.list(),files}))
  return Object.assign(new Blob([seal,String(head.length).padStart(12,'0')+'\n',head,...parts],{type:'application/octet-stream'}),{missing})
}
async function open(file){
  if(await file.slice(0,seal.length).text()!==seal){
    // The first format was one JSON text with the files inside.
    let d;try{d=JSON.parse(await file.text())}catch{}
    if(d?.kind!=='dragon-isles-workspace')throw Error('Dette er ikke en sikkerhetskopi fra Development Center.')
    return {records:d.records,files:[d.files||[]].flat().map(f=>({hash:f.hash,blob:new Blob([Uint8Array.from(atob(f.data),c=>c.charCodeAt(0))],{type:f.type})}))}
  }
  const at=seal.length+13,size=Number(await file.slice(seal.length,at-1).text()),d=JSON.parse(await file.slice(at,at+size).text())
  if(d.kind!=='dragon-isles-workspace'||d.version!==2)throw Error('Kopien er laget med en nyere utgave av portalen. Last siden på nytt og prøv igjen.')
  let from=at+size
  const files=d.files.map(f=>{
    if(!validHash(f.hash)||!Number.isSafeInteger(f.size)||f.size<0)throw Error('Ugyldig filoversikt.')
    const a=from;from+=f.size
    return {hash:f.hash,blob:file.slice(a,from,f.type)}
  })
  if(from!==file.size)throw Error('Kopien har feil lengde.')
  return {records:d.records,removed:d.removed||[],conflicts:d.conflicts||[],edits:d.edits||[],files}
}
export async function verifyBackup(file,progress=()=>{}){
  const d=await open(file)
  if(!Array.isArray(d.records)||!d.records.every(r=>clean(r))||!Array.isArray(d.conflicts||[])||!(d.conflicts||[]).every(r=>clean(r))||!validDrafts(d.edits||[]))throw Error('Ugyldige oppføringer.')
  const removed=d.removed||[]
  if(!Array.isArray(removed)||!removed.every(r=>clean(r)?.deleted&&d.conflicts.some(x=>x.id===r.id)))throw Error('Ugyldig konflikthistorikk.')
  const ids=new Map([...d.records,...removed].map(r=>[r.id,r.type]))
  if(ids.size!==d.records.length+removed.length||(d.conflicts||[]).some(r=>ids.get(r.id)!==r.type))throw Error('Ugyldige versjoner eller konflikter.')
  const expected=new Map()
  for(const f of [...d.records,...(d.conflicts||[])].flatMap(filesOf)){
    if(expected.get(f.hash)>0&&f.bytes>0&&expected.get(f.hash)!==f.bytes)throw Error('Ulik størrelse for samme fil.')
    expected.set(f.hash,f.bytes||expected.get(f.hash)||0)
  }
  let n=0
  for(const {hash,blob} of d.files){
    progress('Kontrollerer fil '+(++n)+' av '+d.files.length+' …')
    const actual=await digest(blob)
    if((hash!==undefined&&hash!==actual)||!expected.has(actual)||(expected.get(actual)>0&&expected.get(actual)!==blob.size))
      throw Error('Feil størrelse eller SHA-256. Ingen filer er lagt inn.')
    expected.delete(actual)
  }
  return {...d,missing:expected.size}
}
export async function restore(ws,file,progress=()=>{}){
  const d=await verifyBackup(file,progress),count={used:0,older:0,invalid:0}
  for(const {blob} of d.files)await ws.addFile(blob)
  for(const r of d.records)count[await ws.restore(r)]++
  for(const r of d.conflicts||[])await ws.restoreConflict(r,d.removed?.find(x=>x.id===r.id))
  edits.restore(d.edits||[])
  if(d.missing)count.missing=d.missing
  ws.changed()
  return count
}
// The sync panel. It sits on the inspiration page and in the design notes.
export function sharing(ws){
  const say=el('p',{class:'count said',role:'status'}),box=el('div',{class:'sharing'})
  let off=()=>{}
  function draw(){
    const c=connection(),shut=lockedConnection(),waiting=ws.pending(c?.repo),clash=ws.conflicts()
    const run=el('button',{type:'button',class:'gold',onclick:async()=>{
      run.disabled=true
      try{const r=await syncNow(ws,t=>{say.textContent=t})
        if(connection()===c)report({state:r.unreadable+r.refused+r.missing?'partial':'done',at:Date.now(),retryAt:0,text:''})
        say.textContent='Synkronisert. Hentet '+r.received+' og delte '+r.sent+(r.files?', med '+r.files+(r.files===1?' fil.':' filer.'):'.')+(r.unreadable?' '+r.unreadable+(r.unreadable===1?' oppføring':' oppføringer')+' i mappen kunne ikke leses. Be Claude se på det.':'')+(r.missing?' '+r.missing+(r.missing===1?' fil mangler på denne enheten og er ikke delt.':' filer mangler på denne enheten og er ikke delt.'):'')+(r.refused?' '+r.refused+(r.refused===1?' stor fil':' store filer')+' ble ikke tatt imot av GitHub og ligger bare her. Lag en mindre utgave.':'')}
      catch(e){failedSync(e,c);say.textContent=e.message}
      draw()
    }},'Synkroniser nå')
    const file=el('input',{type:'file',id:'kopi',accept:'.dragonbackup,.json,application/json,application/octet-stream',onchange:async()=>{
      try{const n=await restore(ws,file.files[0],t=>{say.textContent=t});say.textContent=n.used+(n.used===1?' ting er hentet inn: bilder, notater og valg.':' ting er hentet inn: bilder, notater og valg.')+(n.older?' '+n.older+' var nyere eller slettet her, og ble ikke endret.':'')+(n.invalid?' '+n.invalid+' kunne ikke leses.':'');said(n.missing?n.missing+' filer mangler i kopien.':n.used?'Kopien er hentet inn.':'Alt i kopien fantes her fra før.')}catch(e){say.textContent=e.message||'Filen kunne ikke leses.'}
      file.value='';draw()
    }})
    fill(box,
      ws.driver==='memory'&&el('p',{class:'notice'},'Nettleseren lar oss ikke lagre på enheten. Alt forsvinner når du lukker siden, med mindre du synkroniserer eller laster ned en sikkerhetskopi.'),
      c?el('p',{},'Koblet til ',el('code',{},c.repo),'. ',mode==='trusted'?'Husket uten Face ID. ':'',waiting?waiting+(waiting===1?' endring venter':' endringer venter')+' på å bli delt.':'Alt på denne enheten er delt.'):el('p',{},'Alt lagres på denne enheten. ',waiting?waiting+(waiting===1?' lagret ting':' lagrede ting')+', som bilder, notater og oppdrag, er ikke delt med Claude, ChatGPT eller andre enheter ennå.':''),
      shut&&el('div',{class:'actions'},el('button',{type:'button',class:'gold',onclick:async()=>{try{await openConnection();draw();box.querySelector('.gold')?.click()}catch(e){say.textContent=e.message}}},'Lås opp og synkroniser'),el('button',{type:'button',onclick:async()=>{try{await forget();draw()}catch(e){say.textContent=e.message}}},'Glem koblingen')),
      ws.newer()>0&&el('p',{class:'notice'},'Noe her er laget med en nyere utgave av portalen. Det er trygt lagret. Last siden på nytt for å se det.'),
      clash.length>0&&el('details',{open:true},el('summary',{},clash.length+(clash.length===1?' oppføring ble endret':' oppføringer ble endret')+' to steder'),clash.map(r=>el('div',{class:'clash'},el('p',{},'«'+(r.lost.title||r.lost.name||'Oppføring')+'»: vi beholdt den nyeste.'),el('div',{class:'actions'},el('button',{type:'button',onclick:async()=>{await ws.save(r.lost.type,{...ws.get(r.id),...r.lost,...(r.lost.type==='thought'?{updated:r.record.updated}:{}),...(r.lost.type==='version'?{stage:ws.get(r.id)?.stage}:{})});await ws.settle(r.id,r.index);draw()}},'Bruk den andre'),el('button',{type:'button',onclick:async()=>{await ws.settle(r.id,r.index);draw()}},'Behold denne'))))),
      // A sync can finish between opening this panel and tapping its button.
      // Keep the actual disclosure open without changing the user's choice.
      c&&mode!=='trusted'&&(box.querySelector('details[data-trust]')||el('details',{class:'setup','data-trust':''},el('summary',{},'Automatisk på denne enheten uten Face ID'),
        el('p',{class:'notice'},'Velg bare på din egen låste telefon. Nøkkelen er kryptert i nettleseren, men kode eller andre som får tilgang til den åpne enheten kan bruke den. Face ID er sikrere. Bruk en utløpende nøkkel som bare gjelder den private ressursmappen.'),
        el('button',{type:'button',onclick:async()=>{try{await trustConnection();say.textContent='Husket uten Face ID. Oppdateres automatisk når appen er åpen.';draw();quietSync(ws)}catch(e){say.textContent=e.message}}},'Husk uten Face ID'))),
      say,
      el('div',{class:'actions'},c&&run,c&&(halfway()||mode==='trusted')&&canLock()&&el('button',{type:'button',onclick:async()=>{try{await rememberConnection();say.textContent='Koblet til og husket. Neste gang låser du opp med ansikt, fingeravtrykk eller skjermlås.'}catch(e){say.textContent=e.message}draw()}},'Husk koblingen'),
        el('button',{type:'button',onclick:async()=>{try{say.textContent='Lager kopien …';const b=await backup(ws),url=URL.createObjectURL(b);el('a',{href:url,download:'dragon-isles-'+new Date().toISOString().slice(0,10)+'.dragonbackup'}).click();setTimeout(()=>URL.revokeObjectURL(url),600000);say.textContent='Kopien er klar, '+megabytes(b.size)+'.'+(b.missing?' '+b.missing+(b.missing===1?' fil':' filer')+' ligger på en annen enhet og er ikke med.':'')}catch(e){console.warn(e);say.textContent='Kopien kunne ikke lages. Frigjør plass og prøv igjen.'}}},'Last ned sikkerhetskopi'),
        el('label',{class:'filebutton',for:'kopi'},'Hent inn kopi'),file,
        c&&el('button',{type:'button',onclick:async()=>{try{await forget();say.textContent='Koblingen er fjernet fra denne enheten.';draw()}catch(e){say.textContent='Kunne ikke fjerne den huskede nøkkelen. Prøv igjen.'}}},'Koble fra')),
      !c&&!shut&&setup())
  }
  function setup(){
    const repo=el('input',{id:'repo',value:state.data.references.repo,autocapitalize:'none',autocomplete:'off',spellcheck:'false'}),key=el('input',{id:'nokkel',type:'password',autocomplete:'off'}),keep=el('input',{type:'checkbox',id:'husk',disabled:!canLock()})
    const err=el('p',{class:'count said',role:'status'}),go=el('button',{type:'submit',class:'gold'},'Koble til')
    return el('details',{class:'setup'},el('summary',{},'Del med Claude, ChatGPT og andre enheter'),
      el('p',{},'Delingen går gjennom et privat område på GitHub. Be gjerne Claude om å gå gjennom oppsettet med deg.'),
      el('ol',{},el('li',{},'Bruk det eksisterende private området for Studio.'),el('li',{},'Lag en nøkkel på github.com/settings/personal-access-tokens/new. Velg bare denne mappen, og sett «Contents» til «Read and write».'),el('li',{},'Lim inn nøkkelen her. Ikke send den i en chat.'),el('li',{},'Gi Claude og ChatGPT tilgang til mappen i GitHub-innstillingene deres.')),
      el('form',{class:'connect',onsubmit:async e=>{
        e.preventDefault();go.disabled=true
        try{
          let next={repo:repo.value.trim(),key:key.value.trim()}
          if(!next.key)throw Error('Lim inn nøkkelen først.')
          const found=await github(next.repo,next.key).inspect();next={...next,repo:found.full_name};session=next;mode='session';remote=null;report({state:'idle',at:0,text:'',retryAt:0});key.value=''
          let text='Koblet til. Koblingen gjelder til du lukker siden.'
          if(keep.checked)try{await rememberConnection();text='Koblet til og husket. Neste gang låser du opp med ansikt, fingeravtrykk eller skjermlås.'}catch(x){text=halfway()?'Koblet til. Trykk på Husk koblingen for å fullføre.':'Koblet til. '+x.message}
          say.textContent=text;draw();quietSync(ws)
        }catch(x){err.textContent=x.message;go.disabled=false}
      }},el('label',{for:'repo'},'Navn på mappen'),repo,el('label',{for:'nokkel'},'Nøkkel'),key,el('label',{class:'tick'},keep,'Husk på denne enheten, låst med ansikt, fingeravtrykk eller skjermlås'),err,go,el('p',{class:'fine'},'Nøkkelen sendes bare til GitHub. Uten haken glemmes den når siden lukkes. Velg en nøkkel som utløper.')))
  }
  draw()
  // Many saves in a row become one redraw.
  const authDraw=()=>{if(box.isConnected&&!box.contains(document.activeElement))draw()};auto.watch.add(authDraw)
  let soon;off=ws.watch(()=>{clearTimeout(soon);soon=setTimeout(()=>{if(box.isConnected&&!(box.contains(document.activeElement)&&document.activeElement.matches('input')))draw()},200)})
  // Panels end with the page they sit on.
  addEventListener('hashchange',()=>{off();auto.watch.delete(authDraw)},{once:true})
  return box
}
export const megabytes=n=>n<1048576?Math.max(1,Math.round(n/1024)).toLocaleString('nb-NO')+' KB':(n/1048576).toLocaleString('nb-NO',{maximumFractionDigits:1})+' MB'
// Its own page, so a copy is never at the bottom of a long board.
export function storagePage(){
  const box=el('div',{class:'labbody'},el('p',{},'Åpner …'));studio().then(ws=>{
    const share=sharing(ws)
    fill(box,share,smartPanel(ws))
    if(location.hash.includes('koble')&&!connection()){
      const panel=share.querySelector('details.setup')
      if(panel)panel.open=true
      ;(panel?.querySelector('summary')||share.querySelector('button.gold'))?.focus()
    }
  })
  return [head('Lagring og sikkerhetskopi','Bilder, notater, versjoner og valg på denne enheten.'),box]
}

export function storageAudit(){
  const status=el('p',{role:'status'}),output=el('div',{})
  const run=el('button',{type:'button',onclick:async()=>{
    run.disabled=true;status.textContent='Kontrollerer lagrede byte …'
    try{
      const ws=await studio(),c=delivered(await readCatalogue({fallback:true}))
      const selected=[...new Map([...c.all,...c.visible].map(m=>[m.file.sha256,m])).values()]
      const rows=await reconcile(selected,m=>ws.file(m.file.sha256))
      const session=connection()
      let head
      if(session&&active()){
        const hub=github(session.repo,session.key)
        const info=await hub.inspect()
        head=await hub.head(info.default_branch)
        if(session!==connection())throw Error('Koblingen er endret.')
      }
      const bad=rows.filter(r=>r.state==='invalid')
      status.textContent=bad.length?bad.length+' lokale filer har feil avtrykk.': 'Ingen påviste feil i de kontrollerte filene.'
      fill(output,el('p',{},'Drive og andre enheter må kontrolleres separat.'),
        el('ul',{class:'tasks'},rows.map((r,i)=>el('li',{},el('strong',{},r.id+' · '+selected[i].label),
        el('span',{},r.bytes+' byte · '+({verified:'SHA-256 bekreftet',missing:'Ikke lagret her',unknown:'Ikke kontrollert',invalid:'Feil innhold'})[r.state]),
        el('span',{},!head?'Privat status ukjent':privatePaths(selected[i]).some(path=>head.files.has(path))?'Finnes i privat filoversikt':'Ikke funnet i privat filoversikt')))))
    }catch{status.textContent='Kontrollen ble avbrutt. Privat status er ukjent.'}finally{run.disabled=false}
  }},'Kontroller filoversikten')
  const check=el('input',{type:'file',accept:'.dragonbackup,.json',onchange:async()=>{
    try{
      const d=await verifyBackup(check.files[0],t=>status.textContent=t)
      status.textContent=d.records.length+' oppføringer · '+d.files.length+' filer verifisert · '+d.missing+' mangler. Ingen endring på enheten.'
    }catch(e){status.textContent=e.message}finally{check.value=''}
  }})
  return [head('Lagringskontroll'),el('p',{},'Leser lokale kopier og privat filoversikt. Ingen opplasting eller endring.'),run,
    el('label',{class:'filebutton'},'Prøv sikkerhetskopi uten å importere',check),status,output]
}
