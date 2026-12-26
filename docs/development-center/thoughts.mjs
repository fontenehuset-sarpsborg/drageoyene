import {el,fill,head,state} from './ui.mjs'
import {studio,connection} from './studio.mjs'
import {github} from './sync.mjs'
import {foreground} from './live.mjs'
import {fetchAgents} from './office/page.mjs'
import {view,stateName} from './office/status.mjs'

const labels={note:'Notat',queued:'I kø for tolkning',review:'Venter på deg',question:'AI spør',confirmed:'Forståelse bekreftet'}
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
function editor(ws,context,name,old,close){
  const key=old?.id||context, saved=drafts.get(key)
  const input=el('textarea',{rows:3,maxlength:4000,'aria-label':'Din tanke',placeholder:'Skriv en tanke …'})
  input.value=saved?.text??old?.text??''
  const check=el('input',{type:'checkbox'})
  check.checked=saved?.queued??false
  const status=el('small',{role:'status'})
  const remember=()=>{input.value?drafts.set(key,{text:input.value,queued:check.checked}):drafts.delete(key);input.classList.toggle('idea-draft',!!input.value)}
  input.oninput=check.onchange=remember
  if(saved)remember()
  const save=button(old?'Lagre endring':'Lagre',async()=>{
    if(ws.driver==='memory'){status.textContent='Lagring er blokkert. Kopier teksten før du lukker.';return}
    if(!input.value.trim()){input.focus();return}
    save.disabled=true
    try{
      const record={...old,text:input.value.trim(),context,title:name,state:check.checked?'queued':'note',take:'',by:''}
      if(old&&old.state!=='note')record.history=[...old.history,{text:old.text,take:old.take,state:old.state,updated:old.updated,by:old.by}]
      await ws.save('thought',record)
      drafts.delete(key);input.value='';check.checked=false;input.classList.remove('idea-draft')
      status.textContent='Lagret på enheten';close?.()
    }catch(e){status.textContent=e.message}finally{save.disabled=false}
  })
  return el('div',{class:'idea-edit'},input,row(el('label',{},check,'Be AI tolke'),save,old&&button('Avbryt',()=>{drafts.delete(key);close()})),status)
}
function card(ws,r){
  const wrapper=el('article',{}),actions=row(),error=el('small',{role:'alert'})
  const change=state=>async()=>{try{await ws.save('thought',{...r,state})}catch(e){error.textContent=e.message}}
  if(r.state==='note')actions.append(button('Be AI tolke',change('queued')))
  if(r.state==='queued')actions.append(button('Ta ut av køen',change('note')))
  if(r.state==='review')actions.append(button('Riktig forstått',change('confirmed')))
  actions.append(button(replies(r)?'Korriger':'Rediger',()=>{
    const edit=editor(ws,r.context,r.title,r,()=>{actions.replaceChildren();ws.changed()})
    fill(actions,edit);edit.querySelector('textarea').focus()
  }))
  function draw(){
    fill(wrapper,row(fine(r.title||r.context),fine(labels[r.state])),el('p',{},r.text),
      r.take&&el('blockquote',{},el('strong',{},r.state==='question'?'Spørsmål fra AI':'AI-ens forståelse'),el('p',{},r.take)),
      topics(r).filter(t=>t!==r.context).map(t=>link('ideer/'+t,crumb(t))),
      actions,error,ws.row(r.id)?.dirty&&fine('Lagret lokalt · venter på synkronisering'),
      r.history.length>0&&el('details',{},el('summary',{},'Tidligere versjoner'),[...r.history].reverse().map(x=>el('p',{},x.text,x.take?' · '+x.take:''))))
  }
  draw();return wrapper
}
function thread(ws,context,name){
  const box=el('div',{class:'idea-thread'}),list=el('div')
  fill(box,editor(ws,context,name),list)
  box.refresh=()=>{if(!list.querySelector('textarea'))fill(list,ws.all('thought',r=>r.context===context||topics(r).includes(context)).map(r=>card(ws,r)))}
  box.refresh();return box
}
export function mountNotes(main,page){
  const box=el('details',{class:'ideas'}),summary=el('summary'),body=el('div')
  main.append(box);box.append(summary,body)
  bind(box,ws=>{
    let selected,threads=[]
    function draw(){
      const [path,query]=location.hash.slice(1).split('?'),q=new URLSearchParams(query)
      const id=q.get('modell')||q.get('del')||q.get('art')||path.split('/').slice(1).join('/')
      const detail=[q.get('alder'),q.get('angrep')].filter(Boolean).join('/')
      const specific=page==='bygg'?state.data.buildings.find(x=>x.id===id)?.name:id
      const contexts=[[page,title(page)]]
      if(id)contexts.unshift([[page,id,detail].filter(Boolean).join('/'),[specific||id,detail].filter(Boolean).join(' · ')])
      const count=ws.all('thought',r=>contexts.some(([key])=>key===r.context)).length
      summary.textContent='Kommentarer'+(count?' ('+count+')':'')
      if(selected!==path+'?'+query){
        selected=path+'?'+query
        threads=contexts.map(([key,label])=>thread(ws,key,label))
        fill(body,contexts.map(([,label],i)=>[el('h3',{},label),threads[i]]),link('ideer','Alle kommentarer og planer ›'))
      }else threads.forEach(t=>t.refresh())
    }
    draw();const off=ws.watch(draw);addEventListener('studio-context',draw)
    return ()=>{off();removeEventListener('studio-context',draw)}
  })
}
export function planning(q,id){
  const topic=isTopic(id)?id:'',box=el('div',{class:'ideas'}),list=el('div'),areas=el('div'),settings=el('div')
  const filter=q.get('vis')
  bind(box,ws=>{
    const current=topic&&thread(ws,topic,crumb(topic))
    function draw(){
      const all=ws.all('thought'),paths=new Set(['gameplay'])
      for(const r of all)for(const t of topics(r)){
        const parts=t.split('/')
        for(let i=1;i<=parts.length;i++)paths.add(parts.slice(0,i).join('/'))
      }
      fill(areas,row([...paths].filter(t=>t.split('/').slice(0,-1).join('/')===topic).map(t=>link('ideer/'+t,title(t.split('/').at(-1))+' ›'))))
      if(current)return current.refresh()
      const rows=all.filter(r=>filter==='svar'?replies(r):filter==='ko'?r.state==='queued':true)
      if(!list.querySelector('textarea'))fill(list,rows.length?rows.map(r=>card(ws,r)):fine('Ingen kommentarer her ennå.'))
    }
    fill(box,topic?link('ideer'+(topic.includes('/')?'/'+topic.slice(0,topic.lastIndexOf('/')):''),'‹ Tilbake'):row(link('ideer','Alle'),link('ideer?vis=ko','AI-kø'),link('ideer?vis=svar','Til vurdering')),
      areas,topic?current:list,settings)
    if(!topic)import('./notify.mjs').then(m=>fill(settings,m.notificationPanel(ws))).catch(()=>fill(settings,'Varselinnstillinger er utilgjengelige.'))
    draw();return ws.watch(draw)
  })
  return [head(topic?crumb(topic):'Kommentarer og planer',topic?'Kun planlegging':'Bare merkede kommentarer tas med når du ber AI gå gjennom køen.'),box]
}
export function dashboard(){
  const box=el('div',{class:'ideas idea-focus'}),jobs=el('div'),counts=row()
  box.append(jobs,counts)
  return bind(box,ws=>{
    const draw=()=>fill(counts,link('ideer','Kommentarer'),link('ideer?vis=ko','AI-kø · '+ws.all('thought',r=>r.state==='queued').length),link('ideer?vis=svar','Til deg · '+ws.all('thought',replies).length))
    draw();const off=ws.watch(draw)
    const live=foreground(async()=>{
      const c=connection()
      if(!c)return fill(jobs)
      try{
        const {room}=view(await fetchAgents(github(c.repo,c.key)))
        if(c!==connection())return fill(jobs)
        fill(jobs,room.filter(a=>a.shown!=='done').slice(0,3).map(a=>{
          const m=/^\[(\d+)\/(\d+)\]\s*/.exec(a.step)
          const pct=m&&+m[2]>0&&+m[1]<=+m[2]?Math.round(100*m[1]/m[2]):null
          return el('div',{class:'idea-job'},link('kontor',a.task),fine(stateName[a.shown]+' · '+new Date(a.updated).toLocaleTimeString('nb-NO',{hour:'2-digit',minute:'2-digit'})),el('p',{},a.step.slice(m?.[0].length||0)),
            pct!==null&&row(el('progress',{max:100,value:pct,'aria-label':'Rapportert fremdrift'}),fine(pct+' % · anslag')))
        }))
      }catch{fill(jobs,fine('Kunne ikke hente oppdrag nå.'))}
    },{interval:60000})
    live.tick();return ()=>{off();live.stop()}
  })
}
