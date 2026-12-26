import {el,fill,head,state} from './ui.mjs'
import {auto,shareInfo,studio,connection} from './studio.mjs'
import {github} from './sync.mjs'
import {foreground} from './live.mjs'
import {fetchAgents} from './office/page.mjs'
import {view,stateName} from './office/status.mjs'

const labels={note:'Notat',queued:'Merket for AI',review:'Venter på deg',question:'AI spør',confirmed:'Forståelse bekreftet'}
const names={bygg:'Bygninger',drager:'Drager',lab:'Spillfunksjoner',oversikt:'Oversikt',deler:'Deler',gameplay:'Gameplay',mechanics:'Mechanics',resources:'Resources'}
const title=s=>Object.hasOwn(names,s)?names[s]:s.replaceAll('-',' ').replace(/^./,x=>x.toUpperCase())
const link=(href,text)=>el('a',{href:'#'+href},text)
const button=(text,onclick)=>el('button',{type:'button',onclick},text)
const fine=t=>el('small',{},t)
const row=(...children)=>el('div',{class:'idea-row'},...children)
const replies=r=>['question','review'].includes(r.state)
const isTopic=s=>typeof s==='string'&&/^gameplay(?:\/[a-z0-9-]{1,60}){0,6}$/.test(s)
const topics=r=>[r.context,...(Array.isArray(r.topics)?r.topics:[])].filter(isTopic)
const crumb=s=>s.split('/').map(title).join(' / ')
const drafts=new Map()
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
const inFilter=(ws,r,f)=>f==='alle'||destination(r)===f||(f==='ko'&&shareInfo(ws,r).previousQueued)
const toFilter=f=>'ideer'+(f==='alle'?'':'?vis='+f)
const targetLink=(path,id)=>path+(path.includes('?')?'&':'?')+'tanke='+encodeURIComponent(id)
function sourcePath(r){
  if(isTopic(r.context))return 'ideer/'+r.context
  const [page,id,detail]=r.context.split('/')
  if(typeof r.origin==='string'&&r.origin.split(/[/?]/)[0]===page&&!/[#\s]/.test(r.origin))return r.origin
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
  for(const [k,v] of new URLSearchParams(query))if(['modell','niva','del','art','angrep','alder','mot'].includes(k))saved.set(k,v)
  return isTopic(context)?'ideer/'+context:(path||'oversikt')+(saved.size?'?'+saved:'')
}
function watchNotes(ws,draw){
  const off=ws.watch(draw)
  auto.watch.add(draw)
  addEventListener('online',draw);addEventListener('offline',draw)
  return ()=>{off();auto.watch.delete(draw);removeEventListener('online',draw);removeEventListener('offline',draw)}
}
function shareLine(ws,r){
  const info=shareInfo(ws,r)
  return row(fine(info.label),!info.known&&link('lagring?koble','Koble til'))
}
function focusThought(box,id){
  if(!id)return
  requestAnimationFrame(()=>{
    if(!box.isConnected)return
    const match=[...box.querySelectorAll('article[data-thought]')].find(x=>x.dataset.thought===id)
    if(match){match.focus({preventScroll:true});match.scrollIntoView({block:'center'})}
  })
}
// The receipt survives when a response removes the card from the active filter.
function receipt(ws){
  const box=el('div',{class:'idea-receipt',role:'status'})
  let last
  box.refresh=()=>{
    const r=last&&ws.get(last)
    if(!r)return
    const f=destination(r)
    fill(box,el('strong',{},'Lagret i '+filters[f]),shareLine(ws,r),link(targetLink(toFilter(f),r.id),'Vis kommentar ›'))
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
  const check=el('input',{type:'checkbox','aria-label':'Be AI tolke · '+name})
  check.checked=saved?.queued??false
  const status=el('small',{role:'alert'})
  const remember=()=>{input.value?drafts.set(key,{text:input.value,queued:check.checked}):drafts.delete(key)}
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
    reply?row(button(action+' og be om ny tolkning',save(true)),button('Lagre som notat',save(false))):row(el('label',{},check,'Be AI tolke'),commit),
    old&&button('Avbryt',()=>{drafts.delete(key);close()}),status)
  return box
}
function card(ws,r,show){
  const wrapper=el('article',{'data-thought':r.id,tabindex:-1}),actions=row(),error=el('small',{role:'alert'})
  const change=state=>async()=>{try{show(await ws.save('thought',{...r,state}))}catch(e){error.textContent=e.message}}
  if(r.state==='note')actions.append(button('Be AI tolke',change('queued')))
  if(r.state==='queued')actions.append(button('Ta ut av køen',change('note')))
  if(r.state==='review')actions.append(button('Riktig forstått',change('confirmed')))
  const edit=()=>{
    fill(actions,editor(ws,r.context,r.title||r.context,r,show,()=>{actions.replaceChildren();ws.changed()}))
    actions.querySelector('textarea').focus()
  }
  actions.append(button(r.state==='question'?'Svar på spørsmål':r.state==='review'?'Korriger tolkning':'Rediger',edit))
  const url=sourcePath(r),level=new URLSearchParams(url.split('?')[1]).get('niva')
  fill(wrapper,row(fine((r.title||r.context)+(level&&r.context.startsWith('bygg/')?' · Nivå '+level:'')),fine(labels[r.state])),el('p',{},r.text),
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
    if(!list.querySelector('textarea'))fill(list,ws.all('thought',r=>r.context===context||topics(r).includes(context)).map(r=>card(ws,r,notice.show)))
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
      const detail=[q.get('alder'),q.get('angrep')].filter(Boolean).join('/')
      const specific=page==='bygg'?state.data.buildings.find(x=>x.id===id)?.name:id
      const contexts=[[page,page==='bygg'?'Alle bygninger':title(page)]]
      if(id)contexts.unshift([[page,id,detail].filter(Boolean).join('/'),[specific||id,detail].filter(Boolean).join(' · ')])
      const count=ws.all('thought',r=>contexts.some(([key])=>key===r.context)).length
      summary.textContent='Kommentarer'+(count?' ('+count+')':'')
      const here=contexts[0][0]
      if(!selected&&target&&!prior)index=Math.max(0,contexts.findIndex(([key])=>key===ws.get(target)?.context))
      if(selected!==here||!current){
        selected=here
        if(!contexts[index])index=0
        const [key,label]=contexts[index]
        current=thread(ws,key,label)
        const options=page==='bygg'?['Denne bygningen','Alle bygninger']:['Valgt objekt','Hele kategorien']
        const scope=contexts.length>1&&el('div',{class:'idea-scope',role:'group','aria-label':'Kommenter på'},options.map((s,i)=>el('button',{type:'button','aria-pressed':i===index,onclick:()=>{
          index=i;current=null;draw();remember();body.querySelector('[aria-pressed="true"]').focus({preventScroll:true})
        }},s)))
        fill(body,scope,row(link('ideer','Alle kommentarer og planer ›'),link('ideer?vis=ko','AI-kø')),current)
      }else current.refresh()
    }
    draw()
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
export function planning(q,id){
  const topic=isTopic(id)?id:'',box=el('div',{class:'ideas'}),list=el('div'),areas=el('div'),settings=el('div'),status=el('div')
  const filter=Object.hasOwn(filters,q.get('vis'))?q.get('vis'):'alle'
  bind(box,ws=>{
    const current=topic&&thread(ws,topic,crumb(topic)),notice=receipt(ws)
    function draw(){
      const all=ws.all('thought'),paths=new Set(['gameplay'])
      for(const r of all)for(const t of topics(r)){
        const parts=t.split('/')
        for(let i=1;i<=parts.length;i++)paths.add(parts.slice(0,i).join('/'))
      }
      fill(areas,row(!topic&&link('bygg','Bygg ›'),[...paths].filter(t=>t.split('/').slice(0,-1).join('/')===topic).map(t=>link('ideer/'+t,title(t.split('/').at(-1))+' ›'))))
      if(current)return current.refresh()
      const rows=all.filter(r=>inFilter(ws,r,filter)),info=shareInfo(ws)
      fill(status,shareLine(ws),!info.known&&fine('Kan ikke sjekke delt status akkurat nå.'))
      notice.refresh()
      if(!list.querySelector('textarea'))fill(list,rows.length?rows.map(r=>card(ws,r,notice.show)):fine(empty[filter]))
    }
    const tabs=el('div',{class:'idea-filters'},Object.entries(filters).map(([f,text])=>el('a',{href:'#'+toFilter(f),'aria-current':f===filter?'page':null},text)))
    fill(box,topic?link('ideer'+(topic.includes('/')?'/'+topic.slice(0,topic.lastIndexOf('/')):''),'‹ Tilbake'):tabs,
      status,areas,notice,topic?current:list,settings)
    if(!topic)import('./notify.mjs').then(m=>fill(settings,m.notificationPanel(ws))).catch(()=>fill(settings,'Varselinnstillinger er utilgjengelige.'))
    draw();focusThought(box,q.get('tanke'));return watchNotes(ws,draw)
  })
  return [head(topic?crumb(topic):'Kommentarer og planer',topic?'Kun planlegging':'Bare merkede kommentarer tas med når du ber AI gå gjennom køen.'),box]
}
export function dashboard(){
  const box=el('div',{class:'ideas idea-focus'}),jobs=el('div'),counts=row(),status=el('div',{class:'flow-status'})
  box.append(status,counts,jobs)
  return bind(box,ws=>{
    let last='',source
    const draw=()=>{
      const c=connection(),info=shareInfo(ws)
      if(source!==c){source=c;fill(jobs)}
      const all=ws.all('thought'),marked=all.filter(r=>r.state==='queued')
      const shared=marked.filter(r=>shareInfo(ws,r).shared).length
      const pending=all.filter(r=>inFilter(ws,r,'ko')&&!shareInfo(ws,r).shared&&(ws.row(r.id)?.dirty||!ws.row(r.id)?.sha||shareInfo(ws,r).previousQueued)).length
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
    const priority={failed:0,waiting:1,working:2,silent:3}
    const live=foreground(async()=>{
      const c=connection()
      if(!c)return fill(jobs)
      try{
        const {room,history}=view(await fetchAgents(github(c.repo,c.key)))
        if(c!==connection())return
        const tasks=[...room,...history.filter(a=>a.shown==='failed'||a.shown==='waiting')]
          .filter(a=>a.shown!=='done').sort((a,b)=>priority[a.shown]-priority[b.shown])
        const top=tasks.slice(0,3)
        // Keep at least one active job visible even when multiple jobs need attention.
        if(!top.some(a=>a.shown==='working')){const active=tasks.find(a=>a.shown==='working');if(active)top[top.length-1]=active}
        fill(jobs,top.map(a=>{
          const m=/^\[(\d+)\/(\d+)\]\s*/.exec(a.step)
          const pct=m&&+m[2]>0&&+m[1]<=+m[2]?Math.round(100*m[1]/m[2]):null
          const time=new Date(a.updated).toLocaleTimeString('nb-NO',{hour:'2-digit',minute:'2-digit'})
          const old=Date.now()-Date.parse(a.updated)>1200000
          return el('a',{class:'idea-job '+a.shown,href:'#kontor?oppdrag='+encodeURIComponent(a.id)},
            el('strong',{},a.task),fine(stateName[a.shown]+' · '+(old?'eldre melding · ':'')+time),
            a.step&&el('span',{},a.step.slice(m?.[0].length||0)),
            a.shown==='working'&&row(el('progress',{max:100,value:pct,'aria-label':pct===null?'Arbeid pågår, fremdrift ikke rapportert':'Rapportert fremdrift'}),fine(pct===null?'Jobber …':pct+' % · anslag')))
        }),tasks.length>top.length&&link('kontor','Vis alle ('+tasks.length+')'))
      }catch{if(connection()===c)fill(jobs,fine('Kunne ikke hente oppdrag nå.'))}
    },{interval:60000})
    live.tick();return ()=>{off();auto.watch.delete(draw);live.stop()}
  })
}
