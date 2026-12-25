// What counts as the owner's approval, and who can tell. Only a signature made
// with the owner's passkey counts. The public half of the key lives in the
// public repository, so Claude, ChatGPT and GitHub can check a signature, but
// none of them can make one. Runs in browsers and Node, and never touches the DOM.
export const actions=Object.freeze({approve:'approved',ready:'ready',integrated:'integrated',release:'release'})
const app='dragon-isles-studio'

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
export const fingerprint=async spki=>hex(await sha256(unb64(spki))).slice(0,12).replace(/(.{4})(?=.)/g,'$1 ')

// "clears" names every no the owner has seen and now sets aside.
export const statement=({action,lab,version,content,comment='',previous=null,clears=[],at=new Date().toISOString()})=>({v:2,app,action,lab,version,content,comment,previous,clears,at,nonce:hex(crypto.getRandomValues(new Uint8Array(12)))})
export const challenge=s=>sha256(canonical(s))
export const statementId=async s=>hex(await challenge(s))

// Authenticators sign ECDSA as DER. Web Crypto wants two plain 32-byte numbers.
function plainSignature(der){
  const out=new Uint8Array(64);let at=2
  if(der[0]!==0x30||der[1]>0x80)throw Error('der')
  for(const end of [32,64]){
    if(der[at]!==2)throw Error('der')
    const n=der.subarray(at+2,at+2+der[at+1]);at+=2+der[at+1]
    const short=n[0]===0?n.subarray(1):n
    if(short.length>32)throw Error('der')
    out.set(short,end-short.length)
  }
  return out
}
async function signed(key,data,signature){
  const rsa=key.alg===-257,kind=rsa?{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'}:{name:'ECDSA',namedCurve:'P-256'}
  const k=await crypto.subtle.importKey('spki',unb64(key.publicKey),kind,false,['verify'])
  return crypto.subtle.verify(rsa?kind:{name:'ECDSA',hash:'SHA-256'},k,rsa?signature:plainSignature(signature),data)
}
// "owner": made with a registered key. "waiting": a sound signature, but the key
// is not registered. "revoked", "unsigned" and "invalid" say what they are.
export async function check(record,owner){
  const s=record?.statement,p=record?.proof
  if(!s||!p)return 'unsigned'
  try{
    if(s.v!==2||s.app!==app||!Object.hasOwn(actions,s.action)||s.version!==record.version||s.lab!==record.lab||(record.comment||'')!==(s.comment||''))return 'invalid'
    const known=owner.keys.find(k=>k.id===p.key),key=known||{publicKey:p.publicKey,alg:p.alg}
    const client=JSON.parse(new TextDecoder().decode(unb64(p.client))),data=unb64(p.data)
    if(client.type!=='webauthn.get'||client.crossOrigin===true||!owner.origins.includes(client.origin))return 'invalid'
    if(client.challenge!==b64(await challenge(s)))return 'invalid'
    if(data.length<37||hex(data.subarray(0,32))!==hex(await sha256(owner.rpId)))return 'invalid'
    // Bit 0: somebody touched the device. Bit 2: the device knew it was them.
    if((data[32]&5)!==5)return 'invalid'
    const all=new Uint8Array(data.length+32);all.set(data);all.set(await sha256(unb64(p.client)),data.length)
    if(!await signed(key,all,unb64(p.signature)))return 'invalid'
    if(!known)return 'waiting'
    // The date is the signer's own claim, so a blocked key is blocked entirely.
    return known.revoked?'revoked':'owner'
  }catch{return 'invalid'}
}

// The standing verdict on one version. Approval needs a signature and the exact
// content. A no counts without a signature, because stopping something must never
// be harder than letting it through, and it stands until a new signature names it.
// Clocks decide nothing here: they differ between devices and can be forged.
export async function verdict(version,records,owner,current=null){
  const now=await contentHash(version),mine=records.filter(r=>r.version===version.id&&r.lab===version.lab&&!r.deleted),signed=[],claims=[],stops=[]
  for(const r of mine){
    if(r.statement||r.proof){
      const proof=await check(r,owner),m={record:r,proof,act:r.statement?.action}
      if(proof==='owner')signed.push({...m,id:await statementId(r.statement)});else claims.push({...m,problem:proof})
    }else if(['withdrawn','rejected'].includes(r.verdict))stops.push(r)
    else if(['approved','ready','integrated'].includes(r.to))claims.push({record:r,proof:'unsigned',act:'claim',problem:'unsigned'})
  }
  const valid=m=>m.record.statement.content===now&&stops.every(x=>m.record.statement.clears?.includes(x.id)),yes=act=>signed.filter(m=>m.act===act&&valid(m)).sort((a,b)=>a.id.localeCompare(b.id))
  const approved=yes('approve'),after=(act,list)=>yes(act).filter(m=>list.some(a=>a.id===m.record.statement.previous)),ready=after('ready',approved),done=after('integrated',ready)
  const by=done[0]||ready[0]||approved[0]
  if(by){
    const status=done[0]?'integrated':ready[0]?'ready':'approved',moved=current&&version.engine&&version.engine!==current&&status!=='integrated'
    return {status,problem:moved?'engine':null,by,stops:[]}
  }
  const reopened=new Set(mine.filter(r=>r.verdict==='reopened').flatMap(r=>r.clears||[])),no=stops.find(x=>x.verdict==='rejected'&&!reopened.has(x.id))
  const problem=signed.some(m=>m.act==='approve'&&m.record.statement.content!==now)?'changed':stops.length&&signed.length?null:['invalid','revoked','waiting','unsigned'].find(p=>claims.some(c=>c.problem===p&&(p==='waiting'?valid(c):!stops.length)))||null
  const state={status:no?'rejected':'none',problem,by:no?{record:no}:undefined,stops:stops.map(x=>x.id)}
  // The game's own version is what players have. It needs no approval.
  if(version.by==='Spillet'&&version.builtIn&&!no)return {status:'integrated',problem:null,shipped:true}
  return state
}

// One picture of how far a version has come and who says so. Automatic tests
// and a technical review are evidence. They never move the owner's steps.
export const steps=Object.freeze([
  ['idea','Idé','En tanke eller en skisse.'],['prototype','Prototype','Noe du kan prøve.'],['auto','Automatisk testet','En maskin har prøvd den og sett at den ikke stopper.'],['technical','Teknisk validert','Claude eller ChatGPT har gått gjennom hvordan den er laget.'],
  ['manual','Klar for manuell testing','Nå er det din tur til å prøve den.'],['approved','Godkjent av eieren','Du har sagt ja, med signatur.'],['ready','Klar for integrasjon','Du har gitt lov til å bygge den inn, med signatur.'],['integrated','Integrert i hovedspillet','Spillerne har den.']])
export async function journey(version,{records=[],evidence=[],owner,engine=null}){
  const v=await verdict(version,records,owner,engine),now=await contentHash(version),stage=version.stage,playable=!!(version.mechanic||version.design)||!['idea'].includes(stage)
  const last=kind=>evidence.filter(e=>e.version===version.id&&e.kind===kind&&e.content===now&&(!engine||!e.engine||e.engine===engine)).sort((a,b)=>a.at<b.at?1:-1)[0]
  const rank={approved:1,ready:2,integrated:3}[v.status]||0
  const proof=(id)=>{const e=last(id);return e?{state:e.result==='pass'?'done':'fail',who:e.by,at:e.at,text:e.text}:{state:'todo'}}
  const states={idea:{state:'done'},prototype:{state:playable?'done':'todo'},auto:proof('auto'),technical:proof('technical'),manual:{state:['testing','manual','feedback','approved','ready','integrated'].includes(stage)&&playable?'done':'todo'},
    approved:{state:rank>=1?'done':'todo'},ready:{state:rank>=2?'done':'todo'},integrated:{state:rank>=3?'done':'todo'}}
  if(v.shipped)for(const id of ['prototype','manual','approved','ready','integrated'])states[id]={state:'done'}
  return {...v,steps:steps.map(([id,name,about])=>({id,name,about,...states[id]}))}
}

// Where a 3D model stands. The last three come only from the owner's signature.
export const production=Object.freeze([
  ['imported','Imported','Filen er lagret.'],['awaiting-validation','Awaiting Validation','Den tekniske kontrollen er ikke kjørt.'],['validation-failed','Validation Failed','Kontrollen fant feil i filen.'],
  ['technically-validated','Technically Validated','Filen er hel. Det sier ikke noe om hvordan den ser ut.'],['awaiting-review','Awaiting Visual Review','Klar for at du ser på den.'],['changes-requested','Changes Requested','Du har bedt om endringer.'],
  ['owner-approved','Owner Approved','Du har godkjent den med signatur.'],['game-ready','Game Ready','Du har gitt lov til å bygge den inn.'],['integrated','Integrated','Den er i spillet.']])
// "moved": what the model is said to be has changed since the version was signed.
export function productionOf({status,stage,report,viewable=true,moved=false}){
  const signed={integrated:'integrated',ready:'game-ready',approved:'owner-approved'}[status]
  if(signed)return moved?'awaiting-review':signed
  if(status==='rejected')return 'changes-requested'
  if(!['passed','warning','failed'].includes(report))return viewable?'awaiting-validation':'imported'
  if(report==='failed')return 'validation-failed'
  return stage==='testing'?'awaiting-review':'technically-validated'
}

// ---- The frozen game ------------------------------------------------------
// Everything in the repository belongs to the game unless it is named here.
const studio=['docs/development-center/','src/devcenter/','studio/development-center/','development-center/','design/','qa/','approvals/']
// These decide what a signature means, so they are guarded like the game.
const control=['.github/','docs/development-center/owner-keys.json','studio/development-center/gate.mjs',...['approval','passkey','owner','owner-data','release','changes','labs/approval-panel','labs/versions'].map(f=>'docs/development-center/'+f+'.mjs')]
export const isControl=p=>control.some(c=>p===c||c.endsWith('/')&&p.startsWith(c))
export const isGame=p=>!isControl(p)&&!studio.some(s=>p.startsWith(s))&&!/^[A-Z][A-Z-]*\.md$/.test(p)
// A change is a list of {path,from,to}. "from" and "to" are "mode sha", or empty
// when the file is not there. The code names the exact result, not the author.
export const guarded=files=>files.filter(f=>isGame(f.path)||isControl(f.path)||(f.path.startsWith('approvals/')&&f.from))
export const changeHash=async files=>hex(await sha256(JSON.stringify(guarded(files).map(f=>[f.path,f.from||'',f.to||'']).sort((a,b)=>a[0]<b[0]?-1:1))))
export const shortCode=h=>h.slice(0,12).replace(/(.{4})(?=.)/g,'$1 ')
