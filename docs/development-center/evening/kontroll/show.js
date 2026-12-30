'use strict'
async function render() {
const report=await window.receive('kontroll')
const verified=report.latest
const get=id=>document.getElementById(id)
function append(parent,type,text,style){
 const el=document.createElement(type)
 if(text!=null)el.textContent=text
 if(style)el.className=style
 parent.append(el)
 return el
}
for(const [num,name] of [[verified.passed,'testkjøringer bestått'],[report.cards,'private modellkort'],[report.revisions,'utgaver i Studio'],[report.matched,'kort med ja for samme modell']]){
 const box=append(get('metrics'),'div')
 append(box,'strong',num);append(box,'span',name)
}
for(const entry of report.findings){
 const box=append(get('findings'),'details')
 append(box,'summary',entry.title)
 for(const paragraph of entry.description)append(box,'p',paragraph)
}
get('testNote').textContent=report.testNote
get('rounds').textContent='Første kontroll ga '+report.passed+' beståtte testkjøringer. Tabellen viser ny kontroll etter endring 140 på '+verified.commit.slice(0,8)+'.'

const ages={baby:'Baby',young:'Ung',adult:'Voksen'}
const kinds={reference:'Referanse',history:'Historikk',registry:'Register',trial:'Prøve'}
function show(filter) {
 get('models').replaceChildren()
 for(const m of report.matrix) {
  if(filter==='yes'&&!m.yes||filter==='history'&&m.kind!=='history'||filter==='active'&&(m.kind==='history'||m.clips!==11))continue
  const row=append(get('models'),'tr')
  const name=append(row,'td',m.arch[0].toUpperCase()+m.arch.slice(1)+' · '+ages[m.stage])
  append(name,'small',kinds[m.kind]+' · '+m.clips+' klipp')
  const edit=append(row,'td',m.label)
  if(m.productionKey) append(edit,'small',m.productionKey)
  append(row,'td',m.status,m.yes?'mint':m.kind==='history'||m.status==='eget forsøk'?'amber':'')
  const hash=append(append(row,'td'),'code',m.hash.slice(0,12))
  hash.title=m.hash
 }
 get('count').textContent=get('models').childElementCount+' av '+report.matrix.length+' rader'
 for(const btn of document.querySelectorAll('[data-view]'))btn.setAttribute('aria-pressed',String(btn.dataset.view===filter))
}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>show(b.dataset.view))
show('active')
for(const r of verified.runs) {
 const row=append(get('tests'),'tr')
 for(const t of [r.title==='Tillegg'?'Verktøy i apps/':r.title,r.pass,r.fail,r.skipped])append(row,'td',t,t===r.pass?'mint':'')
}
get('coverage').textContent='Vi sammenlignet '+report.cards+' modellkort, '+report.approvals+' svarposter og '+report.revisions+' utgaver. For registret sjekket vi filbane og størrelse. Selve modellfilene til bevegelsestesten er også verifisert med SHA-256.'
get('docs').textContent=report.links+' lokale lenkemål i '+report.docs+' dokumenter ble kontrollert. '+report.broken.length+' manglet. Overskriftsankre og eksterne lenker inngår ikke.'
get('queue').textContent='Ved uttrekket lå det '+report.prs.length+' åpne endringer i utviklingsprosjektet og '+report.openPrivate+' i referanseprosjektet. Av '+report.agents+' private statusposter fra dagen var '+report.working+' merket aktive og '+report.waiting+' ventet. Antall oppdrag i den separate oppdragskøen var '+report.assignments+'.'
for(const p of report.overlap) {
 const card=append(get('prs'),'details')
 append(card,'summary','#'+p.a+' og #'+p.b+' · '+p.files.length+(p.files.length===1?' felles fil':' felles filer'))
 for(const n of [p.a,p.b]){const r=report.prs.find(r=>r.n===n);append(card,'p','#'+n+' '+r.title+(r.draft?' (utkast)':''),'small')}
 append(card,'p','Felles filer','tag')
 for(const f of p.files)append(card,'code',f)
}
get('refs').textContent=report.at+' · drageoyene '+report.publicRef.slice(0,10)+' ('+report.count+' filer) · privat mappe '+report.privateRef.slice(0,10)+' ('+report.privateCount+' filer)'

get('status').textContent='Oppsummering fra 30. desember. Se hvor arbeidsplanen og modellkortene ga ulike svar da kontrollen ble gjort.'
get('content').hidden=false
}
render().catch(()=>{document.getElementById('status').textContent='Åpne rapporten på nytt fra Kveldslab i Dev Studio.'})
