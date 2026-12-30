import {el,fill,timestamp} from '../ui.mjs'
import {entries,observe,chip,modelLink} from '../inbox.mjs'
import {readCatalogue,onCatalogue} from '../production/registry.mjs'
import {galleryLink} from '../production/families.mjs'
import {families,progress,title,forStage,originalSet} from './milestones.mjs'
import {proof,reportOf,testLabels,versions} from './classic-proof.mjs'
import {auto,phoneResult,studio} from '../studio.mjs'
import {makePlan,planIndex} from './work-plan.mjs'
import {workPage,totals,percentText,planShortcut} from './plan-view.mjs'
import {swipePage} from './swipe.mjs'
import {preview,coverFor} from './stage.mjs'
import {modelPicture} from './pictures.mjs'

// Sjøkrone measurements belong to the archived release.
const phoneFamilies=Object.keys(versions).filter(id=>id!=='serpent')
const line=(label,percent)=>el('div',{class:'ap-line',role:'progressbar','aria-label':label,'aria-valuenow':percent,'aria-valuemin':0,'aria-valuemax':100},
  el('span',{style:'width:'+percent+'%'}))
const caption=text=>el('span',{class:'ap-cap'},text)
const index=p=>String(p.order).padStart(2,'0')
function nameplate(r,large=false){
  const name=title(r.p)
  return el('div',{class:'ap-plate'},
    el('div',{class:'ap-between'},el(large?'h1':'strong',{},name),el('b',{},percentText(r.percent))),
    line(name+', steg fullført',r.percent),
    // The figure counts ticked-off steps. It says nothing about quality or a yes.
    large&&el('small',{class:'ap-meaning'},'Tidligere delmål for basen. Se modellplanen for hele arkitekturen.'))
}
function card(r,c){
  const {p,percent,plan}=r
  const ages=p.stages.map(a=>forStage(p.id,a,c)).filter(Boolean)
  const id='arch='+p.id,latest=ages.at(-1)
  const age=latest?.stage||p.stages.at(-1)
  const status=r.reference?'Referanse':!ages.length?'Planlagt':ages.length===p.stages.length?(ages.length>1?'Alle aldre i 3D':'Klar i 3D'):ages.length+' av '+p.stages.length+' aldre i 3D'
  return el('article',{class:'ap-unit','data-arch':p.id},
    el('a',{class:'ap-card',href:galleryLink(p.id),'data-base-progress':percent},
      modelPicture(latest,coverFor(p,age,latest,true)),nameplate({...r,percent:plan.percent}),
      el('span',{class:'ap-sub'},status),
      el('span',{class:'pl-open'},plan.models.length+' modeller →')),
    el('div',{class:'ap-flags'},chip('Nytt','nye&'+id),chip('Venter','venter&'+id)),
    el('div',{class:'card-ages'},p.stages.map(age=>{
      const found=ages.find(m=>m.stage===age)
      return el('div',{},el('a',{href:found?modelLink(found):'#pipeline/'+p.id+'?age='+age,class:found?'ready':'',title:found?.label||'Stilark'},cap(age)),
        chip('Ny','nye&'+id+'&age='+age)||chip('Venter','venter&'+id+'&age='+age))
    })))
}
// Counted facts belong on the dragon's own page, where there is room to read them.
function contents(r,c){
  const {p,extras}=r,ages=p.stages.map(a=>forStage(p.id,a,c)).filter(Boolean),moves=ages.filter(m=>m.clips>0)
  const parts=r.steps.find(s=>s.label==='Grunnformer')?.value,same=new Set(moves.map(m=>m.clips)).size===1
  return el('details',{class:'ap-more ap-contents'},el('summary',{},'Innhold'),el('ul',{},
    el('li',{},parts?parts+' grunnformer'+(extras?' og '+extras+' ekstra deler':'')+'. Hver form telles én gang.':'Ingen grunnformer ennå.'),
    el('li',{},!moves.length?'Ingen bevegelser ennå.':moves.length===ages.length&&same?moves[0].clips+' bevegelser'+(ages.length>1?' per alder.':'.'):moves.map(m=>cap(m.stage)+': '+m.clips+' bevegelser').join('. ')+'.'),
    ['classic','wyvern'].includes(p.id)&&el('li',{},'10 delte effekter i byggeren.')))
}
const cap=x=>x[0].toUpperCase()+x.slice(1)
function gallery(rows,c){
  const grid=list=>el('div',{class:'ap-grid'},list.map(r=>card(r,c)))
  const rank=r=>{
    const items=entries().filter(x=>x.arch===r.p.id)
    return items.some(x=>x.unread)?2:items.some(x=>x.waiting)?1:0
  }
  const active=rows.filter(r=>!r.reference&&(r.models||r.p.id==='serpent')).sort((a,b)=>rank(b)-rank(a)||a.p.order-b.p.order)
  const fold=(title,list)=>el('details',{class:'ap-more',open:title==='Planlagt'},el('summary',{},title+' · '+list.length),grid(list))
  return [totals(rows.map(r=>r.plan)),grid(active),fold('Planlagt',rows.filter(r=>!r.models&&!r.reference&&r.p.id!=='serpent')),
    fold('Referanser',rows.filter(r=>r.reference)),
    el('details',{class:'ap-more'},el('summary',{},'Historikk'),
      el('div',{class:'tasks'},el('a',{href:'#pipeline/serpent?history=1'},'Sjøkrone 1.0 · alle aldre'),el('a',{href:'#pipeline/serpent?history=coilback'},'Coilback 1.0 · alle aldre'),el('a',{href:'#logg'},'Tidligere versjoner og svar')))]
}
function featured(){
  const models=entries().filter(x=>x.m?.variant==='base'&&x.m.kind!=='reference')
  const available=models.find(x=>x.available)
  return {available,x:available||models[0]}
}
function feature({available,x}){
  const p=x&&families.find(p=>p.id===x.arch)
  return el('section',{class:'feature'},
    p&&modelPicture(x.m,coverFor(p,x.age,x.m)),el('div',{},caption(available?'Siste leveranse':'Sist kjent'),
      el('h1',{},p?title(p)+' · '+cap(x.age):'Dragon Isles'),
      el('strong',{},x?.m.label||'Modelloversikt'),el('p',{},x?.detail||'Henter visningslisten …'),
      !available&&x&&el('small',{},'Privat status ukjent.'),
      el('a',{class:'button gold',href:available?x.href:'#lagring?koble'},available?'Åpne i 3D':'Sjekk tilgang')))
}
// Home has one delivery. Only the Pipeline route builds the gallery.
function overview(rows,c,selection){
  const planned=rows.filter(r=>!r.reference)
  const active=planned.find(r=>r.p.id===selection.x?.arch)
  const slots=planned.flatMap(r=>r.p.stages.map(age=>forStage(r.p.id,age,c)))
  const count=slots.filter(m=>m&&['registry','trial'].includes(m.kind)).length
  const meter=(label,value,percent)=>el('div',{class:'studio-meter'},
    el('div',{class:'ap-between'},el('span',{},label),el('strong',{},value)),line(label,percent))
  return el('div',{class:'studio-progress'},
    el('h2',{},'Fremdrift'),
    active&&meter(title(active.p)+' · modellplan',percentText(active.plan.percent),active.plan.percent),
    meter('Leverte 3D-visninger',count+' av '+slots.length,Math.round(100*count/slots.length)),
    el('small',{},'Én visning per alder. Referanser og historikk er utelatt.'))
}
function measurementPanel({row,status,connected},family){
  const date=new Date(row.at)
  const names=testLabels(family)
  return el('section',{class:'ap-measure','aria-label':'Siste beståtte mobiltest'},
    el('div',{class:'ap-between'},el('strong',{},'Mobiltest bestått'),el('time',{datetime:date.toISOString()},
      timestamp(date))),
    el('p',{role:'status'},status),
    !connected&&el('a',{class:'button',href:'#lagring?koble'},'Åpne privat mappe'),
    row.clips.map(r=>el('div',{class:'ap-sample'},
      el('div',{class:'ap-between'},el('strong',{},names[r.clip]),el('b',{},Math.round(1000*r.frames/r.ms)+' b/s')),
      el('small',{},'95 % innen '+Math.ceil(r.p95)+' ms · lengste bilde '+Math.ceil(r.worst)+' ms'))))
}
function milestones(r,mobile,result){
  const family=r.p.id
  const sets={classic:'Kronesett',wyvern:'Havbris'}
  const test=phoneFamilies.includes(family)&&r.supported?el('div',{class:'actions'},
    el('a',{class:'button gold',href:'#creator?test='+family},mobile?'Gjenta mobiltest':result?.connected?'Start mobiltest':'Mobiltest · sjekk status'),
    el('a',{class:'button',href:'#creator?set='+family},'Prøv '+sets[family])):null
  const part=el('details',{class:'ap-more'},
    el('summary',{},'Seks spesialdeler · '+r.extras+'/6'),
    el('p',{class:'ap-muted'},'Seks egne former utover grunnbiblioteket. En farge, speiling eller ny alder gir ingen ekstra poeng.'),
    el('ol',{class:'ap-extras'},r.names.map(x=>el('li',{},x.done?'✓ '+x.name:x.name))))
  const steps=el('details',{class:'ap-more'},el('summary',{},'Slik er '+r.percent+' % beregnet'),
    el('p',{class:'ap-muted'},'Poeng gis forholdsmessig for hvert steg. Summen avrundes til slutt. Alle steg må være fullført for å nå 100 %.'),
    r.steps.map(s=>el('div',{class:'ap-step'},
      el('div',{class:'ap-between'},el('strong',{},s.label),el('span',{},s.value+'/'+s.max)),
      line(s.label,Math.round(s.points*100/s.weight)),
      el('small',{},s.weight+' poeng · '+s.detail))))
  return [el('div',{class:'ap-next'},caption(r.percent===100?'Fullført':'Neste steg'),el('p',{},!mobile&&result&&!result.connected?'Privat teststatus er ukjent. Sjekk deling før ny prøve.':r.next),test),mobile&&result?.row?measurementPanel(result,family):null,steps,part]
}
function timeline(r){
  const days=new Map()
  for(const [day,text] of r.history){
    if(!days.has(day))days.set(day,[])
    days.get(day).push(text)
  }
  return el('div',{class:'ap-history'},el('h2',{},'Tidslinje'),el('ol',{},
    [...days].reverse().map(([day,events])=>el('li',{},el('time',{datetime:'2026-12-'+day},day+'. desember 2026'),events.map(t=>el('p',{},t))))))
}
export function board(p,age,home=false){
  if(!document.querySelector('link[data-pipeline]'))document.head.append(el('link',{rel:'stylesheet','data-pipeline':'',href:new URL('./board.css',import.meta.url).href}))
  const query=new URLSearchParams(location.hash.split('?')[1])
  if(!home&&query.has('sveip'))return swipePage(p)
  const request=readCatalogue({fallback:true}).catch(()=>null)
  if(p&&query.has('plan'))return workPage(p,query.get('plan'),query.get('forslag'),request)
  let ws
  const summary=el('div',{class:'ap-summary'})
  const area=el('div'),hero=el('div')
  const info=el('div',{class:'ap-info'})
  const banner=el('div',{class:'ap-heading'})
  let fingerprint='',current=null
  const local={}
  function render(c){
    current=c
    const tests=Object.fromEntries(phoneFamilies.map(id=>[id,phoneResult(id,local[id])]))
    const rows=families.map(plan=>progress(plan,c,undefined,!!tests[plan.id]?.row))
    const progressIndex=planIndex(ws)
    for(const r of rows)r.plan=makePlan(r.p,c,progressIndex)
    const result=p&&tests[p.id]
    // An arriving catalogue can supersede the initial snapshot with identical progress.
    const links=c?.current.map(m=>[m.id,m.version,m.file.sha256])
    const id=JSON.stringify([links,entries().map(x=>[x.id,x.unread,x.waiting,x.available]),rows.map(r=>[r.steps.map(s=>s.value),r.plan.done]),progressIndex.proposals.size,[...progressIndex.proposals.values()].map(l=>l.length),result])
    if(fingerprint===id)return
    fingerprint=id
    if(p){
      const r=rows.find(v=>v.p===p)
      fill(banner,caption('Arkitektur '+index(p)+(r.reference?' · Referanse':'')),planShortcut(r.plan),nameplate(r,true))
      r.supported=originalSet(p,c)
      const archive=p.id==='serpent'&&new URLSearchParams(location.hash.split('?')[1]).get('history')
      fill(info,archive?el('p',{},'Historikk · '+(archive==='coilback'?'Coilback':'Sjøkrone')+' 1.0. Fremdriften gjelder den nye Serpent-serien.'):milestones(r,r.supported&&!!result?.row,result),contents(r,c),timeline(r),el('a',{class:'ap-reference',href:'#familier/'+p.id},'Se hele stilarket ↗'))
      return
    }
    if(home){
      const selected=featured()
      fill(hero,feature(selected))
      fill(summary,chip('Nytt','nye'),chip('Venter på deg','venter'))
      fill(area,overview(rows,c,selected),
        el('div',{class:'home-links'},
          el('a',{href:'#nytt'},'Leveranser og svar',el('span',{'aria-hidden':true},'›')),
          el('a',{href:'#nytt?filer'},'Andre filer',el('span',{'aria-hidden':true},'›'))))
      return
    }
    fill(summary,el('a',{href:'#nytt'},'Leveranser'),chip('Nytt','nye'),chip('Venter på deg','venter'),
      chip('Filer','filer')||el('a',{href:'#nytt?filer'},'Andre filer'))
    const identify=d=>d.closest('article')?.dataset.arch||d.querySelector('summary').textContent
    const open=new Set([...area.querySelectorAll('details[open]')].map(identify))
    fill(area,gallery(rows,c))
    area.querySelectorAll('details').forEach(d=>{d.open=open.has(identify(d))})
  }
  render(null)
  const refresh=()=>{if(area.isConnected||info.isConnected)render(current)}
  studio().then(w=>{
    if(!area.isConnected&&!info.isConnected)return
    ws=w;refresh()
    addEventListener('hashchange',w.watch(refresh),{once:true})
  }).catch(()=>{})
  observe(refresh)
  const unsubscribe=onCatalogue(c=>{if(area.isConnected||info.isConnected)render(c)})
  addEventListener('hashchange',unsubscribe,{once:true})
  auto.watch.add(refresh)
  addEventListener('hashchange',()=>auto.watch.delete(refresh),{once:true})
  for(const family of phoneFamilies)if(!p||p.id===family)proof(undefined,family).then(row=>{
    local[family]=reportOf(row,family)
    refresh()
  }).catch(()=>{})
  request.then(c=>{if(c&&(area.isConnected||info.isConnected))render(c)})
  if(p)return [el('div',{class:'ap'},
    el('a',{class:'ap-back',href:'#pipeline'},'‹ Alle arkitekturer'),
    el('div',{class:'ap-reader'},el('div',{class:'ap-media'},banner,preview(p,age,request)),info))]
  if(home)return [el('div',{class:'ap studio-overview'},hero,summary,area)]
  return [el('div',{class:'ap'},
    el('div',{class:'ap-title'},el('h1',{},'Asset Pipeline'),el('button',{type:'button',class:'ap-jump',onclick:()=>{const h=document.getElementById('ap-library');h?.focus();h?.scrollIntoView({block:'start'})}},'Bibliotek ↓')),
    el('a',{class:'sw-start',href:'#pipeline?sveip'},'Sveip gjennom forslagene →'),
    summary,el('p',{class:'ap-muted'},'Velg et kort for å se modellene eller en alder for å se grunnmodellen. Prosenten viser andelen leverte steg.'),
    el('div',{class:'pl-nav'},el('a',{href:'#familier'},'Stilark'),el('a',{href:'#factory'},'Dragon Factory'),el('a',{href:'#playground'},'Playground')),area,
    el('details',{class:'ap-more'},el('summary',{},'Hva kreves for 100 %?'),
      el('p',{},'Hver arkitektur har base, 18 typer og én voksen boss. Mech har bare Adult. De andre har tre aldre for base og typer.'),
      el('p',{},'Konseptark, modell, rigg, animasjoner, tekstur, effekter, mobilkontroll og utstyr inngår. Åpne modellplanen for tallene. Tidligere delmål for basen vises separat.')))]
}
