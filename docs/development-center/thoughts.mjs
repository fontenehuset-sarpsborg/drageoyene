import {digest,validId} from './workspace.mjs'
import {glyph,names as iconNames} from './icons.mjs'
import {el,fill,head,state} from './ui.mjs'
import {auto,shareInfo,studio,connection,readBy} from './studio.mjs'
import {queueStatus,conversations,answered} from './replies.mjs'
import {foreground} from './live.mjs'
import {agentRecords} from './inbox.mjs'
import {view,stateName,teams,front,since} from './office/status.mjs'

import {reviewLabels} from './status.mjs'
const labels={note:'Notat',queued:'Merket for AI',review:reviewLabels.ownerwait[1],question:'AI spør',confirmed:'Forståelse bekreftet'}
const names={familier:'Arkitekturer',young:'Ung',adult:'Voksen',bygg:'Bygninger',drager:'Drager',lab:'Spillfunksjoner',oversikt:'Oversikt',deler:'Deler',gameplay:'Gameplay',mechanics:'Mechanics',resources:'Resources'}
const title=s=>Object.hasOwn(names,s)?names[s]:s.replaceAll('-',' ').replace(/^./,x=>x.toUpperCase())
const link=(href,text)=>el('a',{href:'#'+href},text)
const button=(text,onclick)=>el('button',{type:'button',onclick},text)
const fine=t=>el('small',{},t)
const row=(...children)=>el('div',{class:'idea-row'},...children)
const replies=r=>['question','review'].includes(r.state)
const isTopic=s=>typeof s==='string'&&/^gameplay(?:\/[a-z0-9-]{1,60}){0,6}$/.test(s)
const topics=r=>[r.context,...(Array.isArray(r.topics)?r.topics:[])].filter(isTopic)
const crumb=s=>s.split('/').map(title).join(' / ')
// Starter categories are navigation only, never approved game rules.
export const gameplayStarters=Object.freeze([
  ['breeding','Breeding','breeding','Parring, egg og klekking',['Hvordan velges foreldre?','Hvordan bestemmes utfallet?']],
  ['resources','Resources','assets','Valuta, materialer og økonomi',['Hvor kommer ressursene fra?','Hva brukes de til?']],
  ['farming','Farming','farming','Mat, dyrking og høsting',['Hvordan dyrker og høster spilleren?','Hvordan henger mat sammen med progresjon?']],
  ['combat','Combat','combat','Kampflyt, regler og balanse',['Hvordan foregår en kamp?','Hva gir spilleren meningsfulle valg?']],
  ['moves','Moves','abilities','Angrep, evner og effekter',['Hvordan velges og utføres angrep?','Hvordan virker effekter og samspill?']],
  ['minigames','Minigames','minigames','Små spill og utfordringer',['Hva er kjernen i minispillet?','Hvordan belønnes ferdighet?']],
  ['events','Events','events','Arrangementer og utfordringer',['Hva utløser et arrangement?','Hva kan spilleren få ut av det?']],
  ['island-building','Island Building','island','Øya, bygging og plassering',['Hvordan bygger og flytter spilleren?','Hvilke begrensninger trenger øya?']]
])
// Earlier AI notes used gameplay/mechanics/<topic>. Keep the stored source,
 // but group established starter topics under their new, shorter navigation.
export function canonicalTopic(path){
  const match=/^gameplay\/mechanics\/([^/]+)(.*)$/.exec(path)
  return match&&gameplayStarters.some(([slug])=>slug===match[1])?'gameplay/'+match[1]+match[2]:path
}
const assignedTopics=r=>topics(r).map(canonicalTopic)
export function gameplayCatalog(records,notes){
  const result=new Map(gameplayStarters.map(([slug,name,icon,text,prompts])=>['gameplay/'+slug,{path:'gameplay/'+slug,name,icon,text,prompts}]))
  const ensure=path=>{
    const parts=path.split('/')
    for(let i=2;i<=parts.length;i++){
      const key=parts.slice(0,i).join('/')
      if(!result.has(key))result.set(key,{path:key,name:title(parts[i-1]),icon:iconNames.includes(parts[i-1])?parts[i-1]:'minigames',text:'',prompts:[]})
    }
  }
  for(const r of records)if(isTopic(r.context)&&r.context!=='gameplay'){
    ensure(r.context)
    const old=result.get(r.context)
    result.set(r.context,{...old,name:r.name||old.name,icon:iconNames.includes(r.icon)?r.icon:old.icon,text:r.text||old.text,prompts:r.prompts?.length?r.prompts:old.prompts,record:r})
  }
  for(const r of notes)for(const t of assignedTopics(r))ensure(t)
  return [...result.values()]
}
const descendants=(r,path)=>assignedTopics(r).some(t=>t===path||t.startsWith(path+'/'))
const topicCounts=(notes,path)=>{
  const selected=notes.filter(r=>descendants(r,path))
  return {total:selected.length,queued:selected.filter(r=>r.state==='queued').length,replies:selected.filter(replies).length,confirmed:selected.filter(r=>r.state==='confirmed').length}
}
const topicSlug=name=>name.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/æ/g,'ae').replace(/ø/g,'o').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,48).replace(/-+$/,'')
import {drafts} from './drafts.mjs'
export const hasDrafts=()=>drafts.size>0
function bind(box,start){
  studio().then(ws=>{
    if(!box.isConnected)return
    const stop=start(ws)
    addEventListener('hashchange',()=>stop?.(),{once:true})
  }).catch(()=>fill(box,'Kunne ikke åpne arbeidsområdet.'))
  return box
}
const filters={alle:'Alle',ko:'AI-kø',svar:'AI-svar',bekreftet:'Bekreftet'}
const empty={alle:'Ingen kommentarer på denne enheten.',ko:'Ingen merkede kommentarer.',svar:'Ingen nye AI-svar.',bekreftet:'Ingen bekreftede tolkninger.'}
const destination=r=>r.state==='confirmed'?'bekreftet':r.state==='queued'?'ko':replies(r)?'svar':'alle'
const inFilter=(ws,r,f)=>f==='alle'||destination(r)===f||(f==='ko'&&shareInfo(ws,r?.response?ws.get(r.id):r).previousQueued)
const toFilter=f=>'ideer'+(f==='alle'?'':'?vis='+f)
const targetLink=(path,id)=>path+(path.includes('?')?'&':'?')+'tanke='+encodeURIComponent(id)
function sourcePath(r){
  if(isTopic(r.context))return 'ideer/'+r.context
  const [page,id,detail]=r.context.split('/')
  if(typeof r.origin==='string'&&r.origin.split(/[/?]/)[0]===page&&!/[#\s]/.test(r.origin))return r.origin
  if(id&&page==='familier')return 'familier/'+id+(detail?'?alder='+encodeURIComponent(detail):'')
  if(id&&page==='bygg')return 'bygg?modell='+encodeURIComponent(id)
  if(id&&page==='deler')return 'deler?del='+encodeURIComponent(id)
  if(id&&['drager','egg','animasjoner','effekter'].includes(page)){
    const family=page==='drager'&&state.data.species?.find(x=>x.id===id)?.body
    return page+(family?'/'+family:'')+'?art='+encodeURIComponent(id)+(detail?'&'+(page==='effekter'?'angrep':'alder')+'='+encodeURIComponent(detail):'')
  }
  return r.context
}
function origin(context){
  const [path,query]=location.hash.slice(1).split('?')
  const saved=new URLSearchParams()
  for(const [k,v] of new URLSearchParams(query))if(['modell','v','rev','niva','del','art','angrep','alder','mot','age','plan','forslag'].includes(k))saved.set(k,v)
  return isTopic(context)?'ideer/'+context:(path||'oversikt')+(saved.size?'?'+saved:'')
}
function watchNotes(ws,draw){
  const off=ws.watch(draw)
  auto.watch.add(draw)
  addEventListener('online',draw);addEventListener('offline',draw)
  return ()=>{off();auto.watch.delete(draw);removeEventListener('online',draw);removeEventListener('offline',draw)}
}
function shareLine(ws,r){
  const info=shareInfo(ws,r?.response?ws.get(r.id):r)
  return row(fine(queueStatus(ws,r,info)),r?.state==='confirmed'&&info.shared&&fine(readBy(ws,r)),!info.known&&link('lagring?koble','Koble til'))
}
function focusThought(box,id){
  if(!id)return
  requestAnimationFrame(()=>{
    if(!box.isConnected)return
    const match=[...box.querySelectorAll('article[data-thought]')].find(x=>x.dataset.thought===id)
    if(match){studio().then(ws=>import('./inbox.mjs').then(m=>m.viewed(id+'/'+(answered(ws,ws.get(id))?.response?.id||ws.get(id)?.updated),match)));match.focus({preventScroll:true});match.scrollIntoView({block:'center'})}
  })
}
// The receipt survives when a response removes the card from the active filter.
function receipt(ws){
  const box=el('div',{class:'idea-receipt',role:'status'})
  let last
  box.refresh=()=>{
    const r=last&&answered(ws,ws.get(last))
    if(!r)return
    const f=destination(r)
    fill(box,el('strong',{},f==='ko'&&!shareInfo(ws,r?.response?ws.get(r.id):r).shared?'Lagret på enheten':'Lagret i '+filters[f]),shareLine(ws,r),link(targetLink(toFilter(f),r.id),'Vis kommentar ›'))
  }
  box.show=r=>{
    last=r.id;box.refresh()
    if(box.isConnected&&(box.getBoundingClientRect().top<0||box.getBoundingClientRect().bottom>innerHeight))box.scrollIntoView({block:'center'})
  }
  return box
}
function editor(ws,context,name,old,show,close){
  const reply=old&&replies(old),key=old?.id||context,saved=drafts.get(key)
  const action=old?.state==='question'?'Svar':'Korriger'
  const input=el('textarea',{rows:3,maxlength:reply?4000:60000,'aria-label':(reply?action:'Din tanke')+' · '+name,placeholder:reply?(action==='Svar'?'Skriv svaret ditt …':'Hva skal AI forstå annerledes?'):'Skriv en tanke …'})
  input.value=saved?.text??(reply?'':old?.text||'')
  const check=el('input',{type:'checkbox','aria-label':(isTopic(context)?'Klar for gjennomgang':'Be AI tolke')+' · '+name})
  check.checked=saved?.queued??false
  const status=el('small',{role:'alert'})
  const remember=()=>{if(!input.value)drafts.delete(key);else if(!drafts.set(key,{text:input.value,queued:check.checked}))status.textContent='Utkastet finnes bare i denne fanen. Lagre før du lukker.'}
  input.oninput=check.onchange=remember
  const save=queue=>async()=>{
    if(ws.driver==='memory'){status.textContent='Lagring er blokkert. Kopier teksten før du lukker.';return}
    const text=input.value.trim()
    if(!text){input.focus();return}
    const content=reply?old.text+'\n\n'+(action==='Svar'?'AI spurte':'AI tolket')+' «'+old.take+'»\n'+(action==='Svar'?'Mitt svar':'Min korrigering')+': '+text:text
    if(content.length>60000){status.textContent='Samtalen er for lang. Kopier teksten til et nytt notat.';return}
    for(const b of box.querySelectorAll('button,input,textarea'))b.disabled=true
    try{
      const record={...old,text:content,context,title:name,state:queue?'queued':'note',take:'',by:''}
      if(!old)record.origin=origin(context)
      if(old&&old.state!=='note')record.history=[...old.history,{text:old.text,take:old.take,state:old.state,updated:old.updated,by:old.by}]
      const result=await ws.save('thought',record)
      drafts.delete(key);input.value='';check.checked=false
      close?.();show(result)
    }catch(e){status.textContent=e.message}finally{for(const b of box.querySelectorAll('button,input,textarea'))b.disabled=false}
  }
  const commit=button(old?'Lagre endring':'Lagre',()=>save(check.checked)())
  commit.setAttribute('aria-label',commit.textContent+' · '+name)
  const box=el('div',{class:'idea-edit'},el('strong',{},name),input,
    reply?row(button(action+' og be om ny tolkning',save(true)),button('Lagre som notat',save(false))):[row(el('label',{},check,isTopic(context)?'Klar for gjennomgang':'Be AI tolke'),commit,button('Send til AI',save(true))),
      fine('Send til AI legger notatet i den private køen for neste AI-økt.')],
    old&&button('Avbryt',()=>{drafts.delete(key);close()}),status)
  return box
}
function card(ws,r,show){
  const wrapper=el('article',{'data-thought':r.id,tabindex:-1}),actions=row(),error=el('small',{role:'alert'})
  const change=state=>async()=>{try{show(await ws.save('thought',{...r,state}))}catch(e){error.textContent=e.message}}
  if(r.state==='note')actions.append(button(isTopic(r.context)?'Klar for gjennomgang':'Be AI tolke',change('queued')))
  if(r.state==='queued')actions.append(button('Ta ut av køen',change('note')))
  if(r.state==='review')actions.append(button('Riktig forstått',change('confirmed')))
  if(r.state==='confirmed'){
    const job=ws.all('assignment',j=>j.thought===r.id&&j.sourceUpdated===r.updated)[0]
    if(job){
      const row=ws.row(job.id)
      actions.append(fine(row.sha&&!row.dirty&&row.repo===connection()?.repo?'Oppdrag delt med neste AI-økt':'Oppdrag lagret her · venter på synk'))
    }else{
      const start=button('Sett i gang',async()=>{
        start.disabled=true
        try{
          if(ws.get(r.id)?.updated!==r.updated)throw Error('Les siste versjon først.')
          const id='assignment-'+(await digest(new TextEncoder().encode(r.id+'@'+r.updated))).slice(0,48)
          const path=sourcePath(r),query=new URLSearchParams(path.split('?')[1])
          const v=r.version||(/^modell\//.test(path)&&query.get('v'))
          if(!ws.get(id))await ws.save('assignment',{id,source:'studio',thought:r.id,sourceUpdated:r.updated,text:r.text,take:r.take,
            state:'queued',context:r.context,goal:r.take,assignee:null,attempts:[],origin:path,version:validId(v)?v:null,priceLimit:0})
          ws.changed()
        }catch(e){error.textContent=e.message;start.disabled=false}
      })
      actions.append(start,fine('Legg oppdraget i kø for neste AI-økt. Gir ingen tillatelse til kjøp eller modellbruk.'))
    }
  }
  const edit=()=>{
    fill(actions,editor(ws,r.context,r.title||r.context,r,show,()=>{actions.replaceChildren();ws.changed()}))
    actions.querySelector('textarea').focus()
  }
  actions.append(button(r.state==='question'?'Svar på spørsmål':r.state==='review'?'Korriger tolkning':'Rediger',edit))
  const url=sourcePath(r),level=new URLSearchParams(url.split('?')[1]).get('niva')
  fill(wrapper,row(fine((r.title||r.context)+(level&&r.context.startsWith('bygg/')?' · Nivå '+level:'')),fine(r.state==='queued'&&isTopic(r.context)?'Klar for gjennomgang':labels[r.state])),el('p',{},r.text),
    r.take&&el('blockquote',{},el('strong',{},r.state==='question'?'Spørsmål fra AI':'AI-ens forståelse'),el('p',{},r.take)),
    topics(r).filter(t=>t!==r.context).map(t=>link('ideer/'+t,crumb(t))),actions,error,shareLine(ws,r),link(targetLink(url,r.id),'Vis original'),
    r.history.length>0&&el('details',{},el('summary',{},'Tidligere versjoner'),[...r.history].reverse().map(x=>el('p',{},x.text,x.take?' · '+x.take:''))))
  return wrapper
}
function thread(ws,context,name){
  const box=el('div',{class:'idea-thread'}),list=el('div'),notice=receipt(ws)
  fill(box,editor(ws,context,name,null,notice.show),notice,list)
  box.refresh=()=>{
    notice.refresh()
    if(!list.querySelector('textarea'))fill(list,conversations(ws).filter(r=>r.context===context||assignedTopics(r).includes(context)).map(r=>card(ws,r,notice.show)))
  }
  box.refresh();return box
}
export function mountNotes(main,page){
  const box=el('details',{class:'ideas'}),summary=el('summary'),body=el('div')
  main.append(box);box.append(summary,body)
  bind(box,ws=>{
    const prior=history.state?.studioNotes
    const target=new URLSearchParams(location.hash.split('?')[1]).get('tanke')
    let selected,current,index=prior?.index??0
    box.open=prior?.open??!!target
    function remember(){
      if(box.isConnected)history.replaceState({...history.state,studioNotes:{open:box.open,index,scroll:scrollY}},'')
    }
    function draw(){
      const [path,query]=location.hash.slice(1).split('?'),q=new URLSearchParams(query)
      const id=q.get('modell')||q.get('del')||q.get('art')||path.split('/').slice(1).join('/')
      const detail=page==='pipeline'&&q.get('plan')?q.get('plan'):[q.get('alder')||q.get('age'),q.get('angrep')].filter(Boolean).join('/')
      const specific=page==='bygg'?state.data.buildings.find(x=>x.id===id)?.name:id
      const contexts=[[page,page==='bygg'?'Alle bygninger':title(page)]]
      if(id)contexts.unshift([[page,id,detail].filter(Boolean).join('/'),[specific||id,detail].filter(Boolean).map(t=>page==='familier'?title(t):t).join(' · ')])
      const count=ws.all('thought',r=>contexts.some(([key])=>key===r.context)).length
      summary.textContent='Kommentarer'+(count?' ('+count+')':'')
      const here=contexts[0][0]
      if(!selected&&target&&!prior)index=Math.max(0,contexts.findIndex(([key])=>key===ws.get(target)?.context))
      if(selected!==here||!current){
        selected=here
        if(!contexts[index])index=0
        const [key,label]=contexts[index]
        current=thread(ws,key,label)
        const options=page==='familier'?[title(id)+(detail?' · '+title(detail):''),'Alle familier']:page==='bygg'?['Denne bygningen','Alle bygninger']:['Valgt objekt','Hele kategorien']
        const scope=contexts.length>1&&el('div',{class:'idea-scope',role:'group','aria-label':'Kommenter på'},options.map((s,i)=>el('button',{type:'button','aria-pressed':i===index,onclick:()=>{
          index=i;current=null;draw();remember();body.querySelector('[aria-pressed="true"]').focus({preventScroll:true})
        }},s)))
        fill(body,scope,row(link('ideer','Alle kommentarer og planer ›'),link('ideer?vis=ko','AI-kø')),current)
      }else current.refresh()
    }
    draw()
    addEventListener('studio-age',draw)
    addEventListener('hashchange',()=>removeEventListener('studio-age',draw),{once:true})
    if(prior?.open)requestAnimationFrame(()=>{if(box.isConnected)scrollTo(0,prior.scroll)})
    else focusThought(box,target)
    // Opening a restored thread also dispatches toggle, before the saved scroll is applied.
    let lastOpen=box.open
    box.ontoggle=()=>{if(lastOpen!==box.open){lastOpen=box.open;remember()}}
    document.addEventListener('click',remember,true)
    const off=watchNotes(ws,draw);addEventListener('studio-context',draw)
    return ()=>{off();removeEventListener('studio-context',draw);document.removeEventListener('click',remember,true)}
  })
}
function gameplayCards(catalog,notes,parent){
  return el('div',{class:'gameplay-grid'},catalog.filter(t=>t.path.split('/').slice(0,-1).join('/')===parent).map(t=>{
    const counts=topicCounts(notes,t.path)
    return el('a',{class:'gameplay-card',href:'#ideer/'+t.path},glyph(t.icon),
      el('strong',{},t.name),t.text&&fine(t.text),
      el('div',{class:'gameplay-counts'},fine(counts.total===1?'1 notat':counts.total+' notater'),
        counts.queued>0&&el('span',{class:'gameplay-ready'},counts.queued+' klar'),
        counts.replies>0&&el('span',{class:'gameplay-answer'},counts.replies+' AI-svar'),
        counts.confirmed>0&&fine(counts.confirmed+' bekreftet')))
  }))
}
function addTopic(ws){
  const name=el('input',{type:'text',maxlength:80,placeholder:'Navn på funksjon','aria-label':'Navn på ny spillfunksjon'})
  const desc=el('textarea',{rows:2,maxlength:500,placeholder:'Hva handler funksjonen om? (valgfritt)','aria-label':'Beskrivelse av ny spillfunksjon'})
  const status=el('small',{role:'status'}),draftKey='gameplay-new-topic'
  const saved=drafts.get(draftKey)
  name.value=saved?.text||'';desc.value=saved?.description||''
  const remember=()=>{if(name.value||desc.value)drafts.set(draftKey,{text:name.value,description:desc.value});else drafts.delete(draftKey)}
  name.oninput=desc.oninput=remember
  const identities=()=>gameplayCatalog(ws.all('gameplaytopic'),conversations(ws))
  const save=button('Opprett emne',async()=>{
    const label=name.value.trim(),slug=topicSlug(label),context='gameplay/'+slug
    if(!label||!slug){status.textContent='Skriv et navn med minst én bokstav eller ett tall.';return}
    if(identities().some(t=>t.path===context||t.name.toLowerCase()===label.toLowerCase())){status.textContent='Det finnes allerede et emne med dette navnet.';return}
    if(ws.driver==='memory'){status.textContent='Lagring er blokkert.';return}
    save.disabled=true
    try{
      await ws.save('gameplaytopic',{id:'gameplaytopic-'+slug,context,name:label,text:desc.value.trim(),icon:'minigames',prompts:[]})
      drafts.delete(draftKey);name.value='';desc.value='';location.hash='ideer/'+context
    }catch(e){status.textContent=e.message}finally{save.disabled=false}
  })
  return el('details',{class:'gameplay-add',open:!!saved},el('summary',{},'＋ Ny spillfunksjon'),el('div',{class:'gameplay-add-fields'},name,desc,save,status))
}
export function planning(q,id){
  const topic=isTopic(id)?canonicalTopic(id):'',box=el('div',{class:'ideas'}),list=el('div'),areas=el('div'),settings=el('div'),status=el('div'),meta=el('div')
  const filter=Object.hasOwn(filters,q.get('vis'))?q.get('vis'):'alle'
  const heading=head(topic?crumb(topic):'Kommentarer og planer',topic?'':'Bare merkede kommentarer tas med når du ber AI gå gjennom køen.')
  if(topic)heading.querySelector('p')?.remove()
  bind(box,ws=>{
    const current=topic&&thread(ws,topic,crumb(topic)),notice=receipt(ws)
    function draw(){
      const all=conversations(ws),catalog=gameplayCatalog(ws.all('gameplaytopic'),all)
      if(topic){
        const selected=catalog.find(t=>t.path===topic),counts=topicCounts(all,topic)
        heading.querySelector('h1').textContent=selected?.name||crumb(topic)
        fill(status,shareLine(ws))
        fill(meta,selected?[
          el('div',{class:'gameplay-detail'},glyph(selected.icon),el('div',{},selected.text&&el('p',{},selected.text),fine(counts.total+' notater inkl. underemner · '+counts.queued+' klar · '+counts.replies+' AI-svar · '+counts.confirmed+' bekreftet'))),
          selected.prompts.length>0&&el('details',{class:'gameplay-prompts'},el('summary',{},'Forslag til hva vi kan planlegge'),el('ul',{},selected.prompts.map(p=>el('li',{},p))))
        ]:el('p',{},'Samle tanker om spillet. Merk bare notater du ønsker at AI skal tolke.'))
        fill(areas,gameplayCards(catalog,all,topic))
        current.refresh()
        return
      }
      fill(areas,row(link('bygg','Bygg ›'),link('ideer/gameplay','Gameplay ›')))
      const rows=all.filter(r=>inFilter(ws,r,filter)),info=shareInfo(ws)
      fill(status,shareLine(ws),!info.known&&fine('Kan ikke sjekke delt status akkurat nå.'))
      notice.refresh()
      if(!list.querySelector('textarea'))fill(list,rows.length?rows.map(r=>card(ws,r,notice.show)):fine(empty[filter]))
    }
    const tabs=el('div',{class:'idea-filters'},Object.entries(filters).map(([f,text])=>el('a',{href:'#'+toFilter(f),'aria-current':f===filter?'page':null},text)))
    fill(box,topic?link('ideer'+(topic.includes('/')?'/'+topic.slice(0,topic.lastIndexOf('/')):''),'‹ Tilbake'):tabs,
      status,meta,areas,topic==='gameplay'&&addTopic(ws),notice,
      topic?el('div',{class:'gameplay-notes'},el('h2',{},topic==='gameplay'?'Generelle gameplay-notater':'Notater og AI-forståelse'),fine('Notat er en løs tanke. Klar for gjennomgang ber AI tolke. Riktig forstått bekrefter tolkningen, ikke bygging.'),current):list,settings)
    if(!topic)import('./notify.mjs').then(m=>fill(settings,m.notificationPanel(ws))).catch(()=>fill(settings,'Varselinnstillinger er utilgjengelige.'))
    draw();focusThought(box,q.get('tanke'));return watchNotes(ws,draw)
  })
  return [heading,box]
}
export function dashboard(onWaiting=()=>{}){
  const box=el('div',{class:'ideas idea-focus'}),jobs=el('div'),counts=row(),status=el('div',{class:'flow-status'})
  box.append(status,counts,jobs)
  return bind(box,ws=>{
    let last='',source
    const draw=()=>{
      const c=connection(),info=shareInfo(ws)
      if(source!==c){source=c;fill(jobs)}
      const all=conversations(ws),marked=all.filter(r=>r.state==='queued')
      const shared=marked.filter(r=>shareInfo(ws,r?.response?ws.get(r.id):r).shared).length
      const pending=all.filter(r=>inFilter(ws,r,'ko')&&!shareInfo(ws,r?.response?ws.get(r.id):r).shared&&(ws.row(r.id)?.dirty||!ws.row(r.id)?.sha||shareInfo(ws,r?.response?ws.get(r.id):r).previousQueued)).length
      const answers=all.filter(replies).length
      const label=pending?pending+' venter på deling':!c?'Bare på denne enheten':info.known?'':auto.state==='busy'?'':auto.state==='failed'?'Synkronisering feilet':auto.state==='partial'?'Delvis synkronisert':''
      const key=[label,info.known,shared,answers,!!c,auto.state].join('|')
      if(last===key)return
      last=key
      fill(status,label?fine(label):null,label&&link(!c?'lagring?koble':'lagring',!c?'Koble til':'Sjekk kobling'))
      fill(counts,link('ideer','Kommentarer'),link('ideer?vis=ko','AI-kø · '+(info.known&&!pending&&shared===marked.length?shared:'–')),
        link('ideer?vis=svar','AI-svar · '+(info.known?answers:answers?answers+' lokalt':'–')))
    }
    draw()
    const off=ws.watch(draw)
    auto.watch.add(draw)
    const live=foreground(async()=>{
      const c=connection()
      if(!c){onWaiting(0);return fill(jobs)}
      try{
        const {room,history}=view(await agentRecords(c,true))
        if(c!==connection())return
        const {top,total,waiting,failed}=front(teams([...room,...history.filter(a=>a.shown==='failed')].filter(a=>a.shown!=='done')))
        onWaiting(waiting+top.filter(a=>a.shown==='waiting').length)
        fill(jobs,top.map(a=>{
          const m=/^\[(\d+)\/(\d+)\]\s*/.exec(a.step)
          const pct=m&&+m[2]>0&&+m[1]<=+m[2]?Math.round(100*m[1]/m[2]):null
          const time=new Date(a.updated).toLocaleTimeString('nb-NO',{hour:'2-digit',minute:'2-digit'})
          const old=Date.now()-Date.parse(a.updated)>1200000
          return el('a',{class:'idea-job '+a.shown,href:'#kontor?oppdrag='+encodeURIComponent(a.id)},
            el('strong',{},a.task),fine(stateName[a.shown]+' · '+(a.shown==='waiting'?since(a.updated):(old?'eldre melding · ':'')+time)+(a.helpers?' · '+a.helpers+(a.helpers===1?' hjelper til':' hjelpere til'):'')),
            a.step&&el('span',{},a.step.slice(m?.[0].length||0)),
            a.shown==='working'&&row(el('progress',{max:100,value:pct,'aria-label':pct===null?'Arbeid pågår, fremdrift ikke rapportert':'Rapportert fremdrift'}),fine(pct===null?'Jobber …':pct+' % · anslag')))
        }),total>top.length&&link('kontor',waiting?waiting+' til venter · vis alle ('+total+')':failed?failed+' til har stoppet · vis alle ('+total+')':'Vis alle ('+total+')'))
      }catch{if(connection()===c)fill(jobs,fine('Kunne ikke hente oppdrag nå.'))}
    },{interval:60000})
    live.tick();return ()=>{off();auto.watch.delete(draw);live.stop()}
  })
}
