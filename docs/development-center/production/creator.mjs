import {el} from '../ui.mjs'
import {openModelFile,studio,connection,lockedConnection,openConnection} from '../studio.mjs'
import {digest,filePath} from '../workspace.mjs'
import {github} from '../sync.mjs'
import {revisions} from '../pipeline/deliveries.mjs'
import {serpentRelease} from '../pipeline/classic-proof.mjs'

// Pinned private packages, never an arbitrary path provided by the URL or the editor.
const pack={name:'Dragon-Creator-Studio.zip',ext:'zip',bytes:9107659,hash:'af3a5b92cf7bfaf91ad5083c246c9f3a93d3101e0381ec350c18abafa95f01d0'}
const havbris=['adult','baby','young'].map(age=>{
  const m=revisions.get('wyvern/'+age).find(x=>x.revision===2)
  return {name:'wyvern-'+age+'.glb',ext:'glb',bytes:m.file.bytes,hash:m.file.sha256}
})
const sjokrone=serpentRelease.map(m=>({name:'serpent-'+m.age+'.glb',ext:'glb',bytes:m.bytes,hash:m.sha256}))
const models={
  classic:{name:'Classic',specs:[pack]},
  wyvern:{name:'Wyvern',specs:havbris,edition:'Havbris 2.1'},
  serpent:{name:'Serpent',specs:sjokrone,edition:'Sjøkrone 1.0'}
}
const valid=async (blob,spec)=>blob?.size===spec.bytes&&await digest(blob)===spec.hash

export function creator(q){
  const requested=q.get('test')||q.get('set')||q.get('family')
  const family=Object.hasOwn(models,requested)?requested:'classic'
  const {name,specs,edition}=models[family]
  const multiple=specs.length>1
  const url=new URL('../creator/index.html',import.meta.url)
  if(multiple)url.searchParams.set('family',family)
  const age=q.get('age'),hash=q.get('rev')
  if(hash&&revisions.get(family+'/'+age)?.at(-1)?.file.sha256!==hash)
    return [el('h1',{},'Dragon Creator'),el('p',{},'Oppskriften gjelder en annen versjon.'),el('a',{href:'#pipeline/'+family},'Tilbake til Pipeline')]
  if(['baby','young','adult'].includes(age))url.searchParams.set('age',age)
  if(q.has('mine')||!q.size)url.searchParams.set('mine','1')
  const status=el('p',{role:'status'},'Ser etter '+name+' på denne enheten …')
  const ask=el('button',{type:'button',class:'gold',onclick:()=>load(null,true)})
  const input=el('input',{type:'file',multiple,accept:multiple?'.glb,model/gltf-binary':'.zip,application/zip','aria-label':multiple?'Velg tre '+edition.split(' ')[0]+'-filer':'Velg privat modellpakke',onchange:()=>{
    const files=Array.from(input.files)
    input.value=''
    if(files.length)void load(files)
  }})
  const actions=el('div',{class:'actions',hidden:true},ask,el('label',{class:'filebutton'},multiple?'Velg tre GLB-filer':'Velg ZIP-fil',input))
  const test=q.get('test')===family,parts=q.get('set')===family
  const settings=el('a',{href:parts&&family==='wyvern'?'#lagring?koble&til=wyvern':'#lagring?koble',hidden:true},'Koble til privat mappe')
  const source=el('div',{class:'classic-source'},status,actions,settings)
  const full=el('button',{type:'button',class:'expand-creator',onclick:()=>{
    const expanded=page.classList.toggle('fullscreen')
    full.textContent=expanded?'Tilbake':'Fullskjerm'
    full.setAttribute('aria-pressed',String(expanded))
  }},'Fullskjerm')
  const back=age?el('a',{href:'#pipeline/'+family+'?age='+age},'‹ Pipeline'):(test||parts)?el('a',{href:'#pipeline/'+family},'‹ '+name):el('a',{href:q.get('fra')==='drager'?'#drager':'#factory'},'‹ Drager')
  const change=el('select',{'aria-label':'Bytt dragearkitektur',onchange:()=>{
    location.hash='#creator?family='+change.value+(q.get('fra')==='drager'?'&fra=drager':'')
  }},Object.entries(models).map(([id,m])=>el('option',{value:id,selected:id===family},m.name)))
  const page=el('div',{class:'creator-page'},
    el('div',{class:'classic-top'},back,el('h1',{},'Dragon Creator'),change,full),source)

  function prompt(text){
    status.textContent=text
    const locked=lockedConnection()
    ask.hidden=!(connection()||locked)
    ask.textContent=locked?'Lås opp og hent':'Hent privat pakke'
    actions.hidden=false
    settings.hidden=!ask.hidden
    source.hidden=false
  }

  async function load(picked,unlock=false){
    actions.hidden=settings.hidden=true
    status.textContent='Kontrollerer '+name+' …'
    const wrong=multiple?'Velg alle tre aldrene av '+edition+' samtidig. Filene må tilhøre samme utgave.':'Pakken stemmer ikke med denne utgaven. Velg '+pack.name+'.'
    try{
      const ws=await studio()
      if(!page.isConnected)return
      const found=new Map()
      if(picked){
        if(picked.length!==specs.length)return prompt(wrong)
        for(const file of picked){
          if(!specs.some(s=>s.bytes===file.size))return prompt(wrong)
          const hash=await digest(file)
          if(found.has(hash)||!specs.some(s=>s.hash===hash&&s.bytes===file.size))return prompt(wrong)
          found.set(hash,file)
        }
      }else{
        for(const spec of specs){
          const cached=await ws.file(spec.hash)
          if(await valid(cached,spec))found.set(spec.hash,cached)
        }
        if(!page.isConnected)return
        if(found.size===specs.length)return show(found)
        const c=connection()||(unlock&&await openConnection())
        if(!c)return prompt(multiple?name+' ligger privat. Koble til mappen eller velg Baby, Young og Adult fra '+edition+'.':'Classic ligger privat. Koble til mappen eller velg '+pack.name+' fra enheten.')
        if(!page.isConnected)return
        const hub=github(c.repo,c.key)
        await hub.inspect()
        for(const spec of specs){
          if(found.has(spec.hash))continue
          if(!page.isConnected||c!==connection())return prompt('Koblingen er endret. Prøv igjen.')
          status.textContent='Henter '+name+' · '+(found.size+1)+' av '+specs.length
          const blob=multiple?await openModelFile(ws,{id:spec.name.slice(0,-4),version:1,file:{sha256:spec.hash,bytes:spec.bytes}}):await hub.call('/contents/'+filePath(spec),'GET',null,true)
          if(c!==connection())return prompt('Koblingen er endret. Prøv igjen.')
          if(!await valid(blob,spec))return prompt(wrong)
          found.set(spec.hash,blob)
        }
      }
      if(!page.isConnected)return
      // Cache only after all ages match. No shared records or approvals.
      for(const [hash,blob] of found){
        try{if(picked||!multiple)await ws.keepFile(hash,blob)}catch{/* A full store need not block this session. */}
      }
      if(page.isConnected)show(found)
    }catch{
      if(page.isConnected)prompt('Kunne ikke hente '+name+'. Sjekk tilkoblingen eller velg filene på enheten.')
    }
  }

  function show(found){
    status.textContent='Åpner Dragon Creator …'
    const frame=el('iframe',{title:'Bygg din egen '+name,src:url.href})
    let sent=false
    const timeout=setTimeout(failed,60000)
    function stop(){
      clearTimeout(timeout)
      removeEventListener('message',receive)
      removeEventListener('hashchange',stop)
    }
    function failed(){
      stop()
      frame.remove()
      page.classList.remove('editing','fullscreen');full.textContent='Fullskjerm'
      if(page.isConnected)prompt('Dragon Creator kunne ikke starte. Last siden på nytt eller prøv igjen.')
    }
    function receive(e){
      if(!page.isConnected||!frame.isConnected||e.origin!==location.origin||e.source!==frame.contentWindow)return
      try{
        if(e.source.location.href!==url.href)return
        if(!sent&&e.data?.type==='creator-ready'){
          sent=true
          const files=specs.map(s=>new File([found.get(s.hash)],s.name,{type:multiple?'model/gltf-binary':'application/zip'}))
          e.source.postMessage({type:'creator-files',files,trial:test?family:undefined,parts:parts?family:undefined},location.origin)
        }else if(sent&&e.data?.type==='creator-loaded'){
          stop()
          source.hidden=true
        }else if(e.data?.type==='creator-error')failed()
      }catch{failed()}
    }
    addEventListener('message',receive)
    addEventListener('hashchange',stop,{once:true})
    page.classList.add('editing')
    page.append(frame)
  }

  void load()
  return [page]
}
