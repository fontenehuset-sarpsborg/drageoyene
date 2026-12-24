// What counts as the owner's approval, and who can tell. Only a signature made
// with the owner's passkey counts. The public half of the key lives in the
// public repository, so Claude, ChatGPT and GitHub can check a signature, but
// none of them can make one. Runs in browsers and Node, and never touches the DOM.
export const actions=Object.freeze({approve:'approved',ready:'ready',integrated:'integrated',withdraw:'iteration',reject:'rejected',gamefix:'gamefix'})
const app='dragon-isles-studio'

// The same data always gives the same text, whatever order the fields came in.
export const canonical=x=>Array.isArray(x)?'['+x.map(v=>canonical(v===undefined?null:v)).join()+']':x&&typeof x==='object'?'{'+Object.keys(x).filter(k=>x[k]!==undefined).sort().map(k=>JSON.stringify(k)+':'+canonical(x[k])).join()+'}':JSON.stringify(x??null)
const bytes=x=>typeof x==='string'?new TextEncoder().encode(x):new Uint8Array(x)
export const sha256=async x=>new Uint8Array(await crypto.subtle.digest('SHA-256',bytes(x)))
export const hex=b=>[...new Uint8Array(b)].map(n=>n.toString(16).padStart(2,'0')).join('')
export const b64=b=>{let s='';for(const n of new Uint8Array(b))s+=String.fromCharCode(n);return btoa(s).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')}
export const unb64=s=>Uint8Array.from(atob(String(s).replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))

// Exactly what the owner looked at. Stage and dates may change afterwards.
export const content=v=>({id:v.id,lab:v.lab,letter:v.letter||'',name:v.name||'',note:v.note||'',scope:v.scope||'both',engine:v.engine??null,mechanic:v.mechanic??null,design:v.design??null})
export const contentHash=async v=>hex(await sha256(canonical(content(v))))
export const fingerprint=async spki=>hex(await sha256(unb64(spki))).slice(0,12).replace(/(.{4})(?=.)/g,'$1 ')

export const statement=({action,lab,version,content,comment='',previous=null,at=new Date().toISOString()})=>({v:1,app,action,lab,version,content,comment,previous,at,nonce:hex(crypto.getRandomValues(new Uint8Array(12)))})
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
    if(s.v!==1||s.app!==app||!Object.hasOwn(actions,s.action)||s.version!==record.version||s.lab!==record.lab||(record.comment||'')!==(s.comment||''))return 'invalid'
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
    return known.revoked&&s.at>=known.revoked?'revoked':'owner'
  }catch{return 'invalid'}
}

// The standing verdict on one version. Approval needs a signature and the exact
// content. A withdrawal or a rejection always counts, signed or not, because
// stopping something must never be harder than letting it through.
export async function verdict(version,records,owner){
  const mine=[],now=await contentHash(version)
  for(const r of records)if(r.version===version.id&&!r.deleted){
    const proof=await check(r,owner),s=r.statement
    const act=s&&proof!=='unsigned'?s.action:r.verdict==='withdrawn'?'withdraw':r.verdict==='rejected'?'reject':['approved','ready','integrated'].includes(r.to)?'claim':null
    if(act)mine.push({record:r,proof,act,at:(proof==='owner'||proof==='waiting'?s.at:r.updated)||''})
  }
  mine.sort((a,b)=>a.at.localeCompare(b.at))
  let state={status:'none',problem:null}
  for(const m of mine){
    const good=m.proof==='owner'
    if(m.act==='withdraw'||m.act==='reject')state={status:m.act==='reject'?'rejected':'none',problem:null,by:m}
    else if(!good)state={...state,problem:state.status==='none'||state.status==='rejected'?{waiting:'waiting',unsigned:'unsigned'}[m.proof]||(m.act==='claim'?'unsigned':m.proof):state.problem,claim:m}
    else if(m.record.statement.content!==now)state={status:'none',problem:'changed',claim:m}
    else if(m.act==='approve')state={status:'approved',problem:null,by:m}
    else if(m.act==='ready'&&['approved','ready'].includes(state.status))state={status:'ready',problem:null,by:m}
    else if(m.act==='integrated'&&state.status==='ready')state={status:'integrated',problem:null,by:m}
  }
  // The game's own version is what players have. It needs no approval.
  if(version.by==='Spillet'&&version.builtIn&&state.status==='none')return {status:'integrated',problem:null,shipped:true}
  return state
}

// One picture of how far a version has come and who says so. Automatic tests
// and a technical review are evidence. They never move the owner's steps.
export const steps=Object.freeze([['idea','Idé'],['prototype','Prototype'],['auto','Automatisk testet'],['technical','Teknisk validert'],['manual','Klar for manuell testing'],['approved','Godkjent av eieren'],['ready','Klar for integrasjon'],['integrated','Integrert i hovedspillet']])
export async function journey(version,{records=[],evidence=[],owner}){
  const v=await verdict(version,records,owner),now=await contentHash(version),stage=version.stage,playable=!!(version.mechanic||version.design)||!['idea'].includes(stage)
  const last=kind=>evidence.filter(e=>e.version===version.id&&e.kind===kind&&e.content===now).sort((a,b)=>a.at<b.at?1:-1)[0]
  const rank={approved:1,ready:2,integrated:3}[v.status]||0
  const proof=(id)=>{const e=last(id);return e?{state:e.result==='pass'?'done':'fail',who:e.by,at:e.at,text:e.text}:{state:'todo'}}
  const states={idea:{state:'done'},prototype:{state:playable?'done':'todo'},auto:proof('auto'),technical:proof('technical'),manual:{state:['testing','manual','feedback','approved','ready','integrated'].includes(stage)&&playable?'done':'todo'},
    approved:{state:rank>=1?'done':'todo'},ready:{state:rank>=2?'done':'todo'},integrated:{state:rank>=3?'done':'todo'}}
  if(v.shipped)for(const id of ['prototype','manual','approved','ready','integrated'])states[id]={state:'done',who:'Spillet'}
  return {...v,steps:steps.map(([id,name])=>({id,name,...states[id]}))}
}
