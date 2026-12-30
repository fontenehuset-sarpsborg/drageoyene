// How far a version has come, worked out from the history. The owner decides with
// one tap. Nothing is signed: whoever can write to the shared folder can write a
// decision, so the log shows every one of them. Runs in browsers and Node, and
// never touches the DOM.
// The same data always gives the same text, whatever order the fields came in.
export const canonical=x=>Array.isArray(x)?'['+x.map(v=>canonical(v===undefined?null:v)).join()+']':x&&typeof x==='object'?'{'+Object.keys(x).filter(k=>x[k]!==undefined).sort().map(k=>JSON.stringify(k)+':'+canonical(x[k])).join()+'}':JSON.stringify(x??null)
const bytes=x=>typeof x==='string'?new TextEncoder().encode(x):new Uint8Array(x)
export const sha256=async x=>new Uint8Array(await crypto.subtle.digest('SHA-256',bytes(x)))
export const hex=b=>[...new Uint8Array(b)].map(n=>n.toString(16).padStart(2,'0')).join('')
export const b64=b=>{let s='';for(const n of new Uint8Array(b))s+=String.fromCharCode(n);return btoa(s).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')}
export const unb64=s=>Uint8Array.from(atob(String(s).replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))

// Exactly what the owner looked at: everything in the version except notes about
// how far it has come. New fields, such as model files, are covered by default.
const loose=['type','schema','added','updated','stage','builtIn','deleted']
export const content=v=>Object.fromEntries(Object.entries({letter:'',name:'',note:'',scope:'both',mechanic:null,design:null,engine:null,...v}).filter(([k,x])=>!loose.includes(k)&&x!==undefined))
export const contentHash=async v=>hex(await sha256(canonical(content(v))))

// A decision holds for exactly what the owner looked at. Decisions from before
// 25 December 2026 were signed and keep the same facts inside "statement".
const about=r=>r.content||r.statement?.content,cleared=r=>r.clears||r.statement?.clears||[]
// Only the owner's additional Studio action can extend a previous yes.
// Concurrent narrower answers must be seen before a wider grant can cover them.
function permission(approvals){
  const grant=r=>r.source==='studio'&&r.scope==='reuse'&&r.verdict==='approved'&&Array.isArray(r.clears)
  const limited=approvals.filter(r=>!grant(r)).map(r=>r.id)
  const allowed=limited.length&&approvals.find(r=>grant(r)&&limited.every(id=>r.clears.includes(id)))
  return {scope:allowed?'reuse':'same',limited}
}
// A no stands until a later yes names it, so clocks on two devices decide nothing.
export async function verdict(version,records,current=null){
  const now=await contentHash(version),mine=records.filter(r=>r.version===version.id&&r.lab===version.lab&&!r.deleted).sort((a,b)=>String(a.id).localeCompare(String(b.id)))
  // A simultaneous yes cannot silently override Vent. Keep the stop even
  // after resuming: an older yes on another device must stay obsolete.
  const pause=r=>r.verdict==='deferred'&&about(r)===now
  const stops=mine.filter(r=>['withdrawn','rejected'].includes(r.verdict)||pause(r))
  const currentAnswers=mine.filter(r=>about(r)===now&&stops.every(x=>cleared(r).includes(x.id)))
  const yes=to=>currentAnswers.find(r=>r.to===to)
  const approved=yes('approved'),ready=approved&&yes('ready'),done=ready&&yes('integrated'),by=done||ready||approved
  if(by){
    const status=done?'integrated':ready?'ready':'approved',moved=current&&version.engine&&version.engine!==current&&status!=='integrated'
    const rights=version.lab==='assets'&&version.kind!=='turnaround'?permission(currentAnswers.filter(r=>r.to==='approved')):{}
    return {...rights,status,problem:moved?'engine':null,by:{record:by},stops:stops.map(x=>x.id)}
  }
  const reopened=new Set(mine.filter(r=>r.verdict==='reopened').flatMap(cleared)),no=stops.find(x=>x.verdict==='rejected'&&!reopened.has(x.id))
  const resumed=new Set(stops.filter(r=>r.verdict==='withdrawn').flatMap(cleared))
  const held=stops.find(r=>pause(r)&&!resumed.has(r.id))
  if(!no&&held)return {status:'deferred',problem:null,by:{record:held},stops:stops.map(x=>x.id)}
  // The game's own version is what players have. It needs no decision.
  if(version.by==='Spillet'&&version.builtIn&&!no)return {status:'integrated',problem:null,shipped:true}
  return {status:no?'rejected':'none',problem:!stops.length&&mine.some(r=>r.to==='approved'&&about(r)&&about(r)!==now)?'changed':null,by:no?{record:no}:undefined,stops:stops.map(x=>x.id)}
}

// One picture of how far a version has come and who says so. Automatic tests
// and a technical review are help on the way. They never decide for the owner.
export const steps=Object.freeze([
  ['idea','Idé','En tanke eller en skisse.'],['prototype','Prototype','Noe du kan prøve.'],['auto','Automatisk testet','En maskin har prøvd den og sett at den ikke stopper.'],['technical','Teknisk validert','Claude eller ChatGPT har gått gjennom hvordan den er laget.'],
  ['manual','Klar for manuell testing','Nå er det din tur til å prøve den.'],['approved','Godkjent','Du har sagt ja.'],['ready','Klar for spillet','Den kan bygges inn når spillet åpnes igjen.'],['integrated','I hovedspillet','Spillerne har den.']])
export async function journey(version,{records=[],evidence=[],engine=null}={}){
  const v=await verdict(version,records,engine),now=await contentHash(version),stage=version.stage,playable=!!(version.mechanic||version.design)||!['idea'].includes(stage)
  const last=kind=>evidence.filter(e=>e.version===version.id&&e.kind===kind&&e.content===now&&(!engine||!e.engine||e.engine===engine)).sort((a,b)=>a.at<b.at?1:-1)[0]
  const rank={approved:1,ready:2,integrated:3}[v.status]||0
  const proof=(id)=>{const e=last(id);return e?{state:e.result==='pass'?'done':'fail',who:e.by,at:e.at,text:e.text}:{state:'todo'}}
  const states={idea:{state:'done'},prototype:{state:playable?'done':'todo'},auto:proof('auto'),technical:proof('technical'),manual:{state:['testing','manual','feedback','approved','ready','integrated'].includes(stage)&&playable?'done':'todo'},
    approved:{state:rank>=1?'done':'todo'},ready:{state:rank>=2?'done':'todo'},integrated:{state:rank>=3?'done':'todo'}}
  if(v.shipped)for(const id of ['prototype','manual','approved','ready','integrated'])states[id]={state:'done'}
  return {...v,steps:steps.map(([id,name,about])=>({id,name,about,...states[id]}))}
}

// Where a 3D model stands. The last three come from the owner's taps.
export const production=Object.freeze([
  ['imported','Imported','Filen er lagret.'],['awaiting-validation','Awaiting Validation','Den tekniske kontrollen er ikke kjørt.'],['validation-failed','Validation Failed','Kontrollen fant feil i filen.'],
  ['technically-validated','Technically Validated','Filen er hel. Det sier ikke noe om hvordan den ser ut.'],['awaiting-review','Awaiting Visual Review','Klar for at du ser på den.'],['deferred','Utsatt','Du har valgt å vente.'],['changes-requested','Changes Requested','Du har bedt om endringer.'],
  ['owner-approved','Owner Approved','Du har godkjent den.'],['game-ready','Game Ready','Klar til å bygges inn når spillet åpnes igjen.'],['integrated','Integrated','Den er i spillet.']])
// "moved": what the model is said to be has changed since the version was approved.
export function productionOf({status,stage,report,viewable=true,moved=false}){
  const decided={integrated:'integrated',ready:'game-ready',approved:'owner-approved'}[status]
  if(decided)return moved?'awaiting-review':decided
  if(status==='deferred')return 'deferred'
  if(status==='rejected')return 'changes-requested'
  if(!['passed','warning','failed'].includes(report))return viewable?'awaiting-validation':'imported'
  if(report==='failed')return 'validation-failed'
  return stage==='testing'?'awaiting-review':'technically-validated'
}
