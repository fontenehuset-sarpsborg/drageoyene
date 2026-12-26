// What has been done, newest first. Changes to the project come from GitHub's
// own history, which nobody has to remember to write. Work on models and
// versions comes from the workspace on this device. This page only reads.
import {el,fill,tag,head,date,choices} from './ui.mjs'
import {studio} from './studio.mjs'
import {labs} from './labs/registry.mjs'
import {builtIn} from './labs/versions.mjs'
import {stageName} from './brief.mjs'

const project='fontenehuset-sarpsborg/drageoyene',lab=id=>labs.find(l=>l.id===id)
// The first plain paragraph says what a change is about.
export const summary=text=>String(text||'').replace(/<!--[\s\S]*?-->/g,'').split(/\n\s*\n/).map(p=>p.trim()).find(p=>p&&!/^(#|\||[-*] |\d+\. |```|🤖)/.test(p))?.replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/[*`]/g,'').slice(0,400)||''
const author=ref=>/^claude\//.test(ref)?'Claude':/^(codex|chatgpt|gpt)\//.test(ref)?'ChatGPT':''
export const fromGitHub=list=>list.filter(p=>p.merged_at||p.state==='open').map(p=>({kind:'project',at:p.merged_at||p.created_at,title:p.title,text:summary(p.body),by:author(p.head?.ref||''),open:!p.merged_at,link:'https://github.com/'+project+'/pull/'+Number(p.number)}))
const chose={approved:'Godkjent',signed:'Godkjent',ready:'Klar for spillet',integrated:'I spillet',withdrawn:'Godkjenning angret',rejected:'Endringer ønsket',reopened:'Tatt opp igjen'}
export function fromWorkspace(ws){
  const out=[],own=new Set(labs.flatMap(l=>builtIn(l)).map(v=>v.id)),where=r=>{
    if(r.lab==='assets'){
      const v=ws.get(r.version||r.id)
      if(v?.kind==='turnaround'&&v.lab==='assets')return {name:v.name,link:'#pipeline?views='+v.id}
      const a=v&&ws.get(v.asset)
      return a?{name:a.title,link:'#modell/'+a.id+'?v='+v.id}:{name:'Asset Pipeline',link:'#pipeline'}
    }
    const l=lab(r.lab);return l?{name:l.name,link:'#lab/'+l.id+'/versions'}:{name:'',link:null}
  }
  const add=(r,title,text='',by='')=>{const w=where(r);out.push({kind:'work',at:r.added,title:[w.name,title].filter(Boolean).join(' · '),text,by,link:w.link})}
  for(const v of ws.all('version'))if(!own.has(v.id))add(v,'Versjon '+(v.letter||'?')+' lagt til',v.note,v.by)
  for(const a of ws.all('approval')){
    if(a.lab==='game'){out.push({kind:'project',at:a.added,title:(a.versionName||'Endring')+' signert',text:a.comment,by:'Eieren',link:null});continue}
    const to=chose[a.verdict==='signed'?a.to:a.verdict]||stageName(a.to);const v=a.lab==='assets'&&ws.get(a.version);add(a,(v?'Versjon '+(v.letter||'?'):a.versionName||'Versjon')+': '+to,a.comment)
  }
  for(const d of ws.all('delivery'))out.push({kind:'work',at:d.added,title:d.title+' · Laget i '+(d.source||'Tripo'),text:d.note,by:d.by||'',link:d.asset?'#modell/'+d.asset:'#pipeline'})
  for(const f of ws.all('feedback'))add(f,'Kommentar',f.text)
  for(const d of ws.all('decision'))add(d,'Beslutning: '+d.title,d.text)
  for(const b of ws.all('brief'))add(b,'Oppdrag laget',b.title)
  return out
}
const newest=(a,b)=>String(b.at).localeCompare(String(a.at))
let seen=null
function changes(){
  if(!seen||Date.now()-seen.at>300000){
    const mine=seen={at:Date.now(),list:fetch('https://api.github.com/repos/'+project+'/pulls?state=all&base=main&sort=updated&direction=desc&per_page=60',{cache:'no-store',headers:{Accept:'application/vnd.github+json'}}).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(fromGitHub)}
    mine.list.catch(()=>{if(seen===mine)seen=null})
  }
  return seen.list
}
const view={kind:''}
export function logPage(){
  const list=el('div',{class:'log-days'}),say=el('p',{class:'count said',role:'status'},'Henter loggen …'),bar=el('div')
  let work=[],project=[],shown=40
  function draw(){
    fill(bar,choices('Vis',[['','Alt'],['work','Drager og versjoner'],['project','Portal og spill']],view.kind,k=>{view.kind=k;shown=40;draw()}))
    const all=[...work,...project].filter(x=>!view.kind||x.kind===view.kind).sort(newest),days=new Map()
    for(const x of all.slice(0,shown)){const d=date(x.at);if(!days.has(d))days.set(d,[]);days.get(d).push(x)}
    fill(list,all.length?[...days].map(([d,items])=>el('section',{},el('h2',{},d),el('ul',{class:'tasks'},items.map(x=>el('li',{},
      el('strong',{},x.link?el('a',{href:x.link,...(x.link.startsWith('https:')?{target:'_blank',rel:'noopener noreferrer'}:{})},x.title):x.title),
      (x.open||x.by)&&el('span',{},x.open&&tag('review','Under arbeid'),x.open&&x.by&&' ',x.by),x.text&&el('p',{},x.text)))))):el('p',{class:'notice'},'Ingenting er logget her ennå.'),
      all.length>shown&&el('button',{type:'button',onclick:()=>{shown+=40;draw()}},'Vis flere'))
  }
  studio().then(async ws=>{
    const read=()=>{work=fromWorkspace(ws);draw()}
    read();const off=ws.watch(()=>{if(list.isConnected)read()});addEventListener('hashchange',off,{once:true})
    try{project=await changes();say.textContent=''}catch{say.textContent='Fikk ikke hentet endringene fra GitHub. Resten vises. Prøv igjen om litt.'}
    draw()
  }).catch(e=>{console.warn(e);fill(list,el('p',{class:'notice'},'Loggen kunne ikke åpnes. Last siden på nytt.'))})
  return [head('Logg','Alt som er gjort med drager, portalen og spillet. Nyeste først.'),bar,say,list,el('p',{class:'fine'},'Endringer i portalen og spillet kommer rett fra GitHub. Arbeid med drager kommer fra denne enheten og det du har synkronisert.')]
}
// For the front page: the latest thing that was finished.
export function logCard(ico){
  const text=el('small',{},'Se hva som er gjort')
  changes().then(l=>{const x=l.filter(x=>!x.open).sort(newest)[0];if(x)text.textContent='Sist: '+x.title}).catch(()=>{})
  return el('a',{class:'pending',href:'#logg'},ico,el('span',{},el('strong',{},'Logg'),text))
}
