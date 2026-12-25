// Keeps the key to the shared folder locked on this device. Only Face ID, a
// fingerprint or the screen lock opens it. It is never used to approve anything.
import {b64,unb64} from './approval.mjs'
const words=e=>e?.name==='NotAllowedError'?'Det ble avbrutt. Prøv igjen når du er klar.':e?.name==='SecurityError'?'Dette virker bare på den publiserte adressen.':e?.name==='InvalidStateError'?'Denne enheten husker allerede en kobling.':'Enheten kunne ikke låse koblingen. Prøv i Safari eller Chrome.'
export const canLock=()=>typeof PublicKeyCredential==='function'&&!!navigator.credentials?.create
export async function createKey(rpId,purpose){
  let c
  try{
    c=await navigator.credentials.create({publicKey:{rp:{id:rpId,name:'Dragon Isles Studio'},user:{id:crypto.getRandomValues(new Uint8Array(16)),name:purpose,displayName:purpose+' · Dragon Isles'},challenge:crypto.getRandomValues(new Uint8Array(32)),
      pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{residentKey:'required',userVerification:'required'},extensions:{prf:{}},timeout:120000}})
  }catch(e){throw Error(words(e))}
  return b64(c.rawId)
}
// A secret only this passkey can produce, and only after Face ID, a fingerprint
// or the screen lock. It never leaves this function's caller.
// The purpose keeps one secret from opening what belongs to another.
const bytes=t=>new TextEncoder().encode(t),folder='dragon-isles-studio shared folder v1'
async function lockKey(rpId,ids,purpose){
  let c
  try{c=await navigator.credentials.get({publicKey:{rpId,challenge:crypto.getRandomValues(new Uint8Array(32)),userVerification:'required',allowCredentials:ids.map(id=>({type:'public-key',id:unb64(id)})),extensions:{prf:{eval:{first:bytes(purpose)}}},timeout:120000}})}
  catch(e){throw Error(words(e))}
  return {id:b64(c.rawId),key:await secretKey(c,purpose)}
}
async function secretKey(c,purpose){
  const secret=c.getClientExtensionResults?.().prf?.results?.first
  if(!secret)throw Object.assign(Error('Denne enheten kan ikke huske nøkkelen trygt. Koblingen gjelder til du lukker siden.'),{unsupported:true})
  const base=await crypto.subtle.importKey('raw',secret,'HKDF',false,['deriveKey'])
  return crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt:bytes(purpose),info:new Uint8Array()},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
}
export async function lock(text,rpId,ids,label,purpose=folder){
  const {id,key}=await lockKey(rpId,ids,purpose),iv=crypto.getRandomValues(new Uint8Array(12))
  return {v:1,id,iv:b64(iv),data:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:new TextEncoder().encode(label)},key,new TextEncoder().encode(text)))}
}
export async function unlock(box,rpId,label,purpose=folder){return open(box,(await lockKey(rpId,[box.id],purpose)).key,label)}
async function open(box,key,label){
  try{return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(box.iv),additionalData:new TextEncoder().encode(label)},key,unb64(box.data)))}catch{throw Error('Koblingen kunne ikke låses opp. Koble til på nytt.')}
}
