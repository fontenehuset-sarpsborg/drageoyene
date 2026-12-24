import * as Queue from './queue.mjs'

const repo='https://github.com/fontenehuset-sarpsborg/drageoyene/'
const main=document.querySelector('#main')
const ages={baby:'Baby',young:'Young',adult:'Adult'}
const demoKey='dragon-isles-devcenter-demo'
let data

// Text always goes through text nodes. Project notes cannot inject markup.
function el(tag,props={},...children){
  const node=document.createElement(tag)
  for(const [k,v] of Object.entries(props)){
    if(v==null||v===false)continue
    if(k.startsWith('on'))node.addEventListener(k.slice(2),v)
    else node.setAttribute(k,v===true?'':v)
  }
  node.append(...children.flat().filter(c=>c!=null&&c!==false))
  return node
}
const source=(path,label=path)=>el('a',{href:repo+'blob/main/'+path},label)
function rich(text){
  return text.split(/(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*)/).map(part=>{
    const link=part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if(link)return link[2].startsWith('https://')?el('a',{href:link[2]},link[1]):source(link[2],link[1])
    if(part[0]==='`')return el('code',{},part.slice(1,-1))
    return part.startsWith('**')?el('strong',{},part.slice(2,-2)):part
  })
}
const date=iso=>new Date(iso.length===10?iso+'T12:00:00':iso).toLocaleDateString('nb-NO',{day:'numeric',month:'long',year:'numeric'})
const kinds={'verified-local':'actual',documented:'actual',actual:'actual',review:'review',planned:'planned',blocked:'blocked',unknown:'unverified',unverified:'unverified',simulated:'simulated'}
const tag=(kind,text)=>el('span',{class:'tag '+kinds[kind]},text)
const head=(title,...intro)=>el('div',{class:'head'},el('h1',{},title),intro.length?el('p',{},...intro):null)
const block=(title,...body)=>el('section',{},el('h2',{},title),...body)
const face=(d,big)=>el('span',{class:'face'+(big?' big':''),role:'img','aria-label':'Portrett av '+d.name,style:'--i:'+d.index+';--n:'+(data.species.length-1)})
const bookURL=(d,age)=>'../lab/bloodline/?species='+d.id+(age&&age!=='adult'?'&age='+age:'')
const facts=pairs=>el('dl',{},pairs.map(([k,v])=>el('div',{},el('dt',{},k),el('dd',{},v))))

function formMap(){
  const label='Kart over '+data.forms.total+' former. '+Object.keys(ages).map(a=>ages[a]+': '+data.forms[a]).join('. ')+'. Fire startarter finnes bare som voksne.'
  return el('div',{class:'formmap',role:'img','aria-label':label},Object.keys(ages).map(age=>el('div',{class:'maprow'},el('span',{},ages[age]),el('div',{class:'cells'},data.species.map(d=>el('i',{class:d.ages.includes(age)?d.body:'none'}))),el('b',{},String(data.forms[age])))))
}

function overview(){
  const f=data.forms
  return [
    el('div',{class:'hero'},
      el('div',{class:'total'},el('h1',{},el('strong',{},String(f.total)),' drageformer kan spilles'),el('p',{},'Neste store milepæl er omtrent '+data.goal+'. Samlingen kan vokse videre etter det.')),
      formMap(),
      el('p',{class:'key'},data.families.map(x=>el('span',{},el('i',{class:x.id}),x.name+' ('+x.species+')')),el('span',{},el('i',{class:'none'}),'Finnes ikke'))),
    el('p',{class:'legend'},tag('actual','Faktisk'),' finnes i kode eller testlogg. ',tag('planned','Planlagt'),' er ikke laget. ',tag('unverified','Ikke bekreftet'),' mangler dokumentasjon. ',tag('simulated','Simulert'),' er bare en øvelse.'),
    block('Tre kroppstyper',el('div',{class:'trio'},data.families.map(x=>{
      const d=data.species.find(s=>s.id===x.reference)
      return el('a',{href:'#drager?kropp='+x.id,class:x.id},face(d,true),el('strong',{},x.name),el('span',{},x.species===1?'1 art: '+d.name:x.species+' arter, blant dem '+d.name))
    }))),
    data.next&&block('Neste mål',el('p',{class:'lead'},...rich(data.next[0].toUpperCase()+data.next.slice(1)))),
    block('Åpne saker',el('p',{},data.issues.length+' saker må avklares før større utvidelser. ',source('KNOWN-ISSUES.md','Les kilden')),issues(data.issues)),
    block('Siste dokumenterte tester',el('p',{},'Resultatene gjelder '+date(data.evidence)+'. Mobiltestene kjørte i nettleser. ',tag('unverified','Fysisk telefon er ikke prøvd')),
      facts(data.tests.map(t=>[t.area,rich(t.result)]))),
    provenance()
  ]
}
const issues=list=>el('div',{class:'stack'},list.map(i=>el('details',{},el('summary',{},el('span',{class:'id'},i.id),i.name),el('p',{},...rich(i.risk)),i.check&&el('p',{},el('strong',{},'Kan lukkes når: '),...rich(i.check)))))
const provenance=()=>block('Hvor tallene kommer fra',
  el('p',{},'Øyeblikksbildet ble laget '+date(data.generated.at)+(data.generated.parentCommit?' med utgangspunkt i '+data.generated.parentCommit:'')+'. Det oppdateres når noen kjører ',el('code',{},'npm run devcenter'),'.'),
  el('details',{},el('summary',{},data.sources.length+' kildefiler'),el('ul',{class:'files'},data.sources.map(s=>el('li',{},source(s.path),' ',el('code',{},s.sha256))))))

function library(params){
  const filters={
    kropp:['Kroppstype',data.families.map(f=>[f.id,f.name])],
    alder:['Livsstadium',Object.entries(ages)],
    sjeldenhet:['Sjeldenhet',[...new Set(data.species.map(s=>s.rarity))].map(x=>[x,x])],
    element:['Element',[...new Set(data.species.flatMap(s=>s.elements))].sort().map(x=>[x,x])],
    fil:['3D-fil',[['repo','Ligger i repoet'],['book','Lages i Dragon Book']]]
  }
  const list=el('div',{class:'dragons'}),count=el('p',{class:'count',role:'status'})
  const search=el('input',{id:'sok',type:'search',value:params.get('sok')||'',autocomplete:'off',oninput:draw})
  const selects=Object.entries(filters).map(([key,[label,options]])=>{
    const select=el('select',{id:key,onchange:draw},el('option',{value:''},'Alle'),options.map(([v,t])=>el('option',{value:v},t)))
    if(options.some(([v])=>v===params.get(key)))select.value=params.get(key)
    return el('div',{},el('label',{for:key},label),select)
  })
  const form=el('form',{class:'filters',onsubmit:e=>e.preventDefault(),onreset:()=>setTimeout(()=>{search.value='';for(const s of form.querySelectorAll('select'))s.value='';draw()})},
    el('div',{class:'wide'},el('label',{for:'sok'},'Søk etter navn'),search),selects,el('button',{type:'reset'},'Nullstill'))
  function draw(){
    const v=Object.fromEntries(Object.keys(filters).map(k=>[k,form.querySelector('#'+k).value])),q=search.value.trim().toLowerCase()
    const shown=data.species.filter(d=>(!q||d.name.toLowerCase().includes(q))&&(!v.kropp||d.body===v.kropp)&&(!v.alder||d.ages.includes(v.alder))&&(!v.sjeldenhet||d.rarity===v.sjeldenhet)&&(!v.element||d.elements.includes(v.element))&&(!v.fil||(v.fil==='repo')===d.files.length>0))
    const forms=shown.reduce((n,d)=>n+(v.alder?1:d.ages.length),0)
    count.textContent=shown.length?shown.length+(shown.length===1?' art, ':' arter, ')+forms+(forms===1?' form':' former'):'Ingen drager passer. Fjern et filter for å se flere.'
    list.replaceChildren(...shown.map(d=>card(d,v.alder)))
    const query=new URLSearchParams(Object.entries({sok:search.value.trim(),...v}).filter(([,x])=>x))
    history.replaceState(null,'','#drager'+(query.size?'?'+query:''))
  }
  queueMicrotask(draw)
  return [
    head('Dragebibliotek','Alle artene i spillet, med lenker til 3D-visningen i Dragon Book.'),
    form,count,list,
    block('Hva modellstatusen bygger på',el('p',{},'Modellene bygges av kode. Testen '+date(data.evidence)+' eksporterte alle 50 voksne som GLB, med fire animasjoner hver. Bare Embertail ligger som ferdig fil i repoet. For de andre lager du filen med ',el('strong',{},'3D file'),' i Dragon Book. Unger er ikke med i eksporten.')),
    ...style()
  ]
}
function card(d,age){
  const family=data.families.find(f=>f.id===d.body)
  return el('article',{class:'dragon '+d.body},face(d),
    el('div',{},el('h3',{},el('span',{class:'id'},String(d.no).padStart(2,'0')),d.name),
      el('p',{},[d.rarity,d.elements.join(' og '),d.role].join(', ')),
      el('p',{class:'model'},tag('actual','Modell og fire animasjoner'),' ',d.id===family.reference&&d.body!=='classic'?'Egen '+family.name+'-rigg':d.body==='classic'?'Felles Classic-rigg':family.name+'-rigg'),
      el('p',{class:'links'},d.ages.map(a=>el('a',{href:bookURL(d,a),class:a===age?'on':null,'aria-label':d.name+', '+ages[a]+', i Dragon Book'},ages[a])),
        d.files.map((path,i)=>el('a',{href:'../'+path.replace(/^docs\//,''),download:'','aria-label':'Last ned GLB for '+d.name+', '+path},'GLB '+(i+1))))))
}
function style(){
  return [el('section',{id:'stil'},el('h2',{},'Style DNA'),
    el('p',{},'Embertail er referansen for ansikt, blikk, materialer og lys. Reglene under er hentet på originalspråket fra ',source('design/ART-DIRECTION.md','stilarket'),'.'),
    el('figure',{},el('img',{src:'../lab/ember/concept.webp',width:1254,height:1254,loading:'lazy',alt:'Konseptark med fire drager: rød med flammehale, blå med finnehale, grønn med bladrygg og lilla med store vinger'}),el('figcaption',{},'Konseptarket. Den røde dragen øverst til venstre er Embertail.')),
    el('div',{class:'stack'},data.families.map(f=>el('details',{},el('summary',{},f.name,' ',tag(f.approval,f.label)),el('p',{lang:'en'},f.rule),el('p',{},f.evidence))),
      data.rules.map(r=>el('details',{},el('summary',{},{Growth:'Oppvekst',Presentation:'Presentasjon',Implementation:'Gjennomføring'}[r.name]||r.name),el('p',{lang:'en'},...rich(r.text)))))),
    block('Mulige nye kroppstyper',el('p',{},tag('planned','Kandidater'),' '+data.candidates.join(', ')+'. Ingen av disse er laget.'))]
}

function roadmap(){
  return [
    head('Veikart','Fem milepæler mot v1.0. Rundt '+data.goal+' former er et delmål, ikke et tak.'),
    el('ol',{class:'route'},data.milestones.map(m=>el('li',{class:kinds[m.status]},el('h2',{},m.name),el('p',{},tag(m.status,m.label)),el('p',{},m.goal),
      facts([['Ansvarlig',m.owner||'Ikke tildelt'],['Bygger på',m.depends.length?m.depends.map(n=>data.milestones.find(x=>x.no===n).name).join(', '):'Ingen tidligere milepæl'],['Åpne saker',m.issues.length?m.issues.join(', '):'Ingen knyttet hit'],['Dokumentasjon',m.evidence||'Finnes ikke ennå']])))),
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
        ['Oppdrag',[a.assignment,' (',source(a.source),')']],
        ['Gren',[el('a',{href:repo+'pulls?q='+encodeURIComponent('is:pr head:'+a.branch)},a.branch),' fra '+a.base]],
        ['Endrede filer',el('ul',{class:'paths'},a.paths.map(p=>el('li',{},el('code',{},p))))],
        ['Tester',a.tests.length?el('ul',{},a.tests.map(t=>el('li',{},t))):'Ingen registrert'],
        ['Overlevering',a.handoff],['Hindringer',a.blockers.length?a.blockers.join('. '):'Ingen']
      ]):el('p',{},'Ingen oppdrag er ført opp. Legg til gren, filer og tester i ',source('studio/development-center/records.json','records.json'),' når arbeidet starter.'))),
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

const pages={oversikt:overview,drager:library,veikart:roadmap,agenter:agents,verktoy:tools,ko:queue}
function show(moved){
  const [name,query='']=location.hash.slice(1).split('?')
  if(name==='main')return
  const page=Object.hasOwn(pages,name)?name:'oversikt'
  main.replaceChildren(...pages[page](new URLSearchParams(query)).flat().filter(Boolean))
  main.dataset.page=page
  for(const a of document.querySelectorAll('nav a')){
    const on=a.hash==='#'+page
    if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
    if(on)document.title=a.textContent+' · Dragon Isles Development Center'
  }
  if(moved){scrollTo(0,0);main.focus({preventScroll:true})}
}
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus()})
try{
  const response=await fetch('data.json',{cache:'no-cache'})
  if(!response.ok)throw Error(response.status)
  data=await response.json()
  addEventListener('hashchange',()=>show(true))
  show(false)
}catch{
  main.replaceChildren(el('p',{class:'notice'},'Prosjektdataene kunne ikke hentes. Sjekk nettet og last siden på nytt.'))
}
