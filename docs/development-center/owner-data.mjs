// Who the owner is, and what has been tested, read from the published project.
import {state} from './ui.mjs'
const nobody={rpId:'',origins:[],keys:[]}
export function owner(){
  const o=state.data?.owner||nobody
  // On a developer's own machine the address differs, so signatures made there
  // are only good there.
  return globalThis.location?.hostname==='localhost'?{...o,rpId:'localhost',origins:[location.origin]}:o
}
// Notes from the repository come first. Those from the workspace may be written
// by anyone with access, so they are shown with the name they claim.
export const evidence=ws=>[...(state.data?.versionEvidence||[]),...ws.all('evidence').filter(e=>['auto','technical'].includes(e.kind)).map(e=>({...e,at:e.updated}))]
export const signingKeys=ws=>{const o=owner(),known=o.keys.filter(k=>!k.revoked);return [...known,...ws.all('ownerkey').map(r=>r.key).filter(k=>k&&k.id&&k.publicKey&&!o.keys.some(x=>x.id===k.id))]}
