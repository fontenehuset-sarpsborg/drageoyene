// Files in, records out. The order matters: first the files, then the asset and
// its version, then the control. If the page closes in between, the version is
// there and says that the control remains.
import {revisions} from './deliveries.mjs'
import {contentHash} from '../approval.mjs'
import {nextLetter} from '../labs/versions.mjs'
import {fetchFile} from '../studio.mjs'
import {extension} from '../store.mjs'
import {loadEngine} from '../assets.mjs'
import {validate,judgeFacts} from './validate.mjs'
import {profileFor,category} from './categories.mjs'
import {versionsFor,mainFile,formatOf,maxBytes,claims,reportOf,refresh} from './model.mjs'
import {newId} from '../workspace.mjs'
import {journeyOf} from '../labs/versions.mjs'
import {assetLab} from './model.mjs'

const mb=n=>(n/1048576).toLocaleString('nb-NO',{maximumFractionDigits:1})+' MB'
// Everything a version consists of, from this device or the shared folder.
export async function filesFor(ws,v){
  const main=mainFile(v),model=await fetchFile(ws,{file:main}),beside=new Map()
  for(const f of v.files)if(f.role==='part')beside.set(f.name.toLowerCase(),await fetchFile(ws,{file:f}))
  return {main,model,beside}
}
export async function openVersion(ws,v){
  const {main,model,beside}=await filesFor(ws,v),f=await (await loadEngine()).openFiles()
  return {type:'file',...await f.openModel(model,'x.'+main.ext,beside)}
}
let worker=null,line=Promise.resolve()
function inWorker(job){
  // One at a time: two large models in memory are one too many for a phone.
  return line=line.catch(()=>{}).then(()=>new Promise((ok,no)=>{
    worker??=new Worker(new URL('./worker.mjs',import.meta.url),{type:'module'})
    const stop=setTimeout(()=>{worker.terminate();worker=null;no(Error('Kontrollen tok for lang tid.'))},120000)
    worker.onmessage=e=>{clearTimeout(stop);e.data.error?no(Error(e.data.error)):ok(e.data.ok)}
    worker.onerror=e=>{clearTimeout(stop);worker?.terminate();worker=null;e.preventDefault?.();no(Error('worker'))}
    worker.postMessage(job,[job.bytes.buffer,...[...job.files.values()].map(b=>b.buffer)])
  }))
}
// Workers can check a rig offline. qa/pipeline.test.mjs verifies these targets
// against every Classic age export in production/data/assets.json.
export function versionProfile(ws,v,cat){
  const profile=profileFor(ws,cat)
  if(v.productionKey){
    const item=cat==='architecture'&&v.category===cat&&!v.species&&v.files?.length===1&&mainFile(v)?.ext==='glb'&&
      revisions.get(v.arch+'/'+v.age)?.find(r=>r.kind==='registry'&&r.id+'@'+r.version===v.productionKey&&r.file.sha256===mainFile(v).hash)
    profile.animations=item?.wingless?['idle','walk','bite']:['idle','walk','bite','flap']
  }
  if(cat==='architecture'&&v.category===cat&&v.arch==='classic'&&!v.species&&
    (v.age==='baby'||v.age==='young')&&/^classic-(baby|young)-base@[1-9]\d*$/.exec(v.productionKey)?.[1]===v.age&&
    v.files?.length===1&&mainFile(v)?.ext==='glb')profile.rigLength=v.age==='baby'?2:3.5
  return profile
}
// The numbers come from the file itself. Then the model is opened for real, as
// a file can look right on paper and still not be possible to show. "use" gets
// the opened model, so an import does not have to open it twice.
export async function control(ws,v,cat,use){
  const format=formatOf(v);if(format==='source')return null
  const {main,model,beside}=await filesFor(ws,v),profile=versionProfile(ws,v,cat),ext=main.ext
  const job=async()=>({ext,profile:JSON.parse(JSON.stringify(profile)),bytes:new Uint8Array(await model.arrayBuffer()),files:new Map(await Promise.all([...beside].map(async([n,b])=>[n,new Uint8Array(await b.arrayBuffer())])))})
  let report
  if(format==='direct')try{report=await inWorker(await job())}catch(e){if(e.message!=='worker')throw e;report=await validate(await job())}
  else report=await validate({...await job(),read:async()=>{const f=await (await loadEngine()).openFiles(),o=await f.openModel(model,'x.'+ext,beside);return f.facts(o,ext.toUpperCase())}})
  if(report.status!=='failed'&&!report.facts.unreadable?.length){
    let opened=null
    try{const f=await (await loadEngine()).openFiles();opened=await f.openModel(model,'x.'+ext,beside);if(use)await use({type:'file',...opened});else f.dispose(opened.root)}
    catch(e){console.warn(e);if(!opened){report.facts.problems=[...report.facts.problems||[],{id:'show',text:'Modellen kan ikke åpnes i 3D, selv om filen kan leses. Eksporter den på nytt.'}];Object.assign(report,judgeFacts(report.facts,profile,report.bytes))}else if(e.save)throw e}
  }
  if(report.facts.textures)report.facts.textures=report.facts.textures.slice(0,60)
  await keep(ws,v,report);return report
}
// One report per version. Running the control again replaces it.
async function keep(ws,v,report){
  const broken=report.findings.filter(f=>f.level==='failed').length,notes=report.findings.filter(f=>f.level==='warning').length
  await ws.save('evidence',{...ws.get('check-'+v.id),id:'check-'+v.id,lab:'assets',version:v.id,kind:'auto',result:report.status==='failed'?'fail':'pass',by:'Portalen',content:await contentHash(v),report,
    text:broken?broken+(broken===1?' feil':' feil')+' i filen':notes?'Hel fil, '+notes+(notes===1?' anbefaling':' anbefalinger'):'Hel fil, ingen anbefalinger'})
}
// Limits or category changed: the facts are the same, only the verdict is new.
export async function rejudge(ws,v,cat){
  const old=reportOf(ws,v);if(!old)return false
  const current=ws.get(v.id)||v,profile=versionProfile(ws,current,cat)
  await keep(ws,current,{...old,...judgeFacts(old.facts,profile,old.bytes),profile:profile.id,limits:Object.fromEntries(Object.keys(old.limits).map(k=>[k,profile[k]]))});return true
}
// What the model is said to be follows versions the owner has not approved.
export async function describe(ws,id,patch){
  const a=await ws.edit(id,patch),next=Object.fromEntries(claims.map(k=>[k,a[k]||'']))
  for(const v of versionsFor(ws,id)){
    const j=journeyOf(ws,v.id,assetLab);if(['approved','ready','integrated'].includes(j?.status)||claims.every(k=>(v[k]||'')===next[k]))continue
    await ws.edit(v.id,next);await rejudge(ws,v,a.category)
  }
  await refresh(ws);return a
}
export async function picture(source){
  const i=await inspector();i.show([{source,name:''}]);const t=i.snapshot();i.close();return t
}
let view=null,making=null
// Two askers at the same time must get the same one.
export const inspector=()=>making??=(async()=>view=(await (await loadEngine()).openInspector()).createInspector())().catch(e=>{making=null;throw e})
export const viewer=()=>view

const short=n=>n.length>120?n.slice(0,108)+'….'+extension(n):n,parts=l=>l.filter(f=>f.role!=='model').map(f=>f.name.toLowerCase()+':'+f.hash).sort().join()
// One model from the drop. "asset" makes it a new version of something we have.
export async function take(ws,g,meta,{asset=null,step=()=>{}}={}){
  const all=[g.main,...g.beside];if(all.length>200)throw Error('Modellen har over 200 filer. Eksporter den som GLB i stedet.')
  for(const f of all){if(!f.size)throw Error(f.name+' er tom.');if(f.size>maxBytes)throw Error(f.name+' er '+mb(f.size)+'. Grensen er 95 MB, fordi større filer ikke kan deles.')}
  step('Lagrer '+g.main.name)
  const files=[];for(const [i,f] of all.entries())files.push({hash:await ws.addFile(f),ext:extension(f.name),name:short(f.name),bytes:f.size,role:i?'part':'model'})
  const same=ws.all('version',v=>v.lab==='assets'&&mainFile(v)?.hash===files[0].hash&&parts(v.files)===parts(files))[0],old=same&&ws.get(same.asset)
  if(old&&(!asset||old.id===asset.id))return {asset:old,version:same,again:true}
  const title=(meta.title||g.main.name.replace(/\.[^.]+$/,'')).trim().slice(0,120)||'Uten navn'
  // The version goes first: a full disk must not leave a model without a file.
  const fresh=asset?null:{id:newId('asset'),title,category:category(meta.category).id,source:meta.source||'',tags:meta.tags||[],note:meta.note||'',refs:meta.refs||[],arch:meta.arch||'',species:meta.species||'',age:meta.age||''}
  asset=asset?ws.get(asset.id)||asset:fresh
  await refresh(ws)
  const version=await ws.save('version',{lab:'assets',asset:asset.id,letter:nextLetter(versionsFor(ws,asset.id)),name:asset.title,note:meta.change||'',scope:'design',stage:'prototype',source:meta.source||asset.source||'',by:'Eieren',files,...(meta.tripo?{tripo:meta.tripo}:{}),...Object.fromEntries(claims.map(k=>[k,asset[k]||'']))})
  if(fresh)asset=await ws.save('asset',fresh)
  let report=null,problem=null,thumb=null
  try{step('Kontrollerer '+g.main.name);report=await control(ws,version,asset.category,async source=>{thumb=await picture(source)})}catch(e){if(e.save)throw e;console.warn(e);problem='Kontrollen kunne ikke fullføres. Prøv igjen fra modellens side.'}
  try{{if(thumb)asset=await ws.edit(asset.id,{thumb,thumbOf:version.id})}}catch(e){if(e.save)throw e;console.warn(e)}
  return {asset,version,report,problem}
}
