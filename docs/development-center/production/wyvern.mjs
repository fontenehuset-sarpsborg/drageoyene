// Only two pinned, self-contained builds. No token, input URL or unverified code
// goes into the isolated frame. This page never runs Studio's automatic sync.
import {connection,lockedConnection,openConnection} from '../studio.mjs'
import {readTrusted} from '../trusted.mjs'
import {github} from '../sync.mjs'
import {digest} from '../workspace.mjs'

const packs={
  "mobile": {
    "hash": "90faf922250647b91056290217ca3f9cce1a4f0272b08f0f43e295a1309f3e1a",
    "sri": "5FedY7Cr+qXDFT8xh8RLc6n119REXrG1LE90kka96bg=",
    "pack": "7f61d45807dcb93689b87ee8f49373b010b047ae4dd9e0d3aa8d79facf8f12a5",
    "bytes": 1026549,
    "unpacked": 2724504
  },
  "horns": {
    "hash": "70cece157cd95072dfd8f0a88b21650ed8b2121cba1a617632b667e4136d47b9",
    "sri": "B1RHQAWc/bC7rmbemC0/KzzG+qEnGJTMnlSC3kVpzeI=",
    "pack": "11a24fe23a1ef4b4fa342df4046fae001d9f1168afae8b9fc9dc98549008967f",
    "bytes": 1039905,
    "unpacked": 2764774
  }
}
const models=[
  "5f5db0d736e4b3f3c12d19fb0606f0713eadc5a3a19054e1bfc2b8aebe2b8888",
  "af6c95d0c5e5f86e565c5e227fd4be1c764753038183a2d076578e610bda3ae5",
  "2a6324015d09a6168c60edf2b42f6c666782d7e405102d3d617f865bba9c7832"
]
const id=location.hash==='#horn'?'horns':'mobile',spec=packs[id]
const $=sel=>document.querySelector(sel)
const main=$('main'),footer=$('footer'),status=$('[role=status]'),meter=$('progress'),controls=$('#actions')
$('h1').textContent=id==='horns'?'Månesigd':'Mobiltest · materialer'
let frame=null,awake,epoch=0
function message(text,button='Prøv igjen'){
  meter.hidden=true
  controls.hidden=false
  status.textContent=text
  $('button').textContent=button
}
function progress(step,text){
  controls.hidden=true
  meter.hidden=false
  meter.value=step
  status.textContent=text
}
function base64(file){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader()
    reader.onload=()=>resolve(reader.result.split(',')[1])
    reader.onerror=reject
    reader.readAsDataURL(file)
  })
}
async function show(file){
  if(file.size>12000000||await digest(file)!==spec.hash)return message('Filen passer ikke til denne prøven. Velg den nyeste utgaven eller hent fra Dev Studio.')
  const content=await file.text()
  const child=document.createElement('iframe')
  child.title=$('h1').textContent
  child.setAttribute('sandbox','allow-scripts')
  child.referrerPolicy='no-referrer'
  // Even verified content cannot contact the network or access Studio storage.
  const rules='<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'sha256-'+spec.sri+'\'; style-src \'unsafe-inline\'; img-src blob: data:; connect-src blob: data:; form-action \'none\'">'
  child.srcdoc=content.replace(/<meta charset=["']?utf-8["']?>/i,match=>match+rules)
  main.hidden=true
  footer.hidden=false
  frame=child
  document.body.insertBefore(child,footer)
  scrollTo(0,0)
}
async function start(unlock=false,file=null){
  progress(0,'Ser etter tilkoblingen til Dev Studio …')
  try{
    if(file)return await show(file)
    const c=connection()||(lockedConnection()?(unlock?await openConnection():null):await readTrusted())
    if(!c){
      if(lockedConnection())return message('Lås opp den private mappen for å hente prøven.','Lås opp og hent')
      return message('Åpne lenken i Safari der Dev Studio er tilkoblet. Du kan også velge prøvefilen her.','Sjekk tilkoblingen')
    }
    const hub=github(c.repo,c.key,(url,opts)=>fetch(url,{...opts,signal:AbortSignal.timeout(35000)}),{patience:0})
    const repo=await hub.call('')
    if(!repo.private||repo.full_name?.toLowerCase()!==c.repo.toLowerCase())return message('Velg din tilkoblede private mappe i Dev Studio.')
    progress(1,'Henter prøven fra den private mappen …')
    const get=async(path,hash)=>{
      const blob=await hub.call('/contents/'+path,'GET',null,true)
      if(await digest(blob)!==hash)throw Error('version')
      return blob
    }
    const packed=await get('rigged/wyvern-'+id+'-'+spec.pack.slice(0,8)+'.gz',spec.pack)
    const raw=await new Response(packed.stream().pipeThrough(new DecompressionStream('gzip'))).blob()
    if(raw.size!==spec.unpacked)throw Error('size')
    let html=await raw.text()
    for(const [i,hash] of models.entries()){
      progress(i+2,'Henter '+['Baby','Ung','Voksen'][i]+' · '+(i+1)+' av 3')
      const data=await get('files/'+hash+'.glb',hash)
      html=html.replace('@@wyvern-'+i+'@@',await base64(data))
    }
    progress(5,'Kontrollerer de tre modellene …')
    await show(new Blob([html]))
  }catch(e){
    const issue=e.status===404?'Fant ikke prøven. Sjekk at riktig privat mappe er tilkoblet.':
      e.status===401||e.status===403?'Mangler lesetilgang. Sjekk tilkoblingen til Dev Studio.':
      e.message==='version'?'En fil har endret seg. Last inn siden på nytt.':
      typeof DecompressionStream==='undefined'?'Velg prøvefilen eller åpne siden i en oppdatert Safari.':
      'Kunne ikke fullføre innlastingen. Sjekk nettet og prøv igjen.'
    message(issue)
  }
}
function release(){
  epoch++
  awake?.release().catch(()=>{})
  awake=null
}
window.addEventListener('pagehide',release)
window.addEventListener('message',async e=>{
  if(!frame||e.source!==frame.contentWindow||e.origin!=='null'||id!=='mobile')return
  if(e.data==='wyvern-idle')release()
  if(e.data==='wyvern-run'){
    release()
    const n=epoch
    try{
      const lock=await navigator.wakeLock?.request('screen')
      if(n===epoch)awake=lock
      else await lock?.release()
    }catch{/* A phone may have power saving enabled. */}
  }
})
$('button').onclick=()=>start(true)
$('input').onchange=event=>{
  const file=event.target.files[0]
  event.target.value=''
  if(file)void start(false,file)
}
window.addEventListener('hashchange',()=>location.reload())
void start()
