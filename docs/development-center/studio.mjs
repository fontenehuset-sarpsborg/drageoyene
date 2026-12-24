// One workspace and one connection for the whole portal.
import {openWorkspace,browserDriver,memoryDriver} from './workspace.mjs'
import {github,sync} from './sync.mjs'
import {forSync} from './labs/versions.mjs'
import {state,el,fill} from './ui.mjs'
import {drafts} from './store.mjs'

const place='dragon-isles-reference-shelf'
let opening
export function studio(){
  return opening??=(async()=>{
    let ws
    try{ws=await openWorkspace(await browserDriver())}catch(e){if(e.reload)throw e;console.warn(e);ws=await openWorkspace(memoryDriver())}
    if(ws.driver==='browser'){navigator.storage?.persist?.().catch(()=>{});await adopt(ws).catch(e=>console.warn(e));ws.sweep().catch(()=>{})}
    return ws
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
let session=null
export function connection(){
  if(session)return session
  try{const c=JSON.parse(sessionStorage.getItem(place)||localStorage.getItem(place));if(c?.repo&&c?.key)session=c}catch{}
  return session
}
function remember(c,keep){
  session=c
  try{sessionStorage.removeItem(place);localStorage.removeItem(place);if(c)(keep?localStorage:sessionStorage).setItem(place,JSON.stringify(c))}catch{}
}
export const isShared=(ws,id)=>{const r=ws.row(id);const c=connection();return !!r?.sha&&!r.dirty&&(!c||r.repo===c.repo)}
export async function fetchFile(ws,ref){
  const here=await ws.file(ref.file.hash)
  if(here)return here
  const c=connection()
  if(!c)throw Error('Filen ligger på en annen enhet. Koble til den delte mappen for å hente den.')
  const blob=await github(c.repo,c.key).call('/contents/files/'+ref.file.hash+'.'+ref.file.ext,'GET',null,true)
  await ws.keepFile(ref.file.hash,blob).catch(()=>{})
  return blob
}
let running=null
export function syncNow(ws,progress){
  const c=connection()
  if(!c)return Promise.reject(Error('Koble til den delte mappen først.'))
  const work=()=>sync(ws,github(c.repo,c.key),{labs:()=>forSync(ws),progress})
  // One tab at a time.
  return running??=(navigator.locks?navigator.locks.request('dragon-isles-sync',work):work()).finally(()=>{running=null})
}
// A backup is one line of text about the content, then the files as they are.
// Nothing is unpacked in memory, so a large library fits on a phone.
const seal='dragon-isles-backup 2\n'
export async function backup(ws){
  const hashes=new Set(),parts=[],files=[]
  for(const row of ws.rows())for(const x of [row.record,...[row.lost||[]].flat()]){
    const f=x?.file;if(!f?.hash||hashes.has(f.hash))continue
    const b=await ws.file(f.hash);if(b){hashes.add(f.hash);files.push({hash:f.hash,type:b.type,size:b.size});parts.push(b)}
  }
  const head=new TextEncoder().encode(JSON.stringify({kind:'dragon-isles-workspace',version:2,made:new Date().toISOString(),records:ws.rows().map(r=>r.record).filter(r=>!r.deleted),files}))
  return new Blob([seal,String(head.length).padStart(12,'0')+'\n',head,...parts],{type:'application/octet-stream'})
}
async function open(file){
  if(await file.slice(0,seal.length).text()!==seal){
    // The first format was one JSON text with the files inside.
    let d;try{d=JSON.parse(await file.text())}catch{}
    if(d?.kind!=='dragon-isles-workspace')throw Error('Dette er ikke en sikkerhetskopi fra Development Center.')
    return {records:d.records,files:[d.files||[]].flat().map(f=>()=>new Blob([Uint8Array.from(atob(f.data),c=>c.charCodeAt(0))],{type:f.type}))}
  }
  const at=seal.length+13,size=Number(await file.slice(seal.length,at-1).text()),d=JSON.parse(await file.slice(at,at+size).text())
  if(d.version!==2)throw Error('Kopien er laget med en nyere utgave av portalen. Last siden på nytt og prøv igjen.')
  let from=at+size
  return {records:d.records,files:d.files.map(f=>{const a=from;from+=f.size;return ()=>{if(a+f.size>file.size)throw Error('kort');return file.slice(a,a+f.size,f.type)}})}
}
export async function restore(ws,file,progress=()=>{}){
  const d=await open(file),count={used:0,older:0,invalid:0};let n=0
  for(const f of d.files){progress('Henter fil '+(++n)+' av '+d.files.length+' …');let b;try{b=f()}catch{count.invalid++;continue}await ws.addFile(b)}
  for(const r of [d.records||[]].flat())count[await ws.restore(r)]++
  ws.changed()
  return count
}
// The sync panel. It sits on the inspiration page and in the design notes.
export function sharing(ws){
  const say=el('p',{class:'count said',role:'status'}),box=el('div',{class:'sharing'})
  let off=()=>{}
  function draw(){
    const c=connection(),waiting=ws.pending(c?.repo),clash=ws.conflicts()
    const run=el('button',{type:'button',class:'gold',onclick:async()=>{
      run.disabled=true
      try{const r=await syncNow(ws,t=>{say.textContent=t});say.textContent='Synkronisert. Hentet '+r.received+' og delte '+r.sent+(r.files?', med '+r.files+(r.files===1?' fil.':' filer.'):'.')+(r.missing?' '+r.missing+(r.missing===1?' fil mangler på denne enheten og er ikke delt.':' filer mangler på denne enheten og er ikke delt.'):'')}
      catch(e){say.textContent=e.message}
      draw()
    }},'Synkroniser nå')
    const file=el('input',{type:'file',id:'kopi',accept:'.dragonbackup,.json,application/json,application/octet-stream',onchange:async()=>{
      try{const n=await restore(ws,file.files[0],t=>{say.textContent=t});say.textContent=n.used+(n.used===1?' oppføring':' oppføringer')+' er hentet inn.'+(n.older?' '+n.older+' var nyere eller slettet her, og ble ikke endret.':'')+(n.invalid?' '+n.invalid+' kunne ikke leses.':'')}catch(e){say.textContent=e.message||'Filen kunne ikke leses.'}
      file.value='';draw()
    }})
    fill(box,
      ws.driver==='memory'&&el('p',{class:'notice'},'Nettleseren lar oss ikke lagre på enheten. Alt forsvinner når du lukker siden, med mindre du synkroniserer eller laster ned en sikkerhetskopi.'),
      c?el('p',{},'Koblet til ',el('code',{},c.repo),'. ',waiting?waiting+(waiting===1?' endring venter':' endringer venter')+' på å bli delt.':'Alt på denne enheten er delt.'):el('p',{},'Alt lagres på denne enheten. ',waiting?waiting+(waiting===1?' lagret ting':' lagrede ting')+', som bilder, notater og oppdrag, er ikke delt med Claude, ChatGPT eller andre enheter ennå.':''),
      ws.newer()>0&&el('p',{class:'notice'},'Noe her er laget med en nyere utgave av portalen. Det er trygt lagret. Last siden på nytt for å se det.'),
      clash.length>0&&el('details',{open:true},el('summary',{},clash.length+(clash.length===1?' oppføring ble endret':' oppføringer ble endret')+' to steder'),clash.map(r=>el('div',{class:'clash'},el('p',{},'«'+(r.lost.title||r.lost.name||'Oppføring')+'»: vi beholdt den nyeste.'),el('div',{class:'actions'},el('button',{type:'button',onclick:async()=>{await ws.settle(r.id,r.index);await ws.save(r.lost.type,{...ws.get(r.id),...r.lost,...(r.lost.type==='version'?{stage:ws.get(r.id)?.stage}:{})});draw()}},'Bruk den andre'),el('button',{type:'button',onclick:async()=>{await ws.settle(r.id,r.index);draw()}},'Behold denne'))))),
      say,
      el('div',{class:'actions'},c&&run,
        el('button',{type:'button',onclick:async()=>{try{say.textContent='Lager kopien …';const b=await backup(ws),url=URL.createObjectURL(b);el('a',{href:url,download:'dragon-isles-'+new Date().toISOString().slice(0,10)+'.dragonbackup'}).click();setTimeout(()=>URL.revokeObjectURL(url),600000);say.textContent='Kopien er klar, '+megabytes(b.size)+'.'}catch(e){console.warn(e);say.textContent='Kopien kunne ikke lages. Frigjør plass og prøv igjen.'}}},'Last ned sikkerhetskopi'),
        el('label',{class:'filebutton',for:'kopi'},'Hent inn kopi'),file,
        c&&el('button',{type:'button',onclick:()=>{remember(null);say.textContent='Koblingen er fjernet fra denne enheten.';draw()}},'Koble fra')),
      !c&&setup())
  }
  function setup(){
    const repo=el('input',{id:'repo',value:state.data.references.repo,autocapitalize:'none',autocomplete:'off',spellcheck:'false'}),key=el('input',{id:'nokkel',type:'password',autocomplete:'off'}),keep=el('input',{type:'checkbox',id:'husk'})
    const err=el('p',{class:'count said',role:'status'}),go=el('button',{type:'submit',class:'gold'},'Koble til')
    return el('details',{class:'setup'},el('summary',{},'Del med Claude, ChatGPT og andre enheter'),
      el('p',{},'Delingen går gjennom et privat område på GitHub. Be gjerne Claude om å gå gjennom oppsettet med deg.'),
      el('ol',{},el('li',{},'Åpne github.com/new. Bruk navnet under, og velg «Private».'),el('li',{},'Lag en nøkkel på github.com/settings/personal-access-tokens/new. Velg bare denne mappen, og sett «Contents» til «Read and write».'),el('li',{},'Lim inn nøkkelen her. Ikke send den i en chat.'),el('li',{},'Gi Claude og ChatGPT tilgang til mappen i GitHub-innstillingene deres.')),
      el('form',{class:'connect',onsubmit:async e=>{
        e.preventDefault();go.disabled=true
        try{
          let next={repo:repo.value.trim(),key:key.value.trim()}
          if(!next.key)throw Error('Lim inn nøkkelen først.')
          const found=await github(next.repo,next.key).inspect();next={...next,repo:found.full_name};remember(next,keep.checked);say.textContent='Koblet til.';draw()
        }catch(x){err.textContent=x.message;go.disabled=false}
      }},el('label',{for:'repo'},'Navn på mappen'),repo,el('label',{for:'nokkel'},'Nøkkel'),key,el('label',{class:'tick'},keep,'Husk på denne enheten'),err,go,el('p',{class:'fine'},'Nøkkelen lagres bare i nettleseren og sendes bare til GitHub. Velg en nøkkel som utløper.')))
  }
  draw();off=ws.watch(()=>{if(!box.isConnected)return;const s=box.contains(document.activeElement)&&document.activeElement.matches('input');if(!s)draw()})
  // Panels end with the page they sit on.
  addEventListener('hashchange',()=>off(),{once:true})
  return box
}
export const megabytes=n=>n<1048576?Math.max(1,Math.round(n/1024)).toLocaleString('nb-NO')+' KB':(n/1048576).toLocaleString('nb-NO',{maximumFractionDigits:1})+' MB'
