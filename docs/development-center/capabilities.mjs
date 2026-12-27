// Dot writes only the public feed. Owner decisions are separate private workspace records.
import {el,fill,tag,block,date,said} from './ui.mjs'
import {studio,isShared,syncBar} from './studio.mjs'

export const feedURL='https://api.github.com/repos/fontenehuset-sarpsborg/drageoyene/contents/production/knowledge/capabilities.json?ref=capabilities-feed'
const fallback='../../production/knowledge/capabilities.json'
const slug=/^[a-z0-9][a-z0-9-]{2,39}$/
const str=(s,max)=>typeof s==='string'&&s.trim().length>0&&s.length<=max&&!/[\u0000-\u001f\u007f]/.test(s)
const day=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s
function url(s){
  if(!str(s,500))return false
  try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password&&!u.port}catch{return false}
}
const unique=(a,key)=>new Set(a.map(x=>x[key])).size===a.length
export function readFeed(x){
  if(!x||x.schema!==1||!Array.isArray(x.findings)||x.findings.length>120||!Array.isArray(x.tools)||x.tools.length>100||!Array.isArray(x.usage)||x.usage.length>300)throw Error('Ukjent format for kildefeed')
  if(x.lastChecked!==null&&(!str(x.lastChecked,30)||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{1,3})?Z$/.test(x.lastChecked)||!Number.isFinite(Date.parse(x.lastChecked))||Date.parse(x.lastChecked)>Date.now()+300000))throw Error('Ugyldig sjekktid')
  const findings=x.findings.map(f=>{
    if(!f||typeof f.id!=='string'||!slug.test(f.id)||!day(f.date)||!['previous','new'].includes(f.origin)||!['high','medium'].includes(f.priority)||!str(f.area,100)||!str(f.title,150)||!url(f.source)||!str(f.why,600)||!str(f.proposal,600))throw Error('Ugyldig funn')
    const {id,date,origin,priority,area,title,source,why,proposal}=f
    return {id,date,origin,priority,area,title,source,why,proposal}
  })
  const tools=x.tools.map(t=>{
    if(!t||!str(t.name,100)||!url(t.url)||!str(t.kind,40)||!str(t.status,50)||!str(t.reason,500))throw Error('Ugyldig eksternt verktøy')
    const {name,url:address,kind,status,reason}=t
    return {name,url:address,kind,status,reason}
  })
  const usage=x.usage.map(u=>{
    if(!u||!url(u.url)||!day(u.lastUsed)||!str(u.evidence,500))throw Error('Ugyldig brukslogg')
    const {url:address,lastUsed,evidence}=u
    return {url:address,lastUsed,evidence}
  })
  if(!unique(findings,'id')||!unique(tools,'url')||!unique(usage,'url'))throw Error('Duplikat i kildefeed')
  return {schema:1,lastChecked:x.lastChecked,findings,tools,usage}
}
export async function findingIdentity(f){
  // Every displayed field belongs to the decision, including source and exact proposal.
  const body=JSON.stringify([f.id,f.date,f.origin,f.priority,f.area,f.title,f.source,f.why,f.proposal])
  const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(body)))].map(b=>b.toString(16).padStart(2,'0')).join('')
  return {id:'capability-'+hash.slice(0,48),version:hash}
}
export function decisionRecord(f,key,choice){
  if(!['trial-approved','deferred','pending'].includes(choice))throw Error('Ugyldig valg')
  return {...key,scope:'external-capability',context:'external-capabilities/'+f.id,title:f.title,source:f.source,text:f.proposal,by:'Eieren',state:choice}
}
export function joinSources(sources,feed){
  const status={adopt:['actual','Brukes'],learn:['review','Lånte en idé'],watch:['planned','Overvåkes'],reject:['blocked','Valgt bort']}
  const seen=new Set(),usage=new Map(feed.usage.map(u=>[u.url,u])),tools=new Map(feed.tools.map(t=>[t.url,t]))
  return [...sources.map(s=>({...s,mark:tools.get(s.url)?.status==='Brukes'?['actual',s.verdict==='watch'?'Brukes · overvåker versjon':'Brukes']:status[s.verdict]})),...feed.tools.map(t=>({...t,mark:[t.status==='Brukes'?'actual':'planned',t.status]}))]
    .filter(s=>s.mark&&url(s.url)&&!seen.has(s.url)&&seen.add(s.url)).map(s=>({...s,usage:usage.get(s.url)}))
}
const empty={schema:1,lastChecked:null,findings:[],tools:[],usage:[]}
const cacheKey='dragon-isles-capabilities-feed-v1'
let recentFeed
function rememberFeed(feed){
  recentFeed=feed
  try{sessionStorage.setItem(cacheKey,JSON.stringify(feed))}catch{}
}
function cachedFeed(){
  if(recentFeed)return recentFeed
  try{const raw=sessionStorage.getItem(cacheKey);if(raw)return readFeed(JSON.parse(raw))}catch{}
  return null
}
async function loadLive(){
  const res=await fetch(feedURL,{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(10000)})
  if(!res.ok)throw Error('Feed utilgjengelig')
  const json=await res.json()
  if(json.encoding!=='base64'||typeof json.content!=='string'||json.content.length>500000)throw Error('Ugyldig GitHub-feed')
  return readFeed(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(json.content.replace(/\s/g,'')),c=>c.charCodeAt(0)))))
}
async function loadFallback(){
  try{const r=await fetch(fallback,{cache:'no-store'});if(r.ok)return readFeed(await r.json())}catch{}
  return empty
}
function sourceLine(address){
  const label=el('p',{class:'fine',style:'overflow-wrap:anywhere'},address)
  return el('div',{},label,el('button',{type:'button',onclick:async()=>{try{await navigator.clipboard.writeText(address);said('Kildelenken er kopiert.')}catch{said('Merk og kopier kildelenken over.')}}},'Kopier kildelenke'))
}
const nice=d=>d?date(d):'Ikke registrert'
const stamp=d=>d?new Date(d).toLocaleString('nb-NO',{dateStyle:'medium',timeStyle:'short'}):'Ikke utført ennå'
const stateName={ 'trial-approved':'Godkjent for utprøving',deferred:'Utsatt',pending:'Til vurdering' }

export function capabilityPanel(sources){
  const box=el('div'),summary=el('p',{class:'fine',role:'status'},'Henter siste funn …'),list=el('div'),library=el('div'),message=el('p',{class:'fine',role:'status'}),refresh=el('button',{type:'button',onclick:()=>reload()},'Hent nye funn')
  let ws,feed=empty,keys=new Map(),busy=false,feedState='seed',loaded=false,filter='all',showReviewed=false
  const controls=el('div',{class:'actions'},refresh)
  const shared=el('div')
  box.append(summary,controls,message,list,library,shared)
  function record(f){const id=keys.get(f.id)?.id,r=id&&ws?.get(id);return r?.type==='decision'&&r.scope==='external-capability'&&r.context==='external-capabilities/'+f.id&&r.source===f.source&&r.text===f.proposal&&r.title===f.title&&r.version===keys.get(f.id).version&&r.by==='Eieren'&&Object.hasOwn(stateName,r.state)?r:null}
  async function select(f,choice){
    if(!ws||!keys.has(f.id))return
    const key=keys.get(f.id)
    try{
      await ws.save('decision',decisionRecord(f,key,choice))
      message.textContent=choice==='trial-approved'?'Valget er lagret. Det tillater en avgrenset utprøving, ikke installasjon eller kjøp.':'Valget er lagret.'
      draw()
    }catch(e){message.textContent='Valget kunne ikke lagres. '+e.message}
  }
  function item(f){
    const r=record(f),choice=r?.state||'pending'
    const actions=el('div',{class:'actions'},
      choice==='pending'?[
        el('button',{type:'button',class:'gold',disabled:!ws,onclick:()=>select(f,'trial-approved')},'Godkjenn utprøving'),
        el('button',{type:'button',disabled:!ws,onclick:()=>select(f,'deferred')},'Utsett')]:
        el('button',{type:'button',disabled:!ws,onclick:()=>select(f,'pending')},'Angre valget'))
    return el('article',{class:'capability-finding'},
      el('p',{class:'fine'},f.area+' · '+nice(f.date)+' · '+(f.origin==='previous'?'Tidligere kildegjennomgang':'Nytt funn')),
      el('h3',{},f.title),el('p',{},tag(choice==='trial-approved'?'actual':choice==='deferred'?'planned':'review',stateName[choice])),
      el('p',{},f.why),el('p',{},el('strong',{},'Forslag: '),f.proposal),
      sourceLine(f.source),r&&el('p',{class:'fine'},isShared(ws,r.id)?'Delt i privat arbeidsområde':'Lagret på enheten · venter på deling'),
      actions)
  }
  function draw(){
    if(!loaded)return
    const fresh=[...feed.findings].sort((a,b)=>Number(b.origin==='new')-Number(a.origin==='new')||Number(b.priority==='high')-Number(a.priority==='high')||b.date.localeCompare(a.date))
    const pending=fresh.filter(f=>!record(f)||record(f).state==='pending')
    const reviewed=fresh.filter(f=>record(f)&&record(f).state!=='pending')
    fill(list,block('Nye anbefalinger',
      el('p',{class:'fine'},pending.length+' til vurdering · '+reviewed.length+' behandlet'),
      pending.length?el('div',{class:'cards'},pending.map(item)):el('p',{class:'fine'},'Ingen ubehandlede anbefalinger.'),
      reviewed.length&&el('button',{type:'button',onclick:()=>{showReviewed=!showReviewed;draw()}},showReviewed?'Skjul behandlede':'Vis behandlede'),
      showReviewed&&el('div',{class:'cards'},reviewed.map(item))))
    const all=joinSources(sources,feed),kindOptions=[['all','Alle'],['active','I bruk'],['watch','Overvåkes / vurdert'],['rejected','Valgt bort']]
    const visible=all.filter(s=>filter==='all'||(filter==='active'?s.mark[0]==='actual':filter==='rejected'?s.mark[0]==='blocked':!['actual','blocked'].includes(s.mark[0])))
    fill(library,block('Eksterne kilder og verktøy',
      el('label',{class:'fine'},'Vis ',el('select',{'aria-label':'Filtrer eksterne kilder',onchange:e=>{filter=e.target.value;draw()}},kindOptions.map(([value,text])=>el('option',{value,selected:filter===value},text)))),
      el('p',{class:'count'},visible.length+' av '+all.length+' registrerte kilder og verktøy'),
      el('div',{class:'cards'},visible.map(s=>el('article',{},
        el('h3',{},s.name),el('p',{},tag(...s.mark)),el('p',{},s.reason),s.took&&el('p',{class:'fine'},'Vi tok med: '+s.took),
        el('p',{class:'fine'},'Sist undersøkt: '+nice(s.read)),
        el('p',{},el('strong',{},'Sist brukt: '),nice(s.usage?.lastUsed)),
        s.usage&&el('p',{class:'fine'},s.usage.evidence),s.reviewAfter&&el('p',{class:'fine'},'Ny vurdering: '+nice(s.reviewAfter)),
        s.licence&&el('p',{class:'fine'},'Lisens: '+s.licence),s.commit&&el('p',{class:'fine'},'Lest revisjon: '+s.commit.slice(0,12)),sourceLine(s.url))))))
    summary.textContent=({live:'Feed fra GitHub. ',cached:'Livefeed utilgjengelig · viser sist mottatte feed. ',seed:'Livefeed utilgjengelig · viser lokalt utgangspunkt. '})[feedState]+'Sist kontrollert av overvåker: '+stamp(feed.lastChecked)
  }
  async function reload(){
    if(busy)return
    busy=true;refresh.disabled=true
    try{
      try{feed=await loadLive();rememberFeed(feed);feedState='live'}catch{const cached=cachedFeed();feed=cached??await loadFallback();feedState=cached?'cached':'seed'}
      keys=new Map(await Promise.all(feed.findings.map(async f=>[f.id,await findingIdentity(f)])))
      loaded=true;draw()
    }catch{summary.textContent='Kildene kunne ikke leses. Prøv å hente på nytt.'}
    finally{busy=false;refresh.disabled=false}
  }
  studio().then(w=>{
    ws=w
    const off=ws.watch(()=>{if(box.isConnected)draw()});addEventListener('hashchange',off,{once:true})
    if(box.isConnected)fill(shared,syncBar(ws));draw()
  }).catch(()=>{message.textContent='Kan ikke åpne privat arbeidsområde. Du kan lese funn, men ikke lagre valg.'})
  void reload()
  return box
}
