// Only two pinned, self-contained builds. No token, input URL or unverified code
// goes into the isolated frame. This page never runs Studio's automatic sync.
import {el} from '../ui.mjs'
import {studio,connection,lockedConnection,openConnection} from '../studio.mjs'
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

// Run the loader in the portal's JS context so a temporary connection stays
// there. The public launcher document keeps its own, narrower script policy.
export function wyvern(q,which){
  const horns=which==='horn'
  const title=horns?'Månesigd':'Wyvern · mobiltest'
  const notice=el('p',{role:'status'},'Åpner prøven …')
  const host=el('iframe',{title,hidden:true,src:new URL('wyvern.html#studio',import.meta.url).href,
    style:'position:fixed;inset:0;width:100%;height:100%;border:0;background:#d7eeee;display:block'})
  const dialog=el('dialog',{'aria-label':title,style:'border:0;padding:0;max-width:none;max-height:none;width:100%;height:100%;margin:0'},host)
  const back=()=>{location.hash='factory'}
  dialog.addEventListener('cancel',back)
  const retry=el('button',{class:'button',type:'button',hidden:true,onclick:()=>{box.replaceWith(...wyvern(q,which))}},'Prøv igjen')
  const box=el('div',{},el('a',{class:'back',href:'#factory'},'‹ Drager'),el('h1',{},title),notice,retry,dialog)
  function failed(){
    clearTimeout(timer)
    host.remove()
    dialog.close()
    notice.textContent='Fikk ikke åpnet prøven. Sjekk nettet og prøv igjen.'
    retry.hidden=false
  }
  const timer=setTimeout(failed,20000)
  host.addEventListener('load',()=>{
    if(!host.isConnected)return
    clearTimeout(timer)
    const doc=host.contentDocument
    if(!doc?.getElementById('wyvern-boot'))return failed()
    host.hidden=false
    dialog.showModal()
    mount(doc,horns?'horns':'mobile',true)
  },{once:true})
  window.addEventListener('hashchange',()=>clearTimeout(timer),{once:true})
  return [box]
}

function mount(doc,id,embedded){
  const win=doc.defaultView,spec=packs[id]
  const $=sel=>doc.querySelector(sel)
  const main=$('main'),footer=$('footer'),status=$('[role=status]'),meter=$('progress'),controls=$('#actions')
  const pending=$('#pending'),restart=$('#restart')
  $('h1').textContent=id==='horns'?'Månesigd':'Mobiltest · materialer'
  $('#hint').hidden=true
  $('#studio').hidden=embedded
  if(id==='horns')$('#studio').href='../#wyvern/horn'
  if(embedded)for(const link of doc.querySelectorAll('a'))link.onclick=e=>{
    e.preventDefault()
    location.hash=link.hash
  }

  let frame,awake,epoch=0,attempt,limit,tick,selected
  function release(){
    epoch++
    awake?.release().catch(()=>{})
    awake=null
  }
  function clearTimers(){
    clearTimeout(limit)
    clearInterval(tick)
  }
  function reset(){
    clearTimers()
    attempt?.abort()
    frame?.remove()
    frame=null
    release()
    main.classList.remove('starting')
    main.hidden=false
    footer.hidden=true
    restart.hidden=true
  }
  function message(text,button='Prøv igjen'){
    reset()
    pending.hidden=meter.hidden=true
    controls.hidden=false
    status.textContent=text
    $('#retry').textContent=button
  }
  function progress(step,text){
    clearTimers()
    controls.hidden=restart.hidden=true
    pending.hidden=meter.hidden=false
    meter.value=step
    status.textContent=text
    const since=Date.now()
    const update=()=>{
      const seconds=Math.floor((Date.now()-since)/1000)
      pending.textContent='Steg '+(step+1)+' av 6 · '+seconds+' s'
      if(seconds>=8)restart.hidden=false
    }
    update()
    tick=setInterval(update,1000)
    const stage=['Tilkoblingen','Prøvefilen','Baby','Ung','Voksen','3D-visningen'][step]
    limit=setTimeout(()=>message('Stopp på steg '+(step+1)+' av 6. '+stage+' ble ikke klar innen 35 sekunder. '+
      (step===5?'Prøv på nytt i Safari.':'Sjekk nettet og prøv igjen.')),35000)
  }
  function base64(file){
    return new Promise((resolve,reject)=>{
      const reader=new FileReader()
      reader.onload=()=>resolve(reader.result.split(',')[1])
      reader.onerror=reject
      reader.readAsDataURL(file)
    })
  }
  function ready(){
    selected=null
    clearTimers()
    main.classList.remove('starting')
    main.hidden=true
    footer.hidden=false
  }
  async function start(unlock=false,file=null){
    reset()
    selected=file
    attempt=new AbortController()
    const {signal}=attempt
    let c
    function check(){
      if(signal.aborted)throw Error('cancelled')
      if(embedded&&c&&connection()!==c)throw Error('disconnected')
    }
    progress(0,'Sjekker tilkoblingen til Dev Studio …')
    try{
      if(!file){
        if(embedded&&!unlock)await studio()
        check()
        c=connection()||(lockedConnection()?(unlock?await openConnection():null):embedded?null:await readTrusted())
        check()
        if(!c){
          if(lockedConnection())return message('Lås opp den private mappen for å hente prøven.','Lås opp og hent')
          return message(embedded?'Koble til den private mappen, og velg prøven på nytt under Drager.':
            'Åpne Dev Studio der du er tilkoblet. Velg Drager og så prøven. Du kan også velge prøvefilen her.','Sjekk tilkoblingen')
        }
        const hub=github(c.repo,c.key,(url,opts)=>{check();return fetch(url,{...opts,signal})},{patience:0})
        const repo=await hub.call('')
        check()
        if(!repo.private||repo.full_name?.toLowerCase()!==c.repo.toLowerCase())return message('Velg din tilkoblede private mappe i Dev Studio.')
        const get=async(path,hash)=>{
          const blob=await hub.call('/contents/'+path,'GET',null,true)
          check()
          if(await digest(blob)!==hash)throw Error('version')
          return blob
        }
        progress(1,'Henter prøven fra den private mappen …')
        const packed=await get('rigged/wyvern-'+id+'-'+spec.pack.slice(0,8)+'.gz',spec.pack)
        const raw=await new Response(packed.stream().pipeThrough(new DecompressionStream('gzip'))).blob()
        if(raw.size!==spec.unpacked)throw Error('size')
        let html=await raw.text()
        for(const [i,hash] of models.entries()){
          check()
          progress(i+2,'Henter '+['Baby','Ung','Voksen'][i]+' · '+(i+1)+' av 3')
          const data=await get('files/'+hash+'.glb',hash)
          html=html.replace('@@wyvern-'+i+'@@',await base64(data))
        }
        file=new Blob([html])
      }
      check()
      progress(5,id==='mobile'?'Starter 3D-visningen med ti drager …':'Starter visningen av Månesigd …')
      const valid=file.size<=12000000&&await digest(file)===spec.hash
      check()
      if(!valid){
        selected=null
        return message('Filen passer ikke til denne prøven. Velg den nyeste utgaven eller hent fra Dev Studio.')
      }
      const content=await file.text()
      check()
      const child=doc.createElement('iframe')
      child.title=$('h1').textContent
      child.setAttribute('sandbox','allow-scripts')
      child.referrerPolicy='no-referrer'
      // Even verified content cannot contact the network or access Studio storage.
      const rules='<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'sha256-'+spec.sri+'\'; style-src \'unsafe-inline\'; img-src blob: data:; connect-src blob: data:; form-action \'none\'">'
      child.srcdoc=content.replace(/<meta charset=["']?utf-8["']?>/i,match=>match+rules)
      frame=child
      main.classList.add('starting')
      if(id==='horns')child.addEventListener('load',()=>{if(frame===child)ready()},{once:true})
      doc.body.insertBefore(child,footer)
      win.scrollTo(0,0)
    }catch(e){
      if(signal.aborted)return
      const issue=e.status===404?'Fant ikke prøven. Sjekk at riktig privat mappe er tilkoblet.':
        e.status===401||e.status===403||e.message==='disconnected'?'Mangler lesetilgang. Sjekk tilkoblingen til Dev Studio.':
        e.message==='version'?'En fil har endret seg. Last inn siden på nytt.':
        typeof DecompressionStream==='undefined'?'Velg prøvefilen eller åpne siden i en oppdatert Safari.':
        'Kunne ikke fullføre innlastingen. Sjekk nettet og prøv igjen.'
      message(issue)
    }
  }
  // In an embedded launcher the timers belong to the parent, not the frame.
  if(embedded)window.addEventListener('hashchange',reset,{once:true})
  win.addEventListener('pagehide',event=>{if(event.persisted)release();else reset()})
  win.addEventListener('message',async e=>{
    if(!frame||e.source!==frame.contentWindow||e.origin!=='null'||id!=='mobile')return
    if(e.data==='wyvern-ready')ready()
    if(e.data==='wyvern-idle'){
      release()
      if(!main.hidden)message('3D-visningen startet ikke. Prøv i Safari med Dev Studio åpent.')
    }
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
  $('#retry').onclick=()=>start(true,selected)
  restart.onclick=()=>start(false,selected)
  $('input').onchange=event=>{
    const file=event.target.files[0]
    event.target.value=''
    if(file)void start(false,file)
  }
  void start()
}

if(window===top&&document.getElementById('wyvern-boot')){
  mount(document,location.hash==='#horn'?'horns':'mobile',false)
  window.addEventListener('hashchange',()=>location.reload())
}
