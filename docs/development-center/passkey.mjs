// The browser's side of the owner's signature. The private key stays inside the
// phone or computer and opens with Face ID, a fingerprint or the screen lock.
import {b64,unb64,challenge} from './approval.mjs'
const words=e=>e?.name==='NotAllowedError'?'Signeringen ble avbrutt. Prøv igjen når du er klar.':e?.name==='SecurityError'?'Signering virker bare på den publiserte adressen.':e?.name==='InvalidStateError'?'Denne enheten har allerede en eiernøkkel.':'Enheten kunne ikke signere. Prøv i Safari eller Chrome.'
export const canSign=()=>typeof PublicKeyCredential==='function'&&!!navigator.credentials?.create
export async function createKey(owner,label,purpose='Eieren'){
  let c
  try{
    c=await navigator.credentials.create({publicKey:{rp:{id:owner.rpId,name:'Dragon Isles Studio'},user:{id:crypto.getRandomValues(new Uint8Array(16)),name:purpose,displayName:purpose+' · Dragon Isles'},challenge:crypto.getRandomValues(new Uint8Array(32)),
      pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{residentKey:'required',userVerification:'required'},extensions:{prf:{}},excludeCredentials:owner.keys.map(k=>({type:'public-key',id:unb64(k.id)})),timeout:120000}})
  }catch(e){throw Error(words(e))}
  const spki=c?.response.getPublicKey?.(),alg=c?.response.getPublicKeyAlgorithm?.()
  if(!spki)throw Error('Nettleseren kan ikke vise den offentlige delen av nøkkelen. Oppdater den, eller bruk Safari eller Chrome.')
  return {id:b64(c.rawId),publicKey:b64(spki),alg,label,added:new Date().toISOString()}
}
// A secret only this passkey can produce, and only after Face ID, a fingerprint
// or the screen lock. It never leaves this function's caller.
// The purpose keeps one secret from opening what belongs to another.
const bytes=t=>new TextEncoder().encode(t),folder='dragon-isles-studio shared folder v1'
async function lockKey(owner,ids,purpose){
  let c
  try{c=await navigator.credentials.get({publicKey:{rpId:owner.rpId,challenge:crypto.getRandomValues(new Uint8Array(32)),userVerification:'required',allowCredentials:ids.map(id=>({type:'public-key',id:unb64(id)})),extensions:{prf:{eval:{first:bytes(purpose)}}},timeout:120000}})}
  catch(e){throw Error(words(e))}
  return {id:b64(c.rawId),key:await secretKey(c,purpose)}
}
async function secretKey(c,purpose){
  const secret=c.getClientExtensionResults?.().prf?.results?.first
  if(!secret)throw Object.assign(Error('Denne enheten kan ikke huske nøkkelen trygt. Koblingen gjelder til du lukker siden.'),{unsupported:true})
  const base=await crypto.subtle.importKey('raw',secret,'HKDF',false,['deriveKey'])
  return crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt:bytes(purpose),info:new Uint8Array()},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
export async function lock(text,owner,ids,label,purpose=folder){
  const {id,key}=await lockKey(owner,ids,purpose),iv=crypto.getRandomValues(new Uint8Array(12))
  return {v:1,id,iv:b64(iv),data:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:new TextEncoder().encode(label)},key,new TextEncoder().encode(text)))}
}
export async function unlock(box,owner,label,purpose=folder){return open(box,(await lockKey(owner,[box.id],purpose)).key,label)}
async function open(box,key,label){
  try{return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(box.iv),additionalData:new TextEncoder().encode(label)},key,unb64(box.data)))}catch{throw Error('Koblingen kunne ikke låses opp. Koble til på nytt.')}
}
export async function sign(statement,owner,keys){return proof(await ask(statement,owner,keys),keys)}
// One look signs the statement and opens the box, for the key that locked it.
export async function signAndUnlock(statement,owner,keys,box,label,purpose){
  const c=await ask(statement,owner,keys.filter(k=>k.id===box.id),{prf:{eval:{first:bytes(purpose)}}})
  return {proof:proof(c,keys),text:await open(box,await secretKey(c,purpose),label)}
}
async function ask(statement,owner,keys,extensions){
  if(!keys.length)throw Error('Denne enheten har ikke eiernøkkelen som trengs.')
  let c
  try{c=await navigator.credentials.get({publicKey:{rpId:owner.rpId,challenge:await challenge(statement),userVerification:'required',allowCredentials:keys.map(k=>({type:'public-key',id:unb64(k.id)})),...(extensions?{extensions}:{}),timeout:120000}})}
  catch(e){throw Error(words(e))}
  return c
}
function proof(c,keys){
  const id=b64(c.rawId),key=keys.find(k=>k.id===id)
  return {key:id,publicKey:key?.publicKey,alg:key?.alg,data:b64(c.response.authenticatorData),client:b64(c.response.clientDataJSON),signature:b64(c.response.signature)}
}
