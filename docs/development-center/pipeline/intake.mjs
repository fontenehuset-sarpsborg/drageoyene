// Files in, records out. The order matters: first the files, then the asset and
// its version, then the control. If the page closes in between, the version is
// there and says that the control remains.
import {contentHash} from '../approval.mjs'
import {nextLetter} from '../labs/versions.mjs'
import {fetchFile} from '../studio.mjs'
import {extension} from '../store.mjs'
import {loadEngine} from '../assets.mjs'
import {validate} from './validate.mjs'
import {profileFor,category} from './categories.mjs'
import {versionsFor,mainFile,formatOf,maxBytes} from './model.mjs'

const mb=n=>(n/1048576).toLocaleString('nb-NO',{maximumFractionDigits:1})+' MB'
// Everything a version consists of, from this device or the shared folder.
export async function filesFor(ws,v){
  const main=mainFile(v),model=await fetchFile(ws,{file:main}),beside=new Map()
  for(const f of v.files)if(f.role==='part')beside.set(f.name.toLowerCase(),await fetchFile(ws,{file:f}))
  return {main,model,beside}
}
export async function openVersion(ws,v){
  const {main,model,beside}=await filesFor(ws,v),f=await (await loadEngine()).openFiles()
  return {type:'file',...await f.openModel(model,main.name||'x.'+main.ext,beside)}
}
let worker=null,line=Promise.resolve()
function inWorker(job){
  // One at a time: two large models in memory are one too many for a phone.
  return line=line.catch(()=>{}).then(()=>new Promise((ok,no)=>{
    worker??=new Worker(new URL('./worker.mjs',import.meta.url),{type:'module'})
    const stop=setTimeout(()=>{worker.terminate();worker=null;no(Error('Kontrollen tok for lang tid.'))},120000)
    worker.onmessage=e=>{clearTimeout(stop);e.data.error?no(Error(e.data.error)):ok(e.data.ok)}
    worker.onerror=e=>{clearTimeout(stop);worker=null;e.preventDefault?.();no(Error('worker'))}
    worker.postMessage(job,[job.bytes.buffer,...[...job.files.values()].map(b=>b.buffer)])
  }))
}
export async function control(ws,v,cat){
  const format=formatOf(v);if(format==='source')return null
  const {main,model,beside}=await filesFor(ws,v),profile=profileFor(ws,cat),ext=main.ext
  const job=async()=>({ext,profile:JSON.parse(JSON.stringify(profile)),bytes:new Uint8Array(await model.arrayBuffer()),files:new Map(await Promise.all([...beside].map(async([n,b])=>[n,new Uint8Array(await b.arrayBuffer())])))})
  let report
  if(format==='direct')try{report=await inWorker(await job())}catch(e){if(e.message!=='worker')throw e;report=await validate(await job())}
  else report=await validate({...await job(),read:async()=>{const f=await (await loadEngine()).openFiles(),o=await f.openModel(model,main.name||'x.'+ext,beside);return f.facts(o,ext.toUpperCase())}})
  if(report.facts.textures)report.facts.textures=report.facts.textures.slice(0,60)
  const broken=report.findings.filter(f=>f.level==='failed').length,notes=report.findings.filter(f=>f.level==='warning').length
  await ws.save('evidence',{lab:'assets',version:v.id,kind:'auto',result:report.status==='failed'?'fail':'pass',by:'Portalen',content:await contentHash(v),report,
    text:broken?broken+(broken===1?' feil':' feil')+' i filen':notes?'Hel fil, '+notes+(notes===1?' anbefaling':' anbefalinger'):'Hel fil, ingen anbefalinger'})
  return report
}
export async function picture(ws,v){
  if(formatOf(v)==='source')return null
  const i=await inspector();i.show([{source:await openVersion(ws,v),name:''}]);const t=i.snapshot();i.close();return t
}
let view=null
export async function inspector(){return view??=(await (await loadEngine()).openInspector()).createInspector()}
export const viewer=()=>view

// One model from the drop. "asset" makes it a new version of something we have.
export async function take(ws,g,meta,{asset=null,step=()=>{}}={}){
  const all=[g.main,...g.beside]
  for(const f of all){if(!f.size)throw Error(f.name+' er tom.');if(f.size>maxBytes)throw Error(f.name+' er '+mb(f.size)+'. Grensen er 95 MB, fordi større filer ikke kan deles.')}
  step('Lagrer '+g.main.name)
  const files=[];for(const [i,f] of all.entries())files.push({hash:await ws.addFile(f),ext:extension(f.name),name:f.name.slice(0,120),bytes:f.size,role:i?'part':'model'})
  const same=ws.all('version',v=>v.lab==='assets'&&mainFile(v)?.hash===files[0].hash&&v.files.length===files.length)[0],old=same&&ws.get(same.asset)
  if(old&&(!asset||old.id===asset.id))return {asset:old,version:same,again:true}
  const title=(meta.title||g.main.name.replace(/\.[^.]+$/,'')).trim().slice(0,120)||'Uten navn'
  asset=asset?ws.get(asset.id)||asset:await ws.save('asset',{title,category:category(meta.category).id,source:meta.source||'',tags:meta.tags||[],note:meta.note||'',refs:meta.refs||[],arch:meta.arch||''})
  const version=await ws.save('version',{lab:'assets',asset:asset.id,letter:nextLetter(versionsFor(ws,asset.id)),name:asset.title,note:meta.change||'',scope:'design',stage:'prototype',source:meta.source||asset.source||'',by:'Eieren',files})
  let report=null,problem=null
  try{step('Kontrollerer '+g.main.name);report=await control(ws,version,asset.category)}catch(e){if(e.save)throw e;console.warn(e);problem='Kontrollen kunne ikke fullføres. Prøv igjen fra modellens side.'}
  try{if(report?.status!=='failed'){step('Lager bilde av '+g.main.name);const thumb=await picture(ws,version);if(thumb)asset=await ws.edit(asset.id,{thumb})}}catch(e){if(e.save)throw e;console.warn(e)}
  return {asset,version,report,problem}
}
