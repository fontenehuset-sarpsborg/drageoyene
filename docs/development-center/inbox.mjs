// A notification is a pointer to existing content. It never owns a verdict.
import {el,fill,said,date} from './ui.mjs'
import {reviewLabels} from './status.mjs'
import {auto,cacheSettings,shareInfo,fileAccess} from './studio.mjs'
import {conversations} from './replies.mjs'
import {digest} from './workspace.mjs'
import {onCatalogue,readCatalogue,privatePaths,decisions,reviewStatus} from './production/registry.mjs'
import {delivered} from './pipeline/deliveries.mjs'
import {waitingProposals} from './pipeline/work-plan.mjs'
import {contentHash,verdict} from './approval.mjs'
import {connection} from './studio.mjs'
import {github} from './sync.mjs'
import {foreground} from './live.mjs'
import {fetchAgents} from './office/feed.mjs'
import {view} from './office/status.mjs'
import {spriteReview,missingSpriteB} from './pipeline/sprite-review.mjs'
import {serpentReview,serpentCard} from './pipeline/serpent-review.mjs'
import {validTurnaround} from './pipeline/turnaround.mjs'

const waitingLabel=reviewLabels.ownerwait[1]
const later=(a,b)=>String(b.changed||'').localeCompare(a.changed||'')||a.uid.localeCompare(b.uid,'en')
export const modelID=m=>m.id+'@'+m.version+'/'+m.file.sha256
export const modelLink=m=>m.variant!=='base'?'#playground/'+m.id+'@'+m.version:'#pipeline/'+m.architecture+'?age='+m.stage+'&rev='+m.file.sha256+'&v='+m.version
const age={adult:'Adult',baby:'Baby',young:'Young'}
const cap=x=>x[0].toUpperCase()+x.slice(1)
// Avoid creating a temporary Blob for each notification during navigation.
const utf8=new TextEncoder()
const marker=async uid=>'seen-'+(await digest(utf8.encode(uid))).slice(0,56)
const baseline=new Map()
function previous(key,items){
  if(!baseline.has(key)){
    try{
      const old=JSON.parse(cacheSettings().getItem(key))
      if(Array.isArray(old))baseline.set(key,new Set(old))
    }catch{}
    if(!baseline.has(key)&&(items.length||key==='di-inbox-files-v1'&&shareInfo(workspace).known)){
      const ids=items.map(x=>x.uid)
      baseline.set(key,new Set(ids))
      try{cacheSettings().setItem(key,JSON.stringify(ids))}catch{}
    }
  }
  return baseline.get(key)
}
// Home, Office and the review tab share one request per connection.
const feeds=new WeakMap()
export async function agentRecords(c,force=false){
  const feed=feeds.get(c)||{}
  feeds.set(c,feed)
  if(!force&&Date.now()-feed.at<20000)return feed.rows
  return feed.pending??=fetchAgents(github(c.repo,c.key)).then(rows=>{
    feed.rows=rows;feed.at=Date.now()
    if(connection()===c)void refresh().catch(console.warn)
    return rows
  }).finally(()=>{feed.pending=null})
}
function trialCard(ws,m,href){
  if(!href)return
  const [id,requested]=href.slice(8).split('?v=')
  const v=ws.get(requested),resolved=serpentCard(ws,id,requested),asset=resolved&&ws.get(resolved)
  if(asset?.type!=='asset'||asset.deleted||asset.arch!==m.architecture||asset.age!==m.stage||
     v?.type!=='version'||v.deleted||v.lab!=='assets'||v.letter!=='B'||v.productionKey||
     v.kind==='turnaround'||missingSpriteB(id,requested,v))return
  return v
}
export async function inventory(ws,c,{known=shareInfo(ws).known,agents=[]}={}){
  const catalog=delivered(c),d=await decisions(ws,c.current),paths=fileAccess(),items=[]
  const answers=ws.all('approval',a=>a.lab==='assets')
  const paused=new Set(answers.filter(a=>a.verdict==='deferred').map(a=>a.version))
  for(const m of [...catalog.current,...catalog.visible.filter(m=>m.kind==='reference'&&m.entry&&reviewStatus(m.entry,d)==='ownerwait')]){
    const available=!!paths&&privatePaths(m).some(p=>paths.has(p))||await ws.hasFile(m.file.sha256)
    const link=spriteReview(m)||serpentReview(m)
    const trial=trialCard(ws,m,link)
    if(trial)paused.delete(trial.id)
    const choice=trial&&await verdict(trial,answers)
    const waiting=trial?choice.status==='none':
      !!m.entry&&known&&reviewStatus(m.entry,d)==='ownerwait'
    items.push({uid:modelID(m),m,available,waiting,deferred:choice?.status==='deferred',changed:m.changed,arch:m.architecture,age:m.stage,
      label:cap(m.architecture)+' · '+age[m.stage]+' · '+m.label,detail:m.change,href:trial?link:modelLink(m)})
  }
  const files=[]
  for(const r of await waitingProposals(ws)){
    files.push({uid:'proposal/'+r.id+'/'+r.updated,record:r.id,arch:r.arch,age:r.age,proposal:true,waiting:true,
      label:r.title,detail:r.name,changed:r.updated,href:'#pipeline/'+r.arch+'?plan='+r.model+'&forslag='+r.id})
  }
  // A local import can be put on hold before it has a catalogue entry.
  for(const id of paused){
    const v=ws.get(id),asset=v?.asset&&ws.get(v.asset)
    if(v?.type!=='version'||v.productionKey||v.lab!=='assets'||asset?.type!=='asset'||asset.archived)continue
    const decision=await verdict(v,answers)
    if(decision.status==='deferred')files.push({uid:'hold/'+id,record:id,label:asset.title+' · '+v.letter,detail:'Utsatt',
      href:'#modell/'+asset.id+'?v='+id,changed:decision.by.record.added,deferred:true,waiting:false})
  }
  for(const a of agents.filter(r=>r.shown==='waiting'&&r.needsOwner)){
    files.push({uid:'agent/'+a.id+'/'+a.updated,changed:a.updated,label:a.task,detail:a.step,
      waiting:true,href:'#kontor?oppdrag='+a.id})
  }
  for(const r of ws.all('delivery',d=>d.state==='waiting'&&d.url&&!(Date.parse(d.expires)<=Date.now()))){
    files.push({uid:'delivery/'+r.id,record:r.id,label:r.title,detail:'Hent leveransen',changed:r.updated,waiting:true,href:'#pipeline'})
  }
  for(const v of ws.all('version',validTurnaround)){
    const uid=v.id+'/'+await contentHash(v),decision=await verdict(v,ws.all('approval',a=>a.lab==='assets'))
    files.push({uid,record:v.id,arch:v.arch,age:v.age,waiting:decision.status==='none',
      label:v.name+' · '+v.letter,detail:'Fire modellreferanser',href:'#pipeline?views='+v.id,changed:v.added})
  }
  for(const r of ws.all('ref',r=>r.file&&!r.archived&&r.status!=='Archived')){
    files.push({uid:r.id+'/'+r.file.hash,record:r.id,label:r.title||r.file.name,detail:'Fil · '+r.file.ext,href:'#ref/'+r.id,changed:r.added,file:true})
  }
  for(const r of conversations(ws).filter(r=>r.take&&['question','review'].includes(r.state))){
    files.push({uid:r.id+'/'+(r.response?.id||r.updated),record:r.id,label:r.state==='question'?'Spørsmål fra agent':'Svar fra agent',detail:r.take,waiting:true,
      href:'#ideer?vis=svar&tanke='+r.id,changed:r.response?.updated||r.updated,reply:true})
  }
  const seenModels=previous('di-inbox-models-v1',items),privateSet=previous('di-inbox-files-v1',files)
  const list=await Promise.all([...items,...files].map(async x=>{
    const id=await marker(x.uid),mark=ws.get(id)
    return {...x,id,unread:mark?mark.state==='unread':!(x.m?seenModels:privateSet)?.has(x.uid)}
  }))
  return list.sort(later)
}
let latest=[],workspace,catalog,serial=0,prior=''
const listeners=new Set()
export const entries=()=>latest
export function observe(fn){
  listeners.add(fn)
  addEventListener('hashchange',()=>listeners.delete(fn),{once:true})
}
export function filtered(q,rows=latest){
  return rows.filter(x=>(!q.get('arch')||q.get('arch')===x.arch)&&(!q.get('age')||q.get('age')===x.age)&&
    (!q.has('venter')||x.waiting)&&(!q.has('filer')||x.file)&&(!q.has('nye')||x.unread)&&(!q.has('svar')||x.reply))
}
export const chip=(text,query,rows=latest)=>{
  const n=filtered(new URLSearchParams(query),rows).length
  return n?el('a',{href:'#nytt?'+query,class:new URLSearchParams(query).has('venter')?'inbox-chip ownerwait':'inbox-chip'},text+' '+n):null
}
async function refresh(){
  if(!workspace||!catalog)return
  const c=connection(),agents=view(c?feeds.get(c)?.rows||[]:[]).room
  const current=++serial,items=await inventory(workspace,catalog,{agents})
  if(current!==serial)return
  const next=JSON.stringify([items,shareInfo(workspace).known])
  if(next===prior)return
  prior=next;latest=items
  for(const fn of listeners)fn()
  // Only an unanswered request merits a navigation badge.
  const wrap=document.querySelector('nav a[href="#vurdering"]')?.closest('.tab-holder')
  if(!wrap)return
  const n=filtered(new URLSearchParams('venter')).length
  let counter=wrap.querySelector('.tab-count')
  if(!n){counter?.remove();return}
  if(!counter){
    counter=el('button',{class:'tab-count',type:'button',onclick:e=>{
      e.preventDefault();e.stopPropagation();location.hash='nytt?venter'
    }})
    wrap.append(counter)
  }
  counter.setAttribute('aria-label',n+' venter på deg')
  const text=n>99?'99+':String(n)
  // Replacing the text node during a press can cancel the click.
  if(!counter.firstChild)counter.append(document.createTextNode(text))
  else if(counter.firstChild.data!==text)counter.firstChild.data=text
}
export async function watchInbox(ws){
  workspace=ws
  const check=()=>{const c=connection();if(c)return agentRecords(c).catch(()=>{})}
  const live=foreground(async()=>{await check();await refresh()},{interval:60000})
  void live.tick()
  let source=connection()
  auto.watch.add(()=>{if(connection()!==source){source=connection();void check();void refresh().catch(console.warn)}})
  const change=()=>refresh().catch(()=>{})
  addEventListener('offline',change)
  addEventListener('online',change)
  const update=()=>refresh().catch(e=>console.warn(e))
  ws.watch(update)
  onCatalogue(c=>{catalog=c;update()})
  let signature=''
  auto.watch.add(()=>{const key=[!!fileAccess(),shareInfo(ws).known,auto.at].join('/')
    if(signature!==key){signature=key;update()}})
  catalog=await readCatalogue({localFirst:true,fallback:true}).catch(()=>({current:[],all:[]}))
  update()
}
async function mark(x,unread){
  if(x&&workspace&&x.unread!==unread){
    try{await workspace.save('seen',{id:x.id,state:unread?'unread':'read'});await refresh()}
    catch{said('Leststatus kunne ikke lagres.')}
  }
}
export function viewed(uid,node){
  const path=location.hash
  const done=()=>{
    if(path!==location.hash||!node.isConnected||!node.getClientRects().length)return
    if(document.hidden){document.addEventListener('visibilitychange',done,{once:true});return}
    const x=latest.find(x=>x.uid===uid)
    if(x){listeners.delete(done);void mark(x,false)}
  }
  requestAnimationFrame(()=>{if(!latest.some(x=>x.uid===uid))observe(done);done()})
}
export function inbox(q){
  const page=el('div',{class:'inbox'})
  const draw=()=>{
    const rows=filtered(q)
    fill(page,el('h1',{},q.has('venter')?waitingLabel:q.has('nye')?'Nytt':q.has('filer')?'Andre filer':'Leveranser og svar'),
      el('div',{class:'actions'},el('a',{href:'#nytt',class:'button'},'Alle'),chip('Nytt','nye'),chip(waitingLabel,'venter')),
      !rows.length&&el('p',{},'Ingen treff i denne listen.'),
      rows.map(x=>el('section',{'data-event':x.id},el('a',{href:x.href},el('strong',{},x.label),el('span',{},x.detail),
        el('small',{},[date(x.changed),x.unread?'Nytt':''].filter(Boolean).join(' · '),x.waiting&&el('strong',{class:'ownerwait'},' '+waitingLabel))),
        !x.unread&&el('button',{type:'button',onclick:()=>mark(x,true)},'Marker som ulest'))))
  }
  draw();observe(draw);return [page]
}
