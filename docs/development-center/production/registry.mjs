// The public catalogue contains facts. Files and owner decisions stay in the private workspace.
import {digest,validHash} from '../workspace.mjs'
import {verdict} from '../approval.mjs'
import {validReview} from './review.mjs'

const ages={adult:'Voksen',young:'Ungdrage',baby:'Baby'}
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1)
const slug=s=>typeof s==='string'&&s.length<=64&&/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s)
export const key=m=>m.id+'@'+m.version
export const title=m=>m.label+' · v'+m.version
export const pilot=m=>['classic','titan','strider'].includes(m.architecture)&&m.version===1&&m.stage==='adult'&&m.variant==='base'
export const route=(m,second)=>'#playground/'+key(m)+(second?'?mot='+key(second):'')
export function catalogue(manifest,plans,note){
  if(manifest.version!==1||!Array.isArray(manifest.assets)||!Array.isArray(plans.list))throw Error('Ukjent register')
  const stages=new Map(plans.list.map(x=>[x.id,x.stages??Object.keys(ages)]))
  const bodies=new Map(plans.list.map(x=>[x.id,x.name||cap(x.id)]))
  const latest=new Map(),all=[],seen=new Set()
  for(const raw of manifest.assets){
    const {id,architecture,stage,variant,version,status,file,clips}=raw
    if(!slug(architecture)||!bodies.has(architecture)||!slug(variant)||!Object.hasOwn(ages,stage)||!stages.get(architecture).includes(stage)||
      id!==[architecture,stage,variant].join('-')||!Number.isSafeInteger(version)||version<1||
      !validHash(file.sha256)||!Number.isSafeInteger(file.bytes)||file.bytes<=0||file.bytes>95000000||
      !['draft','approved','retired'].includes(status)||!Array.isArray(clips)||seen.has(key(raw)))throw Error('Ugyldig modell i registeret')
    seen.add(key(raw))
    const name=bodies.get(architecture),age=ages[stage]
    const m={...raw,name,age,label:name+' · '+age+(variant==='base'?'':' · '+variant)}
    if(status==='retired')continue
    all.push(m)
    if((latest.get(id)?.version||0)<version)latest.set(id,m)
  }
  const current=[...latest.values()].sort((a,b)=>a.label.localeCompare(b.label,'nb'))
  const task=note.split(/^## Neste oppgave\s*$/m)[1]?.split(/^## /m)[0]?.trim()||''
  const heading=task.match(/^\*\*(.+?)\*\*/)?.[1]||'Se gjennom modellene'
  const mark=task.match(/<!-- review ([a-z0-9-]+) ([a-z0-9_-]+) (\d{1,3}) -->/)
  const matched=latest.get(mark?.[1])||current.find(x=>heading.toLowerCase().includes(x.architecture))
  const focus=matched||current[0]
  const pose=mark&&mark[1]===focus?.id&&focus.clips.some(c=>c.name===mark[2])&&Number(mark[3])<=100
    ?{clip:mark[2],position:Number(mark[3])/100}:null
  // A motion preview may reuse the model without being available in the portal.
  const separate=/kampviser|separat(?:e)? (?:prøve|visning)|lokal prøve/i.test(heading)
  return {all,current,bodies,focus,heading,pose,separate,unmatched:!!task&&!matched}
}
// The published catalogue contains no private choices. A small local snapshot
// opens the dashboard quickly; online refresh still checks the current release.
const catalogueCache='dragon-isles-studio-catalogue-v1'
const catalogueKey=new URL('./catalogue-snapshot.json',import.meta.url)
const cache=async()=>{try{return await globalThis.caches?.open(catalogueCache)}catch{return null}}
const cached=async()=>{try{const r=await (await cache())?.match(catalogueKey);return {...catalogue(...await r.json()),cached:true}}catch{return null}}
// Dashboard and model cache can wake in either order. Share fresh results
// even when one of them was busy when the foreground timer fired.
const listeners=new Set()
export function onCatalogue(fn){listeners.add(fn);return ()=>listeners.delete(fn)}
let inFlight,started=0
async function freshCatalogue(){
  if(inFlight&&Date.now()-started>=44000){
    await inFlight.catch(()=>{})
    return freshCatalogue()
  }
  if(!inFlight)started=Date.now()
  return inFlight??=(async()=>{
    const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),15000)
    const get=async file=>{
      const r=await fetch('../../production/'+file,{cache:'no-store',signal:abort.signal})
      if(!r.ok)throw Error('Kan ikke lese registeret')
      return file.endsWith('.json')?r.json():r.text()
    }
    try{
      const raw=await Promise.all(['data/assets.json','data/architectures.json','NOW.md'].map(get)),c=catalogue(...raw)
      try{await (await cache())?.put(catalogueKey,new Response(JSON.stringify(raw),{headers:{'Content-Type':'application/json'}}))}catch{}
      for(const fn of listeners)fn(c)
      return c
    }finally{clearTimeout(timer);abort.abort()}
  })().finally(()=>{inFlight=null})
}
export async function readCatalogue({localFirst=false,fallback=false}={}){
  if(localFirst){const saved=await cached();if(saved)return saved}
  try{return await freshCatalogue()}catch(e){const saved=fallback&&await cached();if(saved)return saved;throw e}
}
// Stable ids allow a second device to replay the same decision after syncing.
// Match both the manifest identity and the full file digest, never just a title.
export async function idsFor(m){
  const id=async s=>(await digest(new Blob([s]))).slice(0,40)
  return {asset:'asset-rig-'+await id(m.id),version:'version-rig-'+await id(key(m)+'/'+m.file.sha256)}
}
const hasIdentity=(a,m)=>a?.category==='architecture'&&!a.species&&a.age===m.stage&&a.arch===m.architecture
export const matchesAsset=(a,m)=>a?.type==='asset'&&a.productionId===m.id&&hasIdentity(a,m)
export function matches(v,m){
  return v?.type==='version'&&v.lab==='assets'&&v.productionKey===key(m)&&hasIdentity(v,m)&&
    v.files?.length===1&&v.files[0].role==='model'&&v.files[0].ext==='glb'&&v.files[0].hash===m.file.sha256
}
export async function decisions(ws,models){
  const records=ws.all('approval',a=>a.lab==='assets'),out=new Map()
  const byKey=new Map(models.map(m=>[key(m),m]))
  // Private choices, including a withdrawal, supersede the public AI review.
  for(const m of models)if(validReview(m)){
    out.set(key(m),{source:'ai',status:m.review.status,comment:m.review.reason})
  }
  for(const v of ws.all('version',v=>v.lab==='assets'&&v.productionKey)){
    const m=byKey.get(v.productionKey)
    if(!m)continue
    const ids=await idsFor(m)
    if(v.id!==ids.version)continue
    if(!matches(v,m)||v.asset!==ids.asset||!matchesAsset(ws.get(ids.asset),m)){
      out.set(key(m),{status:'pending',comment:'Kontroller modellens opplysninger i Asset Pipeline.'})
      continue
    }
    const j=await verdict(v,records)
    const status=j.status==='deferred'?'deferred':j.status==='rejected'?'changes':j.status!=='none'&&j.by?.record?'approved':j.stops?.length||j.problem?'pending':null
    // Undoing an answer puts the model back in front of the owner. It never
    // brings the AI review back as an approval. The last answer decides, so an
    // older «Endringer ønsket» that has been taken up again does not hide it.
    const undone=j.status==='none'&&!j.problem&&!!j.stops?.length&&out.get(key(m))?.source==='ai'&&out.get(key(m)).status==='approved'&&
      records.filter(r=>j.stops.includes(r.id)).sort((a,b)=>a.added.localeCompare(b.added)).at(-1)?.verdict==='withdrawn'
    if(status)out.set(key(m),{source:'owner',status,...(j.scope?{scope:j.scope,sha256:m.file.sha256}:{}),comment:j.by?.record.comment||'',...(undone?{undone}:{})})
  }
  return out
}
export const status=(m,d)=>d.get(key(m))?.status||'pending'
// An independent AI review is not authorization to derive other assets.
export function reuseGate(m,d){
  const entry=d.get(key(m))
  return entry?.source==='owner'&&entry.status==='approved'&&entry.scope==='reuse'&&
    validHash(entry.sha256)&&entry.sha256===m.file?.sha256
}
export const reviewStatus=(m,d)=>d.get(key(m))?.undone||status(m,d)==='approved'&&d.get(key(m))?.source!=='owner'?'ownerwait':status(m,d)
export async function verify(m,blob){
  if(!blob||blob.size!==m.file.bytes||await digest(blob)!==m.file.sha256)
    throw Error('Filen stemmer ikke med '+title(m)+'. Velg riktig GLB-fil.')
}
export const privatePaths=m=>[...(pilot(m)?['rigged/2026-12-25-pilot/'+m.architecture+'.glb']:[]),'files/'+m.file.sha256+'.glb']
export async function privateFile(hub,m){
  await hub.inspect()
  const [path,fallback]=privatePaths(m)
  try{return await hub.call('/contents/'+path,'GET',null,true)}
  catch(e){
    if(!fallback||e.status!==404)throw e
    return hub.call('/contents/'+fallback,'GET',null,true)
  }
}
export async function register(ws,m,blob){
  await verify(m,blob)
  const ids=await idsFor(m),old=ws.get(ids.version),asset=ws.get(ids.asset)
  if(old&&(!matches(old,m)||old.asset!==ids.asset))throw Error('Feil versjon i arbeidsområdet. Kontroller filene i Asset Pipeline.')
  if(asset&&!matchesAsset(asset,m))
    throw Error('Modellens opplysninger er endret. Kontroller dem i Asset Pipeline.')
  const info={category:'architecture',arch:m.architecture,age:m.stage,source:'Dragon Isles'}
  if(!await ws.file(m.file.sha256))await ws.keepFile(m.file.sha256,blob)
  if(!asset)await ws.save('asset',{id:ids.asset,productionId:m.id,title:m.label,...info})
  if(old)return old
  const file={hash:m.file.sha256,ext:'glb',name:m.id+'-v'+m.version+'.glb',bytes:m.file.bytes,role:'model'}
  let letter='',n=m.version
  while(n){n--;letter=String.fromCharCode(65+n%26)+letter;n=Math.floor(n/26)}
  return ws.save('version',{id:ids.version,lab:'assets',productionKey:key(m),asset:ids.asset,letter,
    name:title(m),by:'Dragon Isles',files:[file],scope:'design',stage:'testing',...info})
}
