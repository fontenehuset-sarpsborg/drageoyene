// The shell every laboratory shares. A lab module may replace Play,
// Configuration and Design; the other five tabs behave the same everywhere.
import {el,fill,tag,head,block,date,choices,field,sheet} from '../ui.mjs'
import {glyph} from '../icons.mjs'
import {labs,lab as find,tabs} from './registry.mjs'
import {versionsOf,nextLetter} from './versions.mjs'
import {stages,stageName} from '../brief.mjs'
import {studio,isShared} from '../studio.mjs'
import {board} from '../inspiration.mjs'
import {briefPanel} from './brief-panel.mjs'

const stageKind={idea:'planned',prototype:'simulated',testing:'review',feedback:'review',iteration:'review',approved:'actual',ready:'actual',integrated:'actual',rejected:'blocked'}
export const stageTag=id=>tag(stageKind[id]||'planned',stageName(id))
export const title=v=>(v.letter?v.letter+' · ':'')+v.name

export function labList(){
  const box=el('div',{class:'labs'})
  const draw=ws=>fill(box,labs.map(l=>{
    const versions=ws?versionsOf(ws,l):[],refs=ws?ws.all('ref',r=>r.labs.includes(l.id)).length:0
    return el('a',{class:'labcard',href:'#lab/'+l.id+'/play'},el('span',{class:'crest'},glyph(l.id)),el('strong',{},l.name),el('span',{},l.about),
      el('small',{},l.module?'Klar til testing':'Ikke klar til testing',versions.length?' · '+versions.length+(versions.length===1?' versjon':' versjoner'):'',refs?' · '+refs+(refs===1?' referanse':' referanser'):''))
  }))
  draw();studio().then(draw)
  return [head('Functions','Prøv og form én funksjon om gangen. Ingenting her endrer hovedspillet.'),
    el('a',{class:'quick',href:'#lab/combat/play/quick'},glyph('combat'),el('span',{},el('strong',{},'Quick Fight'),el('small',{},'Start en kamp med ett trykk'))),box]
}

export function laboratory(_,path){
  const [id,tab='play',extra]=path.split('/'),lab=find(id)
  if(!lab)return labList()
  const current=tabs.some(t=>t[0]===tab)?tab:'play'
  const bar=el('div',{class:'tabs',role:'group','aria-label':'Faner i '+lab.name},tabs.map(([t,name])=>el('a',{href:'#lab/'+id+'/'+t,'aria-current':t===current?'page':null},name)))
  requestAnimationFrame(()=>{const on=bar.querySelector('[aria-current]');if(on)bar.scrollLeft=on.offsetLeft-(bar.clientWidth-on.clientWidth)/2})
  const body=el('div',{class:'labbody'},el('p',{},'Åpner laboratoriet …'))
  ;(async()=>{
    const ws=await studio()
    let own={}
    if(lab.module)own=await import(lab.module)
    if(!body.isConnected)return
    const context={ws,lab,extra}
    const make=own[current]||panels[current]
    fill(body,make(context))
  })().catch(e=>{console.error(e);fill(body,el('p',{class:'notice'},'Laboratoriet kunne ikke åpnes. Last siden på nytt.'))})
  return [el('div',{class:'labhead'},el('a',{class:'back',href:'#functions'},'‹ Functions'),el('h1',{},glyph(lab.id),lab.name)),bar,body]
}
const links=lab=>lab.links&&el('div',{class:'tasks'},lab.links.map(([h,t])=>el('a',{href:'#'+h},el('strong',{},t))))
const newConcept=lab=>el('a',{href:'#lab/'+lab.id+'/versions'},'Legg til et konsept')

const panels={
  play:({lab})=>[
    el('div',{class:'notice'},el('p',{},tag('planned','Kan ikke testes ennå'),' Dette laboratoriet har grunnstrukturen, men ingen prototype.'),el('p',{},'Samle inspirasjon og lag et oppdrag, så har Claude eller ChatGPT noe å bygge etter.'),
      el('div',{class:'actions'},el('a',{class:'button gold',href:'#lab/'+lab.id+'/inspiration'},'Samle inspirasjon'),el('a',{class:'button',href:'#lab/'+lab.id+'/documentation/brief'},'Lag oppdrag'))),
    block('Det spillet har i dag',el('p',{},lab.today),links(lab)),
    lab.questions&&block('Spørsmål prototypen bør svare på',el('ul',{class:'plainlist'},lab.questions.map(q=>el('li',{},q))))
  ],
  configuration:({lab})=>[el('div',{class:'notice'},el('p',{},tag('planned','Ingen innstillinger ennå'),' Innstillingene følger med den første prototypen.'),el('p',{},'Har du ønsker om hva som skal kunne justeres? Skriv dem under Feedback.'),el('div',{class:'actions'},el('a',{class:'button',href:'#lab/'+lab.id+'/feedback'},'Skriv et ønske')))],
  design:({ws,lab})=>{
    const list=versionsOf(ws,lab).filter(v=>v.scope==='design')
    return [el('p',{},'Utseendet får egne konsepter, atskilt fra hvordan funksjonen virker.'),
      list.length?el('div',{class:'cards'},list.map(v=>versionCard(ws,lab,v))):el('div',{class:'notice'},el('p',{},'Ingen designkonsepter ennå.'),el('p',{},newConcept(lab),' og velg Design, eller start med ',el('a',{href:'#lab/'+lab.id+'/inspiration'},'inspirasjon'),'.')),
      block('Felles stil',el('p',{},el('a',{href:'#system'},'Åpne designsystemet'),' for farger, knapper, materialer og lys.'))]
  },
  inspiration:({ws,lab})=>board(ws,lab),
  versions:({ws,lab})=>versionPanel(ws,lab),
  feedback:({ws,lab})=>feedbackPanel(ws,lab),
  documentation:({ws,lab,extra})=>documentation(ws,lab,extra),
  approval:({ws,lab})=>approval(ws,lab)
}
const shareNote=(ws,id)=>ws.row(id)&&!isShared(ws,id)?tag('unverified','Bare på denne enheten'):null
export function versionCard(ws,lab,v,extra=[]){
  return el('article',{class:v.stage==='rejected'?'gone':null},el('h3',{},title(v)),el('p',{},stageTag(v.stage),' ',shareNote(ws,v.id)),v.note&&el('p',{},v.note),
    el('p',{class:'fine'},{design:'Bare utseende',mechanic:'Bare mekanikk'}[v.scope]||'Mekanikk og utseende',v.by?' · '+v.by:'',' · '+date(v.added)),el('div',{class:'actions'},extra))
}
export function saveVersion(ws,lab,data,done){
  return sheet('Ny versjon',close=>{
    const name=el('input',{maxlength:80,value:data.name||''}),note=el('textarea',{rows:3,maxlength:1000}),say=el('p',{class:'count said',role:'status'})
    let scope=data.scope||'both'
    note.value=data.note||''
    return el('form',{class:'stackform',onsubmit:async e=>{
      e.preventDefault()
      if(!name.value.trim()){say.textContent='Gi versjonen et navn.';name.focus();return}
      const v=await ws.save('version',{...data,id:undefined,added:undefined,lab:lab.id,letter:nextLetter(versionsOf(ws,lab)),name:name.value.trim(),note:note.value.trim(),scope,stage:data.stage||'idea',by:'Eieren'})
      close();done(v)
    }},field('Navn',name),field('Hva er annerledes?',note),!data.mechanic&&choices('Gjelder',[['both','Begge'],['mechanic','Mekanikk'],['design','Design']],scope,x=>{scope=x}),say,el('button',{class:'gold',type:'submit'},'Lagre versjonen'))
  })
}
function versionPanel(ws,lab){
  const box=el('div',{class:'cards'})
  const draw=()=>fill(box,versionsOf(ws,lab).map(v=>versionCard(ws,lab,v,[
    el('button',{type:'button',onclick:()=>saveVersion(ws,lab,{name:v.name+' 2',note:v.note,scope:v.scope,parent:v.id},draw)},'Lag en variant'),
    el('a',{class:'button',href:'#lab/'+lab.id+'/approval'},'Vurder')])))
  draw()
  return [el('p',{},'Flere konsepter kan leve side om side. En lagret versjon endres aldri, så du kan alltid gå tilbake.'),el('div',{class:'actions'},el('button',{type:'button',class:'gold',onclick:()=>saveVersion(ws,lab,{},draw)},'Nytt konsept')),box]
}
const feedKinds=['Erfaring','Feil','Ønske','Forbedring']
export function feedbackForm(ws,lab,{version,context,done}={}){
  let kind='Erfaring',rating=0,v=version||''
  const body=el('textarea',{rows:4,maxlength:3000}),say=el('p',{class:'count said',role:'status'}),versions=versionsOf(ws,lab)
  const pick=el('select',{onchange:()=>{v=pick.value}},el('option',{value:''},'Hele laboratoriet'),versions.map(x=>el('option',{value:x.id},title(x))));pick.value=v
  const form=el('form',{class:'stackform',onsubmit:async e=>{
    e.preventDefault()
    if(!body.value.trim()&&!rating){say.textContent='Skriv noe, eller velg hvor bra det var.';return}
    await ws.save('feedback',{lab:lab.id,kind,rating,text:body.value.trim(),version:v||null,context:context||'',state:'Åpen'})
    body.value='';say.textContent='Lagret.';done?.()
  }},choices('Type',feedKinds.map(k=>[k,k]),kind,x=>{kind=x},'wrap'),!version&&field('Gjelder',pick),choices('Hvor bra var det?',[1,2,3,4,5].map(n=>[n,String(n)]),rating,n=>{rating=Number(n)}),field('Hva la du merke til?',body),say,el('button',{class:'gold',type:'submit'},'Lagre tilbakemelding'))
  return form
}
function feedbackPanel(ws,lab){
  const list=el('div',{class:'cards'}),name=id=>{const v=versionsOf(ws,lab).find(x=>x.id===id);return v?title(v):null}
  const draw=()=>{const all=ws.all('feedback',f=>f.lab===lab.id);fill(list,all.length?all.map(f=>el('article',{},el('h3',{},f.kind,f.rating?' · '+f.rating+' av 5':''),el('p',{},f.text),f.context&&el('p',{class:'fine'},f.context),el('p',{class:'fine'},[name(f.version),date(f.added)].filter(Boolean).join(' · ')),
    choices('Status',['Åpen','Planlagt','Løst'].map(s=>[s,s]),f.state,async s=>{await ws.edit(f.id,{state:s});draw()}))):el('p',{},'Ingen tilbakemeldinger ennå.'))}
  draw()
  return [feedbackForm(ws,lab,{done:draw}),block('Tidligere tilbakemeldinger',list)]
}
function documentation(ws,lab,extra){
  const list=el('div',{class:'cards'}),name=el('input',{maxlength:120}),body=el('textarea',{rows:3,maxlength:3000}),say=el('p',{class:'count said',role:'status'})
  const draw=()=>{const all=ws.all('decision',d=>d.lab===lab.id);fill(list,all.length?all.map(d=>el('article',{},el('h3',{},d.title),el('p',{},d.text),el('p',{class:'fine'},date(d.added)))):el('p',{},'Ingen beslutninger er skrevet ned ennå.'))}
  draw()
  const brief=block('Lag oppdrag (Generate Development Brief)',briefPanel(ws,lab))
  if(extra==='brief')requestAnimationFrame(()=>brief.scrollIntoView({block:'start'}))
  return [
    block('Slik er det i spillet',el('p',{},lab.today),lab.sources.length>0&&el('details',{},el('summary',{},'Kildefiler'),el('ul',{class:'files'},lab.sources.map(s=>el('li',{},el('code',{},s)))))),
    lab.docs&&block('Teknisk beskrivelse',el('div',{class:'stack'},lab.docs.map(([t,x])=>el('details',{},el('summary',{},t),el('p',{},x))))),
    brief,
    block('Beslutninger',list,el('details',{},el('summary',{},'Skriv ned en beslutning'),el('form',{class:'stackform',onsubmit:async e=>{e.preventDefault();if(!name.value.trim()){say.textContent='Gi beslutningen en tittel.';return}await ws.save('decision',{lab:lab.id,title:name.value.trim(),text:body.value.trim()});name.value=body.value='';say.textContent='Lagret.';draw()}},field('Beslutning',name),field('Begrunnelse',body),say,el('button',{type:'submit'},'Lagre beslutningen'))))]
}
export async function move(ws,lab,v,to,comment,verdict){
  v=ws.get(v.id)||v
  await ws.save('approval',{lab:lab.id,version:v.id,versionName:title(v),from:v.stage,to,verdict:verdict||'moved',comment})
  await ws.save('version',{...v,stage:to})
}
function approval(ws,lab){
  const box=el('div',{class:'cards'}),log=el('div')
  const order=stages.map(s=>s[0])
  function ask(v,to,titleText,explain,verdict,must){
    sheet(titleText,close=>{
      const note=el('textarea',{rows:3,maxlength:1000}),say=el('p',{class:'count said',role:'status'})
      return el('form',{class:'stackform',onsubmit:async e=>{e.preventDefault();if(must&&!note.value.trim()){say.textContent=must;return}await move(ws,lab,v,to,note.value.trim(),verdict);close();draw()}},el('p',{},explain),field(must?'Kommentar (må fylles ut)':'Kommentar (valgfri)',note),say,el('button',{type:'submit',class:'gold'},titleText))
    })
  }
  function draw(){
    fill(box,versionsOf(ws,lab).map(v=>{
      const at=order.indexOf(v.stage),actions=[],been=new Set(ws.all('approval',a=>a.version===v.id).flatMap(a=>[a.from,a.to]))
      if(v.stage==='rejected')actions.push(el('button',{type:'button',onclick:()=>ask(v,'iteration','Ta opp igjen','Versjonen går tilbake til Iteration.')},'Ta opp igjen'))
      else if(v.stage!=='integrated'){
        if(at<order.indexOf('iteration'))actions.push(el('button',{type:'button',onclick:async()=>{await move(ws,lab,v,order[at+1],'');draw()}},'Flytt til '+stageName(order[at+1])))
        if(at<order.indexOf('approved'))actions.push(el('button',{type:'button',onclick:()=>ask(v,'approved','Godkjenn '+title(v),'Du godkjenner akkurat denne versjonen. Den blir ikke lagt inn i hovedspillet av seg selv.','approved')},'Godkjenn'))
        if(v.stage==='approved')actions.push(el('button',{type:'button',class:'gold',onclick:()=>ask(v,'ready','Gi lov til å bygge inn','Du gir lov til at denne versjonen kan bygges inn i hovedspillet. Arbeidet skjer separat, og du ser gjennom det før det når spillerne.','approved')},'Gi lov til å bygge inn'))
        if(v.stage==='ready')actions.push(el('button',{type:'button',onclick:()=>ask(v,'integrated','Marker som integrert','Skriv nummeret på endringen i GitHub som la versjonen inn i spillet.','','Skriv nummeret på endringen.')},'Marker som integrert'))
        if(at>=order.indexOf('approved'))actions.push(el('button',{type:'button',onclick:()=>ask(v,'iteration','Trekk tilbake','Godkjenningen gjelder ikke lenger.','withdrawn')},'Trekk tilbake'))
        actions.push(el('button',{type:'button',onclick:()=>ask(v,'rejected','Avvis '+title(v),'Versjonen blir liggende, så du kan ta den opp igjen senere.','rejected','Skriv kort hvorfor, så vi lærer av det.')},'Avvis'))
      }
      return el('article',{},el('h3',{},title(v)),el('ol',{class:'pipe','aria-label':'Steg'},stages.map(([id,n],i)=>el('li',{class:v.stage==='rejected'?null:i<at&&been.has(id)?'done':i===at?'now':null,'aria-current':i===at?'step':null},n))),v.stage==='rejected'&&el('p',{},stageTag('rejected')),el('div',{class:'actions'},actions))
    }))
    const all=ws.all('approval',a=>a.lab===lab.id)
    fill(log,all.length?el('ul',{class:'tasks'},all.map(a=>el('li',{},el('strong',{},a.versionName),el('span',{},stageName(a.from)+' → '+stageName(a.to)),el('span',{},date(a.added)),a.comment&&el('p',{},a.comment)))):el('p',{},'Ingen vurderinger ennå.'))
  }
  draw()
  return [el('p',{},'Bare du kan godkjenne. Beståtte tester er ikke en godkjenning, og en godkjent versjon blir ikke lagt inn i hovedspillet av seg selv.'),box,block('Historikk',log)]
}
