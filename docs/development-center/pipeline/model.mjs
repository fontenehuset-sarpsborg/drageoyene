// An asset is a thing we want to make: "Wyvern, base body". Each file that comes
// in is a version of it, saved once and never changed. A version is the studio's
// ordinary version record, so approval, sharing and backup already cover it.
import {versionsOf,journeyOf,judge} from '../labs/versions.mjs'
import {production,productionOf,contentHash} from '../approval.mjs'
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

export {production as statuses}
export const statusName=id=>production.find(s=>s[0]===id)?.[1]||'Imported'
// What a model is said to be follows each version, so an approval covers it.
export const claims=['category','arch','species','age']
const claim=x=>claims.map(k=>x?.[k]||'').join('|')
function edition(v){
  const m=typeof v.productionKey==='string'&&v.productionKey.match(/^([a-z0-9][a-z0-9-]*)@([1-9]\d*)$/)
  return m&&Number.isSafeInteger(Number(m[2]))?{id:m[1],number:Number(m[2])}:null
}
export const playgroundLink=v=>edition(v)?'#playground/'+v.productionKey:null
// Opening the previous model for comparison must not make it the newest.
// Keep ordinary imports in their date slots, even in a mixed collection.
function sortVersions(list){
  list.sort((a,b)=>a.added.localeCompare(b.added)||a.id.localeCompare(b.id))
  if(list.length<2)return
  const groups=new Map()
  list.forEach((v,i)=>{
    const e=edition(v)
    if(!e)return
    if(!groups.has(e.id))groups.set(e.id,[])
    groups.get(e.id).push({v,i,number:e.number})
  })
  for(const group of groups.values()){
    const slots=group.map(x=>x.i)
    group.sort((a,b)=>a.number-b.number).forEach(({v},i)=>{list[slots[i]]=v})
  }
}
// One pass over the library serves every question asked in the same moment.
const index=new WeakMap()
function shelf(ws){
  let m=index.get(ws)
  if(!m){m=new Map();for(const v of versionsOf(ws,assetLab))if(v.kind!=='turnaround'&&v.asset&&mainFile(v)){if(!m.has(v.asset))m.set(v.asset,[]);m.get(v.asset).push(v)}
    for(const l of m.values())sortVersions(l)
    index.set(ws,m);setTimeout(()=>{if(index.get(ws)===m)index.delete(ws)},0)}
  return m
}
export const versionsFor=(ws,id)=>shelf(ws).get(id)||[]
// A report counts only for the exact content it was made for.
const checks=new WeakMap()
export async function refresh(ws){
  await judge(ws,assetLab)
  const by=new Map(),out=new Map();for(const e of ws.all('evidence',e=>e.lab==='assets'&&e.kind==='auto'&&e.report)){if(!by.has(e.version))by.set(e.version,[]);by.get(e.version).push(e)}
  for(const v of ws.all('version',v=>v.lab==='assets')){const mine=by.get(v.id);if(!mine)continue;const now=await contentHash(v),e=mine.filter(e=>e.content===now).sort((a,b)=>b.updated.localeCompare(a.updated))[0];if(e)out.set(v.id,e)}
  checks.set(ws,out);index.delete(ws)
}
export const checkOf=(ws,v)=>checks.get(ws)?.get(v.id)||null
export const reportOf=(ws,v)=>checkOf(ws,v)?.report||null
export const moved=(ws,v)=>claim(ws.get(v.asset))!==claim(v)
export const statusOf=(ws,v)=>productionOf({status:journeyOf(ws,v.id,assetLab)?.status,stage:v.stage,report:reportOf(ws,v)?.status,viewable:formatOf(v)!=='source',moved:moved(ws,v)})
export const newest=(ws,id)=>versionsFor(ws,id).at(-1)||null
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
