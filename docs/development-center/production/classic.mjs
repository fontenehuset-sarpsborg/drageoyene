import {el,fill} from '../ui.mjs'
import {connection,lockedConnection,openConnection,studio} from '../studio.mjs'
import {github} from '../sync.mjs'
import {readCatalogue,privateFile,verify} from './registry.mjs'
import {model} from '../build/classic-model.mjs'
import {isClassic,tabs,classicTabs} from './classic-tabs.mjs'
const link=(href,text)=>el('a',{href},text)
const button=(label,fn,cls='')=>el('button',{type:'button',class:cls,onclick:fn},label)
// Keep the design in memory across Studio tabs. Local save and export still
// belong to the designer. Never attach a design to a game or approval record.
let draft,elementsDraft
export function classic(q,id){
  const [mode,name,view,version,guide]=tabs.find(([tab])=>tab===id)||tabs[0]
  const source=el('div',{class:'classic-source'})
  const stage=el('div',{class:'classic-stage'})
  const expand=button('Fullskjerm',()=>{
    const full=page.classList.toggle('expanded')
    expand.textContent=full?'Lukk':'Fullskjerm'
    expand.setAttribute('aria-pressed',String(full))
  })
  expand.setAttribute('aria-pressed','false')
  expand.hidden=true
  const status=el('p',{role:'status'},'Ser etter Classic v8 på enheten …')
  const page=el('div',{class:'classic-studio','data-view':view},
    el('div',{class:'classic-top'},mode==='elementer'?link('#elementer','‹ Balanse'):link('#oversikt','‹ Oversikt'),el('h1',{},'Classic ',el('span',{},version)),expand),
    classicTabs(mode),
    stage,source,el('p',{class:'fine'},guide),
    el('div',{class:'rig-tools'},link('#typer','Velg typer ›'),link('#playground/'+model.key,'Grunnmodell og vurdering ›')))
  source.append(status)
  const live=()=>page.isConnected
  async function start(){
    const [catalogue,ws]=await Promise.all([readCatalogue({localFirst:true}),studio()])
    if(!live())return
    let m=catalogue.all.find(isClassic)
    if(!m&&catalogue.cached)m=(await readCatalogue()).all.find(isClassic)
    if(!m)throw Error('Fant ikke riktig modellversjon i registeret.')
    if(!live())return
    const ask=button('Hent privat modell',()=>load(null,true),'gold')
    const input=el('input',{type:'file',accept:'.glb',onchange:()=>{
      const blob=input.files[0]
      if(blob)void load(blob)
      input.value=''
    }})
    const settings=link('#lagring','Koble til privat mappe')
    const actions=el('div',{class:'actions'},ask,el('label',{class:'filebutton'},'Velg GLB-fil',input))
    source.append(actions,settings)
    async function load(file,unlock=false){
      actions.hidden=settings.hidden=true
      status.textContent='Kontrollerer Classic v8 …'
      try{
        const cached=!unlock&&!file&&await ws.file(m.file.sha256)
        let blob=file||cached
        if(!live())return
        if(!blob){
          const c=connection()||(unlock&&await openConnection())
          if(!c){
            status.textContent='Modellen ligger privat. Bruk den tilkoblede mappen eller velg Classic v8 fra enheten.'
            return
          }
          status.textContent='Henter Classic v8 fra den private mappen …'
          blob=await privateFile(github(c.repo,c.key),m)
        }
        // Verify even a cached file. A preview creates neither a draft asset
        // nor an owner decision. Keep only verified bytes in the existing cache.
        await verify(m,blob)
        if(!live())return
        if(!cached){
          try{await ws.keepFile(m.file.sha256,blob)}
          catch{if(live())page.append(el('p',{class:'notice'},'Filen vises nå, men kunne ikke lagres på enheten.'))}
        }
        if(!live())return
        status.textContent='Åpner '+name.toLowerCase()+' …'
        const url=new URL('../build/classic-'+view+'.html',import.meta.url)
        const frame=el('iframe',{title:'Classic · '+name,src:url.href})
        frame.addEventListener('load',async()=>{
          if(!live()||!frame.isConnected)return
          try{
            const win=frame.contentWindow
            if(win.location.href!==url.href||typeof win.openClassic!=='function')throw Error()
            const elementView=mode==='elementer'
            await win.openClassic(blob,m,mode,elementView?elementsDraft:draft,text=>{
              if(!live())return
              if(elementView)elementsDraft=text
              else draft=text
            })
            if(!live())return
            source.hidden=true
            expand.hidden=false
            page.classList.add('showing')
          }catch{
            if(live())problem('Visningen kunne ikke lastes. Sjekk tilkoblingen og prøv igjen.')
          }
        },{once:true})
        fill(stage,frame)
      }catch(e){
        status.textContent=e.message||'Kunne ikke åpne modellen.'
      }finally{
        if(!stage.firstChild&&live()){
          const locked=lockedConnection(),connected=connection()
          ask.hidden=!(connected||locked)
          ask.textContent=locked?'Lås opp og hent':'Hent privat modell'
          settings.hidden=!!(connected||locked)
          actions.hidden=false
        }
      }
    }
    await load()
  }
  function problem(text){
    fill(stage)
    fill(source,el('p',{role:'alert'},text),button('Prøv igjen',()=>location.reload()),link('#playground/'+model.key,'Åpne grunnmodellen'))
  }
  start().catch(()=>{if(live())problem('Kunne ikke åpne registeret for Classic.')})
  return [page]
}
