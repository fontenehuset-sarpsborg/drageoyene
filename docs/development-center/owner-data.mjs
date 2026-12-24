// Who the owner is, and what has been tested, read from the published project.
import {state} from './ui.mjs'
import {createKey} from './passkey.mjs'
import {hex,sha256} from './approval.mjs'
const nobody={rpId:'',origins:[],keys:[]}
// The keys come straight from their own guarded file, not from the snapshot that
// any build may rewrite. Without it, nobody counts as the owner.
const registered=globalThis.document?await fetch(new URL('owner-keys.json',import.meta.url),{cache:'no-cache'}).then(r=>r.ok?r.json():nobody).catch(()=>nobody):nobody
export function owner(){
  const o=registered
  // On a developer's own machine the address differs, so signatures made there
  // are only good there.
  return globalThis.location?.hostname==='localhost'?{...o,rpId:'localhost',origins:[location.origin]}:o
}
// Notes from the repository come first. Those from the workspace may be written
// by anyone with access, so they are shown with the name they claim.
export const evidence=ws=>[...(state.data?.versionEvidence||[]),...ws.all('evidence').filter(e=>['auto','technical'].includes(e.kind)).map(e=>({...e,at:e.updated}))]
export const signingKeys=ws=>{const o=owner(),known=o.keys.filter(k=>!k.revoked);return [...known,...ws.all('ownerkey').map(r=>r.key).filter(k=>k&&k.id&&k.publicKey&&!o.keys.some(x=>x.id===k.id))]}
const device=()=>/iPhone|iPad/.test(navigator.userAgent)?'iPhone':/Android/.test(navigator.userAgent)?'Android':'Datamaskin'
export async function newOwnerKey(ws,label=device()){
  const o=owner(),key=await createKey({...o,keys:[...o.keys,...ws.all('ownerkey').map(r=>r.key).filter(Boolean)]},label)
  await ws.save('ownerkey',{id:'key-'+hex(await sha256(key.id)).slice(0,16),name:key.label,key})
  return key
}
export {device}
