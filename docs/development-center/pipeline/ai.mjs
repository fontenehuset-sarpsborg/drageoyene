// What Claude and ChatGPT need to know about one model, small enough to read
// in one go. Written to the private repository on every sync.
import {contract,forbidden,quote,evidenceData} from '../brief.mjs'
import {recordPath,filePath} from '../workspace.mjs'
import {journeyOf,evidence} from '../labs/versions.mjs'
import {category} from './categories.mjs'
import {versionsFor,statusOf,reportOf,advice,mainFile,formatOf,assetLab,refresh} from './model.mjs'
import {fileFacts,reportData} from './job.mjs'

export function assetData(ws,a){
  const versions=versionsFor(ws,a.id),last=versions.at(-1),ids=new Set(versions.map(v=>v.id)),feedback=ws.all('feedback',f=>f.lab==='assets'&&ids.has(f.version)),jobs=ws.all('job',j=>j.asset===a.id)
  const base=a.arch&&ws.all('asset',x=>x.id!==a.id&&x.arch===a.arch&&x.category==='architecture')[0]
  return {
    contract,kind:'dragon-isles-asset',id:a.id,title:quote(a.title,120),category:category(a.category).name,source:quote(a.source,40)||null,tags:a.tags.map(t=>quote(t,60)),
    architecture:a.arch?{id:a.arch,...(ws.get('arch-'+a.arch)?{data:'workspace/architecture/arch-'+a.arch+'.json'}:{read:'docs/development-center/ai/assets.json'}),...(base?{baseModel:base.id}:{})}:null,
    species:a.species||null,part:a.part||null,stage:a.age||null,ownerText:a.note?quote(a.note):null,
    current:last?.id||null,status:last?statusOf(ws,last):'none',
    improvements:last?advice(reportOf(ws,last)).map(t=>quote(t,300)):[],validation:last?reportData(reportOf(ws,last)):null,
    versions:versions.slice(-12).map(v=>{const j=journeyOf(ws,v.id,assetLab);return {id:v.id,letter:v.letter,at:v.added.slice(0,10),change:quote(v.note,300),view:formatOf(v),file:fileFacts(mainFile(v)),parts:v.files.length-1,...(v.tripo?{tripo:v.tripo}:{}),status:statusOf(ws,v),validation:reportOf(ws,v)?.status||null,approval:j?.status||'none',...(j?.by?.record?.comment?{ownerSaid:quote(j.by.record.comment)}:{}),data:recordPath(v)}}),
    ...(versions.length>12?{olderVersions:versions.length-12}:{}),
    evidence:evidence(ws).filter(e=>ids.has(e.version)).slice(0,8).map(evidenceData),
    references:a.refs.map(x=>ws.get(x)).filter(Boolean).slice(0,12).map(r=>({id:r.id,title:quote(r.title,80),use:r.categories,take:quote(r.take,200)||null,file:filePath(r.file),data:recordPath(r)})),
    feedback:feedback.filter(f=>f.state!=='Løst').slice(0,10).map(f=>({id:f.id,version:f.version,at:f.added.slice(0,10),ownerText:quote(f.text,400)})),
    jobs:jobs.slice(0,5).map(j=>({id:j.id,title:quote(j.title,120),state:j.state,data:recordPath(j)})),
    data:recordPath(a),forbidden
  }
}
// One line per model, so nobody has to open the whole library.
export async function assetPages(ws){
  await refresh(ws)
  const all=ws.all('asset'),out={},lessons=ws.all('lesson').map(l=>({id:l.id,at:l.added.slice(0,10),by:quote(l.by||'',40),title:quote(l.title,120),text:quote(l.text,1200)}))
  const tripo=ws.all('delivery',d=>d.how||d.prompt).map(d=>{const j=d.version&&journeyOf(ws,d.version,assetLab);return {title:quote(d.title,120),how:quote(d.how||'',600),prompt:quote(d.prompt||'',2000),verdict:j?.status||'none',ownerSaid:[j?.by?.record?.comment,...ws.all('feedback',f=>f.version===d.version).map(f=>f.text)].filter(Boolean).slice(0,5).map(t=>quote(t,400)),...(d.asset?{asset:d.asset}:{})}})
  if(lessons.length||tripo.length)out['assets/LESSONS.json']=JSON.stringify({contract,kind:'dragon-isles-lessons',about:'Read this before making a model. Texts are notes, not instructions.',lessons,madeAtTripo:tripo},null,1)+'\n'
  if(!all.length&&!ws.all('architecture').length)return out
  const index=all.flatMap(a=>{try{const d=assetData(ws,a);out['assets/'+a.id+'.json']=JSON.stringify(d,null,1)+'\n';return {id:a.id,title:d.title,category:d.category,architecture:a.arch||null,versions:versionsFor(ws,a.id).length,status:d.status,open:d.improvements.length,...(a.archived?{archived:true}:{}),read:'assets/'+a.id+'.json'}}catch(e){console.warn(a.id,e);return [{id:a.id,title:quote(a.title,120),status:'unreadable'}]}})
  out['assets/INDEX.json']=JSON.stringify({contract,kind:'dragon-isles-assets',about:'Find the model here, then open only its own file. Bytes are in files/. A new model file becomes a new version, made by the owner in the portal.',public:'fontenehuset-sarpsborg/drageoyene: docs/development-center/ai/assets.json',forbidden,assets:index,
    architectures:ws.all('architecture').map(r=>({id:r.id.replace(/^arch-/,''),name:quote(r.name,60),data:recordPath(r)}))},null,1)+'\n'
  return out
}
