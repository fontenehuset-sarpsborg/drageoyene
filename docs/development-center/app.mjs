import * as Queue from './queue.mjs'
import {state,el,fill,tag,kinds,head,block,facts,date,face,source,rich,markdown,dragon} from './ui.mjs'
import {dragons,architecture,parts,buildings,animations,effectPanel,eggs,assetTiles,leave} from './assets.mjs'
import {labList,laboratory} from './labs/lab.mjs'
import {library,reference} from './inspiration.mjs'
import {system} from './system.mjs'
import {logPage,logCard} from './log.mjs'
import {storagePage,studio,syncBar,auto,connection} from './studio.mjs'
import {stylePage} from './style-page.mjs'
import {lessonsPage} from './lessons.mjs'
import {closeFight} from './combat/fight.view.mjs'
import {glyph} from './icons.mjs'

// The Asset Pipeline is fetched the first time somebody opens it.
const lazy=name=>(q,id)=>{
  const box=el('div',{class:'lazy'},el('p',{},'Åpner …'))
  import('./pipeline/pages.mjs').then(m=>{if(!box.isConnected)return;box.replaceChildren(...m[name](q,id).flat(3).filter(Boolean));const t=box.querySelector('h1')?.textContent;if(t)document.title=t+' · Dragon Isles Development Center'}).catch(e=>{console.warn(e);box.replaceChildren(el('p',{class:'notice'},'Siden kunne ikke hentes. Sjekk nettet og last på nytt.'))})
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

// ---- What waits for the owner ----------------------------------------------
// Models that Claude made come in by themselves when the shared folder is open.
// The number on Ressurser says how many the owner has not looked at yet.
const waits={review:[],fetch:[],busy:[],hear:new Set()}
async function openDesk(){
  const ws=await studio(),[m,d]=await Promise.all([import('./pipeline/model.mjs'),import('./pipeline/deliver.mjs')])
  let turn=0
  const count=async()=>{
    const mine=++turn;await m.refresh(ws);if(mine!==turn)return
    const open=d.waiting(ws).filter(x=>!d.expired(x));waits.review=m.toReview(ws);waits.busy=open.filter(x=>d.at.get(x.id)==='busy');waits.fetch=open.filter(x=>!waits.busy.includes(x))
    const n=waits.review.length+waits.fetch.length,link=document.querySelector('nav a[href="#ressurser"]');let b=link.querySelector('.badge')
    if(!n)b?.remove();else{if(!b){b=el('b',{class:'badge'});link.append(b)}b.textContent=String(n);b.setAttribute('aria-label',n+(n===1?' venter på deg':' venter på deg'))}
    for(const h of [...waits.hear])h()
  }
  let soon;const later=()=>{clearTimeout(soon);soon=setTimeout(count,150)};ws.watch(later);d.hear.add(later);await count()
  auto.watch.add(()=>{if(auto.state==='done')d.autoFetch(ws)});if(connection())d.autoFetch(ws)
  return ws
}
function news(){
  const box=el('div',{}),cards=el('div',{})
  const line=(title,small,href='#pipeline')=>el('a',{class:'quick',href},glyph('assets'),el('span',{},el('strong',{},title),el('small',{},small))),names=l=>l.map(x=>x.title).join(', ')
  const draw=()=>{if(!box.isConnected)return;const {review:r,fetch:f,busy:b}=waits
    fill(cards,b.length>0&&el('p',{class:'count',role:'status'},'Henter '+names(b)+' …'),f.length>0&&line(f.length===1?f[0].title+' er klar':f.length+' modeller er klare','Trykk for å hente'),r.length>0&&line(r.length===1?'Se på '+r[0].title:r.length+' modeller venter på deg',r.length===1?'Ny og ikke vurdert':names(r),r.length===1?'#modell/'+r[0].id:'#pipeline'))}
  waits.hear.add(draw);addEventListener('hashchange',()=>waits.hear.delete(draw),{once:true})
  studio().then(ws=>{fill(box,cards,syncBar(ws));draw()}).catch(e=>console.warn(e));return box
}
function home(){
  const next=data.milestones.find(m=>m.status!=='verified-local'&&m.status!=='actual'),grow=data.milestones.find(m=>m.issues.length&&m.status==='planned'),reviews=data.tasks.filter(t=>t.status==='review')
  return [
    news(),
    logCard(glyph('progression')),
    el('a',{class:'quick',href:'#lab/combat/play/quick'},glyph('combat'),el('span',{},el('strong',{},'Quick Fight'),el('small',{},'Prøv kampen med ett trykk'))),
    el('div',{class:'jump'},el('a',{href:'#functions'},glyph('functions'),el('strong',{},'Functions'),el('span',{},'Test og form én funksjon om gangen')),el('a',{href:'#inspirasjon'},glyph('inspiration'),el('strong',{},'Inspirasjon'),el('span',{},'Legg til bilder, video og 3D')),el('a',{href:'#pipeline',class:'wide'},glyph('assets'),el('strong',{},'Asset Pipeline'),el('span',{},'Importer og undersøk 3D-modeller'))),
    el('div',{class:'hero'},
      el('div',{class:'total'},el('h1',{},el('strong',{},String(data.forms.total)),' drageformer'),el('p',{},'Delmålet er omtrent '+data.goal+'.')),
      formMap(),
      el('p',{class:'key'},data.families.map(x=>el('a',{href:'#drager/'+x.id},el('i',{class:x.id}),x.name+' ('+x.species+')')),el('span',{},el('i',{class:'none'}),'Finnes ikke'))),
    block('Se ressursene',assetTiles()),
    block('Fremdrift',el('div',{class:'tasks'},
      el('a',{href:'#veikart'},el('strong',{},'Nå: '+next.name),el('span',{},tag(next.status,next.label))),
      el('a',{href:'#prosjekt'},el('strong',{},'Må løses før flere arter'),el('span',{},grow.issues.map(id=>data.issues.find(i=>i.id===id).name).join(', '))),
      reviews.map(t=>el('a',{href:'#agenter'},el('strong',{},t.title),el('span',{},tag(t.status,t.label)))),
      el('a',{href:'#prosjekt'},el('strong',{},data.issues.length+' åpne saker'),el('span',{},'Sist gjennomgått '+date(data.evidence)))))
  ]
}
const provenance=()=>block('Hvor tallene kommer fra',
  el('p',{},'Øyeblikksbildet ble laget '+date(data.generated.at)+(data.generated.parentCommit?' med utgangspunkt i '+data.generated.parentCommit:'')+'. Det oppdateres når noen kjører ',el('code',{},'npm run devcenter'),'.'),
  el('details',{},el('summary',{},data.sources.length+' kildefiler'),el('ul',{class:'files'},data.sources.map(s=>el('li',{},source(s.path),' ',el('code',{},s.sha256))))))
function project(){
  return [
    head('Status og åpne saker'),
    el('p',{class:'legend'},tag('actual','Faktisk'),' finnes i kode eller testlogg. ',tag('planned','Planlagt'),' er ikke laget. ',tag('unverified','Ikke bekreftet'),' mangler dokumentasjon. ',tag('simulated','Simulert'),' er bare en øvelse.'),
    data.next&&block('Neste mål',el('p',{},...rich(data.next[0].toUpperCase()+data.next.slice(1)))),
    block('Åpne saker',el('p',{},source('KNOWN-ISSUES.md','Les hele listen')),issues(data.issues)),
    block('Siste dokumenterte tester',el('p',{},'Resultatene gjelder '+date(data.evidence)+'. Mobiltestene kjørte i nettleser. ',tag('unverified','Fysisk telefon er ikke prøvd')),
      facts(data.tests.map(t=>[t.area,rich(t.result)]))),
    provenance()
  ]
}
const more=[['Eieren',[['logg','Logg over endringer'],['lagring','Lagring og sikkerhetskopi']]],['Stil',[['stil','Style DNA'],['erfaringer','Erfaringer'],['system','Designsystem']]],['Prosjekt',[['dok/NOW.md','Nå: hva vi arbeider med'],['prosjekt','Status og åpne saker'],['veikart','Veikart'],['agenter','Agenter'],['verktoy','Verktøy og forbruk'],['ko','Produksjonskø, øvelse'],['notater','Prosjektnotater']]]]
const list=items=>el('div',{class:'tasks'},items.map(([h,t])=>el('a',{href:'#'+h},el('strong',{},t))))
const resources=()=>[head('Ressurser','Alt som er laget, vist direkte i 3D.'),el('a',{class:'quick',href:'#pipeline'},glyph('assets'),el('span',{},el('strong',{},'Asset Pipeline'),el('small',{},'Importer, undersøk og sammenlign egne 3D-modeller'))),el('div',{class:'actions'},el('a',{class:'button',href:'#stil'},'Style DNA'),el('a',{class:'button',href:'#erfaringer'},'Erfaringer')),assetTiles()]
const menu=()=>[head('Mer'),more.map(([t,items])=>block(t,list(items)))]
const noteNames={'NOW.md':'Nå','PROJECT-STATUS.md':'Prosjektstatus','ROADMAP.md':'Veikart','KNOWN-ISSUES.md':'Åpne saker','DECISIONS.md':'Beslutninger','GAME-DESIGN.md':'Spilldesign','AGENTS.md':'Arbeidsflyt','CLAUDE.md':'Instruks til Claude','design/ART-DIRECTION.md':'Stilark','design/PRODUCTION-ARCHITECTURE-2.md':'Produksjonsplan','design/DEVELOPMENT-CENTER.md':'Om denne siden','studio/README.md':'Roller i studioet','design/FUNCTIONS-LAB.md':'Functions Lab og deling'}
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
    head('Veikart','Hovedspillet er fryst mens funksjonene prøves i laboratorier. Rundt '+data.goal+' former er et delmål, ikke et tak.'),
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

const pages={oversikt:home,drager:(q,id)=>id?architecture(q,id):dragons(q),deler:parts,bygg:buildings,animasjoner:animations,effekter:effectPanel,egg:eggs,functions:labList,lab:laboratory,inspirasjon:library,referanser:library,ref:reference,system,ressurser:resources,mer:menu,prosjekt:project,stil:stylePage,erfaringer:lessonsPage,notater:notes,dok:reader,veikart:roadmap,agenter:agents,verktoy:tools,ko:queue,logg:logPage,endringer:logPage,eier:logPage,lagring:storagePage,pipeline:lazy('pipeline'),modell:lazy('model'),sammenlign:lazy('compare'),arkitekturer:lazy('architectureList'),arkitektur:lazy('architecturePage'),kvalitet:lazy('quality')}
const tabs=['oversikt','functions','ressurser','inspirasjon']
const parents={lab:'functions',referanser:'inspirasjon',ref:'inspirasjon',...Object.fromEntries(['drager','deler','egg','bygg','animasjoner','effekter','pipeline','modell','sammenlign','arkitekturer','arkitektur','kvalitet'].map(p=>[p,'ressurser']))}
function show(moved){
  const [path,query='']=location.hash.slice(1).split('?')
  if(path==='main')return
  let [name,...rest]=path.split('/').map(p=>{try{return decodeURIComponent(p)}catch{return p}})
  if(!Object.hasOwn(pages,name))name='oversikt'
  leave();closeFight(true)
  main.replaceChildren(...pages[name](new URLSearchParams(query),rest.join('/')).flat(3).filter(Boolean))
  main.dataset.page=name
  const tab=tabs.includes(name)?name:parents[name]||'mer'
  for(const a of document.querySelectorAll('nav a')){
    if(a.hash==='#'+name)a.setAttribute('aria-current','page')
    else if(a.hash==='#'+tab)a.setAttribute('aria-current','true')
    else a.removeAttribute('aria-current')
  }
  document.title=(main.querySelector('h1')?.textContent||'Notat')+' · Dragon Isles Development Center'
  if(moved){scrollTo(0,0);main.focus({preventScroll:true})}
}
// Another page on the same address must not dress up as the portal.
if(top!==self){main.replaceChildren(el('p',{class:'notice'},'Åpne Development Center direkte.'));await new Promise(()=>{})}
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus()})
try{
  const response=await fetch('data.json',{cache:'no-cache'})
  if(!response.ok)throw Error(response.status)
  data=state.data=await response.json()
  addEventListener('hashchange',()=>show(true))
  // A save that failed must never look like it worked.
  addEventListener('unhandledrejection',e=>{if(!e.reason?.save)return;e.preventDefault();document.querySelector('.alarm')?.remove();const box=el('div',{class:'alarm',role:'alert'},el('p',{},e.reason.message),el('button',{type:'button',onclick:()=>box.remove()},'Lukk'));(document.querySelector('dialog[open]')||document.body).append(box)})
  show(false)
  openDesk().catch(e=>console.warn(e))
}catch(e){
  console.warn(e)
  main.replaceChildren(el('p',{class:'notice'},'Prosjektdataene kunne ikke hentes. Sjekk nettet og last siden på nytt.'))
}
