// The browser's side of the owner's signature. The private key stays inside the
// phone or computer and opens with Face ID, a fingerprint or the screen lock.
import {b64,unb64,challenge} from './approval.mjs'
const words=e=>e?.name==='NotAllowedError'?'Signeringen ble avbrutt. Prøv igjen når du er klar.':e?.name==='SecurityError'?'Signering virker bare på den publiserte adressen.':e?.name==='InvalidStateError'?'Denne enheten har allerede en eiernøkkel.':'Enheten kunne ikke signere. Prøv i Safari eller Chrome.'
export const canSign=()=>typeof PublicKeyCredential==='function'&&!!navigator.credentials?.create
export async function createKey(owner,label){
  let c
  try{
    c=await navigator.credentials.create({publicKey:{rp:{id:owner.rpId,name:'Dragon Isles Studio'},user:{id:crypto.getRandomValues(new Uint8Array(16)),name:'Eieren',displayName:'Eieren av Dragon Isles'},challenge:crypto.getRandomValues(new Uint8Array(32)),
      pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{residentKey:'required',userVerification:'required'},excludeCredentials:owner.keys.map(k=>({type:'public-key',id:unb64(k.id)})),timeout:120000}})
  }catch(e){throw Error(words(e))}
  const spki=c?.response.getPublicKey?.(),alg=c?.response.getPublicKeyAlgorithm?.()
  if(!spki)throw Error('Nettleseren kan ikke vise den offentlige delen av nøkkelen. Oppdater den, eller bruk Safari eller Chrome.')
  return {id:b64(c.rawId),publicKey:b64(spki),alg,label,added:new Date().toISOString()}
}
export async function sign(statement,owner,keys){
  let c
  try{c=await navigator.credentials.get({publicKey:{rpId:owner.rpId,challenge:await challenge(statement),userVerification:'required',allowCredentials:keys.map(k=>({type:'public-key',id:unb64(k.id)})),timeout:120000}})}
  catch(e){throw Error(words(e))}
  const id=b64(c.rawId),key=keys.find(k=>k.id===id)
  return {key:id,publicKey:key?.publicKey,alg:key?.alg,data:b64(c.response.authenticatorData),client:b64(c.response.clientDataJSON),signature:b64(c.response.signature)}
}
