// A production job is a written order, never something that runs by itself.
// Studio 4.2 may send it to a machine with Blender. Until then the state stays
// "draft" and the log stays empty. Described by design/schemas/production-job.schema.json.
import {filePath,recordPath} from '../workspace.mjs'
import {quote} from '../brief.mjs'
import {category} from './categories.mjs'
import {mainFile,reportOf,statusOf,advice} from './model.mjs'

export const jobFormat='dragon-isles-production-job',jobVersion=1
export const exports_=Object.freeze([['glb','GLB til spillet'],['glb+blend','GLB og Blender-fil'],['blend','Bare Blender-fil']])
export const outcomes=Object.freeze([['mesh','Lettere modell for mobil'],['rig','Skjelett'],['clips','Hvile, gå, fly og angrep'],['textures','Mindre teksturer'],['pivot','Riktig festepunkt og skala'],['preview','Bilder forfra, fra siden og bakfra']])
export const fileFacts=f=>({name:quote(f.name,120),path:filePath(f),sha256:f.hash,bytes:f.bytes,role:f.role})
export function reportData(r){
  if(!r)return null
  const f=r.facts
  return {status:r.status,rules:r.rules,profile:r.profile,limits:r.limits,facts:{format:f.format,triangles:f.triangles,vertices:f.vertices,meshes:f.meshes,materials:f.materials,drawCalls:f.drawCalls,bytes:r.bytes,bones:f.bones,animations:f.animations?.slice(0,20).map(a=>({name:quote(a.name,60),seconds:a.seconds}))??null,textures:f.textures?.slice(0,12).map(t=>({name:quote(t.name,60),width:t.width,height:t.height,format:t.format}))??null,size:f.box?.size??null},
    findings:r.findings.filter(x=>x.level==='failed'||x.level==='warning').map(x=>({id:x.id,level:x.level,kind:x.kind,text:quote(x.label+': '+x.text,300),value:x.value??null,limit:x.limit??null}))}
}
const promise=Object.freeze({runs:false,pays:false,approves:false,note:'A job is a description. A person must start it. The result comes back as a new version and is not approved.'})
// A stored job may have been changed by others. Whatever it says, it still
// starts nothing and has no permissions.
export const safeJob=d=>d?.format===jobFormat&&d.version===jobVersion&&d.source?.original?{...d,state:'draft',permissions:promise,log:[]}:null
export function buildJob(ws,{id,version,asset,format='glb',outcome=[],instructions='',repo,date=new Date()}){
  const main=mainFile(version)
  return {
    format:jobFormat,version:jobVersion,id,created:date.toISOString(),state:'draft',
    asset:{id:asset.id,title:quote(asset.title,120),category:category(asset.category).id,architecture:asset.arch||null,species:asset.species||null,part:asset.part||null,stage:asset.age||null},
    source:{version:version.id,letter:version.letter,tool:quote(version.source,40)||null,original:fileFacts(main),files:version.files.filter(f=>f!==main).map(fileFacts),repository:repo||null,record:recordPath(version)},
    validation:reportData(reportOf(ws,version)),status:statusOf(ws,version),
    references:(asset.refs||[]).map(x=>ws.get(x)).filter(Boolean).slice(0,20).map(r=>({id:r.id,title:quote(r.title,120),path:filePath(r.file),use:r.categories,take:quote(r.take,300)||null})),
    order:{export:format,outcome,ownerText:quote(instructions,2000),improvements:advice(reportOf(ws,version)).map(t=>quote(t,300))},
    expects:{keepOriginal:true,newVersionOf:asset.id,unit:'game units, a dragon is about 5 to 7 across',up:'+Y',pivot:'on the ground between the feet',limits:reportOf(ws,version)?.limits||null},
    permissions:promise,
    log:[]
  }
}
