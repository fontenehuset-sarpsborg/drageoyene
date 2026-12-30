// What an agent may tell the office, and how the portal reads it. The files come
// from the private folder, so everything is checked. No DOM and no network.
export const stations=Object.freeze([
  {id:'plan',name:'Kartbordet',work:'Planlegger'},
  {id:'research',name:'Biblioteket',work:'Undersøker'},
  {id:'code',name:'Smia',work:'Skriver kode'},
  {id:'art',name:'Atelieret',work:'Lager figurer og bilder'},
  {id:'test',name:'Arenaen',work:'Tester'},
  {id:'review',name:'Dommerbordet',work:'Vurderer arbeid'},
  {id:'rest',name:'Putekroken',work:'Venter eller hviler'}
])
export const station=id=>stations.find(s=>s.id===id)||stations[0]
export const makers={claude:'Claude',gpt:'ChatGPT'}
const states=['working','waiting','done','failed']
const minute=60000,silentAfter=20*minute,keepSilent=360*minute,keepDone=30*minute,keepHistory=1440*minute

// A web address can be a secret key in itself, so none is ever kept.
export const line=(x,max=160)=>typeof x==='string'?x.replace(/[a-z][a-z0-9+.-]*:\/\/\S+/gi,'(adresse)').replace(/\s+/g,' ').trim().slice(0,max):''
const time=x=>{const t=Date.parse(x);return Number.isFinite(t)?t:0}
export const validId=x=>typeof x==='string'&&/^[a-z0-9][a-z0-9-]{1,39}$/.test(x)

export function clean(raw){
  if(!raw||typeof raw!=='object'||!validId(raw.id)||!Object.hasOwn(makers,raw.who)||!time(raw.updated))return null
  const task=line(raw.task,200)
  if(!task)return null
  return {id:raw.id,needsOwner:raw.state==='waiting'&&raw.needsOwner===true,who:raw.who,name:line(raw.name,30)||makers[raw.who],task,by:line(raw.by,40),model:line(raw.model,40),
    station:station(raw.station).id,state:states.includes(raw.state)?raw.state:'working',step:line(raw.step,200),
    started:new Date(time(raw.started)||time(raw.updated)).toISOString(),updated:new Date(time(raw.updated)).toISOString(),
    log:(Array.isArray(raw.log)?raw.log:[]).filter(l=>l&&time(l.at)&&line(l.text)).slice(-8).map(l=>({at:new Date(time(l.at)).toISOString(),text:line(l.text)}))}
}
// Who is in the room now, and what has been finished the last day. An agent that
// has said nothing for a while is shown as silent, never as still working. One that
// waits has asked for something, and a question does not go away overnight.
export function view(records,now=Date.now()){
  const seen=new Map()
  for(const raw of records){const r=clean(raw);if(r&&(!seen.has(r.id)||seen.get(r.id).updated<r.updated))seen.set(r.id,r)}
  const room=[],history=[]
  for(const r of [...seen.values()].sort((a,b)=>b.updated.localeCompare(a.updated))){
    const age=now-time(r.updated),over=r.state==='done'||r.state==='failed'
    const shown=!over&&r.state==='working'&&age>silentAfter?'silent':r.state
    const inside=over?age<keepDone:r.state==='waiting'||age<keepSilent
    if(inside)room.push({...r,shown,at:shown==='working'?r.station:'rest'})
    else if(age<keepHistory)history.push({...r,shown:over?r.state:'silent'})
  }
  return {room,history}
}
// What may need somebody comes first, then the work going on now.
export const order={failed:0,waiting:1,working:2,silent:3,done:4}
// Helpers on one job share the start of their id: a1j2-lead, a1j2-review. On the
// front page those at work are one line, led by whoever leads or was heard from
// last. One that waits or has stopped always keeps its own line.
export function teams(list){
  const alone=[],found=new Map()
  for(const a of list){
    const stem=['working','silent'].includes(a.shown)&&/^(.+)-[a-z]+$/.exec(a.id)?.[1]
    if(!stem)alone.push({...a,helpers:0})
    else found.set(stem,[...(found.get(stem)||[]),a])
  }
  const lead=a=>/-(lead|leder)$/.test(a.id)
  return [...alone,...[...found.values()].map(all=>({...[...all].sort((a,b)=>order[a.shown]-order[b.shown]||lead(b)-lead(a)||b.updated.localeCompare(a.updated))[0],helpers:all.length-1}))]
}
// The few lines the front page has room for: a stop, whoever waits, then the work
// going on. Several stops never push out somebody who waits. What does not fit is counted out loud, never dropped in silence.
export function front(list,most=3){
  const rows=[...list].sort((a,b)=>order[a.shown]-order[b.shown]||b.updated.localeCompare(a.updated)),of=s=>rows.filter(a=>a.shown===s)
  const waits=of('waiting').slice(0,most),room=most-waits.length
  const stops=of('failed').slice(0,Math.max(1,room-1)),work=of('working').slice(0,Math.max(1,room-stops.length))
  const top=[...stops,...waits,...work]
  if(top.length<most)top.push(...of('silent').slice(0,most-top.length))
  const left=s=>of(s).filter(a=>!top.includes(a)).length
  return {top,total:rows.length,waiting:left('waiting'),failed:left('failed')}
}
export const stateName={working:'Jobber',waiting:'Venter',silent:'Ingen livstegn',done:'Ferdig',failed:'Stoppet'}
export function since(iso,now=Date.now()){
  const m=Math.max(0,Math.round((now-time(iso))/minute))
  return m<1?'under ett minutt':m<60?m+' min':m<1440?Math.floor(m/60)+' t '+(m%60)+' min':Math.floor(m/1440)+' d '+Math.floor(m%1440/60)+' t'
}
// The same agent keeps the same dragon. Warm ones work for Claude, cool ones
// for ChatGPT, so the two are told apart at a glance.
const dragons={claude:['ember','duskfire','sunburst','voltclaw','cinderwing','candle','cinder','fox','star','amber','flint','dawn'],gpt:['brook','fern','brine','aurora','opal','jade','dew','skytide','glacier','coral','puff','sprig']}
export function dragonFor(agent,taken=[]){
  const list=dragons[agent.who],start=[...agent.id].reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,7)%list.length
  for(let i=0;i<list.length;i++){const d=list[(start+i)%list.length];if(!taken.includes(d))return d}
  return list[start]
}
export function example(now=Date.now()){
  const ago=m=>new Date(now-m*minute).toISOString()
  const make=(id,who,name,place,task,step,m,extra={})=>({id,who,name,station:place,task,step,by:'Eieren',started:ago(m),updated:ago(1),log:[{at:ago(m),text:'Fikk oppdraget'},{at:ago(1),text:step}],...extra})
  return [
    make('ex-planner','claude','Planleggeren','plan','Sette rekkefølgen på de nye arkitekturene','Skriver ned hva som må være på plass først',14),
    make('ex-builder','claude','Byggeren','code','Lage delebytte på Strider','Kobler hale og vinger til kroppen',32),
    make('ex-sculptor','claude','Skulptøren','art','Tegne Wyvern fra fire sider','Retter på vingefestet',21),
    make('ex-tester','gpt','Testeren','test','Prøve portalen på liten skjerm','Trykker seg gjennom alle sidene',7),
    make('ex-reader','gpt','Leseren','research','Sammenligne gratis animasjonsverktøy','Leser dokumentasjon',9),
    make('ex-judge','gpt','Dommeren','review','Se over endringen fra Byggeren','Venter på at bygget blir ferdig',4,{state:'waiting'}),
    make('ex-helper','claude','Hjelperen','code','Rette en feil i portalen','Finner linjen som feiler',11),
    make('ex-scout','claude','Speideren','research','Lete etter riktig fil','Leser gjennom mappene',3),
    make('ex-painter','gpt','Maleren','art','Foreslå farger til Sprite','Prøver tre fargesett',18),
    make('ex-done','claude','Rydderen','code','Rydde i gamle notater','Ferdig og tar en pause',12,{state:'done'}),
    make('ex-wait','gpt','Vakten','test','Teste delebytte','Venter på Byggeren',6,{state:'waiting'})
  ]
}
