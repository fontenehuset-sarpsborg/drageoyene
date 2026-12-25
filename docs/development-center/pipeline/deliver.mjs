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
export function deliveries(ws,done){
  const box=el('div',{class:'cards deliveries'}),busy=new Set()
  function card(d){
    const ext=tripoFile(d.url),old=expired(d),say=el('p',{class:'count said',role:'status'}),pick=el('input',{type:'file',id:'hent-'+d.id,multiple:true}),hand=el('div',{class:'stackform',hidden:true}),go=el('button',{type:'button',class:'gold'},'Hent')
    const work=async files=>{
      busy.add(d.id);go.disabled=true
      try{const r=await accept(ws,d,files,t=>{say.textContent=t+' …'});quietSync(ws);busy.delete(d.id);done([r])}
      catch(e){busy.delete(d.id);if(e.save)throw e;console.warn(e);say.textContent=/[æøå ]/.test(e.message||'')?e.message:'Modellen kunne ikke hentes inn.';hand.hidden=false;go.disabled=false}
    }
    pick.onchange=()=>{const f=[...pick.files];pick.value='';if(f.length)work(f)}
    fill(hand,el('ol',{},el('li',{},el('a',{href:d.url,target:'_blank',rel:'noopener noreferrer'},'Last ned filen')),el('li',{},'Velg den her: ',el('label',{class:'filebutton',for:pick.id},'Velg filen'),pick)))
    go.onclick=async()=>{
      go.disabled=true;busy.add(d.id);say.textContent='Henter fra Tripo …';let b=null
      try{const r=await fetch(d.url,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(180000)});if(r.ok)b=await r.blob()}catch(e){console.warn(e)}
      busy.delete(d.id)
      if(!b||!await looksRight(b,ext)){say.textContent='Tripo lar ikke portalen hente filen selv. Gjør det i to trykk:';hand.hidden=false;go.hidden=true;return}
      await work([new File([b],safe(d.title)+'.'+ext)])
    }
    return el('article',{'data-delivery':d.id},el('h2',{},d.title),el('p',{},tag(old?'blocked':'review',old?'Lenken er utløpt':'Klar til henting'),' Laget i '+(d.source||'Tripo')+(d.by?' av '+d.by:'')+', '+date(d.added)),d.note&&el('p',{},d.note),
      old?[el('p',{},'Be Claude om en ny lenke til «'+d.title+'».')]:[say,el('div',{class:'actions'},go),hand])
  }
  function draw(){if(busy.size)return;const l=waiting(ws);box.hidden=!l.length;fill(box,l.map(card))}
  draw();let seen=waiting(ws).map(d=>d.id+d.updated).join()
  const off=ws.watch(()=>{const now=waiting(ws).map(d=>d.id+d.updated).join();if(box.isConnected&&now!==seen){seen=now;draw()}});addEventListener('hashchange',off,{once:true})
  return box
}
