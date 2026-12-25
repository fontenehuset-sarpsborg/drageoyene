// Models that Claude or ChatGPT made at Tripo and that wait for the owner. One
// tap fetches the file with everything about it filled in. Tripo decides whether
// a web page may read its files, so there is always a way by hand as well.
import {el,fill,tag,date} from '../ui.mjs'
import {quietSync} from '../studio.mjs'
import {tripoFile} from '../workspace.mjs'
import {extension} from '../store.mjs'
import {group} from './model.mjs'
import {take} from './intake.mjs'

export const waiting=ws=>ws.all('delivery',d=>d.state==='waiting').sort((a,b)=>b.added.localeCompare(a.added))
export const expired=(d,now=Date.now())=>!d.url||!!d.expires&&Date.parse(d.expires)<=now
const safe=t=>t.replace(/[^\p{L}\p{N} ._-]+/gu,' ').trim().slice(0,80)||'modell'
// A page that says no is not a model, whatever it is called.
export async function looksRight(blob,ext){
  if(blob.size<100)return false
  const top=new TextDecoder('latin1').decode(await blob.slice(0,400).arrayBuffer()).trimStart()
  if(/^<(!doctype|html|\?xml)/i.test(top))return false
  return ext==='glb'?top.startsWith('glTF'):ext==='fbx'?/^(Kaydara FBX Binary|;)/.test(top):true
}
export async function accept(ws,d,files,step){
  const {groups,refused}=await group(files);if(groups.length!==1)throw Error(groups.length?'Velg bare én modell.':refused[0]?.why||'Fant ingen 3D-modell.')
  const old=d.asset&&ws.get(d.asset),r=await take(ws,groups[0],{title:d.title,category:d.category,arch:d.arch,species:d.species,age:d.age,source:d.source||'Tripo',note:old?'':d.note,change:old?d.note:'',tripo:d.tripo},{asset:old?.type==='asset'?old:null,step})
  // The address has done its job and is a secret while it lasts.
  const {url,...rest}=ws.get(d.id);await ws.save('delivery',{...rest,url:undefined,state:'fetched',asset:r.asset.id,version:r.version.id})
  return r
}
// Asks Tripo for the file. Null means the page is not allowed to read it.
async function read(d){
  try{const r=await fetch(d.url,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(180000)});if(!r.ok)return null;const b=await r.blob(),ext=tripoFile(d.url);return await looksRight(b,ext)?new File([b],safe(d.title)+'.'+ext):null}catch(e){console.warn(e);return null}
}
// What this page is doing with each model: "busy", "failed" or "stopped".
export const at=new Map(),hear=new Set(),mark=(id,x)=>{x?at.set(id,x):at.delete(id);for(const h of [...hear])h()}
const alone=work=>navigator.locks?navigator.locks.request('dragon-isles-deliver',work):work()
async function bring(ws,d,files,step=()=>{}){
  mark(d.id,'busy')
  try{
    const f=files||await read(d).then(x=>x&&[x]);if(!f){mark(d.id,'failed');return null}
    // Another tab or device may have been faster.
    const r=await alone(async()=>ws.get(d.id)?.state==='waiting'?accept(ws,ws.get(d.id),f,step):null);mark(d.id);if(r)quietSync(ws);return r
  }catch(e){mark(d.id,'stopped');throw e}
}
// New models come in by themselves, one at a time, and once per visit.
export async function autoFetch(ws){
  for(const d of waiting(ws))if(!expired(d)&&!at.has(d.id))try{await bring(ws,d)}catch(e){console.warn(e)}
}
export function deliveries(ws,done){
  const box=el('div',{class:'cards deliveries'}),own=new Set()
  function card(d){
    const old=expired(d),state=at.get(d.id),say=el('p',{class:'count said',role:'status'},state==='busy'?'Hentes nå …':state==='failed'?'Tripo lar ikke portalen hente filen selv. Gjør det i to trykk:':''),pick=el('input',{type:'file',id:'hent-'+d.id,multiple:true}),go=el('button',{type:'button',class:'gold',disabled:state==='busy'},'Hent')
    const work=async files=>{
      own.add(d.id);go.disabled=true;say.textContent='Hentes nå …'
      try{const r=await bring(ws,d,files,t=>{say.textContent=t+' …'});own.delete(d.id);if(r)done([r]);else draw()}
      catch(e){own.delete(d.id);if(e.save)throw e;console.warn(e);draw();const s=box.querySelector('[data-delivery="'+d.id+'"] .said');if(s)s.textContent=/[æøå ]/.test(e.message||'')?e.message:'Modellen kunne ikke hentes inn.'}
    }
    pick.onchange=()=>{const f=[...pick.files];pick.value='';if(f.length)work(f)};go.onclick=()=>work()
    return el('article',{'data-delivery':d.id},el('h2',{},d.title),el('p',{},tag(old?'blocked':'review',old?'Lenken er utløpt':'Klar til henting'),' Laget i '+(d.source||'Tripo')+(d.by?' av '+d.by:'')+', '+date(d.added)),d.note&&el('p',{},d.note),
      old?el('p',{},'Be Claude om en ny lenke til «'+d.title+'».'):[say,['failed','stopped'].includes(state)?el('ol',{},el('li',{},el('a',{href:d.url,target:'_blank',rel:'noopener noreferrer'},'Last ned filen')),el('li',{},'Velg den her: ',el('label',{class:'filebutton',for:pick.id},'Velg filen'),pick)):el('div',{class:'actions'},go)])
  }
  function draw(){if(own.size)return;const l=waiting(ws);box.hidden=!l.length;fill(box,l.map(card))}
  draw();const again=()=>{if(box.isConnected)draw()},key=()=>waiting(ws).map(d=>d.id+d.updated).join();let seen=key();hear.add(again)
  const off=ws.watch(()=>{const now=key();if(now!==seen){seen=now;again()}});addEventListener('hashchange',()=>{off();hear.delete(again)},{once:true})
  return box
}
