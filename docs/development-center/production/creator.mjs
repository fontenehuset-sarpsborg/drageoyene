import {el} from '../ui.mjs'
import {studio,connection,lockedConnection,openConnection} from '../studio.mjs'
import {digest,filePath} from '../workspace.mjs'
import {github} from '../sync.mjs'

// Pinned private packages, never an arbitrary path provided by the URL or the editor.
const pack={name:'Dragon-Creator-Studio.zip',ext:'zip',bytes:9107659,hash:'af3a5b92cf7bfaf91ad5083c246c9f3a93d3101e0381ec350c18abafa95f01d0'}
const havbris=[
  {name:'wyvern-adult.glb',ext:'glb',bytes:1993532,hash:'a6a7e7b109864f4c1190fc63698b7c8dbafef85bb1f2e5e6699e0ec0773a6ba3'},
  {name:'wyvern-baby.glb',ext:'glb',bytes:1725284,hash:'b577ed56ad785b3628f1414693ad375829d083353dc4dfbadfc0eb0d2e448d6a'},
  {name:'wyvern-young.glb',ext:'glb',bytes:1720340,hash:'ad003233f1b8de297b193224832e08af4be284251c6fc8be0382865a27997170'}
]
const valid=async (blob,spec)=>blob?.size===spec.bytes&&await digest(blob)===spec.hash

export function creator(q){
  const wyvern=(q.get('test')||q.get('set')||q.get('family'))==='wyvern'
  const family=wyvern?'wyvern':'classic',name=wyvern?'Wyvern':'Classic'
  const specs=wyvern?havbris:[pack]
  const url=new URL('../creator/index.html',import.meta.url)
  if(wyvern)url.searchParams.set('family',family)
  const status=el('p',{role:'status'},'Ser etter '+name+' på denne enheten …')
  const ask=el('button',{type:'button',class:'gold',onclick:()=>load(null,true)})
  const input=el('input',{type:'file',multiple:wyvern,accept:wyvern?'.glb,model/gltf-binary':'.zip,application/zip','aria-label':wyvern?'Velg tre Havbris-filer':'Velg privat modellpakke',onchange:()=>{
    const files=Array.from(input.files)
    input.value=''
    if(files.length)void load(files)
  }})
  const actions=el('div',{class:'actions',hidden:true},ask,el('label',{class:'filebutton'},wyvern?'Velg tre GLB-filer':'Velg ZIP-fil',input))
  const settings=el('a',{href:'#lagring?koble',hidden:true},'Koble til privat mappe')
  const source=el('div',{class:'classic-source'},status,actions,settings)
  const test=q.get('test')===family,parts=q.get('set')===family
  const back=(test||parts)?el('a',{href:'#pipeline/'+family},'‹ '+name):el('a',{href:q.get('fra')==='drager'?'#drager':'#factory'},'‹ Drager')
  const change=el('button',{type:'button','aria-label':'Bytt dragearkitektur',onclick:()=>{
    location.hash='#creator?family='+(wyvern?'classic':'wyvern')+(q.get('fra')==='drager'?'&fra=drager':'')
  }},wyvern?'Classic →':'Wyvern →')
  const page=el('div',{class:'creator-page'},
    el('div',{class:'classic-top'},back,el('h1',{},'Dragon Creator'),change),source)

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
    const wrong=wyvern?'Velg alle tre aldrene av Havbris 2.1 samtidig. Filene må tilhøre samme utgave.':'Pakken stemmer ikke med denne utgaven. Velg '+pack.name+'.'
    try{
      const ws=await studio()
      if(!page.isConnected)return
      const found=new Map()
      if(picked){
        if(picked.length!==specs.length)return prompt(wrong)
        for(const file of picked){
          const spec=specs.find(s=>s.bytes===file.size)
          if(!spec||found.has(spec.hash)||!await valid(file,spec))return prompt(wrong)
          found.set(spec.hash,file)
        }
      }else{
        for(const spec of specs){
          const cached=await ws.file(spec.hash)
          if(await valid(cached,spec))found.set(spec.hash,cached)
        }
        if(!page.isConnected)return
        if(found.size===specs.length)return show(found)
        const c=connection()||(unlock&&await openConnection())
        if(!c)return prompt(wyvern?'Wyvern ligger privat. Koble til mappen eller velg Baby, Young og Adult fra Havbris 2.1.':'Classic ligger privat. Koble til mappen eller velg '+pack.name+' fra enheten.')
        if(!page.isConnected)return
        const hub=github(c.repo,c.key)
        await hub.inspect()
        for(const spec of specs){
          if(found.has(spec.hash))continue
          if(!page.isConnected||c!==connection())return prompt('Koblingen er endret. Prøv igjen.')
          status.textContent='Henter '+name+' · '+(found.size+1)+' av '+specs.length
          const blob=await hub.call('/contents/'+filePath(spec),'GET',null,true)
          if(c!==connection())return prompt('Koblingen er endret. Prøv igjen.')
          if(!await valid(blob,spec))return prompt(wrong)
          found.set(spec.hash,blob)
        }
      }
      if(!page.isConnected)return
      // Cache only after all ages match. No shared records or approvals.
      for(const [hash,blob] of found){
        try{await ws.keepFile(hash,blob)}catch{/* A full store need not block this session. */}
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
      page.classList.remove('editing')
      if(page.isConnected)prompt('Dragon Creator kunne ikke starte. Last siden på nytt eller prøv igjen.')
    }
    function receive(e){
      if(!page.isConnected||!frame.isConnected||e.origin!==location.origin||e.source!==frame.contentWindow)return
      try{
        if(e.source.location.href!==url.href)return
        if(!sent&&e.data?.type==='creator-ready'){
          sent=true
          const files=specs.map(s=>new File([found.get(s.hash)],s.name,{type:wyvern?'model/gltf-binary':'application/zip'}))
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
