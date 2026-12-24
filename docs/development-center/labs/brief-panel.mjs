import {state,el,fill,field} from '../ui.mjs'
import {developmentBrief} from '../brief.mjs'
import {versionsOf,verdicts} from './versions.mjs'
import {isShared,fetchFile} from '../studio.mjs'
import {picked} from '../picked.mjs'

export function briefPanel(ws,lab){
  const mine=ws.all('ref',r=>r.labs.includes(lab.id)&&r.status!=='Archived').sort((a,b)=>a.priority-b.priority)
  // Refs marked on the board come first. Otherwise suggest the important ones.
  let refs=picked.for(lab.id).filter(id=>ws.get(id))
  if(!refs.length)refs=mine.filter(r=>r.priority===1||r.favorite).map(r=>r.id)
  const pool=[...new Map([...refs.map(id=>ws.get(id)),...mine].filter(Boolean).map(r=>[r.id,r])).values()]
  const task=el('textarea',{rows:4,maxlength:4000,placeholder:'For eksempel: Lag en ny plassering av angrepsknappene som er lettere å nå med én hånd.'})
  const versions=versionsOf(ws,lab),base=el('select',{},el('option',{value:''},'Ingen bestemt versjon'),versions.map(v=>el('option',{value:v.id},(v.letter||'')+' · '+v.name)))
  const out=el('textarea',{class:'brief',rows:12,readonly:true,'aria-label':'Ferdig oppdrag'}),say=el('p',{class:'count said',role:'status'}),result=el('div',{class:'stackform',hidden:true})
  const count=el('span',{})
  const tell=()=>{count.textContent=refs.length+(refs.length===1?' referanse er valgt':' referanser er valgt')};tell()
  const grid=el('div',{class:'pickgrid'},pool.map(r=>{
    const b=el('button',{type:'button','aria-pressed':refs.includes(r.id),onclick:()=>{refs=refs.includes(r.id)?refs.filter(x=>x!==r.id):[...refs,r.id];b.setAttribute('aria-pressed',String(refs.includes(r.id)));picked.set(lab.id,refs);tell()}},r.thumb?el('img',{src:r.thumb,alt:''}):el('span',{class:'blank'},r.file.ext.toUpperCase()),el('span',{},r.title))
    return b
  }))
  async function make(){
    const chosen=refs.map(id=>ws.get(id)).filter(Boolean),v=versions.find(x=>x.id===base.value),a=versions[0]
    const differences=lab.rules&&v?.mechanic&&a?.mechanic&&v!==a?[...lab.rules.changes(a.mechanic,v.mechanic),...lab.rules.designChanges(a.design,v.design)]:[]
    const name=id=>{const x=versions.find(y=>y.id===id);return x?(x.letter||'')+' '+x.name:''}
    out.value=developmentBrief({lab,versions:versions.map(x=>{
      // Versions made here exist only as data, so the brief spells them out.
      const more=lab.rules&&ws.get(x.id)&&x.mechanic&&a?.mechanic&&x!==a?[...lab.rules.changes(a.mechanic,x.mechanic),...lab.rules.designChanges(a.design,x.design)].map(([w,,to])=>w+': '+to).join('; '):''
      return {...x,note:[x.note,more&&'Avvik fra '+a.letter+': '+more+'.',ws.get(x.id)&&!isShared(ws,x.id)&&'Ligger bare på eierens enhet.'].filter(Boolean).join(' ')}
    }),task:task.value+(v?'\n\nTa utgangspunkt i versjon '+v.letter+' · '+v.name+'.':''),refs:chosen,differences,
      feedback:ws.all('feedback',f=>f.lab===lab.id&&f.state!=='Løst').slice(0,30).map(f=>({...f,version:name(f.version)})),decisions:ws.all('decision',d=>d.lab===lab.id),
      approvals:verdicts(ws,lab),repo:state.data.references.repo,shared:r=>isShared(ws,r.id)})
    result.hidden=false;result.scrollIntoView({block:'nearest'})
    await ws.save('brief',{lab:lab.id,title:task.value.trim().slice(0,80)||lab.name,text:out.value,refs})
    // Build the attachments now: a share sheet must open straight from the tap.
    files=[]
    for(const r of chosen.slice(0,10)){try{const b=await fetchFile(ws,r);files.push(new File([b],r.file.name||r.title+'.'+r.file.ext,{type:b.type}))}catch{}}
    send.hidden=!navigator.canShare?.({files,text:out.value})||!files.length
    const local=alone=chosen.filter(r=>!isShared(ws,r.id)).length
    say.textContent=local?local+(local===1?' fil ligger':' filer ligger')+' bare på denne enheten. Send dem med oppdraget, eller synkroniser først.':'Oppdraget er klart og lagret.'
  }
  let files=[],alone=0
  const send=el('button',{type:'button',hidden:true,onclick:async()=>{try{await navigator.share({text:out.value,files})}catch(e){if(e.name!=='AbortError')say.textContent='Delingen ble ikke fullført. Kopier teksten i stedet.'}}},'Del med bildene')
  fill(result,out,el('div',{class:'actions'},el('button',{type:'button',class:'gold',onclick:async()=>{try{await navigator.clipboard.writeText(out.value);say.textContent='Kopiert. Lim det inn hos Claude eller ChatGPT.'+(alone?' Legg også ved '+(alone===1?'filen':'de '+alone+' filene')+' som bare ligger på denne enheten.':'')}catch{out.focus();out.select();say.textContent='Teksten er markert. Kopier den med menyen på telefonen.'}}},'Kopier oppdraget'),send))
  return el('div',{class:'stackform'},el('p',{},'Samler oppgaven, referansene, tilbakemeldingene og reglene i én tekst til Claude eller ChatGPT.'),
    field('Hva skal lages eller forbedres?',task),field('Ta utgangspunkt i',base),
    pool.length?el('details',{},el('summary',{},count),grid):el('p',{},'Ingen referanser ennå. ',el('a',{href:'#lab/'+lab.id+'/inspiration'},'Legg til inspirasjon')),
    el('button',{type:'button',class:'gold',onclick:make},'Lag oppdrag'),say,result)
}
