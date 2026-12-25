// An asset is a thing we want to make: "Wyvern, base body". Each file that comes
// in is a version of it, saved once and never changed. A version is the studio's
// ordinary version record, so signatures, sharing and backup already cover it.
import {versionsOf,journeyOf,judge} from '../labs/versions.mjs'
import {extension} from '../store.mjs'
import {needs,openGLB,baseName} from './gltf.mjs'

export const assetLab=Object.freeze({id:'assets',name:'Asset Pipeline',about:'3D-ressurser på vei mot spillet.',sources:[]})
export const formats=Object.freeze({glb:'direct',gltf:'direct',fbx:'convert',obj:'convert',stl:'convert',ply:'convert',blend:'source',usdz:'source','3mf':'source',step:'source',stp:'source',max:'source',c4d:'source',ztl:'source',ma:'source',mb:'source'})
export const formatText={direct:'Kan vises direkte',convert:'Kan vises her, men må konverteres til GLB før spillet',source:'Arbeidsfil. Kan lagres og deles, men ikke vises'}
const pictures=['png','jpg','jpeg','webp','ktx2','tga','bmp','tif','tiff']
export const maxBytes=95*1048576
export const mainFile=v=>v.files?.find(f=>f.role==='model')
export const formatOf=v=>formats[mainFile(v)?.ext]||'source'

// Sort one drop into models with the files each of them needs.
export async function group(files){
  const list=[...files],used=new Set(),out=[],byName=new Map(list.map(f=>[f.name.toLowerCase(),f])),refused=[]
  const mains=list.filter(f=>formats[extension(f.name)])
  for(const f of mains){
    const ext=extension(f.name),names=new Set(),missing=[]
    try{
      if(ext==='gltf')needs(JSON.parse(await f.text())).forEach(n=>names.add(baseName(n)))
      else if(ext==='glb'){const head=new DataView(await f.slice(0,20).arrayBuffer());if(head.byteLength===20&&head.getUint32(12,true)<2e7){const json=JSON.parse(await f.slice(20,20+head.getUint32(12,true)).text());needs(json).forEach(n=>names.add(baseName(n)))}}
      else if(ext==='obj'){
        for(const [,n] of (await f.slice(0,262144).text()).matchAll(/^mtllib\s+(.+?)\s*$/gm))names.add(baseName(n))
        for(const n of [...names]){const m=byName.get(n);if(m)for(const [,t] of (await m.text()).matchAll(/^\s*(?:map_\w+|bump|disp|norm)\s+(?:-\S+\s+\S+\s+)*(.+?)\s*$/gim))names.add(baseName(t))}
      }else if(ext==='fbx'){
        const pics=list.filter(x=>pictures.includes(extension(x.name)))
        if(mains.length===1)pics.forEach(x=>names.add(x.name.toLowerCase()))
        else if(pics.length){const t=new TextDecoder('latin1').decode(await f.arrayBuffer()).toLowerCase();for(const x of pics)if(t.includes(x.name.toLowerCase()))names.add(x.name.toLowerCase())}
      }
    }catch{/* a broken file is reported by the control afterwards */}
    const beside=[];for(const n of names){const x=byName.get(n);if(x&&x!==f){beside.push(x);used.add(x)}else if(!x)missing.push(n)}
    used.add(f);out.push({main:f,ext,beside,missing})
  }
  for(const f of list)if(!used.has(f))refused.push({name:f.name,why:extension(f.name)==='zip'?'Pakk ut ZIP-filen først, og velg alle filene samtidig.':pictures.includes(extension(f.name))||['bin','mtl'].includes(extension(f.name))?'Ingen av modellene bruker denne filen.':'Filtypen støttes ikke.'})
  return {groups:out,refused}
}

// Production status. The last three come only from the owner's signature.
export const statuses=Object.freeze([
  ['imported','Imported','Filen er lagret.'],['awaiting-validation','Awaiting Validation','Den tekniske kontrollen er ikke kjørt.'],['validation-failed','Validation Failed','Kontrollen fant feil i filen.'],
  ['technically-validated','Technically Validated','Filen er hel. Det sier ikke noe om hvordan den ser ut.'],['awaiting-review','Awaiting Visual Review','Klar for at du ser på den.'],['changes-requested','Changes Requested','Du har bedt om endringer.'],
  ['owner-approved','Owner Approved','Du har godkjent den med signatur.'],['game-ready','Game Ready','Du har gitt lov til å bygge den inn.'],['integrated','Integrated','Den er i spillet.']])
export const statusName=id=>statuses.find(s=>s[0]===id)?.[1]||'Imported'
export function production(v,journey,report){
  const s=journey?.status
  if(s==='integrated')return 'integrated';if(s==='ready')return 'game-ready';if(s==='approved')return 'owner-approved';if(s==='rejected')return 'changes-requested'
  if(!report)return formatOf(v)==='source'?'imported':'awaiting-validation'
  if(report.status==='failed')return 'validation-failed'
  return v.stage==='testing'?'awaiting-review':'technically-validated'
}
const rank=v=>[String(v.letter||'').length,String(v.letter||'')]
export const versionsFor=(ws,id)=>versionsOf(ws,assetLab).filter(v=>v.asset===id).sort((a,b)=>rank(a)[0]-rank(b)[0]||rank(a)[1].localeCompare(rank(b)[1]))
export const checkOf=(ws,v)=>ws.all('evidence',e=>e.lab==='assets'&&e.version===v.id&&e.kind==='auto'&&e.report)[0]||null
export const reportOf=(ws,v)=>checkOf(ws,v)?.report||null
export const statusOf=(ws,v)=>production(v,journeyOf(ws,v.id,assetLab),reportOf(ws,v))
export const newest=(ws,id)=>versionsFor(ws,id).at(-1)||null
export const refresh=ws=>judge(ws,assetLab)
// Advice that is still open, for the people and AIs that will fix it.
export const advice=report=>(report?.findings||[]).filter(f=>f.level==='failed'||f.level==='warning').map(f=>f.label+': '+f.text)
// Architectures: the project's list with what the owner has registered on top.
export function architectures(ws,data){
  const own=ws?new Map(ws.all('architecture').map(r=>[r.id.replace(/^arch-/,''),r])):new Map(),known=new Set(),base=data.architectures||[]
  const out=base.map(a=>{known.add(a.id);return {...a,own:own.get(a.id)||null}})
  for(const [id,r] of own)if(!known.has(id))out.push({id,name:r.name,status:'owner',source:'Development Center',own:r})
  return out
}
export const slug=s=>String(s).toLowerCase().normalize('NFKD').replace(/[æ]/g,'ae').replace(/[ø]/g,'o').replace(/[å]/g,'a').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,40)
