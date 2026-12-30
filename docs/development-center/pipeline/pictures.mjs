// The original, its local preview and the owner's decisions are separate.
// Rendering a library grid never downloads private files or marks a model seen.
import {el,fill} from '../ui.mjs'
import {digest,validHash,thumbOk} from '../workspace.mjs'
import {imageTypes,modelTypes} from '../store.mjs'

const image=(src,alt='',cls='')=>el('img',{src,alt,class:cls,loading:'lazy',decoding:'async'})
const encoder=new TextEncoder()
const queues=new WeakMap()
let renderer
function queue(ws){
  if(queues.has(ws))return queues.get(ws)
  const q={after:Promise.resolve(),jobs:new Map(),waiting:new Set()}
  ws.watchFiles?.(hash=>{
    for(const item of q.waiting){
      if(!item.node.isConnected)item.stop()
      else if(item.needs.has(hash))item.retry()
    }
  })
  queues.set(ws,q)
  return q
}
async function reference(blob){
  const img=new Image(),url=URL.createObjectURL(blob)
  try{
    img.src=url
    await img.decode()
    const c=document.createElement('canvas')
    const scale=Math.min(1,320/Math.max(img.naturalWidth,img.naturalHeight))
    c.width=Math.max(1,Math.round(img.naturalWidth*scale))
    c.height=Math.max(1,Math.round(img.naturalHeight*scale))
    c.getContext('2d').drawImage(img,0,0,c.width,c.height)
    return c.toDataURL('image/webp',.8)
  }finally{URL.revokeObjectURL(url)}
}
async function model(blob,ext,parts,asset){
  const {loadEngine}=await import('../assets.mjs')
  const engine=await loadEngine()
  // Reuse one serial thumbnail context, independent of an open player.
  renderer??=(await engine.openInspector()).createInspector()
  const reader=await engine.openFiles()
  const opened=await reader.openModel(blob,'preview.'+ext,parts)
  let handed=false
  try{
    if(asset)(await import('./player-profile.mjs')).orientModel(asset,opened)
    const errors=renderer.show([{source:{type:'file',...opened},name:'',rigHash:asset?.file.sha256}],{syncPhase:true})
    handed=true
    if(!errors.length)return renderer.snapshot({transparent:!!asset})
  }finally{
    renderer.close()
    if(!handed)reader.dispose(opened.root)
  }
}
export async function localThumbnail(ws,file,parts=[],asset,render=model){
  if(!validHash(file?.hash)||!file.ext||parts.some(p=>!validHash(p?.hash)||!p.name))return
  const key=await digest(encoder.encode(JSON.stringify([1,file.hash,file.ext,file.bytes,!!asset,...parts.map(p=>[p.name,p.hash,p.bytes])])))
  const q=queue(ws)
  if(q.jobs.has(key))return q.jobs.get(key)
  const task=q.after.then(async()=>{
    const known=await ws.localPicture(file.hash,key)
    if(known)return known
    const blobs=[]
    for(const f of [file,...parts]){
      const blob=await ws.file(f.hash)
      if(!blob||f.bytes&&f.bytes!==blob.size||await digest(blob)!==f.hash)return
      blobs.push(blob)
    }
    const src=imageTypes.includes(file.ext)?await reference(blobs[0]):
      modelTypes.includes(file.ext)?await render(blobs[0],file.ext,new Map(parts.map((p,i)=>[p.name.toLowerCase(),blobs[i+1]])),asset):null
    if(!thumbOk(src))return
    try{await ws.keepPicture(file.hash,key,src)}catch{} // Full storage can still show a preview.
    return src
  }).finally(()=>q.jobs.delete(key))
  q.after=task.catch(()=>{})
  q.jobs.set(key,task)
  return task
}
function observe(node,workspace,file,parts,asset,show){
  if(!validHash(file?.hash))return node
  let observer,stopped=false
  const disconnect=()=>{observer?.disconnect();removeEventListener('hashchange',disconnect)}
  function start(){
    disconnect()
    Promise.resolve(workspace||import('../studio.mjs').then(m=>m.studio())).then(ws=>{
      if(stopped||!node.isConnected)return
      const {waiting}=queue(ws)
      for(const item of waiting)if(!item.node.isConnected)item.stop()
      const stop=()=>{waiting.delete(item);stopped=true;removeEventListener('hashchange',stop)}
      let busy=false,again=false
      async function retry(){
        if(stopped||!node.isConnected)return stop()
        if(busy){again=true;return}
        busy=true
        try{
          const src=await localThumbnail(ws,file,parts,asset)
          if(!src)return
          if(!stopped&&node.isConnected)show(src)
          stop()
        }catch{stop()} // Leave a labelled placeholder for unsupported files.
        finally{busy=false;if(again&&!stopped){again=false;retry()}}
      }
      const item={node,needs:new Set([file,...parts].map(p=>p.hash)),retry,stop}
      addEventListener('hashchange',stop,{once:true})
      waiting.add(item)
      retry()
    }).catch(()=>{})
  }
  if(typeof IntersectionObserver==='function'){
    observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))start()},{rootMargin:'220px'})
    observer.observe(node)
    addEventListener('hashchange',disconnect,{once:true})
  }else requestAnimationFrame(start)
  return node
}
export function pictureTile(ws,ref){
  if(thumbOk(ref?.thumb))return image(ref.thumb)
  const {file,parts=[]}=ref||{}
  const supported=file&&(imageTypes.includes(file.ext)||modelTypes.includes(file.ext))
  const fallback=el('span',{class:'blank'},supported?'Uten bilde':file?.ext?.toUpperCase()||'3D')
  if(!supported)return fallback
  return observe(fallback,ws,file,parts,null,src=>fallback.replaceWith(image(src,'','ap-local-picture')))
}
export function modelPicture(m,frame){
  if(!m?.file||frame.querySelector('.ap-portrait'))return frame
  const file={hash:m.file.sha256,bytes:m.file.bytes,ext:'glb'}
  const label=frame.querySelector('img')?.alt?[m.name||m.architecture,m.age||m.stage,m.label].join(' · '):''
  return observe(frame,null,file,[],m,src=>fill(frame,image(src,label,'ap-portrait')))
}
