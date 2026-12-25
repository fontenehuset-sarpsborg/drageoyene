import {state,el,fill,field,date} from '../ui.mjs'
import {briefData,briefText} from '../brief.mjs'
import {newId} from '../workspace.mjs'
import {evidence} from '../owner-data.mjs'
import {versionsOf,journeyOf} from './versions.mjs'
import {isShared,fetchFile} from '../studio.mjs'
import {picked} from '../picked.mjs'

// "own" narrows the panel to one model: its versions, references and facts.
export function briefPanel(ws,lab,own={}){
  const only=own.only||(()=>true)
  const mine=ws.all('ref',r=>r.labs.includes(lab.id)&&r.status!=='Archived').sort((a,b)=>a.priority-b.priority)
  // Refs marked on the board come first. Otherwise suggest the important ones.
  let refs=own.refs?own.refs.filter(id=>ws.get(id)):picked.for(lab.id).filter(id=>ws.get(id))
  if(!refs.length)refs=mine.filter(r=>r.priority===1||r.favorite).map(r=>r.id)
  const pool=[...new Map([...refs.map(id=>ws.get(id)),...mine].filter(Boolean).map(r=>[r.id,r])).values()]
  const task=el('textarea',{rows:4,'data-keep':own.id?'brief':null,maxlength:4000,placeholder:'For eksempel: Lag en ny plassering av angrepsknappene som er lettere å nå med én hånd.'})
  const versions=versionsOf(ws,lab).filter(only),base=el('select',{},el('option',{value:''},'Ingen bestemt versjon'),versions.map(v=>el('option',{value:v.id},(v.letter||'')+' · '+v.name)))
  const out=el('textarea',{class:'brief',rows:12,readonly:true,'aria-label':'Ferdig oppdrag'}),say=el('p',{class:'count said',role:'status'}),result=el('div',{class:'stackform',hidden:true})
  const count=el('span',{})
  const tell=()=>{count.textContent=refs.length+(refs.length===1?' referanse er valgt':' referanser er valgt')};tell()
  const grid=el('div',{class:'pickgrid'},pool.map(r=>{
    const b=el('button',{type:'button','aria-pressed':refs.includes(r.id),onclick:()=>{refs=refs.includes(r.id)?refs.filter(x=>x!==r.id):[...refs,r.id];b.setAttribute('aria-pressed',String(refs.includes(r.id)));if(!own.id)picked.set(lab.id,refs);tell()}},r.thumb?el('img',{src:r.thumb,alt:''}):el('span',{class:'blank'},r.file.ext.toUpperCase()),el('span',{},r.title))
    return b
  }))
  async function make(){
    if(!task.value.trim()){say.textContent='Skriv hva som skal lages først.';task.focus();return}
    const chosen=refs.map(id=>ws.get(id)).filter(Boolean),v=versions.find(x=>x.id===base.value)
    const data=briefData({id:newId('brief'),lab,task:task.value,base:v?.id,refs:chosen,versions,journey:id=>journeyOf(ws,id,lab),evidence:evidence(ws).filter(e=>versions.some(x=>x.id===e.version)),
      feedback:ws.all('feedback',f=>f.lab===lab.id&&f.state!=='Løst'&&only({id:f.version})),asset:own.asset?.(),decisions:ws.all('decision',d=>d.lab===lab.id),repo:state.data.references.repo,shared:r=>isShared(ws,r.id)})
    out.value=briefText(data);json=JSON.stringify(data,null,1)
    result.hidden=false;result.scrollIntoView({block:'nearest'})
    await ws.save('brief',{id:data.id,data,lab:lab.id,...(own.id?{asset:own.id}:{}),title:task.value.trim().slice(0,80)||lab.name,text:out.value,refs})
    // Build the attachments now: a share sheet must open straight from the tap.
    files=[]
    for(const r of chosen.slice(0,10)){try{const b=await fetchFile(ws,r);files.push(new File([b],r.file.name||r.title+'.'+r.file.ext,{type:b.type}))}catch{}}
    send.hidden=!navigator.canShare?.({files,text:out.value})||!files.length
    const local=alone=chosen.filter(r=>!isShared(ws,r.id)).length
    say.textContent=local?local+(local===1?' fil ligger':' filer ligger')+' bare på denne enheten. Send dem med oppdraget, eller del dem først under Mer, Lagring.':'Oppdraget er klart og lagret.'
  }
  const earlier=ws.all('brief',b=>b.lab===lab.id&&b.text&&(!own.id||b.asset===own.id))
  let files=[],alone=0,json=''
  const send=el('button',{type:'button',hidden:true,onclick:async()=>{try{await navigator.share({text:out.value,files})}catch(e){if(e.name!=='AbortError')say.textContent='Delingen ble ikke fullført. Kopier teksten i stedet.'}}},'Del med bildene')
  fill(result,out,el('div',{class:'actions'},el('button',{type:'button',class:'gold',onclick:async()=>{try{await navigator.clipboard.writeText(out.value);say.textContent='Kopiert. Lim det inn hos Claude eller ChatGPT.'+(alone?' Legg også ved '+(alone===1?'filen':'de '+alone+' filene')+' som bare ligger på denne enheten.':'')}catch{out.focus();out.select();say.textContent='Teksten er markert. Kopier den med menyen på telefonen.'}}},'Kopier oppdraget'),send,el('button',{type:'button',onclick:async()=>{try{await navigator.clipboard.writeText(json);say.textContent='Kopiert som JSON, for en AI som vil ha rene data.'}catch{say.textContent='Nettleseren lot oss ikke kopiere.'}}},'Kopier som JSON')))
  return el('div',{class:'stackform'},el('p',{},'Samler oppgaven, referansene, tilbakemeldingene og reglene i én tekst til Claude eller ChatGPT.'),
    field('Hva skal lages eller forbedres?',task),field('Ta utgangspunkt i',base),
    pool.length?el('details',{},el('summary',{},count),grid):el('p',{},'Ingen referanser ennå. ',el('a',{href:own.id?'#inspirasjon':'#lab/'+lab.id+'/inspiration'},'Legg til inspirasjon')),
    el('button',{type:'button',class:'gold',onclick:make},'Lag oppdrag'),say,result,earlier.length>0&&el('details',{},el('summary',{},'Tidligere oppdrag ('+earlier.length+')'),el('div',{class:'tasks'},earlier.slice(0,20).map(b=>el('button',{type:'button',class:'plain',onclick:()=>{out.value=b.text;json=JSON.stringify(b.data||{text:b.text},null,1);files=[];alone=0;send.hidden=true;result.hidden=false;result.scrollIntoView({block:'nearest'})}},date(b.added)+' · '+b.title)))))
}
