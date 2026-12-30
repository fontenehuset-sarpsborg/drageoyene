import {board} from './pipeline/board.mjs'
import {inbox,watchInbox} from './inbox.mjs'
import {elements} from './production/elements.mjs'
import {classic} from './production/classic.mjs'
import {typeChooser} from './production/types.mjs'
import {productionPage} from './production/home.mjs'
import {queuePage} from './production/queue/page.mjs'
import * as Queue from './queue.mjs'
import {state,el,fill,tag,kinds,head,block,facts,date,face,source,rich,markdown,dragon} from './ui.mjs'
import {dragons,architecture,parts,buildings,animations,effectPanel,eggs,assetTiles,leave} from './assets.mjs'
import {labList,laboratory} from './labs/lab.mjs'
import {library,reference} from './inspiration.mjs'
import {system} from './system.mjs'
import {logPage,logCard} from './log.mjs'
import {connection,lockedConnection,openConnection,storageAudit,storagePage,studio,syncBar,syncInProgress,temporaryConnection,mountHeaderSync,keyNotice} from './studio.mjs'
import {closeFight} from './combat/fight.view.mjs'
import {glyph} from './icons.mjs'
import {officePage} from './office/page.mjs'
import {knowledgePage} from './knowledge.mjs'
import {foreground,newestRelease,safePage,appName,registerFreshShell} from './live.mjs'

import {families} from './production/families.mjs'
import {mountNotes,planning,dashboard,hasDrafts} from './thoughts.mjs'

// The Asset Pipeline is fetched the first time somebody opens it.
const lazy=name=>(q,id)=>{
  const box=el('div',{class:'lazy'},el('p',{},'Åpner …'))
  ;(name==='wyvern'?import('./production/wyvern.mjs'):name==='creator'?import('./production/creator.mjs'):name==='playground'?import('./production/playground.mjs'):import('./pipeline/pages.mjs')).then(m=>{if(!box.isConnected)return;box.replaceChildren(...m[name](q,id).flat(3).filter(Boolean))}).catch(e=>{console.warn(e);box.replaceChildren(el('p',{class:'notice'},'Siden kunne ikke hentes. Sjekk nettet og last på nytt.'))})
  return [box]
}

const main=document.querySelector('#main')
const ages={baby:'Baby',young:'Ung',adult:'Voksen'}
const demoKey='dragon-isles-devcenter-demo'
let data

function formMap(){
  const label='Kart over '+data.forms.total+' former. '+Object.keys(ages).map(a=>ages[a]+': '+data.forms[a]).join('. ')+'. Fire startarter finnes bare som voksne.'
  return el('div',{class:'formmap',role:'img','aria-label':label},Object.keys(ages).map(age=>el('div',{class:'maprow'},el('span',{},ages[age]),el('div',{class:'cells'},data.species.map(d=>el('i',{class:d.ages.includes(age)?d.body:'none'}))),el('b',{},String(data.forms[age])))))
}
const issues=list=>el('div',{class:'stack'},list.map(i=>el('details',{},el('summary',{},el('span',{class:'id'},i.id),i.name),el('p',{},...rich(i.risk)),i.check&&el('p',{},el('strong',{},'Kan lukkes når: '),...rich(i.check)))))

// What came in from Claude or ChatGPT, on the first page the owner sees.
function news(){
  const box=el('div',{});studio().then(ws=>{
    const draw=()=>{const l=ws.all('delivery',d=>d.state==='waiting'&&d.url&&!(Date.parse(d.expires)<=Date.now()));fill(cards,l.length>0&&el('a',{class:'quick',href:'#pipeline'},glyph('assets'),el('span',{},el('strong',{},l.length===1?l[0].title+' er klar':l.length+' modeller er klare'),el('small',{},l.length===1?'Trykk for å hente den inn':'Åpne mottaket i Pipeline'))))},cards=el('div',{})
    draw();fill(box,cards);const off=ws.watch(()=>{if(box.isConnected)draw()});addEventListener('hashchange',off,{once:true})
  }).catch(e=>console.warn(e));return box
}
const quickFight=()=>el('a',{class:'quick archive-fight',href:'#lab/combat/play/quick'},glyph('combat'),'Quick Fight · prototype')
function home(){
  // The list is folded, so its title says how many are waiting.
  const key=el('div'),waits=el('span')
  studio().then(ws=>key.replaceChildren(keyNotice(ws))).catch(e=>console.warn(e))
  return [key,el('details',{class:'processes'},el('summary',{},'Prosesser og svar',waits),dashboard(n=>{waits.textContent=n?' · '+n+(n===1?' agent venter':' agenter venter'):''})),...board(null,null,true),news()]
}
function archive(){
  return [head('Arkiv','Hovedspillet er fryst. Tallene her gjelder den gamle prototypen.'),quickFight(),list([['classic','Classic 2.9–2.14'],['classic/vekst','Classic 2.14 · vekst'],['typer','Tidligere artsvalg'],['drager','Gamle artslister'],['pipeline/serpent','Coilback og Sjøkrone']]),
    el('div',{class:'jump'},
      el('a',{href:'#functions'},glyph('functions'),el('strong',{},'Functions Lab'),el('span',{},'Se forsøk og spill Combat Lab')),
      el('a',{href:'#ressurser'},glyph('assets'),el('strong',{},'Ressurser'),el('span',{},'Utforsk de gamle modellene i 3D'))),
    el('div',{class:'hero'},
      el('div',{class:'total'},el('h2',{},el('strong',{},String(data.forms.total)),' drageformer i prototypen')),
      formMap(),
      el('p',{class:'key'},data.families.map(x=>el('a',{href:'#drager/'+x.id},el('i',{class:x.id}),x.name+' ('+x.species+')')),el('span',{},el('i',{class:'none'}),'Finnes ikke'))),
    block('Se ressursene',assetTiles()),
    block('Dokumentasjon',list([['prosjekt','Status og åpne saker'],['veikart','Veikart'],['notater','Prosjektnotater']])),
    block('Tidligere arbeid',list([['agenter','Agentoppdrag'],['verktoy','Verktøy og forbruk'],['ko','Produksjonskø · øvelse']]))
  ]
}
const provenance=()=>block('Hvor tallene kommer fra',
  el('p',{},'Øyeblikksbildet ble laget '+date(data.generated.at)+(data.generated.parentCommit?' med utgangspunkt i '+data.generated.parentCommit:'')+'. Det oppdateres når noen kjører ',el('code',{},'npm run devcenter'),'.'),
  el('details',{},el('summary',{},data.sources.length+' kildefiler'),el('ul',{class:'files'},data.sources.map(s=>el('li',{},source(s.path),' ',el('code',{},s.sha256))))))
function project(){
  return [
    head('Prototype · status og åpne saker'),
    el('p',{class:'legend'},tag('actual','Faktisk'),' finnes i kode eller testlogg. ',tag('planned','Planlagt'),' er ikke laget. ',tag('unverified','Ikke bekreftet'),' mangler dokumentasjon. ',tag('simulated','Simulert'),' er bare en øvelse.'),
    data.next&&block('Neste mål',el('p',{},...rich(data.next[0].toUpperCase()+data.next.slice(1)))),
    block('Åpne saker',el('p',{},source('KNOWN-ISSUES.md','Les hele listen')),issues(data.issues)),
    block('Siste dokumenterte tester',el('p',{},'Resultatene gjelder '+date(data.evidence)+'. Mobiltestene kjørte i nettleser. ',tag('unverified','Fysisk telefon er ikke prøvd')),
      facts(data.tests.map(t=>[t.area,rich(t.result)]))),
    provenance()
  ]
}
function style(){
  return [head('Style DNA','Embertail er referansen for ansikt, blikk, materialer og lys. Reglene under er på originalspråket fra ',source('design/ART-DIRECTION.md','stilarket'),'.'),
    el('figure',{},el('img',{src:'../lab/ember/concept.webp',width:1254,height:1254,loading:'lazy',alt:'Konseptark med fire drager: rød med flammehale, blå med finnehale, grønn med bladrygg og lilla med store vinger'}),el('figcaption',{},'Konseptarket. Den røde dragen øverst til venstre er Embertail.')),
    el('div',{class:'stack'},data.families.map(f=>el('details',{},el('summary',{},f.name,' ',tag(f.approval,f.label)),el('p',{lang:'en'},f.rule),el('p',{},f.evidence),el('p',{},el('a',{href:'#drager/'+f.id},'Se '+f.name+' i 3D')))),
      data.rules.map(r=>el('details',{},el('summary',{},{Growth:'Oppvekst',Presentation:'Presentasjon',Implementation:'Gjennomføring'}[r.name]||r.name),el('p',{lang:'en'},...rich(r.text))))),
    block('Mulige nye kroppstyper',el('p',{},tag('planned','Kandidater'),' '+data.candidates.join(', ')+'. Ingen av disse er laget.'))]
}
const more=[
  ['For deg',[['creator?mine=1','Mine drager'],['ideer','Notater og svar'],['stil','Style DNA'],['ideer/gameplay','Gameplay'],['elementer','18 elementer'],['bygg','Bygg og omgivelser'],['inspirasjon','Inspirasjon'],['nytt','Leveranser og svar'],['produksjonsko','Produksjonskø'],['lagring','Innstillinger og synk'],['arkiv','Arkiv og Functions Lab']]],
  ['For agenter',[['kontor','Kontoret'],['ideer?vis=ko','AI-kø'],['kunnskap','Kunnskap og metoder'],['logg','Systemlogger og vurderinger'],['verktoy','Verktøy'],['avstemming','Avstemming og gjenoppretting'],['kvalitet','Diagnostikk'],['system','Designsystem'],['factory','Dragon Factory'],['playground','Playground'],['familier','Arkitekturer']]]
]
const list=items=>el('div',{class:'tasks'},items.map(([h,t])=>el('a',{href:'#'+h},el('strong',{},t))))
const resources=()=>[head('Ressurser','Alt som er laget, vist direkte i 3D.'),el('a',{class:'quick',href:'#pipeline'},glyph('assets'),el('span',{},el('strong',{},'Asset Pipeline'),el('small',{},'Importer, undersøk og sammenlign egne 3D-modeller'))),assetTiles()]
const menu=()=>[head('Mer'),more.map(([t,items])=>block(t,list(items)))]
const noteNames={'PROJECT-STATUS.md':'Prosjektstatus','ROADMAP.md':'Veikart','KNOWN-ISSUES.md':'Åpne saker','DECISIONS.md':'Beslutninger','GAME-DESIGN.md':'Spilldesign','AGENTS.md':'Arbeidsflyt','CLAUDE.md':'Instruks til Claude','design/PROTOTYPE-WORK.md':'Arbeid i prototypen','design/ART-DIRECTION.md':'Stilark','design/PRODUCTION-ARCHITECTURE-2.md':'Produksjonsplan','design/DEVELOPMENT-CENTER.md':'Om denne siden','studio/README.md':'Roller i studioet','design/FUNCTIONS-LAB.md':'Functions Lab og deling'}
const notes=()=>[head('Prosjektnotater'),list(data.notes.map(p=>['dok/'+p,noteNames[p]||p]))]
let texts
function reader(_,path){
  const body=el('article',{class:'note'},el('p',{},'Henter notatet …'))
  ;(async()=>{
    try{
      if(!texts){const r=await fetch('docs.json',{cache:'no-cache'});if(!r.ok)throw 0;texts=await r.json()}
      body.replaceChildren(...(Object.hasOwn(texts,path)?markdown(texts[path]):[el('h1',{},'Fant ikke notatet'),el('p',{},el('a',{href:'#notater'},'Se alle notatene'))]))
    }catch{body.replaceChildren(el('p',{class:'notice'},'Notatet kunne ikke hentes. Sjekk nettet og prøv igjen.'))}
  })()
  return [el('a',{class:'back',href:'#notater'},'‹ Prosjektnotater'),body]
}
function roadmap(){
  return [
    head('Veikart for prototypen','Hovedspillet er fryst mens funksjonene prøves i laboratorier. Rundt '+data.goal+' former er et delmål, ikke et tak.'),
    el('ol',{class:'route'},data.milestones.map(m=>el('li',{class:kinds[m.status],'data-no':m.no},el('h2',{},m.name),el('p',{},tag(m.status,m.label)),el('p',{},m.goal),
      facts([['Ansvarlig',m.owner||'Ikke tildelt'],['Bygger på',m.depends.length?m.depends.map(n=>data.milestones.find(x=>x.no===n).name).join(', '):'Ingen tidligere milepæl'],['Må løses',m.issues.length?m.issues.map(id=>el('div',{},el('a',{href:'#prosjekt'},id+' '+data.issues.find(i=>i.id===id).name))):'Ingen kjente saker stopper denne'],['Dokumentasjon',m.evidence||'Finnes ikke ennå']])))),
    el('p',{class:'fine'},'Rekkefølgen kommer fra ',source('ROADMAP.md','veikartet'),'. Claude har foreslått koblingene til åpne saker.'),
    block('Oppgaver i produksjonsplanen',el('ul',{class:'tasks'},data.tasks.map(t=>el('li',{},el('strong',{},t.title),el('span',{},tag(t.status,t.label)),el('span',{},t.owner||'Ikke tildelt'))))),
    block('Saker som kan stoppe oss',issues(data.issues))
  ]
}
function agents(){
  return [
    head('Agenter','Hvem som har hvilket oppdrag, og hva som er klart til overlevering. Listen føres for hånd og viser ikke aktivitet direkte.'),
    el('p',{},el('a',{href:'#kontor'},'Se hva agentene melder akkurat nå, i Kontoret')),
    data.agents.map(a=>el('article',{class:'agent'},el('h2',{},a.name),el('p',{},tag(a.status,a.label)),
      a.assignment?facts([
        ['Oppdrag',a.source?[a.assignment,' (',source(a.source),')']:a.assignment],
        ['Neste steg',a.handoff],['Hindringer',a.blockers.length?a.blockers.join('. '):'Ingen']
      ]):el('p',{},'Ingen oppdrag er ført opp ennå.'),
      a.assignment&&el('details',{},el('summary',{},'Tekniske detaljer'),facts([
        ['Gren',[el('code',{},a.branch),' fra '+a.base]],
        ['Endrede filer',el('ul',{class:'paths'},a.paths.map(p=>el('li',{},el('code',{},p))))],
        ['Tester',a.tests.length?el('ul',{},a.tests.map(t=>el('li',{},t))):'Ingen registrert']])))),
    block('Roller i studioet',el('p',{},'Rollene i ',source('studio/README.md'),' beskriver ansvar. De er ikke agenter som arbeider av seg selv.'))
  ]
}
function tools(){
  return [
    head('Verktøy og ressurser','Hva spillet faktisk bruker, og hva som bare er foreslått.'),
    block('I bruk',el('ul',{class:'tasks'},data.tools.dependencies.map(d=>el('li',{},el('strong',{},d.name),el('span',{},tag('actual',d.version)),el('span',{},source(d.source)))))),
    block('Tilgjengelige tillegg',data.tools.available.length?el('ul',{},data.tools.available.map(t=>el('li',{},t))):el('p',{},tag('unverified','Ikke registrert'),' Kontotilkoblinger føres ikke opp her uten avtale, for siden er offentlig.')),
    block('Foreslått',el('div',{class:'cards'},data.tools.proposed.map(t=>el('article',{},el('h3',{},t.name),el('p',{},t.use+'.'),el('p',{},tag('planned','Foreslått'),' '+t.gate+'.'))))),
    block('Forbruk',el('p',{},'Hver tjeneste føres for seg. Ukjent betyr at ingen har registrert et tall.'),
      el('div',{class:'cards four'},data.ledgers.map(l=>el('article',{},el('h3',{},l.name),facts([[l.unit+' brukt',l.used??'Ukjent'],[l.unit+' igjen',l.remaining??'Ukjent'],['Oppdatert',l.updated?date(l.updated):'Aldri']])))))
  ]
}
function queue(){
  let state
  try{state=Queue.restore(sessionStorage.getItem(demoKey))}catch{state=Queue.fresh()}
  const list=el('div',{class:'jobs'}),log=el('ol',{class:'log'}),live=el('p',{role:'status',class:'count'})
  const stepButton=el('button',{class:'gold',onclick:()=>update(Queue.step(state))},'Kjør ett steg')
  const addButton=el('button',{onclick:()=>update(Queue.add(state))},'Legg til jobb')
  const words={pause:'Pause',resume:'Fortsett',cancel:'Avbryt',retry:'Start på nytt'}
  function update(next,focus){
    state=next
    try{sessionStorage.setItem(demoKey,JSON.stringify(state))}catch{}
    draw()
    live.textContent=state.log[0]||'Øvelsen er nullstilt.'
    if(focus)(list.querySelector('[data-job="'+focus+'"] button')||stepButton).focus()
  }
  function draw(){
    list.replaceChildren(...state.jobs.map(j=>el('article',{'data-job':j.id,'data-state':j.state},el('h3',{},j.title),el('p',{},j.type+'. '+Queue.stateName(j.state)+', '+j.progress+' %'),
      el('progress',{max:100,value:j.progress,'aria-label':'Fremdrift for '+j.title}),
      el('div',{class:'actions'},Queue.allowed(j).map(a=>el('button',{'data-action':a,'aria-label':words[a]+': '+j.title,onclick:()=>update(Queue.act(state,j.id,a),j.id)},words[a]))))))
    log.replaceChildren(...(state.log.length?state.log:['Ingen handlinger ennå']).map(t=>el('li',{},t)))
    stepButton.disabled=!state.jobs.some(j=>['queued','running'].includes(j.state))
    addButton.disabled=state.jobs.length>=12
  }
  draw()
  return [
    head('Produksjonskø'),
    el('p',{class:'notice'},tag('simulated','Simulert'),' Ingen maskin er koblet til. Knappene endrer bare øvelsen i denne fanen, og ingenting lages, sendes eller betales.'),
    el('div',{class:'actions'},stepButton,addButton,el('button',{onclick:()=>update(Queue.fresh())},'Nullstill')),live,list,
    block('Hendelser i øvelsen',log),
    block('Før en ekte kø',el('p',{},'Den trenger tillatelse til maskinen, godkjente jobbtyper, tidsgrenser, logg og egne godkjenninger for betalte tjenester. Kravene står i ',source('design/PRODUCTION-ARCHITECTURE-2.md','produksjonsplanen'),'.'))
  ]
}

const pages={nytt:inbox,avstemming:storageAudit,wyvern:lazy('wyvern'),familier:families,creator:lazy('creator'),elementer:elements,classic,typer:(q,id)=>[typeChooser(q,id)],ideer:planning,oversikt:home,arkiv:archive,factory:()=>[productionPage('factory')],vurdering:q=>[list([['produksjonsko','Produksjonskø · vurder formprøver']]),productionPage('review',q)],produksjonsko:()=>queuePage(connection,lockedConnection,openConnection),playground:lazy('playground'),drager:(q,id)=>id?architecture(q,id):dragons(q),deler:parts,bygg:buildings,animasjoner:animations,effekter:effectPanel,egg:eggs,functions:labList,lab:laboratory,inspirasjon:library,referanser:library,ref:reference,system,ressurser:resources,mer:menu,prosjekt:project,stil:style,notater:notes,dok:reader,veikart:roadmap,agenter:agents,verktoy:tools,ko:queue,kontor:officePage,kunnskap:knowledgePage,logg:logPage,endringer:logPage,eier:logPage,lagring:storagePage,pipeline:lazy('pipeline'),modell:lazy('model'),sammenlign:lazy('compare'),arkitekturer:lazy('architectureList'),arkitektur:lazy('architecturePage'),kvalitet:lazy('quality')}
const tabs=['oversikt','pipeline','creator','vurdering']
const parents={produksjonsko:'vurdering',nytt:'oversikt',wyvern:'pipeline',familier:'pipeline',factory:'pipeline',playground:'pipeline',
  ...Object.fromEntries(['modell','sammenlign','arkitekturer','arkitektur','kvalitet'].map(p=>[p,'pipeline']))}
const positions=new Map()
let opened
history.scrollRestoration='manual'
addEventListener('studio-age',()=>{opened=location.hash})
function show(moved){
  const [path,query='']=location.hash.slice(1).split('?')
  if(path==='main')return
  let [name,...rest]=path.split('/').map(p=>{try{return decodeURIComponent(p)}catch{return p}})
  if(!Object.hasOwn(pages,name))name='oversikt'
  if(opened!==undefined)positions.set(opened,scrollY)
  opened=location.hash
  leave();closeFight(true)
  main.replaceChildren(...pages[name](new URLSearchParams(query),rest.join('/')).flat(3).filter(Boolean))
  main.dataset.page=name
  if(name!=='ideer'&&name!=='wyvern')mountNotes(main,name)
  const tab=tabs.includes(name)?name:parents[name]||'mer'
  for(const a of document.querySelectorAll('nav a')){
    if(a.hash==='#'+name)a.setAttribute('aria-current','page')
    else if(a.hash==='#'+tab)a.setAttribute('aria-current','true')
    else a.removeAttribute('aria-current')
  }
  document.title=appName
  if(moved){
    scrollTo(0,0);main.focus({preventScroll:true})
    const target=positions.get(opened)
    if(target){
      const start=opened
      const restore=()=>{if(start!==location.hash)return stop();scrollTo(0,target);if(Math.abs(scrollY-target)<2)stop()}
      const resize=new ResizeObserver(restore)
      const stop=()=>{resize.disconnect();removeEventListener('pointerdown',stop)}
      resize.observe(main);addEventListener('pointerdown',stop,{once:true});setTimeout(stop,1500)
    }
  }
}
// Another page on the same address must not dress up as the portal.
if(top!==self){main.replaceChildren(el('p',{class:'notice'},'Åpne Development Center direkte.'));await new Promise(()=>{})}
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus()})
try{
  const response=await fetch('data.json',{cache:'no-store'})
  if(!response.ok)throw Error(response.status)
  data=state.data=await response.json()
  addEventListener('hashchange',()=>show(true))
  // A save that failed must never look like it worked.
  addEventListener('unhandledrejection',e=>{if(!e.reason?.save)return;e.preventDefault();document.querySelector('.alarm')?.remove();const box=el('div',{class:'alarm',role:'alert'},el('p',{},e.reason.message),el('button',{type:'button',onclick:()=>box.remove()},'Lukk'));(document.querySelector('dialog[open]')||document.body).append(box)})
  show(false)
  studio().then(watchInbox).catch(e=>console.warn(e))
  window.visualViewport?.addEventListener('resize',()=>{
    const focused=document.activeElement
    const typing=focused?.matches('input,textarea,[contenteditable]')
    if(typing)focused.scrollIntoView({block:'center'})
  })
  // Keep the shortcut name stable and start the shared workspace on every route.
  studio().then(ws=>mountHeaderSync(ws,document.querySelector('.header-sync'))).catch(e=>console.warn(e))
  registerFreshShell().catch(e=>console.warn('Dev Studio freshness worker unavailable',e))
  const loaded=document.querySelector('meta[name="studio-release"]')?.content
  const arrival=new URL(location.href)
  if(loaded&&arrival.searchParams.get('studio')===loaded){
    arrival.searchParams.delete('studio')
    history.replaceState(history.state,'',arrival.href)
  }
  let waiting=null,notice=null
  function update(){
    if(!waiting||syncInProgress())return
    const url=new URL(location.href)
    if(url.searchParams.get('studio')===waiting)return
    url.searchParams.set('studio',waiting)
    location.replace(url.href)
  }
  function offer(){
    if(!waiting)return
    const hasInput=[...main.querySelectorAll('input[type=password],textarea')].some(input=>input.value!==input.defaultValue)
    const safe=!hasInput&&!temporaryConnection()&&!hasDrafts()&&!syncInProgress()&&safePage(main.dataset.page)&&!document.querySelector('dialog[open]')&&!document.activeElement?.matches('input,textarea,select,[contenteditable]')
    const url=new URL(location.href)
    if(safe&&url.searchParams.get('studio')!==waiting){update();return}
    if(!notice){
      notice=el('div',{class:'studio-update',role:'status'},el('span',{},'Ny utgave av Dev Studio er klar.'),el('button',{type:'button',onclick:()=>{if(syncInProgress()){notice.querySelector('span').textContent='Synkroniserer … Oppdater når den er ferdig.';return}if(new URL(location.href).searchParams.get('studio')===waiting)location.reload();else update()}},'Oppdater'))
      document.querySelector('header').after(notice)
    }
  }
  const release=foreground(async()=>{const next=await newestRelease();if(next&&next!==loaded){waiting=next;offer()}},{interval:60000})
  addEventListener('hashchange',offer)
  void release.tick(true).catch(()=>{})
}catch(e){
  console.warn(e)
  main.replaceChildren(el('p',{class:'notice'},'Prosjektdataene kunne ikke hentes. Sjekk nettet og last siden på nytt.'))
}
