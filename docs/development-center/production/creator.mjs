import {el} from '../ui.mjs'
import {studio,connection,lockedConnection,openConnection} from '../studio.mjs'
import {digest,filePath} from '../workspace.mjs'
import {github} from '../sync.mjs'

// One pinned private package, never an arbitrary path provided by the URL or the editor.
const pack={name:'Dragon-Creator-Studio.zip',ext:'zip',bytes:9107659,hash:'af3a5b92cf7bfaf91ad5083c246c9f3a93d3101e0381ec350c18abafa95f01d0'}
const valid=async blob=>blob?.size===pack.bytes&&await digest(blob)===pack.hash
const url=new URL('../creator/index.html',import.meta.url)

export function creator(q){
  const status=el('p',{role:'status'},'Ser etter Classic på denne enheten …')
  const ask=el('button',{type:'button',class:'gold',onclick:()=>load(null,true)})
  const input=el('input',{type:'file',accept:'.zip,application/zip','aria-label':'Velg privat modellpakke',onchange:()=>{
    const file=input.files[0]
    input.value=''
    if(file)void load(file)
  }})
  const actions=el('div',{class:'actions',hidden:true},ask,el('label',{class:'filebutton'},'Velg ZIP-fil',input))
  const settings=el('a',{href:'#lagring?koble',hidden:true},'Koble til privat mappe')
  const source=el('div',{class:'classic-source'},status,actions,settings)
  const test=q.get('test')==='classic'
  const parts=q.get('set')==='classic'
  const back=(test||parts)?el('a',{href:'#pipeline/classic'},'‹ Classic'):el('a',{href:q.get('fra')==='drager'?'#drager':'#factory'},'‹ Drager')
  const page=el('div',{class:'creator-page'},
    el('div',{class:'classic-top'},back,el('h1',{},'Dragon Creator')),source)

  function prompt(text){
    status.textContent=text
    const locked=lockedConnection()
    ask.hidden=!(connection()||locked)
    ask.textContent=locked?'Lås opp og hent':'Hent privat pakke'
    actions.hidden=false
    settings.hidden=!ask.hidden
    source.hidden=false
  }

  async function load(file,unlock=false){
    actions.hidden=settings.hidden=true
    status.textContent='Kontrollerer Classic og materialene …'
    try{
      const ws=await studio()
      if(!page.isConnected)return
      let blob=file
      if(!blob&&!unlock){
        const cached=await ws.file(pack.hash)
        if(await valid(cached))blob=cached
      }
      if(!page.isConnected)return
      if(!blob){
        const c=connection()||(unlock&&await openConnection())
        if(!c)return prompt('Classic ligger privat. Koble til mappen eller velg '+pack.name+' fra enheten.')
        if(!page.isConnected)return
        status.textContent='Henter Classic og materialene fra den private mappen …'
        const hub=github(c.repo,c.key)
        await hub.inspect()
        if(!page.isConnected||c!==connection())return prompt('Koblingen er endret. Prøv igjen.')
        blob=await hub.call('/contents/'+filePath(pack),'GET',null,true)
        if(c!==connection())return prompt('Koblingen er endret. Prøv igjen.')
      }else if(!file){
        return show(blob)
      }
      if(!await valid(blob))return prompt('Pakken stemmer ikke med denne utgaven. Velg '+pack.name+'.')
      if(!page.isConnected)return
      // Cache only the verified bytes. Never create a version, approval or shared file record.
      try{await ws.keepFile(pack.hash,blob)}catch{/* A full or temporary store need not block this session. */}
      if(page.isConnected)show(blob)
    }catch{
      if(page.isConnected)prompt('Kunne ikke hente Classic. Sjekk tilkoblingen eller velg '+pack.name+'.')
    }
  }

  function show(blob){
    status.textContent='Åpner Dragon Creator …'
    const frame=el('iframe',{title:'Bygg din egen Classic',src:url.href})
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
      page.classList.remove('editing')
      if(page.isConnected)prompt('Dragon Creator kunne ikke starte. Last siden på nytt eller prøv igjen.')
    }
    function receive(e){
      if(!page.isConnected||!frame.isConnected||e.origin!==location.origin||e.source!==frame.contentWindow)return
      try{
        if(e.source.location.href!==url.href)return
        if(!sent&&e.data?.type==='creator-ready'){
          sent=true
          const files=[new File([blob],pack.name,{type:'application/zip'})]
          e.source.postMessage({type:'creator-files',files,trial:test?'classic':undefined,parts:parts?'classic':undefined},location.origin)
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
